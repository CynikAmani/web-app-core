"use client";

import Link from "next/link";
import { useTheme } from "@/core/theme/ThemeProvider";
import { authHref } from "@/core/auth/config/auth.routes";
import { AuthBrandMark } from "@/core/auth/components/AuthBrandMark";
import { Sun, Moon, Shield, Clock, HandCoins } from "lucide-react";
import { ui } from "@/shared/config/uiClasses";

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main
      className={`${ui.typography.font.sans} min-h-screen bg-background text-foreground`}
    >
      <nav
        className={`flex items-center justify-between ${ui.layout.container.page} py-4`}
      >
        <Link href="/" className="transition-opacity hover:opacity-90">
          <AuthBrandMark />
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className={ui.compose.button(
              "outline",
              "sm",
              "flex items-center gap-2",
            )}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            <span className="text-sm">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>

          <Link href={authHref("signin")} className={ui.compose.button("outline", "sm")}>
            Sign In
          </Link>
          <Link href={authHref("signup")} className={ui.compose.button("brand", "sm")}>
            Sign Up
          </Link>
        </div>
      </nav>

      <section
        className={`mx-auto mt-24 max-w-5xl px-6 text-center ${ui.layout.stack.lg}`}
      >
        <h1 className={ui.typography.heading.hero}>
          More than just a money lender
          <span className={`mt-2 block ${ui.typography.text.brand}`}>
            Credit solutions built for you.
          </span>
        </h1>

        <p className={`mx-auto mt-4 max-w-2xl ${ui.typography.text.secondary}`}>
          Xander Creditors gives you a secure, modern workspace to manage
          applications, track your account, and access lending services with
          confidence.
        </p>

        <div
          className={`mt-6 flex flex-col justify-center gap-4 sm:flex-row ${ui.layout.stack.md}`}
        >
          <Link href={authHref("signup")} className={ui.compose.button("brand", "lg")}>
            Get Started
          </Link>
          <Link href={authHref("signin")} className={ui.compose.button("outline", "lg")}>
            Sign In
          </Link>
        </div>
      </section>

      <section
        id="features"
        className={`mt-32 ${ui.layout.container.page} grid gap-10 text-center md:grid-cols-3`}
      >
        <div
          className={`${ui.layout.stack.md} rounded-xl bg-card/70 p-6 shadow-md backdrop-blur-md`}
        >
          <Shield size={32} className="mx-auto text-brand" />
          <h3 className="mt-2 text-lg font-semibold">Secure Access</h3>
          <p className={ui.typography.text.secondary}>
            Your data and account activity are protected with enterprise-grade
            security from sign-in onward.
          </p>
        </div>

        <div
          className={`${ui.layout.stack.md} rounded-xl bg-card/70 p-6 shadow-md backdrop-blur-md`}
        >
          <Clock size={32} className="mx-auto text-brand" />
          <h3 className="mt-2 text-lg font-semibold">Streamlined Process</h3>
          <p className={ui.typography.text.secondary}>
            Apply, track progress, and manage your profile through a clear,
            step-by-step experience.
          </p>
        </div>

        <div
          className={`${ui.layout.stack.md} rounded-xl bg-card/70 p-6 shadow-md backdrop-blur-md`}
        >
          <HandCoins size={32} className="mx-auto text-brand" />
          <h3 className="mt-2 text-lg font-semibold">Trusted Lending</h3>
          <p className={ui.typography.text.secondary}>
            Transparent credit services designed to support your goals with
            professionalism and care.
          </p>
        </div>
      </section>
    </main>
  );
}
