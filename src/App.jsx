import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  Terminal,
  BrainCircuit,
  Database,
  Layout,
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  Code
} from 'lucide-react';

// Custom SVG components for Brand Icons since they were removed from Lucide
const Github = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = ['home', 'about', 'experience', 'projects', 'education'];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'about':
        return <About />;
      case 'experience':
        return <Experience />;
      case 'projects':
        return <Projects />;
      case 'education':
        return <Education />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-teal-500 selection:text-white flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 shadow-lg py-4">
        <div className="container mx-auto px-6 md:px-12 flex flex-wrap justify-between items-center gap-4">
          <div 
            className="text-xl font-bold text-white tracking-wider cursor-pointer" 
            onClick={() => setActiveTab('home')}
          >
            SANJANA<span className="text-teal-400">.HG</span>
          </div>
          
          {/* Tab Links */}
          <div className="flex overflow-x-auto space-x-4 md:space-x-8 pb-2 md:pb-0 scrollbar-hide w-full md:w-auto">
            {tabs.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`uppercase text-sm font-semibold tracking-widest transition-all whitespace-nowrap pb-1 border-b-2 ${
                  activeTab === item 
                    ? 'text-teal-400 border-teal-400' 
                    : 'text-slate-400 border-transparent hover:text-slate-200 hover:border-slate-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <a 
            href="mailto:sanjuhg2004@gmail.com"
            className="hidden lg:inline-flex items-center gap-2 border border-teal-500 text-teal-400 px-4 py-2 rounded-full hover:bg-teal-500 hover:text-white transition-all text-sm font-semibold"
          >
            <Mail size={16} /> Let's Talk
          </a>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-6 md:px-12 py-12 flex flex-col">
        {/* Added a key to force re-animation on tab change */}
        <div key={activeTab} className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-grow flex flex-col">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-slate-500 mt-auto">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/sanjanahg" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/sanjana-h-g-8b4790321/" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors"><Linkedin size={20} /></a>
          <a href="mailto:sanjuhg2004@gmail.com" className="hover:text-teal-400 transition-colors"><Mail size={20} /></a>
        </div>
        <p className="font-mono text-xs">
          Built with React & Tailwind CSS. Designed by Sanjana H G. © 2026.
        </p>
      </footer>
    </div>
  );
}

// --- Tab Components ---

function Home({ setActiveTab }) {
  return (
    <section className="flex flex-col justify-center flex-grow py-12 max-w-4xl mx-auto w-full">
      <p className="text-teal-400 font-mono mb-4 flex items-center gap-2">
        <Terminal size={18} /> Hello World, I am
      </p>
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
        Sanjana H G.
        <br />
        <span className="text-slate-500">I build AI & Data solutions.</span>
      </h1>
      <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
        I'm an Artificial Intelligence and Data Science student with a passion for programming, 
        deep learning, and scalable web solutions. I enjoy turning complex data into meaningful insights 
        and building impactful applications.
      </p>
      
      <div className="flex flex-wrap gap-4 mb-16">
        <a href="mailto:sanjuhg2004@gmail.com" className="bg-teal-500 text-slate-900 px-8 py-4 rounded-lg font-bold hover:bg-teal-400 transition-colors flex items-center gap-2 shadow-lg shadow-teal-500/20">
          <Mail size={20} /> Contact Me
        </a>
        <a href="https://github.com/sanjanahg" target="_blank" rel="noreferrer" className="bg-slate-800 text-white px-8 py-4 rounded-lg font-bold hover:bg-slate-700 transition-colors flex items-center gap-2">
          <Github size={20} /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/sanjana-h-g-8b4790321/" target="_blank" rel="noreferrer" className="bg-slate-800 text-white px-8 py-4 rounded-lg font-bold hover:bg-slate-700 transition-colors flex items-center gap-2">
          <Linkedin size={20} /> LinkedIn
        </a>
      </div>

      <button 
        onClick={() => setActiveTab('about')}
        className="text-teal-400 font-mono flex items-center gap-2 hover:text-teal-300 transition-colors self-start group"
      >
        Read more about me <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
      </button>
    </section>
  );
}

function About() {
  return (
    <section className="py-8 max-w-6xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
        <div className="h-px bg-slate-700 flex-grow"></div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 shadow-inner">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              As a dedicated student in <span className="text-teal-400 font-semibold">Artificial Intelligence & Data Science</span> (CGPA: 8.6/10) at RNS Institute of Technology, I bring 4 years of rigorous educational background coupled with practical experience. 
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              I am a collaborative problem-solver eager to apply my technical background to solve complex challenges. My experience spans across machine learning, language translation, virtual server provisioning, and modern web & android development.
            </p>
            
            <div className="space-y-4 text-slate-300 border-t border-slate-800 pt-6">
              <div className="flex items-center gap-4"><MapPin className="text-teal-500" size={20} /> Bengaluru, Karnataka, India</div>
              <div className="flex items-center gap-4"><Phone className="text-teal-500" size={20} /> +91-8618691410</div>
              <div className="flex items-center gap-4"><Mail className="text-teal-500" size={20} /> sanjuhg2004@gmail.com</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-max">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-teal-500/50 transition-colors">
            <Code className="text-teal-400 mb-4" size={28} />
            <h3 className="text-white font-bold mb-3">Programming</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>Python</li>
              <li>C / C++</li>
              <li>SQL</li>
            </ul>
          </div>
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-teal-500/50 transition-colors">
            <Layout className="text-teal-400 mb-4" size={28} />
            <h3 className="text-white font-bold mb-3">Frontend & App</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>HTML & CSS</li>
              <li>Flutter</li>
              <li>Android Studio</li>
            </ul>
          </div>
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-teal-500/50 transition-colors">
            <Database className="text-teal-400 mb-4" size={28} />
            <h3 className="text-white font-bold mb-3">Tools & Platforms</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>Docker & Grafana</li>
              <li>Power BI & Excel</li>
              <li>Git</li>
            </ul>
          </div>
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-teal-500/50 transition-colors">
            <BrainCircuit className="text-teal-400 mb-4" size={28} />
            <h3 className="text-white font-bold mb-3">Core Domains</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>Machine Learning</li>
              <li>Data Analytics</li>
              <li>Virtualization</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="py-8 max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Work Experience</h2>
        <div className="h-px bg-slate-700 flex-grow"></div>
      </div>

      <div className="relative border-l border-slate-700 ml-3 md:ml-0 pl-8 md:pl-0 space-y-12">
        <div className="md:flex gap-8 relative group">
          <div className="hidden md:block w-32 shrink-0 pt-1 text-slate-400 font-mono text-sm text-right">
            Jan 2026<br/>May 2026
          </div>
          <div className="absolute w-4 h-4 rounded-full bg-slate-950 border-2 border-teal-500 -left-[41px] md:left-[118px] top-1.5 group-hover:bg-teal-500 transition-colors z-10"></div>
          <div className="md:w-full bg-slate-900 p-8 rounded-2xl border border-slate-800 group-hover:border-teal-500/50 transition-all shadow-lg hover:shadow-teal-900/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Briefcase size={24} className="text-teal-400 hidden md:block" /> Intern
              </h3>
              <span className="md:hidden text-teal-400 text-sm font-mono mt-1 mb-2 bg-teal-500/10 px-3 py-1 rounded-full w-max">Jan '26 - May '26</span>
            </div>
            <h4 className="text-lg text-teal-400 font-semibold mb-6 flex items-center gap-2">
               MindMatrix <span className="text-slate-500 text-sm font-normal">| Bengaluru, India</span>
            </h4>
            <ul className="list-none space-y-4 text-slate-300">
              <li className="flex gap-3 items-start">
                <span className="text-teal-500 mt-1">▹</span> 
                <span className="leading-relaxed">Develop and optimize Android applications using Generative AI technologies to enhance user interaction.</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-teal-500 mt-1">▹</span> 
                <span className="leading-relaxed">Collaborate with the cross-functional team to design and deploy smart, responsive features for mobile experiences.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="py-8 max-w-6xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
        <div className="h-px bg-slate-700 flex-grow"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        {/* Project 1 */}
        <div className="bg-slate-900 rounded-xl overflow-hidden group border border-slate-800 hover:border-teal-500/50 transition-all flex flex-col">
          <div className="p-8 flex-grow flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <BrainCircuit className="text-teal-400" size={32} />
              <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full">May '25 - Aug '25</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">NeuroSync Beats</h3>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
              Developed an EEG-based emotion recognition system using Python and deep learning models. Analyzed brainwave data from diverse datasets to classify emotional states and generate personalized song recommendations.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Python</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Deep Learning</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">EEG Analysis</span>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-slate-900 rounded-xl overflow-hidden group border border-slate-800 hover:border-teal-500/50 transition-all flex flex-col">
          <div className="p-8 flex-grow flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <Database className="text-teal-400" size={32} />
              <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full">Sep '25 - Oct '25</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">Sandbox Server</h3>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
              Provisioned a virtual server and deployed containerized applications using Docker. Implemented a full monitoring stack with Grafana to track performance metrics and system health in real-time.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Docker</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Grafana</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Virtualization</span>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="bg-slate-900 rounded-xl overflow-hidden group border border-slate-800 hover:border-teal-500/50 transition-all flex flex-col">
          <div className="p-8 flex-grow flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <Code className="text-teal-400" size={32} />
              <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full">May '24 - Aug '24</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">Bhasha Bridge</h3>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
              Developed a language translation and localization solution. Created a simple and effective tool for converting text to overcome linguistic barriers using advanced NLP techniques.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Python</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">NLP</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Translation</span>
            </div>
          </div>
        </div>

        {/* Project 4 */}
        <div className="bg-slate-900 rounded-xl overflow-hidden group border border-slate-800 hover:border-teal-500/50 transition-all flex flex-col">
          <div className="p-8 flex-grow flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <Layout className="text-teal-400" size={32} />
              <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full">Dec '23 - Feb '24</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">Online Voting System</h3>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
              Developed a secure web application for online voting. Designed and implemented real-time vote recording and administrative functionalities for robust vote management and security.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">HTML/CSS</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">SQL</span>
              <span className="px-3 py-1 bg-slate-800 text-teal-400 text-xs rounded-full border border-slate-700">Web App</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-900/50 border border-teal-500/30 p-8 md:p-10 rounded-2xl shadow-[0_0_40px_rgba(20,184,166,0.05)] relative overflow-hidden">
        <BookOpen className="text-teal-500/10 absolute -right-10 -bottom-10" size={200} />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-teal-400" size={28} />
            <h2 className="text-2xl font-bold text-white">Notable Publication</h2>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-teal-50 mb-3 leading-snug max-w-4xl">
            Transformer-Based EEG Emotion Recognition Using Differential Entropy Features on the SEED-IV Dataset
          </h3>
          <p className="text-teal-400 font-mono mb-6 text-sm">Author: Sanjana HG</p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-4xl">
            This approach uses Transformer neural networks to classify four distinct human emotions from the SEED-IV dataset by analyzing the energy and complexity of brainwaves through Differential Entropy features. By leveraging self-attention, the model dynamically isolates the most relevant spatial and temporal brain activity, achieving state-of-the-art accuracy for brain-computer interfaces.
          </p>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="py-8 max-w-6xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <div className="flex items-center gap-4 mb-10">
            <GraduationCap className="text-teal-500" size={32} />
            <h2 className="text-3xl font-bold text-white">Education</h2>
          </div>
          
          <div className="space-y-8">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-teal-500/50 transition-colors">
              <div className="absolute top-0 left-0 w-1 h-full bg-teal-500"></div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-teal-300 transition-colors">B.E. in Artificial Intelligence & Data Science</h3>
              <p className="text-slate-400 font-semibold mb-3">RNS Institute of Technology</p>
              <div className="flex justify-between items-end">
                <p className="text-slate-500 text-sm">Bengaluru, India <br/> Dec 2022 - May 2026</p>
                <p className="text-teal-400 font-mono bg-teal-500/10 px-3 py-1 rounded-lg">CGPA: 8.6/10</p>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-700"></div>
              <h3 className="text-lg font-bold text-white mb-1">Pre-University (12th)</h3>
              <p className="text-slate-400 mb-3">PACE UM PU College, Shimoga</p>
              <div className="flex justify-between items-end">
                <p className="text-slate-500 text-sm">Jun 2021 - May 2022</p>
                <p className="text-slate-300 font-mono bg-slate-800 px-3 py-1 rounded-lg text-sm">Percentage: 90.67%</p>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-700"></div>
              <h3 className="text-lg font-bold text-white mb-1">Class 10 (CBSE)</h3>
              <p className="text-slate-400 mb-3">Jawahar Navodaya Vidyalaya, Davanagere</p>
              <div className="flex justify-between items-end">
                <p className="text-slate-500 text-sm">Jun 2019 - Apr 2020</p>
                <p className="text-slate-300 font-mono bg-slate-800 px-3 py-1 rounded-lg text-sm">Percentage: 83.80%</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-10">
            <Award className="text-teal-500" size={32} />
            <h2 className="text-3xl font-bold text-white">Achievements & More</h2>
          </div>
          
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
               Certifications
            </h3>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/50 flex justify-between items-center">
              <span className="text-slate-300 font-medium">NPTEL - Data Science for Engineers</span>
              <span className="text-teal-400 font-mono text-sm bg-teal-900/30 px-3 py-1 rounded-full border border-teal-500/20">Score: 60/100</span>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
               Achievements
            </h3>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/50">
              <p className="text-slate-300 flex items-center gap-3">
                <span className="text-amber-400 text-xl">🏆</span> 3rd Place, 5K Marathon at RNSIT (2024)
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4">Languages</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/50 flex flex-col gap-1">
                <span className="text-white font-medium">English</span> 
                <span className="text-slate-500 text-xs uppercase tracking-wider">Professional</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/50 flex flex-col gap-1">
                <span className="text-white font-medium">Kannada</span> 
                <span className="text-teal-500 text-xs uppercase tracking-wider">Native</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/50 flex flex-col gap-1">
                <span className="text-white font-medium">Hindi</span> 
                <span className="text-slate-500 text-xs uppercase tracking-wider">Professional</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/50 flex flex-col gap-1">
                <span className="text-white font-medium">Telugu</span> 
                <span className="text-slate-500 text-xs uppercase tracking-wider">Basic</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}