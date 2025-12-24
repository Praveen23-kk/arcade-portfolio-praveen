import { Code, Database, Brain, Cloud, Wrench, Sparkles } from "lucide-react";

interface SkillCategory {
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  skills: string[];
}

const SkillArcade = () => {
  const skillCategories: SkillCategory[] = [
    {
      name: "PROGRAMMING",
      icon: <Code className="w-6 h-6" />,
      color: "text-neon-cyan",
      bgColor: "border-neon-cyan bg-neon-cyan/10",
      skills: ["Python", "SQL", "C++", "Matlab", "Java"],
    },
    {
      name: "FRAMEWORKS",
      icon: <Wrench className="w-6 h-6" />,
      color: "text-neon-pink",
      bgColor: "border-neon-pink bg-neon-pink/10",
      skills: ["Django", "Flask", "Streamlit", "React"],
    },
    {
      name: "ML / DL",
      icon: <Brain className="w-6 h-6" />,
      color: "text-neon-purple",
      bgColor: "border-neon-purple bg-neon-purple/10",
      skills: ["Scikit-Learn", "TensorFlow", "Keras", "PyTorch"],
    },
    {
      name: "NLP / CV",
      icon: <Sparkles className="w-6 h-6" />,
      color: "text-neon-yellow",
      bgColor: "border-neon-yellow bg-neon-yellow/10",
      skills: ["Transformers", "Embeddings", "CNN Architectures"],
    },
    {
      name: "DATA",
      icon: <Database className="w-6 h-6" />,
      color: "text-neon-green",
      bgColor: "border-neon-green bg-neon-green/10",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
    },
    {
      name: "CLOUD & TOOLS",
      icon: <Cloud className="w-6 h-6" />,
      color: "text-neon-orange",
      bgColor: "border-neon-orange bg-neon-orange/10",
      skills: ["Google Cloud", "AWS", "Git", "REST APIs"],
    },
  ];

  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-pink mb-4">
            SKILL ARCADE
          </h2>
          <p className="font-cyber text-lg text-muted-foreground">
            COLLECT POWER-UPS TO LEVEL UP
          </p>
          <div className="section-line mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.name}
              className="arcade-card p-6 hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${categoryIndex * 100}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`${category.color}`}>{category.icon}</div>
                <h3 className={`font-cyber text-lg ${category.color}`}>
                  {category.name}
                </h3>
              </div>

              {/* Skills as Power-ups */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill}
                    className={`font-tech text-sm px-3 py-2 border ${category.bgColor} rounded-sm hover:scale-110 transition-transform cursor-default`}
                    style={{ animationDelay: `${(categoryIndex * 100) + (skillIndex * 50)}ms` }}
                  >
                    <span className="mr-2">⚡</span>
                    {skill}
                  </div>
                ))}
              </div>

              {/* Power Level */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="font-arcade text-[10px] text-muted-foreground">
                    POWER LVL
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 ${
                          i < 4 ? category.color.replace("text-", "bg-") : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Interests */}
        <div className="mt-12 arcade-card p-6">
          <h3 className="font-arcade text-lg text-neon-yellow text-center mb-6">
            ★ SPECIAL INTERESTS ★
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Blockchain Security",
              "ML Model Optimization",
              "Fine Tuning",
              "EdTech Automation",
            ].map((interest) => (
              <div
                key={interest}
                className="font-cyber text-sm px-4 py-2 bg-gradient-to-r from-neon-cyan/20 to-neon-pink/20 border border-neon-yellow/50 text-neon-yellow"
              >
                🎮 {interest}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillArcade;
