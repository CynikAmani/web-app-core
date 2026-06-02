"use client";

import Link from "next/link";
import { useTheme } from "@/core/theme/ThemeProvider";
import { Sun, Moon, StickyNote, Grid, Search, Sparkles } from "lucide-react";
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
        <div className="flex items-center gap-2">
          <StickyNote size={26} className="text-brand" />
          <span className="text-2xl font-bold tracking-tight">Keep</span>
          <span className={ui.compose.badge("brand")}>Beta</span>
        </div>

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

          <Link href="/auth" className={ui.compose.button("outline", "sm")}>
            Sign In
          </Link>
          <Link href="/auth" className={ui.compose.button("brand", "sm")}>
            Sign Up
          </Link>
        </div>
      </nav>

      <section
        className={`mx-auto mt-24 max-w-5xl px-6 text-center ${ui.layout.stack.lg}`}
      >
        <h1 className={ui.typography.heading.hero}>
          Capture ideas before they disappear
          <span className={`mt-2 block ${ui.typography.text.brand}`}>
            Think. Write. Keep.
          </span>
        </h1>

        <p className={`mx-auto mt-4 max-w-2xl ${ui.typography.text.secondary}`}>
          A modern note-taking workspace inspired by Google Keep. Instantly
          capture thoughts, organize ideas, and retrieve everything in seconds
          with a beautifully simple interface.
        </p>

        <div
          className={`mt-6 flex flex-col justify-center gap-4 sm:flex-row ${ui.layout.stack.md}`}
        >
          <Link href="/auth" className={ui.compose.button("brand", "lg")}>
            Get Started
          </Link>
          <Link href="/auth" className={ui.compose.button("outline", "lg")}>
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
          <Sparkles size={32} className="mx-auto text-brand" />
          <h3 className="mt-2 text-lg font-semibold">Instant Capture</h3>
          <p className={ui.typography.text.secondary}>
            Write down ideas the moment they appear. No delays, no distractions.
          </p>
        </div>

        <div
          className={`${ui.layout.stack.md} rounded-xl bg-card/70 p-6 shadow-md backdrop-blur-md`}
        >
          <Grid size={32} className="mx-auto text-brand" />
          <h3 className="mt-2 text-lg font-semibold">Organized Thinking</h3>
          <p className={ui.typography.text.secondary}>
            Categorize and structure your notes so everything stays easy to
            find.
          </p>
        </div>

        <div
          className={`${ui.layout.stack.md} rounded-xl bg-card/70 p-6 shadow-md backdrop-blur-md`}
        >
          <Search size={32} className="mx-auto text-brand" />
          <h3 className="mt-2 text-lg font-semibold">Fast Retrieval</h3>
          <p className={ui.typography.text.secondary}>
            Powerful search lets you find any note in seconds.
          </p>
        </div>
      </section>
    </main>
  );
}
