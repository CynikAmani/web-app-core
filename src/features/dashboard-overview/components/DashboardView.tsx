"use client";

import Link from "next/link";
import { 
  PlusCircle, 
  CheckSquare, 
  Settings, 
  User, 
  Layers, 
  History 
} from "lucide-react";
import { ui } from "@/shared/config/uiClasses";

export function DashboardView() {
  const shortcuts = [
    {
      title: "New Note",
      desc: "Capture a quick thought",
      icon: PlusCircle,
      href: "/notes?action=new",
      color: "text-blue-500",
    },
    {
      title: "New Todo",
      desc: "Check off your list",
      icon: CheckSquare,
      href: "/todos?action=new",
      color: "text-emerald-500",
    },
    {
      title: "Settings",
      desc: "App preferences",
      icon: Settings,
      href: "/settings",
      color: "text-slate-500",
    },
    {
      title: "Account",
      desc: "Manage your profile",
      icon: User,
      href: "/account",
      color: "text-orange-500",
    },
  ];

  return (
    <div className={`${ui.layout.stack.lg} py-8`}>
      {/* Header Section */}
      <header className="px-4">
        <h1 className={ui.typography.heading.hero}>Welcome back</h1>
        <p className={ui.typography.text.secondary}>What would you like to do today?</p>
      </header>

      {/* Quick Actions Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {shortcuts.map((item) => (
          <Link 
            key={item.title} 
            href={item.href}
            className={`${ui.compose.card("md")} group hover:border-brand transition-all duration-200 border border-transparent flex flex-col gap-3`}
          >
            <div className={`p-3 rounded-lg bg-accent w-fit group-hover:bg-brand/10 transition-colors`}>
              <item.icon size={24} className={item.color} />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="text-xs text-foreground/60">{item.desc}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Secondary Section (e.g., Recent Activity) */}
      <section className="px-4 mt-8">
        <div className="flex items-center gap-2 mb-4">
          <History size={20} className={ui.typography.text.brand} />
          <h2 className={ui.typography.heading.md}>Recent Workspace</h2>
        </div>
        <div className={`${ui.compose.card("md")} flex items-center justify-center py-20 border-dashed border-2 bg-transparent`}>
          <p className={ui.typography.text.secondary}>Your recent notes and tasks will appear here.</p>
        </div>
      </section>
    </div>
  );
}