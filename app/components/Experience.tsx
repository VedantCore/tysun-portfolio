"use client";
import FadeIn from "./FadeIn";
import { SiAdobepremierepro, SiDavinciresolve, SiAdobeaftereffects, SiBlender } from "react-icons/si";

const experiences = [
  {
    id: 1,
    role: "VFX Lead & Post-Production Head",
    company: "Cosmic Imagination Animation Studio",
    period: "1 Year",
    description: "Promoted to Post-Production Head immediately after joining. Led VFX teams in 2D/3D compositing and lighting projects. Managed offline video editing and maintained high creative standards and workflow efficiency.",
    tools: [
      { icon: SiAdobeaftereffects, color: "text-[#D291FF]", name: "Compositing" },
      { icon: SiAdobepremierepro, color: "text-[#9999FF]", name: "Editing" },
      { icon: SiBlender, color: "text-[#F5792A]", name: "3D/Lighting" },
    ]
  },
  {
    id: 2,
    role: "Freelance VFX Artist & Video Editor",
    company: "Various Clients",
    period: "Ongoing",
    description: "Worked for popular YouTubers and creators. Directed, edited, and produced personal short films. Created documentary content for major influencers.",
    tools: [
      { icon: SiAdobepremierepro, color: "text-[#9999FF]", name: "Editing" },
      { icon: SiDavinciresolve, color: "text-blue-500", name: "Color Grading" },
      { icon: SiAdobeaftereffects, color: "text-[#D291FF]", name: "VFX" },
    ]
  },    
];

const clients = [
  "The Third Floor", "Technicolor", "MPC", "Framestore", "DNEG", 
  "Cinesite", "Method Studios", "Weta Digital", "ILM", "Digital Domain",
  "Zoic Studios", "Scanline VFX", "Sony Pictures Imageworks", 
  "Pixomondo", "Rodeo FX"
];

export default function Experience() {
  return (
    <section id="experience" className="px-8 md:px-20 py-20 max-w-6xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-neutral-900 dark:text-white">Work Experience</h2>
        
        <div className="space-y-8 mb-20">
            {experiences.map((exp, index) => (
            <div key={exp.id} className="group relative p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800 transition-all duration-300 hover:border-neutral-200 dark:hover:border-neutral-700 hover:shadow-lg">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {exp.role}
                        </h3>
                        <p className="text-neutral-500 font-medium">{exp.company}</p>
                    </div>
                    <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
                        {exp.period}
                    </span>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mb-6">
                    {exp.description}
                </p>
                
                {/* Tools Used */}
                <div className="flex flex-wrap gap-3">
                    {exp.tools.map((tool, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 shadow-sm">
                        <tool.icon className={`w-4 h-4 ${tool.color}`} />
                        <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">{tool.name}</span>
                    </div>
                    ))}
                </div>
            </div>
            ))}
        </div>

        <h3 className="text-2xl md:text-3xl font-bold mb-8 text-neutral-900 dark:text-white">Studios & Clients</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {clients.map((client, index) => (
                <div key={index} className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/30 border border-neutral-100 dark:border-neutral-800 flex items-center justify-center text-center hover:border-purple-500/30 transition-colors">
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300 text-sm">{client}</span>
                </div>
            ))}
        </div>

      </FadeIn>
    </section>
  );
}
