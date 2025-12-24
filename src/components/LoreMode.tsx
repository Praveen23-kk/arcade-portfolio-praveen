import { Sparkles, Cpu, Network, Shield } from "lucide-react";

const LoreMode = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-purple mb-4">
            LORE MODE
          </h2>
          <p className="font-cyber text-lg text-muted-foreground">
            THE ORIGIN STORY
          </p>
          <div className="section-line mt-4" />
        </div>

        {/* Lore Content */}
        <div className="arcade-card p-8 md:p-12">
          {/* Title */}
          <div className="text-center mb-8">
            <Sparkles className="w-12 h-12 text-neon-yellow mx-auto mb-4" />
            <h3 className="font-cyber text-2xl md:text-3xl text-neon-cyan">
              THE EMERGENCE OF A DIGITAL ARCHITECT
            </h3>
          </div>

          {/* Story Text */}
          <div className="space-y-6 font-tech text-lg text-foreground/90 leading-relaxed">
            <p className="first-letter:text-5xl first-letter:font-arcade first-letter:text-neon-pink first-letter:mr-2 first-letter:float-left">
              In the neon-lit corridors of the digital realm, a new architect emerged from the 
              islands where the Bay meets the Andaman Sea. Armed with neural networks and an 
              insatiable curiosity for machine intelligence, <span className="text-neon-cyan">PRAVEEN KUMAR</span> began 
              his journey at <span className="text-neon-pink">Marwadi University</span>, pursuing mastery in 
              Artificial Intelligence.
            </p>

            <div className="flex items-center gap-4 py-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
              <Cpu className="w-6 h-6 text-neon-cyan" />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
            </div>

            <p>
              His weapons of choice: <span className="text-neon-green">CatBoost</span>, <span className="text-neon-purple">CNNs</span>, 
              <span className="text-neon-pink"> LSTMs</span>, <span className="text-neon-yellow">GRUs</span>, and the 
              mighty <span className="text-neon-cyan">Transformers</span>. With each model trained, each 
              algorithm optimized, his power grows exponentially.
            </p>

            <div className="flex items-center gap-4 py-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent" />
              <Network className="w-6 h-6 text-neon-purple" />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent" />
            </div>

            <p>
              From the depths of <span className="text-neon-orange">Computer Vision</span> to the 
              linguistic mazes of <span className="text-neon-green">NLP</span>, from predicting the 
              flow of <span className="text-neon-pink">Time-Series</span> to securing the digital 
              frontier with <span className="text-neon-yellow">Blockchain</span> — no challenge 
              remains unconquered.
            </p>

            <div className="flex items-center gap-4 py-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent" />
              <Shield className="w-6 h-6 text-neon-pink" />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent" />
            </div>

            <p>
              As a <span className="text-neon-cyan">PW Ambassador</span>, <span className="text-neon-purple">GDG Volunteer</span>, 
              and <span className="text-neon-pink">Circuitology Club</span> member, he leads the next generation 
              of digital warriors, spreading the knowledge of AI across the realm, building end-to-end 
              ML systems from data acquisition through model deployment.
            </p>

            <p className="text-center text-neon-yellow font-cyber text-xl mt-8">
              "The future belongs to those who can teach machines to think."
            </p>
          </div>

          {/* Traits */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-border/50">
            {[
              { trait: "WISDOM", value: "∞", color: "text-neon-cyan" },
              { trait: "STRENGTH", value: "ML", color: "text-neon-pink" },
              { trait: "AGILITY", value: "AI", color: "text-neon-green" },
              { trait: "SPIRIT", value: "DL", color: "text-neon-purple" },
            ].map((item) => (
              <div key={item.trait} className="text-center">
                <div className={`font-arcade text-2xl ${item.color} mb-2`}>
                  {item.value}
                </div>
                <div className="font-arcade text-[10px] text-muted-foreground">
                  {item.trait}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoreMode;
