import React from 'react';
import { ShieldCheck, GitBranch, Terminal, Lock, Server, FileCode2, ArrowUpRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-400 font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
      
      {/* Background subtle grid decorator */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Section */}
      <header className="relative pt-24 pb-16 px-6 max-w-4xl mx-auto border-b border-slate-900">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">Case Study // Cloud Security</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-semibold text-slate-100 tracking-tight mb-6">
          Enterprise DevSecOps Pipeline
        </h1>
        
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
          An automated "Shift-Left" security architecture built to intercept, analyze, and block infrastructure misconfigurations before deployment to Microsoft Azure.
        </p>

        <div className="mt-8 flex gap-4">
          <a 
            href="#architecture" 
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-2 rounded-lg"
          >
            View Architecture <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* Main Content Space */}
      <main className="relative max-w-4xl mx-auto px-6 py-16 space-y-20">
        
        {/* Core Thesis: Problem & Solution */}
        <section className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-3">
            <h2 className="text-xs font-mono tracking-wider text-slate-500 uppercase flex items-center gap-2">
              <Terminal size={14} className="text-slate-600" /> 01 / Context & Challenge
            </h2>
            <h3 className="text-xl font-medium text-slate-200">The Deployment Blindspot</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Traditional cloud environments treat security as a reactive audit. Infrastructure gets deployed instantly, but risks like public access or missing encryption persist for days before detection.
            </p>
          </div>
          
          <div className="space-y-3">
            <h2 className="text-xs font-mono tracking-wider text-slate-500 uppercase flex items-center gap-2">
              <Lock size={14} className="text-emerald-600" /> 02 / Engineering Approach
            </h2>
            <h3 className="text-xl font-medium text-slate-200">The Automated Guardrail</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              By shifting security left into the GitHub CI/CD environment, this infrastructure code is dynamically evaluated. Commits violating strict enterprise rules are immediately isolated and blocked.
            </p>
          </div>
        </section>

        {/* Technical Pipeline Walkthrough */}
        <section id="architecture" className="pt-8 border-t border-slate-900">
          <h2 className="text-xs font-mono tracking-wider text-slate-500 uppercase mb-10">
            03 / Pipeline Execution Flow
          </h2>
          
          <div className="relative border-l border-slate-900 ml-3 pl-8 space-y-12">
            
            {/* Step 1 */}
            <div className="relative">
              <span className="absolute -left-[41px] top-1 bg-slate-950 border border-slate-800 p-1.5 rounded-lg text-slate-400">
                <FileCode2 size={16} />
              </span>
              <h4 className="text-base font-medium text-slate-200 mb-1">Infrastructure as Code Design</h4>
              <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                Cloud topologies are structurally declared via Terraform. Operational states are secured strictly utilizing encrypted Azure Remote Backends equipped with concurrent lease locking mechanisms.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <span className="absolute -left-[41px] top-1 bg-slate-950 border border-slate-800 p-1.5 rounded-lg text-slate-400">
                <GitBranch size={16} />
              </span>
              <h4 className="text-base font-medium text-slate-200 mb-1">Static Analysis Pipeline</h4>
              <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                Upon push events, isolated GitHub runners parse the Terraform configuration. Checkov compiles the abstract syntax tree, mapping code segments against hundreds of CIS benchmark profiles.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <span className="absolute -left-[41px] top-1 bg-slate-950 border border-slate-800 p-1.5 rounded-lg text-emerald-500">
                <ShieldCheck size={16} />
              </span>
              <h4 className="text-base font-medium text-slate-200 mb-1">Custom Governance Engine</h4>
              <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                Leverages tailored Python evaluation modules running within the workflow engine. Enforces company-wide operational compliance parameters, such as explicit resource group attribution.
              </p>
            </div>

          </div>
        </section>

        {/* Technology Directory */}
        <section className="pt-8 border-t border-slate-900">
          <h2 className="text-xs font-mono tracking-wider text-slate-500 uppercase mb-6">
            04 / Core Engine Ecosystem
          </h2>
          <div className="flex flex-wrap gap-2">
            {['Terraform', 'Azure Backend', 'GitHub CI/CD', 'Checkov Core', 'Custom Python', 'React Showcase', 'Tailwind Engine'].map((tech) => (
              <span 
                key={tech} 
                className="text-xs font-mono px-3 py-1.5 bg-slate-900/50 border border-slate-900 text-slate-400 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

      </main>
      
      {/* Structural Minimalist Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-8 border-t border-slate-900 text-xs font-mono text-slate-600 flex justify-between">
        <span>// System verified secure</span>
        <span>2026 Open Source Architecture</span>
      </footer>
    </div>
  );
}

export default App;