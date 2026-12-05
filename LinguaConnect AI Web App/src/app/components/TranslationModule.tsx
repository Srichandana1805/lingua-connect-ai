import { useState } from "react";
import { ArrowLeftRight, Volume2, Mic, Copy, Clock, ChevronDown } from "lucide-react";

type Language = "Telugu" | "Hindi" | "English" | "Tamil" | "Kannada" | "Malayalam";

const LANGUAGES: Language[] = ["Telugu", "Hindi", "English", "Tamil", "Kannada", "Malayalam"];

interface TranslationEntry {
  id: string;
  source: Language;
  target: Language;
  sourceText: string;
  targetText: string;
  time: string;
}

const MOCK_TRANSLATIONS: Record<string, string> = {
  "Hello how are you|English|Telugu": "హలో మీరు ఎలా ఉన్నారు?",
  "Hello how are you|English|Hindi": "नमस्ते आप कैसे हैं?",
  "Hello how are you|English|Tamil": "வணக்கம் நீங்கள் எப்படி இருக்கிறீர்கள்?",
  "Hello how are you|English|Kannada": "ಹಲೋ ನೀವು ಹೇಗಿದ್ದೀರಿ?",
  "Hello how are you|English|Malayalam": "ഹലോ, നിങ്ങൾ എങ്ങനെ ഉണ്ട്?",
  "Thank you|English|Telugu": "ధన్యవాదాలు",
  "Thank you|English|Hindi": "धन्यवाद",
  "Thank you|English|Tamil": "நன்றி",
  "Thank you|English|Kannada": "ಧನ್ಯವಾದಗಳು",
  "Thank you|English|Malayalam": "നന്ദി",
};

const HISTORY: TranslationEntry[] = [
  { id: "1", source: "English", target: "Telugu", sourceText: "Good morning, how can I help you?", targetText: "శుభోదయం, నేను మీకు ఎలా సహాయం చేయగలను?", time: "10:30 AM" },
  { id: "2", source: "Hindi", target: "English", sourceText: "कृपया मुझे बताएं", targetText: "Please let me know", time: "11:15 AM" },
  { id: "3", source: "Tamil", target: "English", sourceText: "உங்களுக்கு நன்றி", targetText: "Thank you very much", time: "12:00 PM" },
  { id: "4", source: "English", target: "Kannada", sourceText: "Your appointment is confirmed", targetText: "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ", time: "2:30 PM" },
];

export function TranslationModule() {
  const [sourceLang, setSourceLang] = useState<Language>("English");
  const [targetLang, setTargetLang] = useState<Language>("Telugu");
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const translate = () => {
    if (!sourceText.trim()) return;
    setIsTranslating(true);
    setTimeout(() => {
      const key = `${sourceText}|${sourceLang}|${targetLang}`;
      const result = MOCK_TRANSLATIONS[key] ||
        `[${targetLang} translation of: "${sourceText}"] — Powered by IndicTrans2`;
      setTranslatedText(result);
      setIsTranslating(false);
    }, 800);
  };

  const copyTranslation = () => {
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <h2 className="section-heading text-foreground mb-2">Real-Time Translation</h2>
          <p className="text-muted-foreground">Powered by IndicTrans2 — supports 6 regional Indian languages with high accuracy</p>
        </div>

        {/* Main Translation Card */}
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-4 items-start mb-8">
          {/* Source */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="relative">
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value as Language)}
                  className="appearance-none bg-transparent text-foreground font-medium text-sm pr-6 focus:outline-none cursor-pointer"
                >
                  {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
              <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <Mic size={14} />
                Voice Input
              </button>
            </div>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter text to translate..."
              className="w-full p-4 bg-transparent text-foreground text-sm leading-relaxed resize-none focus:outline-none placeholder-muted-foreground"
              rows={8}
            />
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <span className="text-xs text-muted-foreground">{sourceText.length} characters</span>
              <button
                onClick={translate}
                disabled={!sourceText.trim() || isTranslating}
                className="flex items-center gap-2 px-5 py-2 lingua-gradient text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isTranslating ? (
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </span>
                ) : "Translate"}
              </button>
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex lg:flex-col items-center justify-center py-2">
            <button
              onClick={swapLanguages}
              className="w-10 h-10 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-200 flex items-center justify-center group"
            >
              <ArrowLeftRight size={16} className="group-hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>

          {/* Target */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="relative">
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value as Language)}
                  className="appearance-none bg-transparent text-foreground font-medium text-sm pr-6 focus:outline-none cursor-pointer"
                >
                  {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Volume2 size={14} />
                  Play
                </button>
                <button
                  onClick={copyTranslation}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Copy size={14} />
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <div className="p-4 min-h-[192px]">
              {translatedText ? (
                <p className="text-foreground text-sm leading-relaxed">{translatedText}</p>
              ) : (
                <p className="text-muted-foreground text-sm italic">Translation will appear here...</p>
              )}
            </div>
            <div className="flex items-center px-4 py-3 border-t border-border">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                IndicTrans2 Engine · 98.5% accuracy
              </span>
            </div>
          </div>
        </div>

        {/* Translation History */}
        <div>
          <h3 className="text-foreground font-semibold mb-4 flex items-center gap-2">
            <Clock size={16} className="text-primary" />
            Translation History
          </h3>
          <div className="space-y-3">
            {HISTORY.map((entry) => (
              <div key={entry.id} className="glass-card rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-medium flex-shrink-0">
                  <span className="px-2 py-1 rounded-md bg-primary/10 text-primary">{entry.source}</span>
                  <ArrowLeftRight size={12} className="text-muted-foreground" />
                  <span className="px-2 py-1 rounded-md bg-accent/10 text-accent">{entry.target}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{entry.sourceText}</p>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">{entry.targetText}</p>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">{entry.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
