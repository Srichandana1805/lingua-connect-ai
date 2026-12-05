import { Brain, Github, Twitter, Linkedin, Mail } from "lucide-react";

const TECH_STACK = ["React.js", "FastAPI", "Whisper", "IndicTrans2", "LangChain", "GPT-4", "PostgreSQL", "Redis", "ChromaDB", "Twilio"];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl lingua-gradient flex items-center justify-center">
                <Brain size={18} className="text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground">LinguaConnect AI</p>
                <p className="text-xs text-muted-foreground">Multilingual & Regional AI Solutions</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-sm">
              Breaking language barriers with AI-powered real-time translation, speech recognition,
              and intelligent multilingual conversation management.
            </p>
            <div className="flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-lg bg-muted text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors flex items-center justify-center"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-sm font-semibold text-foreground mb-3">Languages</p>
            <div className="space-y-2">
              {["Telugu", "Hindi", "English", "Tamil", "Kannada", "Malayalam"].map((lang) => (
                <p key={lang} className="text-sm text-muted-foreground">{lang}</p>
              ))}
            </div>
          </div>
        </div>

       

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © 2026 LinguaConnect AI — Multilingual & Regional AI Solutions
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer">Privacy Policy</span>
            <span className="hover:text-foreground cursor-pointer">Terms of Service</span>
            <span className="hover:text-foreground cursor-pointer">API Docs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
