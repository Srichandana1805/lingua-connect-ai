import { useState } from "react";
import {
  Brain, Moon, Sun, Menu, X, MessageSquare, Languages, Phone,
  History, Settings, Home
} from "lucide-react";

type Page = "home" | "assistant" | "translation" | "telephony" | "history" | "settings";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const navLinks: { label: string; page: Page; icon: React.ReactNode }[] = [
  { label: "Home", page: "home", icon: <Home size={16} /> },
  { label: "AI Assistant", page: "assistant", icon: <MessageSquare size={16} /> },
  { label: "Translation", page: "translation", icon: <Languages size={16} /> },
  { label: "Telephony", page: "telephony", icon: <Phone size={16} /> },
  { label: "History", page: "history", icon: <History size={16} /> },
  { label: "Settings", page: "settings", icon: <Settings size={16} /> },
];

export function Navbar({ currentPage, onNavigate, darkMode, onToggleDark }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 navbar-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl lingua-gradient flex items-center justify-center shadow-lg">
              <Brain size={20} className="text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-foreground tracking-tight text-base">LinguaConnect</span>
              <span className="text-xs text-primary font-medium">AI Platform</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, page, icon }) => (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  currentPage === page
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleDark}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="hidden md:flex items-center gap-2 px-4 py-2 lingua-gradient text-white rounded-lg text-sm font-medium shadow-md hover:opacity-90 transition-opacity"
              onClick={() => onNavigate("assistant")}
            >
              <MessageSquare size={15} />
              Start AI
            </button>
            <button
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 py-3 flex flex-col gap-1">
          {navLinks.map(({ label, page, icon }) => (
            <button
              key={page}
              onClick={() => { onNavigate(page); setMobileOpen(false); }}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-all ${
                currentPage === page
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
