import type { Metadata } from "next";
import { GoogleCallbackHandler } from "@/core/auth/google";

export const metadata: Metadata = {
  title: "Signing in",
};

export default function AuthCallbackPage() {
  return <GoogleCallbackHandler />;
}
