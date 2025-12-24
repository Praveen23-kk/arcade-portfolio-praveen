import { GraduationCap, Calendar, MapPin, BookOpen } from "lucide-react";

const TrainingAcademy = () => {
  const languages = [
    { name: "Tamil", level: "Native", proficiency: 100 },
    { name: "Hindi", level: "Full Professional", proficiency: 90 },
    { name: "English", level: "Professional", proficiency: 85 },
    { name: "Gujarati", level: "Working", proficiency: 60 },
    { name: "Malayalam", level: "Elementary", proficiency: 30 },
  ];

  return (
    <section id="education" className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-orange mb-4">
            TRAINING ACADEMY
          </h2>
          <p className="font-cyber text-lg text-muted-foreground">
            WHERE THE JOURNEY BEGAN
          </p>
          <div className="section-line mt-4" />
        </div>

        {/* Main Education Card */}
        <div className="arcade-card p-8 md:p-12 mb-12 border-2 border-neon-orange shadow-[0_0_20px_hsl(var(--neon-orange)/0.3)]">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Icon */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-neon-orange to-neon-yellow rounded-full blur-xl opacity-30" />
              <div className="relative bg-neon-orange/20 p-8 rounded-sm border border-neon-orange">
                <GraduationCap className="w-16 h-16 text-neon-orange" />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="font-arcade text-xs text-neon-cyan mb-2">
                CURRENTLY ENROLLED
              </div>
              <h3 className="font-cyber text-2xl md:text-3xl text-foreground mb-2">
                Bachelor of Technology - BTech AI
              </h3>
              <p className="font-cyber text-xl text-neon-orange mb-4">
                Artificial Intelligence
              </p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-muted-foreground font-tech">
                <span className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-neon-pink" />
                  Marwadi University
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-neon-purple" />
                  Aug 2023 - Dec 2027
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-neon-green" />
                  Gujarat, India
                </span>
              </div>
            </div>

            {/* Progress */}
            <div className="text-center">
              <div className="font-arcade text-4xl text-neon-yellow">50%</div>
              <div className="font-tech text-sm text-muted-foreground">COMPLETED</div>
              <div className="mt-2 w-32 h-2 bg-muted rounded-sm overflow-hidden">
                <div className="h-full w-1/2 bg-neon-yellow" />
              </div>
            </div>
          </div>

          {/* Focus Areas */}
          <div className="mt-8 pt-8 border-t border-border/50">
            <h4 className="font-arcade text-sm text-neon-yellow text-center mb-4">
              SPECIALIZATION TRACKS
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Neural Networks",
                "Computer Vision",
                "NLP",
                "Time-Series Forecasting",
                "Blockchain Security",
                "Cloud Computing",
              ].map((track) => (
                <span
                  key={track}
                  className="font-tech text-sm px-4 py-2 bg-neon-orange/10 border border-neon-orange/50 text-neon-orange"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="arcade-card p-8">
          <h3 className="font-arcade text-lg text-neon-cyan text-center mb-8">
            LANGUAGE PROTOCOLS
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {languages.map((lang, index) => (
              <div key={lang.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-cyber text-foreground">{lang.name}</span>
                  <span className="font-tech text-sm text-muted-foreground">
                    {lang.level}
                  </span>
                </div>
                <div className="stat-bar">
                  <div
                    className="stat-bar-fill bg-gradient-to-r from-neon-cyan to-neon-purple"
                    style={{
                      width: `${lang.proficiency}%`,
                      transitionDelay: `${index * 100}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainingAcademy;
