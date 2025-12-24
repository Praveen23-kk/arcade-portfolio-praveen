import { useEffect, useState } from "react";
import profileAvatar from "@/assets/profile-avatar.jpg";
import { MapPin, Zap, Brain, Cloud, Server } from "lucide-react";

interface Stat {
  name: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

const PlayerCard = () => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const stats: Stat[] = [
    { name: "ML", value: 95, color: "bg-neon-cyan", icon: <Brain className="w-4 h-4" /> },
    { name: "DL", value: 90, color: "bg-neon-pink", icon: <Zap className="w-4 h-4" /> },
    { name: "CLOUD", value: 85, color: "bg-neon-purple", icon: <Cloud className="w-4 h-4" /> },
    { name: "BACKEND", value: 80, color: "bg-neon-green", icon: <Server className="w-4 h-4" /> },
  ];

  return (
    <section id="player-card" className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl w-full">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-cyan mb-4">
            PLAYER CARD
          </h2>
          <div className="section-line" />
        </div>

        <div className="arcade-card p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Avatar & Info */}
            <div className="flex flex-col items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-neon-cyan to-neon-pink rounded-lg blur opacity-50" />
                <div className="relative w-40 h-40 rounded-lg overflow-hidden border-2 border-neon-cyan">
                  <img
                    src={profileAvatar}
                    alt="K. Praveen Kumar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-3 -right-3 font-arcade text-xs bg-neon-yellow text-background px-2 py-1">
                  RARE
                </div>
              </div>

              {/* Player Info */}
              <div className="text-center md:text-left">
                <h3 className="font-cyber text-2xl text-foreground mb-2">
                  K. PRAVEEN KUMAR
                </h3>
                <p className="font-cyber text-lg text-neon-purple mb-3">
                  ML ENGINEER & DL SPECIALIST
                </p>
                <div className="flex items-center gap-2 text-muted-foreground justify-center md:justify-start">
                  <MapPin className="w-4 h-4 text-neon-pink" />
                  <span className="font-tech">Port Blair, Andaman Islands</span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {["B.Tech AI'27", "PW Ambassador", "GDG Volunteer"].map((badge) => (
                  <span
                    key={badge}
                    className="font-tech text-sm px-3 py-1 border border-neon-cyan/50 text-neon-cyan bg-neon-cyan/10"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Stats */}
            <div className="flex flex-col justify-center gap-6">
              <h4 className="font-arcade text-sm text-neon-yellow text-center md:text-left">
                POWER STATS
              </h4>
              
              {stats.map((stat, index) => (
                <div key={stat.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-neon-cyan">{stat.icon}</span>
                      <span className="font-cyber text-sm text-foreground">
                        {stat.name}
                      </span>
                    </div>
                    <span className="font-arcade text-xs text-neon-yellow">
                      {stat.value}/100
                    </span>
                  </div>
                  <div className="stat-bar">
                    <div
                      className={`stat-bar-fill ${stat.color}`}
                      style={{
                        width: animated ? `${stat.value}%` : "0%",
                        transitionDelay: `${index * 150}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* Special Abilities */}
              <div className="mt-4 pt-4 border-t border-border">
                <h5 className="font-arcade text-xs text-neon-pink mb-3">
                  SPECIAL ABILITIES
                </h5>
                <div className="grid grid-cols-2 gap-2 text-sm font-tech">
                  <span className="text-muted-foreground">• Neural Networks</span>
                  <span className="text-muted-foreground">• Computer Vision</span>
                  <span className="text-muted-foreground">• NLP</span>
                  <span className="text-muted-foreground">• Blockchain</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlayerCard;
