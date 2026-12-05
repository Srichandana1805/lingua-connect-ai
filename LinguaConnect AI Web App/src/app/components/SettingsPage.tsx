import { useState } from "react";
import { User, Bell, Sliders, Globe, Volume2, Mic, Shield, Save } from "lucide-react";

export function SettingsPage() {
  const [prefLang, setPrefLang] = useState("Telugu");
  const [voiceType, setVoiceType] = useState("Female");
  const [voiceSpeed, setVoiceSpeed] = useState(1.0);
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [saveHistory, setSaveHistory] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${value ? "bg-primary" : "bg-muted"}`}
    >
      <span
        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          value ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h2 className="section-heading text-foreground mb-2">Settings</h2>
          <p className="text-muted-foreground">Customize your LinguaConnect AI experience</p>
        </div>

        <div className="space-y-6">
          {/* Language Settings */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
              <Globe size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground">Language Preferences</h3>
            </div>
            <div className="px-6 py-5 space-y-5">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Preferred Language</label>
                <select
                  value={prefLang}
                  onChange={(e) => setPrefLang(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted text-foreground text-sm border border-border focus:border-primary focus:outline-none"
                >
                  {["Telugu", "Hindi", "English", "Tamil", "Kannada", "Malayalam"].map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
                <p className="text-xs text-muted-foreground mt-1.5">AI responses will default to this language</p>
              </div>
              <div className="flex items-center justify-between py-1">
                <div>
                  <p className="text-sm font-medium text-foreground">Auto Translation</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Automatically translate incoming messages</p>
                </div>
                <Toggle value={autoTranslate} onChange={setAutoTranslate} />
              </div>
            </div>
          </div>

          {/* Voice Settings */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
              <Volume2 size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground">Voice Settings</h3>
            </div>
            <div className="px-6 py-5 space-y-5">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Voice Type</label>
                <div className="flex gap-3">
                  {["Female", "Male", "Neutral"].map((v) => (
                    <button
                      key={v}
                      onClick={() => setVoiceType(v)}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                        voiceType === v
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-foreground hover:border-primary/40"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-foreground">Voice Speed</label>
                  <span className="text-sm text-primary font-medium">{voiceSpeed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  value={voiceSpeed}
                  onChange={(e) => setVoiceSpeed(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none bg-muted accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>0.5x (Slow)</span>
                  <span>1.0x (Normal)</span>
                  <span>2.0x (Fast)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
              <Bell size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground">Notifications & Privacy</h3>
            </div>
            <div className="px-6 py-5 space-y-4">
              {[
                { label: "Push Notifications", desc: "Receive alerts for new messages", value: notifications, onChange: setNotifications },
                { label: "Save Conversation History", desc: "Store chats for future reference", value: saveHistory, onChange: setSaveHistory },
              ].map(({ label, desc, value, onChange }) => (
                <div key={label} className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-sm font-medium text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                  </div>
                  <Toggle value={value} onChange={onChange} />
                </div>
              ))}
            </div>
          </div>

          {/* System Info */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
              <Shield size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground">System Information</h3>
            </div>
            <div className="px-6 py-5">
              <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-sm">
                {[
                  ["Version", "v2.4.1"],
                  ["ASR Engine", "Whisper Large-v3"],
                  ["Translation", "IndicTrans2"],
                  ["LLM", "GPT-4 Turbo"],
                  ["Framework", "FastAPI + React"],
                  ["Uptime", "99.97%"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="text-foreground font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className={`w-full py-3 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
              saved
                ? "bg-green-500 text-white"
                : "lingua-gradient text-white hover:opacity-90 shadow-lg shadow-primary/25"
            }`}
          >
            <Save size={16} />
            {saved ? "Settings Saved!" : "Save Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
