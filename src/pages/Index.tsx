import { useState, useEffect } from "react";
import StartScreen from "@/components/StartScreen";
import Navigation from "@/components/Navigation";
import PlayerCard from "@/components/PlayerCard";
import SkillArcade from "@/components/SkillArcade";
import QuestMode from "@/components/QuestMode";
import LoreMode from "@/components/LoreMode";
import Achievements from "@/components/Achievements";
import TrainingAcademy from "@/components/TrainingAcademy";
import MultiplayerConnect from "@/components/MultiplayerConnect";

const Index = () => {
  const [showStartScreen, setShowStartScreen] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Add page meta for SEO
    document.title = "K. Praveen Kumar | ML Engineer Portfolio";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "K. Praveen Kumar - Machine Learning Engineer specializing in Deep Learning, AI Systems, and Blockchain. B.Tech AI student at Marwadi University."
      );
    }
  }, []);

  const handleStart = () => {
    setShowStartScreen(false);
    setTimeout(() => setIsLoaded(true), 100);
  };

  if (showStartScreen) {
    return <StartScreen onStart={handleStart} />;
  }

  return (
    <div className="min-h-screen bg-background grid-bg relative">
      {/* Scanlines overlay */}
      <div className="fixed inset-0 scanlines pointer-events-none z-50" />
      
      <Navigation />
      
      <main className={`transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
        <PlayerCard />
        <SkillArcade />
        <QuestMode />
        <LoreMode />
        <Achievements />
        <TrainingAcademy />
        <MultiplayerConnect />
      </main>
    </div>
  );
};

export default Index;
