"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthMutation } from "@/core/auth/hooks/useAuthMutation";
import { usePasswordValidation } from "@/core/auth/hooks/usePasswordValidation";
import {
  SIGN_UP_INITIAL_STATE,
  type SignUpFormState,
  type SignUpStep,
} from "@/core/auth/types/auth.types";
import { formatPhoneWithPrefix } from "@/core/auth/utils/phone.util";
import { useLookups } from "@/features/lookups";
import { isEmail } from "@/shared/utils/validation/validation.util";

interface UseSignUpFormOptions {
  onSuccessRedirect?: string;
}

export function useSignUpForm({
  onSuccessRedirect = "/app/dashboard",
}: UseSignUpFormOptions = {}) {
  const router = useRouter();
  const { signup, isPending, error, clearError } = useAuthMutation();
  const {
    genders,
    districts,
    isLoading: lookupsLoading,
    error: lookupsError,
  } = useLookups();

  const [step, setStep] = useState<SignUpStep>(1);
  const [form, setForm] = useState<SignUpFormState>(SIGN_UP_INITIAL_STATE);
  const [stepError, setStepError] = useState("");
  const { isValid: isPasswordValid } = usePasswordValidation(form.password);

  const patchForm = useCallback((patch: Partial<SignUpFormState>) => {
    setForm((prev) => ({ ...prev, ...patch }));
  }, []);

  const onEmailChange = useCallback((email: string) => {
    setForm((prev) => ({
      ...prev,
      email,
      username: prev.useEmailAsUsername ? email : prev.username,
    }));
  }, []);

  const onUseEmailAsUsernameChange = useCallback((checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      useEmailAsUsername: checked,
      username: checked ? prev.email : prev.username,
    }));
  }, []);

  const validateStep = useCallback(
    (current: SignUpStep): boolean => {
      setStepError("");

      if (current === 1) {
        if (!form.fullName.trim()) {
          setStepError("Full name is required.");
          return false;
        }
        if (!form.genderId) {
          setStepError("Please select a gender.");
          return false;
        }
        if (!form.districtId) {
          setStepError("Please select a district.");
          return false;
        }
        return true;
      }

      if (current === 2) {
        if (!form.nationalId.trim()) {
          setStepError("National ID is required.");
          return false;
        }
        if (form.phone.length < 9) {
          setStepError("Enter a valid 9-digit phone number.");
          return false;
        }
        if (!isEmail(form.email)) {
          setStepError("Enter a valid email address.");
          return false;
        }
        return true;
      }

      if (!form.username.trim()) {
        setStepError("Username is required.");
        return false;
      }
      if (!isPasswordValid) {
        setStepError("Password does not meet all requirements.");
        return false;
      }
      return true;
    },
    [form, isPasswordValid],
  );

  const onNext = useCallback(() => {
    if (!validateStep(step)) return;
    setStep((current) => (current < 3 ? ((current + 1) as SignUpStep) : current));
  }, [step, validateStep]);

  const onBack = useCallback(() => {
    setStepError("");
    setStep((current) => (current > 1 ? ((current - 1) as SignUpStep) : current));
  }, []);

  const onSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      clearError();

      if (step < 3) {
        if (!validateStep(step)) return;
        setStep((current) =>
          current < 3 ? ((current + 1) as SignUpStep) : current,
        );
        return;
      }

      if (!validateStep(3)) return;

      try {
        await signup({
          userId: form.username.trim(),
          fullname: form.fullName.trim(),
          email: form.email.trim(),
          password: form.password,
          genderId: Number(form.genderId),
          districtId: Number(form.districtId),
          nationalId: form.nationalId.trim(),
          phone: formatPhoneWithPrefix(form.phone),
        });
        router.push(onSuccessRedirect);
      } catch {
        // Error surfaced via hook state.
      }
    },
    [
      clearError,
      form,
      onSuccessRedirect,
      router,
      signup,
      step,
      validateStep,
    ],
  );

  const displayError = stepError || error || lookupsError;
  const emailHint =
    form.email.length > 0 && !isEmail(form.email)
      ? "Enter a valid email address"
      : null;

  return {
    step,
    form,
    patchForm,
    onEmailChange,
    onUseEmailAsUsernameChange,
    onNext,
    onBack,
    onSubmit,
    genders,
    districts,
    lookupsLoading,
    isPending,
    isPasswordValid,
    displayError,
    emailHint,
  };
}
