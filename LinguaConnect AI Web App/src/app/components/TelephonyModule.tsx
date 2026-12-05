import { useState, useEffect, useRef } from "react";
import { Phone, PhoneOff, PhoneCall, Hash, Mic, Volume2, User } from "lucide-react";

type CallStatus = "ready" | "dialing" | "connected" | "ended";

interface TranscriptEntry {
  role: "user" | "ivr" | "ai";
  text: string;
  time: string;
}

const IVR_OPTIONS = [
  { key: "1", label: "English", flag: "🇬🇧" },
  { key: "2", label: "Telugu", flag: "🇮🇳" },
  { key: "3", label: "Hindi", flag: "🇮🇳" },
  { key: "4", label: "Tamil", flag: "🇮🇳" },
];

const MOCK_TRANSCRIPT: TranscriptEntry[] = [
  { role: "ivr", text: "Welcome to LinguaConnect AI Telephony. Press 1 for English, 2 for Telugu, 3 for Hindi, 4 for Tamil.", time: "00:02" },
  { role: "user", text: "2", time: "00:05" },
  { role: "ai", text: "LinguaConnect AI కి స్వాగతం! మీకు ఏ విధంగా సహాయం చేయగలను?", time: "00:07" },
  { role: "user", text: "నాకు నా ఖాతా సమాచారం కావాలి", time: "00:12" },
  { role: "ai", text: "మీ ఖాతా సమాచారం కోసం, దయచేసి మీ ఖాతా నంబర్ చెప్పండి.", time: "00:15" },
];

const AI_RESPONSES = [
  "Processing your request in the selected language...",
  "I've identified your query. Connecting to the relevant department.",
  "Your request has been logged. Expected resolution time: 2 minutes.",
  "Please hold while I retrieve your account information.",
  "Is there anything else I can help you with today?",
];

export function TelephonyModule() {
  const [callStatus, setCallStatus] = useState<CallStatus>("ready");
  const [phoneNumber, setPhoneNumber] = useState("+91 98765 43210");
  const [callDuration, setCallDuration] = useState(0);
  const [selectedIVR, setSelectedIVR] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [aiResponse, setAiResponse] = useState("");
  const [inputText, setInputText] = useState("");
  const transcriptRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (callStatus === "connected") {
      timerRef.current = setInterval(() => setCallDuration((d) => d + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (callStatus !== "connected") setCallDuration(0);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [callStatus]);

  useEffect(() => {
    transcriptRef.current?.scrollTo({ top: transcriptRef.current.scrollHeight, behavior: "smooth" });
  }, [transcript]);

  const formatDuration = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const startCall = () => {
    setCallStatus("dialing");
    setTranscript([]);
    setSelectedIVR(null);
    setAiResponse("");
    setTimeout(() => {
      setCallStatus("connected");
      setTranscript([{
        role: "ivr",
        text: "Welcome to LinguaConnect AI Telephony. Press 1 for English, 2 for Telugu, 3 for Hindi, 4 for Tamil.",
        time: "00:02",
      }]);
    }, 2000);
  };

  const endCall = () => {
    setCallStatus("ended");
    setTimeout(() => setCallStatus("ready"), 3000);
  };

  const pressIVR = (key: string) => {
    if (callStatus !== "connected") return;
    const option = IVR_OPTIONS.find((o) => o.key === key);
    if (!option) return;
    setSelectedIVR(key);
    const now = formatDuration(callDuration);
    setTranscript((t) => [
      ...t,
      { role: "user", text: `Pressed ${key}`, time: now },
      { role: "ai", text: `Connecting in ${option.label}... ${option.flag}`, time: now },
    ]);
  };

  const sendUserInput = () => {
    if (!inputText.trim() || callStatus !== "connected") return;
    const now = formatDuration(callDuration);
    const aiReply = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
    setTranscript((t) => [
      ...t,
      { role: "user", text: inputText, time: now },
    ]);
    setInputText("");
    setTimeout(() => {
      setTranscript((t) => [
        ...t,
        { role: "ai", text: aiReply, time: formatDuration(callDuration) },
      ]);
      setAiResponse(aiReply);
    }, 1000);
  };

  const loadDemo = () => {
    setTranscript(MOCK_TRANSCRIPT);
    setAiResponse("ఇది LinguaConnect AI ద్వారా స్వయంచాలకంగా రూపొందించబడిన ప్రతిస్పందన.");
  };

  const statusColors: Record<CallStatus, string> = {
    ready: "text-green-500",
    dialing: "text-yellow-500",
    connected: "text-blue-500",
    ended: "text-red-500",
  };

  const statusLabels: Record<CallStatus, string> = {
    ready: "Ready",
    dialing: "Dialing...",
    connected: `Connected · ${formatDuration(callDuration)}`,
    ended: "Call Ended",
  };

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h2 className="section-heading text-foreground mb-2">AI Telephony Assistant</h2>
          <p className="text-muted-foreground">Enterprise-grade call center with multilingual IVR and real-time AI responses</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Call Control Panel */}
          <div className="space-y-4">
            {/* Status Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-foreground">Call Status</span>
                <span className={`text-xs font-medium flex items-center gap-1.5 ${statusColors[callStatus]}`}>
                  <span className={`w-2 h-2 rounded-full bg-current ${callStatus === "connected" ? "animate-pulse" : ""}`} />
                  {statusLabels[callStatus]}
                </span>
              </div>

              {/* Phone number */}
              <div className="mb-4">
                <label className="text-xs text-muted-foreground block mb-1.5">Phone Number</label>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted border border-border">
                  <Phone size={15} className="text-muted-foreground flex-shrink-0" />
                  <input
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="flex-1 bg-transparent text-foreground text-sm focus:outline-none"
                    disabled={callStatus !== "ready"}
                  />
                </div>
              </div>

              {/* Call buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={startCall}
                  disabled={callStatus !== "ready"}
                  className="flex items-center justify-center gap-2 py-2.5 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <PhoneCall size={15} />
                  Start Call
                </button>
                <button
                  onClick={endCall}
                  disabled={callStatus !== "connected" && callStatus !== "dialing"}
                  className="flex items-center justify-center gap-2 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <PhoneOff size={15} />
                  End Call
                </button>
              </div>

              {callStatus === "dialing" && (
                <div className="mt-3 text-center">
                  <div className="flex justify-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-2 h-2 rounded-full bg-yellow-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Establishing connection...</p>
                </div>
              )}
            </div>

            {/* IVR Panel */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Hash size={15} className="text-primary" />
                <span className="text-sm font-medium text-foreground">IVR Simulation</span>
              </div>
              <div className="space-y-2">
                {IVR_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => pressIVR(opt.key)}
                    disabled={callStatus !== "connected"}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 border ${
                      selectedIVR === opt.key
                        ? "bg-primary/10 border-primary text-primary"
                        : "border-border text-foreground hover:bg-muted disabled:opacity-40"
                    } disabled:cursor-not-allowed`}
                  >
                    <span className="w-7 h-7 rounded-lg lingua-gradient flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {opt.key}
                    </span>
                    <span>{opt.flag} {opt.label}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={loadDemo}
                className="w-full mt-3 py-2 rounded-xl text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-dashed border-border"
              >
                Load Demo Transcript
              </button>
            </div>
          </div>

          {/* Live Transcript */}
          <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Mic size={15} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Live Transcript</span>
              </div>
              {callStatus === "connected" && (
                <span className="text-xs text-red-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  Live
                </span>
              )}
            </div>

            <div ref={transcriptRef} className="flex-1 overflow-y-auto p-4 space-y-3" style={{ minHeight: "250px", maxHeight: "320px" }}>
              {transcript.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center mt-8">Transcript will appear during the call...</p>
              ) : transcript.map((entry, i) => (
                <div key={i} className={`flex gap-2 ${entry.role === "user" ? "justify-end" : "justify-start"}`}>
                  {entry.role !== "user" && (
                    <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                      entry.role === "ivr" ? "bg-yellow-500" : "lingua-gradient"
                    }`}>
                      {entry.role === "ivr" ? <Hash size={12} className="text-white" /> : <Volume2 size={12} className="text-white" />}
                    </div>
                  )}
                  <div>
                    <div
                      className={`px-3 py-2 rounded-xl text-xs leading-relaxed max-w-xs ${
                        entry.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : entry.role === "ivr"
                          ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 rounded-tl-sm"
                          : "bg-card border border-border text-foreground rounded-tl-sm"
                      }`}
                    >
                      {entry.text}
                    </div>
                    <span className="text-xs text-muted-foreground mt-0.5 block">{entry.time}</span>
                  </div>
                  {entry.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
                      <User size={12} className="text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {callStatus === "connected" && (
              <div className="flex gap-2 px-4 py-3 border-t border-border">
                <input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendUserInput()}
                  placeholder="Type or speak..."
                  className="flex-1 px-3 py-2 rounded-xl bg-muted text-foreground text-xs border border-border focus:border-primary focus:outline-none placeholder-muted-foreground"
                />
                <button
                  onClick={sendUserInput}
                  className="px-3 py-2 lingua-gradient text-white rounded-xl text-xs font-medium hover:opacity-90"
                >
                  Send
                </button>
              </div>
            )}
          </div>

          {/* AI Voice Response */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Volume2 size={15} className="text-primary" />
                <span className="text-sm font-medium text-foreground">AI Voice Response</span>
              </div>

              <div className="min-h-[120px] p-4 rounded-xl bg-muted/50 border border-border">
                {aiResponse ? (
                  <p className="text-sm text-foreground leading-relaxed">{aiResponse}</p>
                ) : (
                  <p className="text-muted-foreground text-sm italic">AI response will be generated here in real-time...</p>
                )}
              </div>

              {aiResponse && (
                <button className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 border border-primary/30 text-primary rounded-xl text-sm hover:bg-primary/5 transition-colors">
                  <Volume2 size={15} />
                  Play Audio Response
                </button>
              )}
            </div>

            {/* Call Stats */}
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm font-medium text-foreground mb-4">Call Statistics</p>
              <div className="space-y-3">
                {[
                  { label: "Duration", value: callStatus === "connected" ? formatDuration(callDuration) : "—" },
                  { label: "Messages", value: String(transcript.length) },
                  { label: "Language", value: selectedIVR ? IVR_OPTIONS.find(o => o.key === selectedIVR)?.label || "—" : "Not Selected" },
                  { label: "Model", value: "Whisper + GPT-4" },
                  { label: "ASR Latency", value: callStatus === "connected" ? "142ms" : "—" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="text-foreground font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
