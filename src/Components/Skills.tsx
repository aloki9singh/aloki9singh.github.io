import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaDatabase, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiTypescript, SiMongodb, SiPostgresql, SiPostman, SiPm2, SiJavascript, SiRedux, SiFirebase, SiExpress, SiNodedotjs, SiNetlify } from "react-icons/si";

interface TechBadge {
  name: string;
  icon: React.ReactNode;
  color: string; // Tailwind color class for border/glow
  category: "frontend" | "database" | "devops";
}

const TECH_BADGES: TechBadge[] = [
  // Frontend/UI
  { name: "React", icon: <FaReact size={32} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  { name: "Redux", icon: <SiRedux size={28} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  { name: "TypeScript", icon: <SiTypescript size={28} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  { name: "JavaScript", icon: <SiJavascript size={28} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={32} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  { name: "HTML5", icon: <FaHtml5 size={32} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  { name: "Modern CSS", icon: <FaCss3Alt size={32} />, color: "border-cyber-cyan text-cyber-cyan shadow-glow-cyan-sm", category: "frontend" },
  
  // Databases & Backend (Mapping "database" column to show both Databases and Backend)
  { name: "PostgreSQL", icon: <SiPostgresql size={30} />, color: "border-cyber-green text-cyber-green shadow-glow-green-sm", category: "database" },
  { name: "MongoDB", icon: <SiMongodb size={30} />, color: "border-cyber-green text-cyber-green shadow-glow-green-sm", category: "database" },
  { name: "Firebase", icon: <SiFirebase size={28} />, color: "border-cyber-green text-cyber-green shadow-glow-green-sm", category: "database" },
  { name: "Node.js", icon: <SiNodedotjs size={30} />, color: "border-cyber-green text-cyber-green shadow-glow-green-sm", category: "database" },
  { name: "Express", icon: <SiExpress size={28} />, color: "border-cyber-green text-cyber-green shadow-glow-green-sm", category: "database" },
  { name: "pgAdmin 4", icon: <FaDatabase size={28} />, color: "border-cyber-green text-cyber-green shadow-glow-green-sm", category: "database" },
  
  // DevOps/Tools
  { name: "PM2", icon: <SiPm2 size={36} />, color: "border-cyber-purple text-cyber-purple shadow-glow-purple-sm", category: "devops" },
  { name: "Postman", icon: <SiPostman size={28} />, color: "border-cyber-purple text-cyber-purple shadow-glow-purple-sm", category: "devops" },
  { name: "Netlify", icon: <SiNetlify size={28} />, color: "border-cyber-purple text-cyber-purple shadow-glow-purple-sm", category: "devops" },
  { name: "Git", icon: <FaGitAlt size={30} />, color: "border-cyber-purple text-cyber-purple shadow-glow-purple-sm", category: "devops" },
  { name: "Terminus", icon: <FaDatabase size={28} className="rotate-90" />, color: "border-cyber-purple text-cyber-purple shadow-glow-purple-sm", category: "devops" }
];

export const Skills = () => {
  return (
    <div id="skills" className="w-full min-h-screen bg-cyber-black text-gray-300 py-20 px-6 flex items-center justify-center border-t border-cyber-green/10">
      <div className="max-w-5xl w-full space-y-12">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-mono font-bold text-cyber-green inline border-b-2 border-cyber-green pb-2">
            TECH_STACK // CAPABILITIES
          </h2>
          <p className="mt-4 font-mono text-sm text-cyber-gray-400">
            Interactive, highly-tuned components powering modern, full-stack systems.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Frontend/UI Column */}
          <div className="border border-cyber-blue/20 bg-cyber-darker/50 p-6 rounded-2xl space-y-6 hover:border-cyber-blue/40 transition duration-300">
            <h3 className="font-mono text-base font-bold text-cyber-blue border-b border-cyber-blue/10 pb-2">
              01 // FRONTEND_UI
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
              {TECH_BADGES.filter(b => b.category === "frontend").map((badge, idx) => (
                <div
                  key={idx}
                  className={`flex items-center space-x-4 p-4 bg-cyber-black border rounded-xl hover:scale-105 duration-300 hover-glow-blue cursor-pointer ${badge.color}`}
                >
                  <div className="flex-shrink-0">{badge.icon}</div>
                  <span className="font-mono text-sm text-white font-bold">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Databases Column */}
          <div className="border border-cyber-green/20 bg-cyber-darker/50 p-6 rounded-2xl space-y-6 hover:border-cyber-green/40 transition duration-300">
            <h3 className="font-mono text-base font-bold text-cyber-green border-b border-cyber-green/10 pb-2">
              02 // DATABASES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
              {TECH_BADGES.filter(b => b.category === "database").map((badge, idx) => (
                <div
                  key={idx}
                  className={`flex items-center space-x-4 p-4 bg-cyber-black border rounded-xl hover:scale-105 duration-300 hover-glow-green cursor-pointer ${badge.color}`}
                >
                  <div className="flex-shrink-0">{badge.icon}</div>
                  <span className="font-mono text-sm text-white font-bold">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* DevOps/Tools Column */}
          <div className="border border-purple-500/20 bg-cyber-darker/50 p-6 rounded-2xl space-y-6 hover:border-purple-500/40 transition duration-300">
            <h3 className="font-mono text-base font-bold text-purple-400 border-b border-purple-500/10 pb-2">
              03 // DEVOPS_TOOLS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
              {TECH_BADGES.filter(b => b.category === "devops").map((badge, idx) => (
                <div
                  key={idx}
                  className={`flex items-center space-x-4 p-4 bg-cyber-black border rounded-xl hover:scale-105 duration-300 hover:border-purple-400 hover:shadow-purple-500/40 cursor-pointer ${badge.color}`}
                >
                  <div className="flex-shrink-0">{badge.icon}</div>
                  <span className="font-mono text-sm text-white font-bold">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Skills;
