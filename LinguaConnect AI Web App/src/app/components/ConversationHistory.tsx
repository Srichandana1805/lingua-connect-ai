import { useState } from "react";
import { Search, MessageSquare, Languages, Phone, Trash2, Star, Clock, Filter } from "lucide-react";

type ConvType = "chat" | "translation" | "call";

interface Conversation {
  id: string;
  title: string;
  preview: string;
  language: string;
  type: ConvType;
  date: string;
  duration?: string;
  starred: boolean;
  messages: number;
}

const CONVERSATIONS: Conversation[] = [
  { id: "1", title: "Customer onboarding - Telugu", preview: "నమస్కారం! మీ ఖాతాను ఎలా సెటప్ చేయాలో...", language: "Telugu", type: "chat", date: "Today, 3:45 PM", duration: "12 min", starred: true, messages: 18 },
  { id: "2", title: "Product description translation", preview: "This premium smartphone features...", language: "Hindi", type: "translation", date: "Today, 1:22 PM", duration: "5 min", starred: false, messages: 4 },
  { id: "3", title: "IVR call - Tamil support", preview: "வணக்கம்! உங்கள் பிரச்சனையை தெரிவிக்க...", language: "Tamil", type: "call", date: "Yesterday, 5:10 PM", duration: "8 min", starred: true, messages: 22 },
  { id: "4", title: "Hindi knowledge base query", preview: "हमारी वापसी नीति क्या है?", language: "Hindi", type: "chat", date: "Yesterday, 11:30 AM", duration: "6 min", starred: false, messages: 10 },
  { id: "5", title: "Kannada multilingual FAQ", preview: "ನಮ್ಮ ಉತ್ಪನ್ನಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ...", language: "Kannada", type: "chat", date: "Jun 13, 2026", duration: "9 min", starred: false, messages: 14 },
  { id: "6", title: "Malayalam document translation", preview: "This legal document outlines the terms...", language: "Malayalam", type: "translation", date: "Jun 12, 2026", duration: "3 min", starred: true, messages: 6 },
  { id: "7", title: "English to Telugu IVR demo", preview: "Welcome to the AI telephony demo...", language: "English/Telugu", type: "call", date: "Jun 11, 2026", duration: "15 min", starred: false, messages: 30 },
];

const TYPE_ICONS: Record<ConvType, React.ReactNode> = {
  chat: <MessageSquare size={14} />,
  translation: <Languages size={14} />,
  call: <Phone size={14} />,
};

const TYPE_COLORS: Record<ConvType, string> = {
  chat: "text-indigo-500 bg-indigo-500/10",
  translation: "text-violet-500 bg-violet-500/10",
  call: "text-cyan-500 bg-cyan-500/10",
};

export function ConversationHistory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | ConvType>("all");
  const [starred, setStarred] = useState<Set<string>>(new Set(CONVERSATIONS.filter(c => c.starred).map(c => c.id)));

  const filtered = CONVERSATIONS.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.preview.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || c.type === filter;
    return matchSearch && matchFilter;
  });

  const toggleStar = (id: string) => {
    setStarred(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h2 className="section-heading text-foreground mb-2">Conversation History</h2>
          <p className="text-muted-foreground">All your AI conversations, translations, and call transcripts</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card text-foreground text-sm border border-border focus:border-primary focus:outline-none placeholder-muted-foreground"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "chat", "translation", "call"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2.5 rounded-xl text-sm capitalize transition-all ${
                  filter === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation List */}
        <div className="space-y-3">
          {filtered.map((conv) => (
            <div key={conv.id} className="glass-card rounded-xl p-4 flex items-start gap-4 hover:border-primary/20 transition-all duration-200 cursor-pointer group">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${TYPE_COLORS[conv.type]}`}>
                {TYPE_ICONS[conv.type]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-foreground truncate">{conv.title}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${TYPE_COLORS[conv.type]}`}>
                    {conv.type}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate mb-2">{conv.preview}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock size={11} />{conv.date}</span>
                  <span>{conv.messages} messages</span>
                  {conv.duration && <span>{conv.duration}</span>}
                  <span className="px-1.5 py-0.5 rounded-md bg-muted">{conv.language}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); toggleStar(conv.id); }}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                    starred.has(conv.id)
                      ? "text-yellow-500 bg-yellow-500/10"
                      : "text-muted-foreground hover:text-yellow-500 hover:bg-yellow-500/10"
                  }`}
                >
                  <Star size={13} fill={starred.has(conv.id) ? "currentColor" : "none"} />
                </button>
                <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
              <p>No conversations found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
