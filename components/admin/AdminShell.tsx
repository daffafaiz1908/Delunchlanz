"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Palette,
  Users,
} from "lucide-react";
import { logout } from "@/lib/actions/admin/auth";

const NAV_SECTIONS: {
  label: string;
  items: { href: string; label: string; icon: typeof LayoutDashboard }[];
}[] = [
  {
    label: "",
    items: [{ href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Modul 1 — Event & Venue",
    items: [{ href: "/admin/events", label: "Events & Venue", icon: CalendarDays }],
  },
  {
    label: "Modul 2 — Data Pelanggan",
    items: [{ href: "/admin/registrations", label: "Registrations", icon: Users }],
  },
  {
    label: "Modul 3 — Konten Website",
    items: [{ href: "/admin/site", label: "Landing Page", icon: Palette }],
  },
];

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
        active ? "bg-brand text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </Link>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  const links = NAV_SECTIONS.flatMap((s) => s.items);

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden md:flex w-64 shrink-0 flex-col border-r border-white/10 bg-black/40 print:hidden">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-white/10">
          <span className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-white" />
          </span>
          <div className="leading-tight">
            <p className="font-bold">Delunchlanz Admin</p>
            <p className="text-xs text-gray-500">Command Center</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label || "main"}>
              {section.label && (
                <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-gray-600">
                  {section.label}
                </p>
              )}
              <div className="space-y-1">
                {section.items.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    icon={item.icon}
                    active={isActive(item.href)}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Site
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10 print:hidden">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-white" />
            </span>
            <span className="font-bold">Delunchlanz Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" target="_blank" className="text-gray-400 hover:text-white p-2">
              <ExternalLink className="w-4 h-4" />
            </Link>
            <form action={logout}>
              <button type="submit" className="text-gray-400 hover:text-white p-2">
                <LogOut className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        <nav className="flex items-center gap-1 px-3 pb-2 overflow-x-auto">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                isActive(item.href) ? "bg-brand text-white" : "text-gray-400"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <main className="px-4 sm:px-6 lg:px-8 py-8 md:ml-64 md:py-10">{children}</main>
    </div>
  );
}