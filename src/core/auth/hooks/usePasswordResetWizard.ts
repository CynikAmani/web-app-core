"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/core/http/errors/api.error";
import { AUTH_PATH } from "@/core/auth/config/auth.routes";
import { passwordResetService } from "@/core/auth/services/password-reset.service";
import {
  PASSWORD_RESET_PIN_LENGTH,
  type PasswordResetStep,
} from "@/core/auth/types/password-reset.types";

const SUCCESS_REDIRECT_DELAY_MS = 1_500;

/**
 * Escalating resend cooldowns: 1 min before the first resend, 2 min before
 * the second. Once both resends are used, resend is disabled for this flow.
 */
const RESEND_COOLDOWNS_SECONDS = [60, 120] as const;
export const MAX_RESENDS = RESEND_COOLDOWNS_SECONDS.length;

export type WizardDirection = 1 | -1;

interface WizardState {
  step: PasswordResetStep;
  direction: WizardDirection;
  /** Normalized identity returned by the backend after a successful request. */
  identity: string;
  pin: string;
  /** Epoch ms when the active PIN expires. */
  expiresAt: number | null;
  isPending: boolean;
  error: string | null;
  /** Bumped on each failed verify so the OTP block can replay its shake. */
  errorNonce: number;
  isThrottled: boolean;
  isExpired: boolean;
  /**
   * Auto-submit fires only while armed. Disarmed after a failed verify so the
   * user can correct a typo without being trapped in a submission loop.
   */
  autoSubmitArmed: boolean;
  /** Successful resends used in this flow (max MAX_RESENDS). */
  resendCount: number;
  /** Epoch ms when the next resend unlocks; null when none is scheduled. */
  resendAvailableAt: number | null;
}

type WizardAction =
  | { type: "SUBMIT_START" }
  | { type: "REQUEST_SUCCESS"; identity: string; expiresInSeconds: number }
  | { type: "RESEND_SUCCESS"; expiresInSeconds: number }
  | { type: "VERIFY_SUCCESS" }
  | { type: "CONFIRM_SUCCESS" }
  | { type: "FAILURE"; message: string; throttled: boolean; expired: boolean }
  | { type: "SET_PIN"; pin: string }
  | { type: "MARK_EXPIRED" }
  | { type: "BACK_TO_REQUEST" };

const INITIAL_STATE: WizardState = {
  step: "request",
  direction: 1,
  identity: "",
  pin: "",
  expiresAt: null,
  isPending: false,
  error: null,
  errorNonce: 0,
  isThrottled: false,
  isExpired: false,
  autoSubmitArmed: true,
  resendCount: 0,
  resendAvailableAt: null,
};

function toExpiresAt(expiresInSeconds: number): number {
  return Date.now() + expiresInSeconds * 1_000;
}

function nextResendAvailableAt(resendCount: number): number | null {
  const cooldown = RESEND_COOLDOWNS_SECONDS[resendCount];
  return cooldown === undefined ? null : Date.now() + cooldown * 1_000;
}

function reducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case "SUBMIT_START":
      return { ...state, isPending: true, error: null };

    case "REQUEST_SUCCESS":
      return {
        ...state,
        step: "verify",
        direction: 1,
        identity: action.identity,
        pin: "",
        expiresAt: toExpiresAt(action.expiresInSeconds),
        isPending: false,
        error: null,
        isExpired: false,
        autoSubmitArmed: true,
        resendCount: 0,
        resendAvailableAt: nextResendAvailableAt(0),
      };

    case "RESEND_SUCCESS": {
      const resendCount = state.resendCount + 1;
      return {
        ...state,
        pin: "",
        expiresAt: toExpiresAt(action.expiresInSeconds),
        isPending: false,
        error: null,
        isExpired: false,
        autoSubmitArmed: true,
        resendCount,
        resendAvailableAt: nextResendAvailableAt(resendCount),
      };
    }

    case "VERIFY_SUCCESS":
      return {
        ...state,
        step: "confirm",
        direction: 1,
        isPending: false,
        error: null,
      };

    case "CONFIRM_SUCCESS":
      return {
        ...state,
        step: "success",
        direction: 1,
        isPending: false,
        error: null,
      };

    case "FAILURE":
      return {
        ...state,
        isPending: false,
        error: action.message,
        errorNonce: state.errorNonce + 1,
        isThrottled: action.throttled,
        isExpired: action.expired || state.isExpired,
        autoSubmitArmed: false,
      };

    case "SET_PIN":
      return { ...state, pin: action.pin, error: null };

    case "MARK_EXPIRED":
      return { ...state, isExpired: true, autoSubmitArmed: false };

    case "BACK_TO_REQUEST":
      return {
        ...INITIAL_STATE,
        direction: -1,
        identity: state.identity,
      };

    default:
      return state;
  }
}

function failureFrom(error: unknown): {
  message: string;
  throttled: boolean;
  expired: boolean;
} {
  if (error instanceof ApiError) {
    return {
      message:
        error.statusCode === 429
          ? "Too many attempts detected. For your security, this flow is temporarily locked."
          : error.message,
      throttled: error.statusCode === 429,
      expired: error.statusCode === 410,
    };
  }

  return {
    message: "Something went wrong. Please try again.",
    throttled: false,
    expired: false,
  };
}

export function usePasswordResetWizard() {
  const router = useRouter();
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const [identityInput, setIdentityInput] = useState("");

  const submitRequest = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      const identity = identityInput.trim();
      if (!identity || state.isPending) return;

      dispatch({ type: "SUBMIT_START" });
      try {
        const response = await passwordResetService.requestReset({ identity });
        dispatch({
          type: "REQUEST_SUCCESS",
          identity: response.identity,
          expiresInSeconds: response.expiresInSeconds,
        });
      } catch (error) {
        dispatch({ type: "FAILURE", ...failureFrom(error) });
      }
    },
    [identityInput, state.isPending],
  );

  const resendCode = useCallback(async () => {
    if (!state.identity || state.isPending) return;
    if (state.resendCount >= MAX_RESENDS) return;
    if (
      state.resendAvailableAt !== null &&
      Date.now() < state.resendAvailableAt
    ) {
      return;
    }

    dispatch({ type: "SUBMIT_START" });
    try {
      const response = await passwordResetService.requestReset({
        identity: state.identity,
      });
      dispatch({
        type: "RESEND_SUCCESS",
        expiresInSeconds: response.expiresInSeconds,
      });
    } catch (error) {
      dispatch({ type: "FAILURE", ...failureFrom(error) });
    }
  }, [
    state.identity,
    state.isPending,
    state.resendAvailableAt,
    state.resendCount,
  ]);

  const submitVerify = useCallback(async () => {
    if (
      state.pin.length !== PASSWORD_RESET_PIN_LENGTH ||
      state.isPending ||
      state.isExpired
    ) {
      return;
    }

    dispatch({ type: "SUBMIT_START" });
    try {
      await passwordResetService.verifyPin({
        identity: state.identity,
        pin: state.pin,
      });
      dispatch({ type: "VERIFY_SUCCESS" });
    } catch (error) {
      dispatch({ type: "FAILURE", ...failureFrom(error) });
    }
  }, [state.identity, state.isExpired, state.isPending, state.pin]);

  const submitConfirm = useCallback(
    async (newPassword: string) => {
      if (state.isPending) return;

      dispatch({ type: "SUBMIT_START" });
      try {
        await passwordResetService.confirmReset({
          identity: state.identity,
          pin: state.pin,
          newPassword,
        });
        dispatch({ type: "CONFIRM_SUCCESS" });
      } catch (error) {
        dispatch({ type: "FAILURE", ...failureFrom(error) });
      }
    },
    [state.identity, state.isPending, state.pin],
  );

  const setPin = useCallback((pin: string) => {
    dispatch({ type: "SET_PIN", pin });
  }, []);

  const markExpired = useCallback(() => {
    dispatch({ type: "MARK_EXPIRED" });
  }, []);

  const backToRequest = useCallback(() => {
    dispatch({ type: "BACK_TO_REQUEST" });
  }, []);

  // Auto-submit the moment the 6th digit lands — only while armed.
  useEffect(() => {
    if (
      state.step === "verify" &&
      state.autoSubmitArmed &&
      !state.isPending &&
      !state.isExpired &&
      state.pin.length === PASSWORD_RESET_PIN_LENGTH
    ) {
      void submitVerify();
    }
  }, [
    state.autoSubmitArmed,
    state.isExpired,
    state.isPending,
    state.pin,
    state.step,
    submitVerify,
  ]);

  // Satisfying pause on the success checkmark, then back to sign-in.
  useEffect(() => {
    if (state.step !== "success") return;

    const timeout = window.setTimeout(() => {
      router.push(AUTH_PATH);
    }, SUCCESS_REDIRECT_DELAY_MS);

    return () => window.clearTimeout(timeout);
  }, [router, state.step]);

  return {
    ...state,
    identityInput,
    setIdentityInput,
    setPin,
    markExpired,
    backToRequest,
    submitRequest,
    submitVerify,
    submitConfirm,
    resendCode,
  };
}

export type PasswordResetWizardApi = ReturnType<typeof usePasswordResetWizard>;
