
import React, { useCallback, useState, useEffect } from 'react';
import { 
  Terminal, 
  Cpu, 
  Code2, 
  Database, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Zap,
  CheckCircle2,
  Box,
  Layers,
  Network,
  Sparkles,
  Command,
  ArrowRight,
  Workflow,
  Search,
  MessageSquare,
  Server,
  Bot,
  Wand2,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { RESUME_DATA } from './constants';

const SectionHeading = ({ title, subtitle, icon: Icon }: { title: string, subtitle?: string, icon: any }) => (
  <div className="flex flex-col mb-12">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
        <Icon className="w-5 h-5 text-indigo-400" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white">{title}</h2>
    </div>
    {subtitle && <p className="text-gray-500 ml-12 text-sm max-w-2xl">{subtitle}</p>}
  </div>
);

// A visual console representing Prompt Engineering
const PromptConsole = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { label: "System Instruction", code: "role: 'expert_analyst', strategy: 'Chain-of-Thought'" },
    { label: "Context Window", code: "retrieved_chunks: [chunk_041, chunk_092], k=2" },
    { label: "Prompt Optimization", code: "temp: 0.2, top_p: 0.95, penalty: 0.05" },
    { label: "Final Execution", code: "status: 'generating_response', latency: '12ms'" }
  ];

  useEffect(() => {
    const timer = setInterval(() => setStep(s => (s + 1) % steps.length), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black/60 border border-white/10 rounded-2xl p-6 font-mono text-[11px] backdrop-blur-md shadow-2xl relative overflow-hidden group">
      <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
          <div className="w-2 h-2 rounded-full bg-green-500/20"></div>
        </div>
        <span className="text-gray-600 uppercase text-[9px] tracking-widest">Prompt_Terminal_v4.2</span>
      </div>
      <div className="space-y-3">
        {steps.map((s, i) => (
          <div key={i} className={`transition-all duration-500 ${i === step ? 'text-indigo-400' : 'text-gray-600 opacity-40'}`}>
            <span className="mr-2">{i === step ? '>' : '#'}</span>
            <span className="font-bold">{s.label}:</span>
            <div className="pl-4 mt-1 bg-white/5 p-2 rounded-lg border border-white/5">
              <code>{s.code}</code>
            </div>
          </div>
        ))}
      </div>
      {/* Glow effect */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-600/10 blur-2xl pointer-events-none transition-opacity duration-1000"></div>
    </div>
  );
};

const ArchitectureFlow = ({ type }: { type: string }) => {
  const isAgent = type.toLowerCase().includes('optim') || type.toLowerCase().includes('agent');
  return (
    <div className="flex items-center justify-between gap-1 py-4 px-3 bg-black/40 rounded-2xl border border-white/5 mb-6">
      <div className="flex flex-col items-center gap-1 group/node">
        <Wand2 className="w-4 h-4 text-gray-500 group-hover/node:text-indigo-400 transition-colors" />
        <span className="text-[7px] font-mono text-gray-600 uppercase">Prompt</span>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-indigo-500/10 to-indigo-500/40"></div>
      <div className={`flex flex-col items-center gap-1 group/node ${isAgent ? 'animate-pulse text-indigo-400' : ''}`}>
        <Workflow className="w-4 h-4 text-gray-500 group-hover/node:text-indigo-400 transition-colors" />
        <span className="text-[7px] font-mono text-gray-600 uppercase">{isAgent ? 'Agentic' : 'Chain'}</span>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-indigo-500/40 to-indigo-500/10"></div>
      <div className="flex flex-col items-center gap-1 group/node">
        <Server className="w-4 h-4 text-gray-500 group-hover/node:text-indigo-400 transition-colors" />
        <span className="text-[7px] font-mono text-gray-600 uppercase">Output</span>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index }: { project: any, index: number }) => (
  <div className="group relative bg-[#0d1117] border border-white/5 rounded-[32px] p-1 overflow-hidden transition-all hover:border-indigo-500/30 flex flex-col h-full shadow-xl">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    <div className="p-8 flex flex-col h-full">
      <div className="flex items-start justify-between mb-6">
        <div className="p-3 bg-indigo-600/10 rounded-2xl border border-indigo-500/10 group-hover:bg-indigo-600/20 transition-colors">
          {index % 2 === 0 ? <Bot className="w-6 h-6 text-indigo-400" /> : <Sparkles className="w-6 h-6 text-indigo-400" />}
        </div>
        <div className="flex gap-2">
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/5 px-2 py-1 rounded-md border border-indigo-500/10 uppercase tracking-tighter">GenAI Deployment</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors flex items-center gap-2">
        {project.name}
        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
      </h3>
      
      <p className="text-gray-400 leading-relaxed mb-6 text-sm">
        {project.description}
      </p>

      <div className="mb-6">
        <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest mb-3">Model Orchestration Flow</p>
        <ArchitectureFlow type={project.name} />
      </div>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((t: string) => (
          <span key={t} className="text-[10px] font-mono px-2 py-1 rounded-lg bg-gray-900 text-gray-400 border border-white/5 uppercase tracking-wider group-hover:text-indigo-300 transition-colors">
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ExperienceItem = ({ exp }: { exp: any }) => (
  <div className="relative pl-12 pb-16 last:pb-0 group">
    <div className="absolute left-4 top-2 bottom-0 w-px bg-gradient-to-b from-indigo-600/40 via-indigo-600/10 to-transparent group-last:bg-none"></div>
    <div className="absolute left-[9px] top-2 w-[14px] h-[14px] rounded-full bg-[#030712] border-2 border-indigo-600 shadow-[0_0_15px_rgba(99,102,241,0.4)] z-10"></div>
    
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-400 rounded-md border border-indigo-500/20 uppercase tracking-widest">Active System</span>
        </div>
        <p className="text-lg font-medium text-gray-400">{exp.company}</p>
      </div>
      <div className="md:text-right">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-900 border border-white/5 rounded-full text-xs font-mono text-gray-500">
          <MapPin className="w-3 h-3" /> {exp.location}
        </div>
        <p className="text-xs text-indigo-500/60 font-mono mt-2">{exp.period}</p>
      </div>
    </div>
    
    <div className="grid grid-cols-1 gap-3">
      {exp.highlights.map((h: string, i: number) => (
        <div key={i} className="flex gap-4 p-4 bg-white/[0.01] hover:bg-white/[0.04] rounded-2xl border border-white/5 transition-colors group/item shadow-sm">
          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600/30 group-hover/item:bg-indigo-600 transition-colors"></div>
          <p className="text-gray-400 text-sm leading-relaxed">{h}</p>
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleContact = () => {
    window.location.href = `mailto:chinmayagayathri98@gmail.com`;
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-300 selection:bg-indigo-500/30 selection:text-white">
      {/* Background with Neural Grid & Grain */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-125"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[180px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/5 blur-[180px] rounded-full"></div>
        {/* Fine Neural Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#030712]/70 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-4 group text-left"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-600 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl flex items-center justify-center font-black text-white shadow-2xl">
                CG
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white tracking-tight leading-none text-lg">Chinmaya Gayathri</span>
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-[0.2em] mt-1.5">GenAI Architect</span>
            </div>
          </button>
          
          <div className="hidden md:flex items-center gap-10">
            <button onClick={() => scrollToSection('work')} className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Experience</button>
            <button onClick={() => scrollToSection('projects')} className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Artifacts</button>
            <button onClick={() => scrollToSection('skills')} className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Neural Stack</button>
            <button 
              onClick={handleContact}
              className="px-6 py-2.5 bg-white text-black text-xs font-black uppercase tracking-widest rounded-xl hover:bg-indigo-50 transition-all active:scale-95 shadow-xl shadow-white/5"
            >
              Contact Agent
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-44 pb-32">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 mb-56">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] shadow-lg">
                <Sparkles className="w-3.5 h-3.5" />
                Engineering the Intelligence Layer
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-[0.85]">
                Generative <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-purple-400">Future.</span>
              </h1>
              <p className="text-2xl text-gray-400 max-w-xl leading-relaxed font-light">
                Architecting <span className="text-white font-medium">Agentic RAG</span> and <span className="text-white font-medium">Autonomous Systems</span>. Mastering the science of <span className="text-white font-medium italic underline decoration-indigo-500/50">Prompt Engineering</span> to bridge the gap between models and production.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-6">
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="px-10 py-5 bg-indigo-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-indigo-500 transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(99,102,241,0.3)] group"
                >
                  View Neural Artifacts
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-4">
                  {RESUME_DATA.links.map(link => (
                    <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-2xl text-gray-400 hover:text-white hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all shadow-md">
                      {link.label === 'Github' ? <Github className="w-5 h-5" /> : <Linkedin className="w-5 h-5" />}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-5 hidden lg:block animate-in fade-in zoom-in-95 duration-1000 delay-200">
              <div className="relative group">
                <div className="absolute -inset-10 bg-indigo-600/10 blur-[120px] rounded-full group-hover:bg-indigo-600/20 transition-all duration-1000"></div>
                <PromptConsole />
                
                {/* Secondary floating metric */}
                <div className="absolute -bottom-10 -left-10 p-4 bg-gray-900/80 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl animate-bounce duration-[4000ms]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500/20 rounded-lg"><Activity className="w-4 h-4 text-green-400" /></div>
                    <div>
                      <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1">Context Recall</p>
                      <p className="text-lg font-mono font-bold text-white">99.2%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Neural Metrics Section */}
        <section className="max-w-7xl mx-auto px-6 mb-56">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Prompt Latency', value: '35%', icon: Zap, sub: 'Optimized Inference' },
              { label: 'Agent Throughput', value: '10M+', icon: Network, sub: 'Daily Tokens' },
              { label: 'Context Recall', value: '30%', icon: Layers, sub: 'RAG Precision' },
              { label: 'CI/CD Cycle', value: '90%', icon: ShieldCheck, sub: 'Auto-Eval Speed' },
            ].map((stat, i) => (
              <div key={i} className="p-8 bg-[#0d1117] border border-white/5 rounded-[32px] hover:border-indigo-500/20 transition-all group relative overflow-hidden">
                <div className="relative z-10">
                  <stat.icon className="w-6 h-6 text-gray-600 mb-6 group-hover:text-indigo-400 transition-colors" />
                  <p className="text-5xl font-black text-white tracking-tighter mb-2">{stat.value}</p>
                  <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                  <p className="text-[10px] text-gray-600 italic">{stat.sub}</p>
                </div>
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-indigo-600/5 blur-3xl group-hover:bg-indigo-600/10 transition-all"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects Grid */}
        <section id="projects" className="max-w-7xl mx-auto px-6 mb-56">
          <SectionHeading 
            title="GenAI Artifacts" 
            subtitle="Deep engineering into Agentic frameworks, Prompt optimization, and production-grade LLM deployments." 
            icon={Bot} 
          />
          <div className="grid md:grid-cols-2 gap-10">
            {RESUME_DATA.projects.map((proj, i) => (
              <ProjectCard key={i} project={proj} index={i} />
            ))}
            
            {/* Visual Callout for Prompt Engineering */}
            <div className="md:col-span-2 bg-gradient-to-br from-indigo-900/20 via-[#0d1117] to-[#030712] rounded-[48px] p-16 flex flex-col lg:flex-row items-center justify-between gap-16 text-white border border-white/5 relative overflow-hidden group shadow-2xl">
              <div className="relative z-10 max-w-xl">
                <div className="inline-block px-4 py-1.5 bg-indigo-500/20 rounded-xl text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-indigo-500/20">Strategy Visualization</div>
                <h3 className="text-5xl font-black mb-8 tracking-tighter leading-[0.9]">Orchestrating <br /> Cognitive Flow.</h3>
                <p className="text-gray-400 mb-10 text-xl leading-relaxed font-light">
                  My methodology integrates <span className="text-white font-medium">multi-turn reasoning</span> with <span className="text-white font-medium">tool-augmented generation</span>. By treating prompts as code, I achieve deterministic results from non-deterministic models.
                </p>
                <div className="grid grid-cols-2 gap-10">
                  <div className="p-6 bg-white/5 rounded-[24px] border border-white/10">
                    <p className="text-3xl font-black text-white">40%</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-black mt-3">Cost Reduction</p>
                    <p className="text-[9px] text-gray-500 mt-1">Prompt Token Optimization</p>
                  </div>
                  <div className="p-6 bg-white/5 rounded-[24px] border border-white/10">
                    <p className="text-3xl font-black text-white">100ms</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-black mt-3">Mean Latency</p>
                    <p className="text-[9px] text-gray-500 mt-1">Edge Model Serving</p>
                  </div>
                </div>
              </div>
              
              <div className="relative z-10 w-full lg:w-[450px] aspect-square bg-black/40 backdrop-blur-3xl rounded-[40px] border border-white/10 p-12 flex flex-col justify-center gap-8 overflow-hidden shadow-inner group-hover:border-indigo-500/30 transition-all">
                <div className="flex flex-col gap-6">
                  {['Self-Refine', 'Chain-of-Thought', 'Knowledge-Augment'].map((tag, idx) => (
                    <div key={idx} className="flex items-center justify-between group/row">
                      <span className="text-xs font-mono text-gray-500 uppercase tracking-widest group-hover/row:text-white transition-colors">{tag}</span>
                      <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 animate-pulse" 
                          style={{ width: `${80 + idx * 5}%`, animationDelay: `${idx * 1000}ms` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-white/5">
                  <div className="flex gap-3 overflow-hidden">
                    <Cpu className="w-12 h-12 text-indigo-500/20 group-hover:text-indigo-400 transition-colors" />
                    <div className="space-y-2">
                      <div className="h-2 w-32 bg-indigo-500/10 rounded-full"></div>
                      <div className="h-2 w-20 bg-indigo-500/20 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 p-8 text-indigo-500/5 rotate-12">
                  <Command className="w-48 h-48" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Neural Stack */}
        <section id="skills" className="max-w-7xl mx-auto px-6 mb-56">
          <SectionHeading title="Neural Stack" subtitle="Specialized ecosystem for developing and deploying high-performance GenAI systems." icon={Cpu} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {RESUME_DATA.skills.map((cat, i) => (
              <div key={i} className="p-10 bg-[#0d1117]/50 backdrop-blur-xl border border-white/5 rounded-[40px] group hover:border-indigo-500/20 transition-all shadow-2xl relative overflow-hidden">
                <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-10 border-b border-white/5 pb-6 group-hover:text-indigo-400 transition-colors">
                  {cat.category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {cat.items.map(skill => (
                    <span key={skill} className="px-4 py-2 text-xs font-bold bg-gray-900/50 text-gray-400 border border-white/10 rounded-2xl hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all cursor-default shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="absolute top-0 right-0 p-6 opacity-[0.02] group-hover:opacity-[0.1] transition-opacity">
                  <Code2 className="w-24 h-24" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="work" className="max-w-4xl mx-auto px-6 mb-56">
          <SectionHeading title="System History" subtitle="Leading engineering efforts in high-velocity AI clusters and R&D labs." icon={Terminal} />
          <div className="mt-12">
            {RESUME_DATA.experience.map((exp, i) => (
              <ExperienceItem key={i} exp={exp} />
            ))}
          </div>
        </section>

        {/* Research & Education */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <SectionHeading title="Knowledge Core" icon={Database} />
              <div className="space-y-8">
                {RESUME_DATA.education.map((edu, i) => (
                  <div key={i} className="p-10 bg-gradient-to-br from-[#0d1117] to-transparent border border-white/5 rounded-[40px] shadow-2xl">
                    <p className="text-indigo-500 font-black text-[10px] mb-3 uppercase tracking-[0.3em]">{edu.location}</p>
                    <h3 className="text-2xl font-black text-white mb-2">{edu.school}</h3>
                    <p className="text-gray-400 text-sm mb-6 font-light">{edu.degree}</p>
                    <div className="p-6 bg-black/40 rounded-[24px] border border-white/5 backdrop-blur-md">
                      <p className="text-xs text-gray-500 leading-relaxed font-mono uppercase tracking-widest">{edu.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading title="Published Research" icon={FileText} />
              <div className="space-y-8">
                {RESUME_DATA.publications.map((pub, i) => (
                  <div key={i} className="p-10 bg-[#0d1117] border border-white/5 rounded-[40px] flex flex-col justify-between group h-full shadow-2xl hover:border-indigo-500/20 transition-all">
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-black rounded-lg border border-indigo-500/20 uppercase tracking-widest">IEEE Xplore</span>
                        <span className="text-gray-700 text-[11px] font-mono">{pub.year}</span>
                      </div>
                      <h3 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors leading-[1.1] tracking-tight">
                        {pub.title}
                      </h3>
                    </div>
                    <a href={pub.link} className="mt-12 inline-flex items-center gap-3 text-xs font-black text-gray-500 hover:text-white transition-colors uppercase tracking-[0.3em]">
                      Access Repository <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modern High-End Footer */}
      <footer className="border-t border-white/5 py-32 bg-[#02050b] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-24">
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-black text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] text-xl">CG</div>
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-white tracking-tighter">Chinmaya Gayathri</span>
                  <span className="text-[10px] text-indigo-500 font-black uppercase tracking-[0.4em]">Autonomous Architecture</span>
                </div>
              </div>
              <p className="text-gray-500 text-lg max-w-sm leading-relaxed font-light">
                Engineering at the intersection of <span className="text-white">probabilistic models</span> and <span className="text-white">deterministic code</span>. Designing for safety, throughput, and scale.
              </p>
              <div className="flex items-center gap-6">
                 <button onClick={handleContact} className="px-10 py-4 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-indigo-50 transition-all shadow-xl">
                   Connect with Architect
                 </button>
                 <div className="flex gap-6">
                    <a href="https://github.com/chinmayagayathri" className="p-4 bg-white/5 rounded-2xl text-gray-500 hover:text-white transition-all hover:bg-white/10"><Github className="w-6 h-6" /></a>
                    <a href="https://linkedin.com/in/chinmayagayathri" className="p-4 bg-white/5 rounded-2xl text-gray-500 hover:text-white transition-all hover:bg-white/10"><Linkedin className="w-6 h-6" /></a>
                 </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-24">
              <div className="space-y-8">
                <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em]">Endpoint</p>
                <div className="space-y-6 text-sm font-medium">
                  <button onClick={handleContact} className="block hover:text-indigo-400 transition-colors text-left font-light">email_protocol_v1</button>
                  <p className="text-gray-500 font-mono text-xs">+1 (669) 499-7290</p>
                </div>
              </div>
              <div className="space-y-8">
                <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em]">Sitemap</p>
                <div className="space-y-6 text-sm font-medium">
                  <button onClick={() => scrollToSection('work')} className="block hover:text-indigo-400 transition-colors text-left font-light">Experience</button>
                  <button onClick={() => scrollToSection('projects')} className="block hover:text-indigo-400 transition-colors text-left font-light">Artifacts</button>
                  <button onClick={() => scrollToSection('skills')} className="block hover:text-indigo-400 transition-colors text-left font-light">Stack</button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-mono text-gray-800 uppercase tracking-[0.6em]">
            <p>&copy; 2025 // CHINMAYA_GAYATHRI // AGENT_INIT_COMPLETE</p>
            <div className="flex gap-12">
              <span className="flex items-center gap-2"><Zap className="w-3 h-3" /> SEATTLE_HQ</span>
              <span className="flex items-center gap-2"><Search className="w-3 h-3" /> PROMPT_REASONING_v1</span>
            </div>
          </div>
        </div>
        {/* Abstract background shape */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-indigo-600/5 to-transparent skew-x-12 translate-x-1/4"></div>
      </footer>
    </div>
  );
};

export default App;
