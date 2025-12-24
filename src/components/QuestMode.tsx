import { Briefcase, Calendar, MapPin, CheckCircle, Trophy } from "lucide-react";

interface Quest {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
  status: "completed" | "active";
  xp: number;
}

const QuestMode = () => {
  const quests: Quest[] = [
    {
      company: "InLighn Tech (InLighnX Global Pvt Ltd)",
      role: "AI/ML Intern",
      duration: "June 2025 - August 2025",
      location: "India",
      description: [
        "Transforming raw data into clean, usable formats",
        "Building and fine-tuning ML models for intelligent decision-making",
        "Contributing to predictive analytics, NLP, and computer vision projects",
        "Optimizing performance and scalability of AI solutions",
        "Deploying models into real-time systems",
      ],
      status: "completed",
      xp: 5000,
    },
    {
      company: "PW (PhysicsWallah)",
      role: "Campus Ambassador",
      duration: "May 2025 - Present",
      location: "India",
      description: [
        "Inspiring students and amplifying access to high-quality learning",
        "Leading grassroots outreach campaigns",
        "Building student communities for exam prep and conceptual learning",
        "Providing real-time feedback to improve content relevance",
      ],
      status: "active",
      xp: 3000,
    },
    {
      company: "Circuitology Club",
      role: "Club Member",
      duration: "April 2024 - Present",
      location: "Rajkot, Gujarat, India",
      description: [
        "Tinkering with ideas and circuits",
        "Building IoT projects and innovations",
      ],
      status: "active",
      xp: 2000,
    },
  ];

  return (
    <section id="experience" className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-green mb-4">
            QUEST MODE
          </h2>
          <p className="font-cyber text-lg text-muted-foreground">
            COMPLETED MISSIONS & ACTIVE QUESTS
          </p>
          <div className="section-line mt-4" />
        </div>

        {/* Quests Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-pink" />

          {quests.map((quest, index) => (
            <div
              key={quest.company}
              className={`relative mb-12 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
              }`}
            >
              {/* Timeline Node */}
              <div
                className={`absolute top-6 w-8 h-8 rounded-full border-2 flex items-center justify-center bg-background z-10 ${
                  quest.status === "active"
                    ? "border-neon-green pulse-glow"
                    : "border-neon-cyan"
                } ${
                  index % 2 === 0
                    ? "left-0 md:left-auto md:-right-4"
                    : "left-0 md:-left-4"
                }`}
              >
                {quest.status === "active" ? (
                  <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-neon-cyan" />
                )}
              </div>

              {/* Quest Card */}
              <div className="ml-12 md:ml-0 arcade-card p-6">
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-arcade text-[10px] px-3 py-1 ${
                      quest.status === "active"
                        ? "bg-neon-green/20 text-neon-green border border-neon-green/50"
                        : "bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50"
                    }`}
                  >
                    {quest.status === "active" ? "▶ ACTIVE" : "✓ COMPLETED"}
                  </span>
                  <div className="flex items-center gap-1 text-neon-yellow font-arcade text-[10px]">
                    <Trophy className="w-3 h-3" />
                    +{quest.xp} XP
                  </div>
                </div>

                {/* Quest Info */}
                <h3 className="font-cyber text-xl text-foreground mb-2">
                  {quest.role}
                </h3>
                <div className="flex items-center gap-2 text-neon-pink font-cyber mb-3">
                  <Briefcase className="w-4 h-4" />
                  {quest.company}
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-tech mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-neon-purple" />
                    {quest.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-neon-orange" />
                    {quest.location}
                  </span>
                </div>

                {/* Mission Objectives */}
                <div className="border-t border-border/50 pt-4">
                  <h4 className="font-arcade text-[10px] text-neon-yellow mb-3">
                    MISSION OBJECTIVES:
                  </h4>
                  <ul className="space-y-2">
                    {quest.description.map((objective, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm font-tech text-muted-foreground"
                      >
                        <span className="text-neon-cyan mt-1">▸</span>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuestMode;
