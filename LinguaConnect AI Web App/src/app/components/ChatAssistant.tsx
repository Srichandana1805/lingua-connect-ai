import { useState, useRef, useEffect } from "react";
import {
  Send, Mic, MicOff, Trash2, Volume2, Languages, Copy, Bookmark,
  Plus, MessageSquare, Clock, Globe, Phone, History, Bot, User
} from "lucide-react";

type Language = "Telugu" | "Hindi" | "English" | "Tamil" | "Kannada" | "Malayalam";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  language?: Language;
}

const LANGUAGES: Language[] = ["Telugu", "Hindi", "English", "Tamil", "Kannada", "Malayalam"];

const SAMPLE_RESPONSES: Record<Language, string[]> = {
  Telugu: [
    "నమస్కారం! నేను LinguaConnect AI. మీకు ఏ విధంగా సహాయం చేయగలను? Telugu లో మాట్లాడటం చాలా సంతోషంగా ఉంది!",
    "మీ అభ్యర్థన అర్థమైంది. వెంటనే సమాధానం ఇస్తాను. ఈ భాషలో మేము పూర్తి సపోర్ట్ అందిస్తున్నాము.",
  ],
  Hindi: [
    "नमस्ते! मैं LinguaConnect AI हूँ। मैं आपकी हिंदी में सहायता करने के लिए यहाँ हूँ।",
    "आपका प्रश्न समझ आया। हमारी AI प्रणाली क्षेत्रीय भाषाओं को पूरी तरह समझती है।",
  ],
  English: [
    "Hello! I'm LinguaConnect AI, your multilingual assistant. I can understand and respond in Telugu, Hindi, Tamil, Kannada, and Malayalam.",
    "I've processed your request. Our AI system uses Whisper for speech recognition and IndicTrans2 for translation across Indian languages.",
  ],
  Tamil: [
    "வணக்கம்! நான் LinguaConnect AI. உங்களுக்கு தமிழில் உதவ மகிழ்ச்சியாக இருக்கிறேன்!",
    "உங்கள் கோரிக்கை புரிந்தது. எங்கள் AI அமைப்பு பல மொழிகளை ஆதரிக்கிறது.",
  ],
  Kannada: [
    "ನಮಸ್ಕಾರ! ನಾನು LinguaConnect AI. ಕನ್ನಡದಲ್ಲಿ ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧವಾಗಿದ್ದೇನೆ!",
    "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಅರ್ಥವಾಯಿತು. ನಮ್ಮ AI ವ್ಯವಸ್ಥೆ ಭಾರತೀಯ ಭಾಷೆಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.",
  ],
  Malayalam: [
    "നമസ്കാരം! ഞാൻ LinguaConnect AI ആണ്. മലയാളത്തിൽ നിങ്ങളെ സഹായിക്കാൻ ഞാൻ ഇവിടെ ഉണ്ട്!",
    "നിങ്ങളുടെ അഭ്യർത്ഥന മനസ്സിലായി. ഞങ്ങളുടെ AI സിസ്റ്റം ഇന്ത്യൻ ഭാഷകളെ പൂർണ്ണമായി പിന്തുണയ്ക്കുന്നു.",
  ],
};

const SIDEBAR_ITEMS = [
  { icon: <Plus size={16} />, label: "New Chat", action: "new" },
  { icon: <Bookmark size={16} />, label: "Saved Conversations", action: "saved" },
  { icon: <Clock size={16} />, label: "Recent History", action: "history" },
  { icon: <Globe size={16} />, label: "Languages", action: "languages" },
  { icon: <Languages size={16} />, label: "Translation Center", action: "translation" },
  { icon: <Phone size={16} />, label: "Telephony Demo", action: "telephony" },
];

const RECENT_CHATS = [
  { title: "Telugu customer support flow", time: "2 hrs ago" },
  { title: "Hindi document translation", time: "Yesterday" },
  { title: "Tamil IVR configuration", time: "2 days ago" },
  { title: "Multilingual FAQ system", time: "3 days ago" },
];

export function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm LinguaConnect AI. I can assist you in Telugu, Hindi, Tamil, Kannada, Malayalam, or English. Select your preferred language and start chatting!",
      timestamp: new Date(),
      language: "English",
    },
  ]);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLang, setSelectedLang] = useState<Language>("English");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const responses = SAMPLE_RESPONSES[selectedLang];
      const reply = responses[Math.floor(Math.random() * responses.length)];
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
        language: selectedLang,
      };
      setMessages((m) => [...m, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const copyMessage = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([{
      id: "1",
      role: "assistant",
      content: "Chat cleared. How can I help you?",
      timestamp: new Date(),
      language: selectedLang,
    }]);
  };

  return (
    <div className="flex h-screen pt-16 bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-card border-r border-border flex-shrink-0">
        <div className="p-4 border-b border-border">
          <button
            onClick={clearChat}
            className="w-full flex items-center justify-center gap-2 py-2.5 lingua-gradient text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={16} />
            New Chat
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider px-2 mb-2">Navigation</p>
          <div className="space-y-0.5">
            {SIDEBAR_ITEMS.slice(1).map((item) => (
              <button
                key={item.action}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <span className="text-primary">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider px-2 mt-5 mb-2">Recent Chats</p>
          <div className="space-y-0.5">
            {RECENT_CHATS.map((chat) => (
              <button
                key={chat.title}
                className="w-full flex flex-col gap-0.5 px-3 py-2 rounded-lg text-left hover:bg-muted transition-colors"
              >
                <span className="text-sm text-foreground truncate">{chat.title}</span>
                <span className="text-xs text-muted-foreground">{chat.time}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Language Selection */}
        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-2 font-medium">Response Language</p>
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value as Language)}
            className="w-full px-3 py-2 rounded-lg bg-muted text-foreground text-sm border border-border focus:border-primary focus:outline-none"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground mt-2">AI responds in {selectedLang}</p>
        </div>
      </aside>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-5 py-3 bg-card border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl lingua-gradient flex items-center justify-center">
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">LinguaConnect AI</p>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Online · {selectedLang}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Mobile language select */}
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value as Language)}
              className="md:hidden px-2 py-1.5 rounded-lg bg-muted text-foreground text-xs border border-border"
            >
              {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
            <button
              onClick={clearChat}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
            >
              <Trash2 size={14} />
              Clear
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-xl lingua-gradient flex-shrink-0 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
              )}
              <div className={`max-w-lg group`}>
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-sm"
                      : "bg-card border border-border text-foreground rounded-tl-sm"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "assistant" && (
                  <div className="flex gap-1 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    {[
                      { icon: <Volume2 size={12} />, label: "Play" },
                      { icon: <Languages size={12} />, label: "Translate" },
                      { icon: <Copy size={12} />, label: copiedId === msg.id ? "Copied!" : "Copy" },
                      { icon: <Bookmark size={12} />, label: "Save" },
                    ].map((action) => (
                      <button
                        key={action.label}
                        onClick={() => action.label.includes("Copy") ? copyMessage(msg.id, msg.content) : undefined}
                        className="flex items-center gap-1 px-2 py-1 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        {action.icon}
                        {action.label}
                      </button>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-1 px-1">
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-xl bg-secondary flex-shrink-0 flex items-center justify-center">
                  <User size={16} className="text-secondary-foreground" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl lingua-gradient flex-shrink-0 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-card border border-border">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="px-4 py-4 bg-card border-t border-border">
          <div className="flex gap-2 items-end max-w-4xl mx-auto">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={`Message in ${selectedLang}... (Enter to send)`}
                rows={1}
                className="w-full px-4 py-3 pr-12 rounded-xl bg-muted text-foreground text-sm border border-border focus:border-primary focus:outline-none resize-none placeholder-muted-foreground transition-colors"
                style={{ minHeight: "48px", maxHeight: "120px" }}
              />
            </div>
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
                isRecording
                  ? "bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30"
                  : "bg-muted text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="w-11 h-11 rounded-xl lingua-gradient text-white flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-primary/25"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">
            LinguaConnect AI · Powered by Whisper + IndicTrans2 + GPT
          </p>
        </div>
      </div>
    </div>
  );
}
