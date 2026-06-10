import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "sonner"
import "./globals.css"
import { ThemeProvider } from "@/core/theme/ThemeProvider"
import { AuthStoreHydrator } from "@/core/auth/components/AuthStoreHydrator"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "XanderCreditors",
  description: "Streamlining your debt management",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AuthStoreHydrator>{children}</AuthStoreHydrator>
        </ThemeProvider>
        <Toaster
          position="bottom-right"
          richColors
          closeButton
          expand={false}
          toastOptions={{
            className:
              "font-sans border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 shadow-xl rounded-xl px-4 py-3",
            descriptionClassName:
              "text-neutral-500 dark:text-neutral-400 text-xs mt-1",
            classNames: {
              actionButton:
                "bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-950 font-medium rounded-lg text-xs px-3 py-1.5 transition-colors hover:opacity-90",
              cancelButton:
                "bg-transparent text-neutral-600 dark:text-neutral-400 font-medium rounded-lg text-xs px-3 py-1.5 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900",
            },
          }}
        />
      </body>
    </html>
  )
}