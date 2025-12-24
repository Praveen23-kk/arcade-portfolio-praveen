import { Linkedin, Mail, Globe, Gamepad2, Users, Zap } from "lucide-react";

const MultiplayerConnect = () => {
  const connections = [
    {
      name: "LinkedIn",
      action: "JOIN NETWORK",
      url: "https://www.linkedin.com/in/k-praveen-kumar-6223aa280",
      icon: <Linkedin className="w-8 h-8" />,
      color: "neon-cyan",
      players: "500+",
    },
    {
      name: "Email",
      action: "SEND MESSAGE",
      url: "mailto:praveennaaz23@gmail.com",
      icon: <Mail className="w-8 h-8" />,
      color: "neon-pink",
      players: "∞",
    },
    {
      name: "Portfolio",
      action: "VIEW STATS",
      url: "https://www.self.so/praveen-kumar-23",
      icon: <Globe className="w-8 h-8" />,
      color: "neon-purple",
      players: "1",
    },
  ];

  return (
    <section id="contact" className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-arcade text-2xl md:text-3xl text-neon-cyan mb-4">
            MULTIPLAYER CONNECT
          </h2>
          <p className="font-cyber text-lg text-muted-foreground">
            JOIN THE PARTY • TEAM UP • LEVEL UP TOGETHER
          </p>
          <div className="section-line mt-4" />
        </div>

        {/* Connection Status */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
          <span className="font-cyber text-neon-green">ONLINE & READY TO CONNECT</span>
        </div>

        {/* Connection Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {connections.map((connection) => (
            <a
              key={connection.name}
              href={connection.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`arcade-card p-6 border-2 border-${connection.color} hover:scale-105 transition-all duration-300 group cursor-pointer`}
            >
              {/* Icon */}
              <div className={`text-${connection.color} mb-4 group-hover:scale-110 transition-transform`}>
                {connection.icon}
              </div>

              {/* Info */}
              <h3 className="font-cyber text-xl text-foreground mb-2">
                {connection.name}
              </h3>

              {/* Players Online */}
              <div className="flex items-center gap-2 text-muted-foreground font-tech text-sm mb-4">
                <Users className="w-4 h-4" />
                {connection.players} connections
              </div>

              {/* Action Button */}
              <div className={`font-arcade text-sm text-${connection.color} flex items-center gap-2 group-hover:gap-4 transition-all`}>
                <Gamepad2 className="w-4 h-4" />
                {connection.action}
                <Zap className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>

        {/* Quick Connect Form Visual */}
        <div className="arcade-card p-8 text-center">
          <h3 className="font-arcade text-lg text-neon-yellow mb-6">
            ⚡ QUICK CONNECT ⚡
          </h3>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="font-cyber text-2xl text-foreground">
              praveennaaz23@gmail.com
            </div>
            <a
              href="mailto:praveennaaz23@gmail.com"
              className="font-arcade text-sm px-6 py-3 bg-neon-cyan text-background hover:bg-neon-cyan/80 transition-colors"
            >
              INITIATE CONTACT
            </a>
          </div>

          {/* Location */}
          <div className="mt-8 pt-6 border-t border-border/50">
            <div className="font-tech text-muted-foreground">
              📍 BASE LOCATION: Port Blair, Andaman and Nicobar Islands, India
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="section-line mb-8" />
          <div className="font-arcade text-xs text-muted-foreground mb-4">
            THANK YOU FOR PLAYING
          </div>
          <div className="font-cyber text-2xl text-neon-cyan mb-2">
            K. PRAVEEN KUMAR
          </div>
          <div className="font-tech text-muted-foreground">
            Machine Learning Engineer • Deep Learning Specialist • AI Innovator
          </div>
          <div className="font-arcade text-[10px] text-muted-foreground mt-8">
            © 2025 ALL RIGHTS RESERVED • BUILT WITH ❤️ AND NEURAL NETWORKS
          </div>
        </div>
      </div>
    </section>
  );
};

export default MultiplayerConnect;
