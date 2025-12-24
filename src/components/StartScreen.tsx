import { useState, useEffect } from "react";
import profileAvatar from "@/assets/profile-avatar.jpg";

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen = ({ onStart }: StartScreenProps) => {
  const [showPress, setShowPress] = useState(true);
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowPress((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const coinInterval = setInterval(() => {
      setCoins((prev) => (prev < 99 ? prev + 1 : 99));
    }, 50);
    return () => clearInterval(coinInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background grid-bg overflow-hidden">
      {/* Scanlines overlay */}
      <div className="absolute inset-0 scanlines pointer-events-none" />
      
      {/* Animated background grid lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              animation: `slide-in-left ${2 + i * 0.5}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* Top HUD */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center font-arcade text-xs">
        <div className="text-neon-yellow">
          CREDIT <span className="ml-2">{coins.toString().padStart(2, "0")}</span>
        </div>
        <div className="text-neon-cyan">HIGH SCORE: 999999</div>
        <div className="text-neon-pink">1UP</div>
      </div>

      {/* Main Content */}
      <div className="relative flex flex-col items-center gap-8 px-4">
        {/* Title */}
        <div className="text-center">
          <h1 className="font-arcade text-4xl md:text-6xl text-neon-cyan mb-4 glitch-text">
            K. PRAVEEN
          </h1>
          <h2 className="font-arcade text-2xl md:text-4xl text-neon-pink">
            KUMAR
          </h2>
        </div>

        {/* Character Avatar */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-full blur-xl opacity-50 animate-pulse" />
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-neon-cyan pulse-glow">
            <img
              src={profileAvatar}
              alt="K. Praveen Kumar"
              className="w-full h-full object-cover"
            />
            {/* Pixelated overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 font-arcade text-xs text-neon-green bg-background/90 px-3 py-1 border border-neon-green">
            LVL 99
          </div>
        </div>

        {/* Role */}
        <div className="text-center">
          <p className="font-cyber text-xl md:text-2xl text-neon-purple tracking-wider">
            MACHINE LEARNING ENGINEER
          </p>
          <p className="font-tech text-lg text-muted-foreground mt-2">
            Deep Learning • Blockchain • AI Systems
          </p>
        </div>

        {/* Press Start */}
        <button
          onClick={onStart}
          className={`font-arcade text-lg md:text-xl text-neon-yellow mt-8 transition-opacity duration-200 hover:scale-110 transform ${
            showPress ? "opacity-100" : "opacity-30"
          }`}
        >
          ▶ PRESS START ◀
        </button>

        {/* Controls hint */}
        <div className="font-tech text-sm text-muted-foreground mt-4">
          <span className="text-neon-cyan">↑↓</span> SCROLL TO NAVIGATE
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="font-arcade text-[8px] text-muted-foreground text-center">
          © 2025 PRAVEEN KUMAR PRODUCTIONS
          <br />
          ALL RIGHTS RESERVED
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
