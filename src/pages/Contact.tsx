import { GlassCard } from "@/components/GlassCard";
import { Navigation } from "@/components/Navigation";
import { Mail, Linkedin, Github } from "lucide-react";

const contactMethods = [
  {
    title: "Email",
    icon: Mail,
    description: "Send us a transmission",
    value: "contact@mars.mission",
    link: "mailto:contact@mars.mission",
    color: "text-primary",
  },
  {
    title: "LinkedIn",
    icon: Linkedin,
    description: "Connect on LinkedIn",
    value: "Mars Mission Control",
    link: "https://linkedin.com",
    color: "text-secondary",
  },
  {
    title: "GitHub",
    icon: Github,
    description: "View our repositories",
    value: "mars-mission-control",
    link: "https://github.com",
    color: "text-primary",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-[#0a0a14] relative overflow-hidden">
      <Navigation />
      
      {/* Background stars effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-white rounded-full animate-pulse-glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Establish Communication
          </h1>
          <p className="text-xl text-muted-foreground">Reach out to Mission Control</p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <a
              key={method.title}
              href={method.link}
              target={method.link.startsWith('http') ? '_blank' : undefined}
              rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <GlassCard className="animate-fade-in h-full transition-all duration-500 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] cursor-pointer">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <method.icon className={`w-10 h-10 ${method.color} group-hover:text-secondary transition-colors duration-300`} />
                  </div>

                  <h3 className="text-2xl font-bold mb-2 group-hover:text-secondary transition-colors duration-300">
                    {method.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{method.description}</p>
                  
                  <div className="glass-panel px-4 py-2 rounded-lg text-sm font-mono opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    {method.value}
                  </div>
                </div>
              </GlassCard>
            </a>
          ))}
        </div>

        {/* Mission Info */}
        <GlassCard className="max-w-4xl mx-auto mt-12 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Mission Sustainability</h2>
            <p className="text-muted-foreground mb-6">
              Our team is dedicated to developing sustainable waste management solutions for Mars colonization. 
              Through innovative recycling processes and resource optimization, we're building a foundation 
              for long-term human presence on the Red Planet.
            </p>
            <div className="glass-panel inline-block px-6 py-3 rounded-lg">
              <p className="text-sm text-muted-foreground">For general inquiries</p>
              <a href="mailto:contact@mars.mission" className="text-secondary font-semibold">
                contact@mars.mission
              </a>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Contact;
