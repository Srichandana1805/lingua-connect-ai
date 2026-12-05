/* MARKER-MAKE-KIT-INVOKED */
import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ChatAssistant } from "./components/ChatAssistant";
import { TranslationModule } from "./components/TranslationModule";
import { TelephonyModule } from "./components/TelephonyModule";
import { ArchitectureSection } from "./components/ArchitectureSection";
import { AnalyticsDashboard } from "./components/AnalyticsDashboard";
import { SettingsPage } from "./components/SettingsPage";
import { ConversationHistory } from "./components/ConversationHistory";
import { Footer } from "./components/Footer";

type Page = "home" | "assistant" | "translation" | "telephony" | "history" | "settings";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const navigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate as (page: Page) => void}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
      />

      {currentPage === "home" && (
        <>
          <HeroSection onNavigate={navigate as (page: "assistant" | "translation" | "home") => void} />
          <AnalyticsDashboard />
          <ArchitectureSection />
          <Footer />
        </>
      )}

      {currentPage === "assistant" && <ChatAssistant />}
      {currentPage === "translation" && <TranslationModule />}
      {currentPage === "telephony" && <TelephonyModule />}
      {currentPage === "history" && <ConversationHistory />}
      {currentPage === "settings" && <SettingsPage />}
    </div>
  );
}
