import React from 'react';

export default function CommandCenter() {
  const projects = [
    { name: "Makima AI Persona", status: "Active", type: "AI Workflow" },
    { name: "Bunny Girl Senpai AI", status: "Active", type: "AI Workflow" },
    { name: "SheetDB Contact API", status: "Deployed", type: "Backend Logic" },
    { name: "Vector 'Burst on Death'", status: "In Progress", type: "Game Logic" },
    { name: "AI Ghost Mode", status: "In Progress", type: "Game Logic" },
    { name: "Project 6", status: "Archived", type: "Web Dev" },
    { name: "Project 7", status: "Archived", type: "Web Dev" },
    { name: "Project 8", status: "Archived", type: "Web Dev" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-mono p-4 md:p-10 selection:bg-blue-500 selection:text-white">
      
      {/* HEADER */}
      <header className="border-b border-zinc-800 pb-8 mb-10">
        <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter uppercase">Aura Farming</h1>
        <p className="text-blue-500 mt-2 text-lg font-bold">System Architect Status: ONLINE</p>
        <p className="text-zinc-500 text-sm mt-1">Rei Kurogami | Target: Dominate 2026</p>
      </header>

      {/* CURRENT MISSION */}
      <section className="mb-12">
        <h2 className="text-xl text-white font-semibold mb-4 border-l-4 border-blue-600 pl-3">
          // CURRENT MISSION: JERSEY ENGINE
        </h2>
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-md">
          <p className="mb-4">Building a high-conversion digital storefront and automated marketing pipeline to escape the rat race.</p>
          <div className="flex justify-between text-xs mb-2 text-zinc-400 font-bold uppercase">
            <span>Phase 1: Next.js MVP</span>
            <span>20%</span>
          </div>
          <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800">
            <div className="bg-blue-600 h-full w-1/5 shadow-[0_0_10px_#2563eb]"></div>
          </div>
        </div>
      </section>

      {/* THE VAULT */}
      <section>
        <h2 className="text-xl text-white font-semibold mb-4 border-l-4 border-green-500 pl-3">
          // THE VAULT: ESTABLISHED SYSTEMS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <div key={index} className="bg-zinc-900/30 border border-zinc-800 p-5 rounded-md hover:border-green-500 transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-lg font-bold text-white">{project.name}</h3>
              <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">{project.type}</p>
              <div className="mt-4 inline-block bg-green-950 text-green-400 text-xs px-2 py-1 rounded border border-green-900 font-bold">
                {project.status}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}