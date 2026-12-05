import { Play, Mic, Layout, Globe, Zap, ChevronRight } from "lucide-react";

const LANGUAGES = [
  { code: "te", label: "Telugu", color: "#f59e0b" },
  { code: "hi", label: "Hindi", color: "#10b981" },
  { code: "en", label: "English", color: "#6366f1" },
  { code: "ta", label: "Tamil", color: "#ec4899" },
  { code: "kn", label: "Kannada", color: "#f97316" },
  { code: "ml", label: "Malayalam", color: "#06b6d4" },
];

const STATS = [
  { label: "Languages", value: "6+", icon: <Globe size={16} /> },
  { label: "Accuracy", value: "98.5%", icon: <Zap size={16} /> },
  { label: "Response", value: "<200ms", icon: <Play size={16} /> },
];

interface HeroSectionProps {
  onNavigate: (page: "assistant" | "translation" | "home") => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      {/* Background elements */}
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-orb-1 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-orb-2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium mb-6 border border-border">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              AI-Powered · Real-Time · Multilingual
            </div>

            <h1 className="hero-heading leading-tight mb-6 text-foreground">
              Breaking Language{" "}
              <span className="gradient-text">Barriers</span>{" "}
              with AI
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
              An intelligent multilingual voice assistant that understands regional languages,
              dialects, and provides real-time translation powered by Whisper, IndicTrans2, and GPT.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => onNavigate("assistant")}
                className="flex items-center gap-2 px-6 py-3 lingua-gradient text-white rounded-xl font-medium shadow-lg shadow-primary/25 hover:opacity-90 transition-all duration-200 hover:shadow-primary/40 hover:shadow-xl"
              >
                <Play size={16} />
                Start AI Assistant
              </button>
              <button
                onClick={() => onNavigate("assistant")}
                className="flex items-center gap-2 px-6 py-3 bg-card text-foreground rounded-xl font-medium border border-border hover:border-primary/40 hover:bg-secondary transition-all duration-200"
              >
                <Mic size={16} />
                Try Voice Demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className="text-primary">{s.icon}</span>
                  <div>
                    <div className="font-display font-semibold text-foreground">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Language Cards + Floating UI */}
          <div className="relative">
            {/* Main Glass Card */}
            <div className="glass-card rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-foreground">Supported Languages</span>
                <span className="text-xs text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Live
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.code}
                    className="flex items-center gap-2 p-3 rounded-xl bg-background/50 border border-border hover:border-primary/30 transition-colors cursor-pointer"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: lang.color }}
                    >
                      {lang.code.toUpperCase()}
                    </div>
                    <span className="text-sm text-foreground font-medium">{lang.label}</span>
                  </div>
                ))}
              </div>

              {/* Mini chat preview */}
              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full lingua-gradient flex-shrink-0 mt-0.5" />
                  <div className="bg-muted rounded-xl rounded-tl-sm px-3 py-2 text-xs text-foreground max-w-xs">
                    నమస్కారం! నేను మీకు ఏ విధంగా సహాయం చేయగలను?
                  </div>
                </div>
                <div className="flex gap-2 justify-end">
                  <div className="bg-primary rounded-xl rounded-tr-sm px-3 py-2 text-xs text-primary-foreground max-w-xs">
                    Hello! How can I help you today?
                  </div>
                  <div className="w-6 h-6 rounded-full bg-muted flex-shrink-0 mt-0.5 flex items-center justify-center text-xs">U</div>
                </div>
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full lingua-gradient flex-shrink-0 mt-0.5" />
                  <div className="bg-muted rounded-xl rounded-tl-sm px-3 py-2 text-xs text-foreground">
                    Translation: "Hello, how can I help you?" ✓
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 glass-card rounded-xl px-3 py-2 shadow-lg text-xs flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-foreground font-medium">Whisper ASR Active</span>
            </div>
            <div className="absolute -bottom-4 -left-4 glass-card rounded-xl px-3 py-2 shadow-lg text-xs flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-violet-400" />
              <span className="text-foreground font-medium">IndicTrans2 Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
