import { Award, Shield, GraduationCap, Star, Trophy, Medal } from "lucide-react";

interface Achievement {
  type: "certification" | "patent" | "role";
  title: string;
  issuer?: string;
  icon: React.ReactNode;
  rarity: "common" | "rare" | "epic" | "legendary";
}

const Achievements = () => {
  const achievements: Achievement[] = [
    {
      type: "certification",
      title: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      icon: <Award className="w-8 h-8" />,
      rarity: "epic",
    },
    {
      type: "certification",
      title: "AI Fluency for Students",
      issuer: "Certificate of Completion",
      icon: <GraduationCap className="w-8 h-8" />,
      rarity: "rare",
    },
    {
      type: "certification",
      title: "Introduction to Generative AI",
      icon: <Star className="w-8 h-8" />,
      rarity: "epic",
    },
    {
      type: "certification",
      title: "Django Web Development",
      issuer: "5 Real World Projects",
      icon: <Medal className="w-8 h-8" />,
      rarity: "rare",
    },
    {
      type: "certification",
      title: "Diving Into Flutter",
      icon: <Trophy className="w-8 h-8" />,
      rarity: "common",
    },
    {
      type: "patent",
      title: "Autonomous Site of Interest Investigation Device",
      issuer: "Patent",
      icon: <Shield className="w-8 h-8" />,
      rarity: "legendary",
    },
  ];

  const rarityColors = {
    common: {
      border: "border-muted-foreground",
      bg: "bg-muted/20",
      text: "text-muted-foreground",
      glow: "",
      label: "COMMON",
    },
    rare: {
      border: "border-neon-cyan",
      bg: "bg-neon-cyan/10",
      text: "text-neon-cyan",
      glow: "shadow-[0_0_15px_hsl(var(--neon-cyan)/0.3)]",
      label: "RARE",
    },
    epic: {
      border: "border-neon-purple",
      bg: "bg-neon-purple/10",
      text: "text-neon-purple",
      glow: "shadow-[0_0_20px_hsl(var(--neon-purple)/0.4)]",
      label: "EPIC",
    },
    legendary: {
      border: "border-neon-yellow",
      bg: "bg-neon-yellow/10",
      text: "text-neon-yellow",
      glow: "shadow-[0_0_25px_hsl(var(--neon-yellow)/0.5)]",
      label: "LEGENDARY",
    },
  };

  return (
    <section id="achievements" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-yellow mb-4">
            ACHIEVEMENTS
          </h2>
          <p className="font-cyber text-lg text-muted-foreground">
            UNLOCKED BADGES & TROPHIES
          </p>
          <div className="section-line mt-4" />
        </div>

        {/* Achievement Count */}
        <div className="flex justify-center gap-8 mb-12">
          <div className="text-center">
            <div className="font-arcade text-4xl text-neon-cyan">{achievements.length}</div>
            <div className="font-tech text-sm text-muted-foreground">TOTAL</div>
          </div>
          <div className="text-center">
            <div className="font-arcade text-4xl text-neon-yellow">1</div>
            <div className="font-tech text-sm text-muted-foreground">LEGENDARY</div>
          </div>
          <div className="text-center">
            <div className="font-arcade text-4xl text-neon-purple">2</div>
            <div className="font-tech text-sm text-muted-foreground">EPIC</div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const rarity = rarityColors[achievement.rarity];
            return (
              <div
                key={achievement.title}
                className={`arcade-card p-6 border-2 ${rarity.border} ${rarity.glow} hover:scale-105 transition-all duration-300`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Rarity Badge */}
                <div className="flex justify-between items-start mb-4">
                  <div className={`${rarity.bg} ${rarity.text} p-3 rounded-sm`}>
                    {achievement.icon}
                  </div>
                  <span className={`font-arcade text-[10px] ${rarity.text}`}>
                    {rarity.label}
                  </span>
                </div>

                {/* Achievement Info */}
                <h3 className="font-cyber text-lg text-foreground mb-2 line-clamp-2">
                  {achievement.title}
                </h3>
                {achievement.issuer && (
                  <p className="font-tech text-sm text-muted-foreground">
                    {achievement.issuer}
                  </p>
                )}

                {/* Type Badge */}
                <div className="mt-4 pt-4 border-t border-border/50">
                  <span
                    className={`font-arcade text-[8px] px-2 py-1 ${
                      achievement.type === "patent"
                        ? "bg-neon-yellow/20 text-neon-yellow"
                        : achievement.type === "certification"
                        ? "bg-neon-cyan/20 text-neon-cyan"
                        : "bg-neon-pink/20 text-neon-pink"
                    }`}
                  >
                    {achievement.type.toUpperCase()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Special Achievement Highlight */}
        <div className="mt-12 arcade-card p-8 border-2 border-neon-yellow shadow-[0_0_30px_hsl(var(--neon-yellow)/0.3)]">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-neon-yellow/20 p-6 rounded-sm">
              <Shield className="w-16 h-16 text-neon-yellow" />
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="font-arcade text-xs text-neon-yellow mb-2">
                ★ LEGENDARY ACHIEVEMENT ★
              </div>
              <h3 className="font-cyber text-2xl text-foreground mb-2">
                Patent Holder
              </h3>
              <p className="font-tech text-lg text-muted-foreground">
                Autonomous Site of Interest Investigation Device
              </p>
            </div>
            <div className="font-arcade text-3xl text-neon-yellow">
              +10000 XP
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
