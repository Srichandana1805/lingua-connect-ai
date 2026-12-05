import { ArrowDown, Cpu, Brain, MessageSquare, Mic, Languages, Database, Zap } from "lucide-react";

const ARCH_NODES = [
  {
    id: "user",
    label: "User Input",
    icon: <Mic size={20} />,
    tech: "Web / Mobile / Telephony",
    color: "#6366f1",
    bg: "from-indigo-500/20 to-indigo-600/10",
  },
  {
    id: "speech",
    label: "Speech Recognition",
    icon: <Cpu size={20} />,
    tech: "OpenAI Whisper",
    color: "#8b5cf6",
    bg: "from-violet-500/20 to-violet-600/10",
  },
  {
    id: "detect",
    label: "Language Detection",
    icon: <Zap size={20} />,
    tech: "FastText / LangDetect",
    color: "#06b6d4",
    bg: "from-cyan-500/20 to-cyan-600/10",
  },
  {
    id: "translate",
    label: "Translation Engine",
    icon: <Languages size={20} />,
    tech: "IndicTrans2",
    color: "#10b981",
    bg: "from-emerald-500/20 to-emerald-600/10",
  },
  {
    id: "nlp",
    label: "NLP Processing",
    icon: <Brain size={20} />,
    tech: "LangChain + spaCy",
    color: "#f59e0b",
    bg: "from-amber-500/20 to-amber-600/10",
  },
  {
    id: "conv",
    label: "Conversation Mgmt",
    icon: <MessageSquare size={20} />,
    tech: "Redis + ChromaDB",
    color: "#f97316",
    bg: "from-orange-500/20 to-orange-600/10",
  },
  {
    id: "llm",
    label: "AI / LLM Engine",
    icon: <Brain size={20} />,
    tech: "GPT-4 / Llama 3",
    color: "#ec4899",
    bg: "from-pink-500/20 to-pink-600/10",
  },
  {
    id: "response",
    label: "Response Generation",
    icon: <Cpu size={20} />,
    tech: "FastAPI + Streaming",
    color: "#6366f1",
    bg: "from-indigo-500/20 to-indigo-600/10",
  },
  {
    id: "tts",
    label: "Text-to-Speech",
    icon: <Mic size={20} />,
    tech: "Azure TTS / Coqui TTS",
    color: "#8b5cf6",
    bg: "from-violet-500/20 to-violet-600/10",
  },
  {
    id: "output",
    label: "Voice & Text Output",
    icon: <Database size={20} />,
    tech: "WebSocket / Twilio",
    color: "#06b6d4",
    bg: "from-cyan-500/20 to-cyan-600/10",
  },
];

const TECH_STACK = [
  { category: "Frontend", items: ["React.js", "Tailwind CSS", "WebSocket"] },
  { category: "Backend", items: ["FastAPI", "Python 3.11", "LangChain"] },
  { category: "AI/ML", items: ["Whisper", "GPT-4", "Llama 3", "IndicTrans2"] },
  { category: "Database", items: ["PostgreSQL", "Redis", "ChromaDB"] },
  { category: "Telephony", items: ["Twilio", "WebRTC", "SIP"] },
  { category: "DevOps", items: ["Docker", "K8s", "AWS"] },
];

export function ArchitectureSection() {
  return null;
}
