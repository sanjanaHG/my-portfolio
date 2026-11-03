import React, { useState, useEffect } from 'react';
import ParticleHero from './components/ParticleHero';
import {
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Briefcase,
  CodeXml,
  Cpu,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  Terminal,
  Trophy,
  X
} from 'lucide-react';

const sanjanaData = {
  name: "Sanjana H G",
  tagline: "Artificial Intelligence and Data Science student skilled in Python, C++, Deep Learning, Cloud, and Software Systems.",
  location: "Bengaluru, Karnataka, India",
  contact: "sanjuhg2004@gmail.com",
  phone: "+91-8618691410",
  linkedin: "https://www.linkedin.com/in/sanjana-h-g-8b4790321/",
  summary: "Artificial Intelligence and Data Science student with 4 years of education, skilled in programming languages like Python, C++, and C, and experienced in web development, language translation, and virtual server provisioning. Collaborative problem-solver with a broad technical background, eager to apply skills to solve complex challenges. Achieved a CGPA of 8.6/10 in B.E. in Artificial Intelligence & Data Science.",
  stats: [
    { id: 1, label: "CGPA", value: "8.6", icon: GraduationCap },
    { id: 2, label: "Tech Stack", value: "15+", icon: CodeXml },
    { id: 3, label: "Major Projects", value: "4+", icon: Terminal },
    { id: 4, label: "Publications & Certs", value: "2+", icon: Award }
  ],
  experience: [
    {
      role: "System Engineer",
      company: "Infosys",
      location: "Mysuru",
      date: "Aug 2026 - Present",
      desc: "Undergoing intensive enterprise software engineering training and developing scalable backend modules and object-oriented applications using Java and SQL."
    },
    {
      role: "Intern",
      company: "MindMatrix",
      location: "Bengaluru, Karnataka, India",
      date: "Jan 2026 - May 2026",
      desc: "Develop and optimize Android applications using Generative AI. Collaborate with the engineering team to design and deploy smart features for seamless mobile experiences."
    }
  ],
  education: [
    {
      degree: "B.E. in Artificial Intelligence & Data Science",
      school: "RNS Institute of Technology",
      location: "Bengaluru, Karnataka, India",
      date: "Dec 2022 - May 2026",
      score: "CGPA: 8.6/10.0"
    },
    {
      degree: "Pre-University (12th)",
      school: "PACE UM PU College, Shimoga",
      location: "Shimoga, Karnataka, India",
      date: "Jun 2021 - May 2022",
      score: "90.67%"
    },
    {
      degree: "Class 10 (CBSE)",
      school: "Jawahar Navodaya Vidyalaya, Davanagere",
      location: "Davanagere, Karnataka, India",
      date: "Jun 2019 - Apr 2020",
      score: "83.80%"
    }
  ],
  certifications: [
    {
      title: "NPTEL - Data Science for Engineers",
      score: "Score: 60/100",
      issuer: "NPTEL / IIT"
    }
  ],
  publication: {
    title: "Transformer-Based EEG Emotion Recognition Using Differential Entropy Features on the SEED-IV Dataset",
    authors: "Sanjana HG",
    abstract: "This approach uses Transformer neural networks to classify four distinct human emotions from the SEED-IV dataset by analyzing the energy and complexity of brainwaves through Differential Entropy features. By leveraging self-attention, the model dynamically isolates the most relevant spatial and temporal brain activity, achieving state-of-the-art accuracy for brain-computer interfaces."
  },
  achievement: {
    title: "3rd Place, 5K Marathon at RNSIT",
    year: "2024",
    detail: "Demonstrated endurance, stamina, and dedication by securing 3rd place in the annual 5K campus marathon."
  },
  languages: [
    { lang: "English", level: "Professional" },
    { lang: "Kannada", level: "Native" },
    { lang: "Hindi", level: "Professional" },
    { lang: "Telugu", level: "Basic" }
  ],
  skills: {
    programming: ["Python", "C++", "C", "SQL", "Java"],
    frontend: ["HTML", "CSS", "Tailwind CSS", "React"],
    tools: ["Power BI", "Microsoft Excel", "Docker", "Grafana", "Git", "Flutter", "Android Studio"],
    coreAreas: [
      "Machine Learning",
      "Data Science",
      "Deep Learning",
      "Generative AI",
      "Virtualization",
      "Networking",
      "Data Analytics",
      "Android Application Development"
    ],
    soft: ["Leadership", "Communication", "Teamwork & Collaboration", "Problem-Solving"]
  },
  modules: [
    {
      id: "neurosync",
      title: "NeuroSync Beats",
      category: "Artificial Intelligence & Deep Learning",
      shortDesc: "EEG-based emotion recognition system using deep learning to classify emotional states and generate personalized song recommendations.",
      videoUrl: "https://videos.pexels.com/video-files/3121459/3121459-uhd_2560_1440_24fps.mp4",
      details: {
        headline: "Brain-Computer Interface & Emotion AI",
        paragraphs: [
          "Developed an EEG-based emotion recognition system using Python and deep learning architectures.",
          "Analyzed brainwave data from diverse EEG datasets to classify emotional states accurately and generate personalized song recommendations to enhance user mood and psychological well-being."
        ],
        metrics: ["Python & Deep Learning", "EEG Datasets", "Emotion Classification"],
        cta: "Explore NeuroSync Beats"
      }
    },
    {
      id: "sandbox",
      title: "Sandbox Server",
      category: "DevOps & Cloud Infrastructure",
      shortDesc: "Provisioned a virtual server, deployed containerized applications with Docker, and implemented a full monitoring stack with Grafana.",
      videoUrl: "https://videos.pexels.com/video-files/2822238/2822238-uhd_2560_1440_24fps.mp4",
      details: {
        headline: "End-to-End Containerization Lab",
        paragraphs: [
          "Provisioned a virtual server and orchestrated containerized microservices and web applications utilizing Docker.",
          "Configured and deployed a comprehensive observability and monitoring stack using Grafana to track system resource utilization, container uptime, and real-time telemetry."
        ],
        metrics: ["Docker Containers", "Grafana Observability", "Virtual Server Lab"],
        cta: "Explore Cloud Architecture"
      }
    },
    {
      id: "bhasha",
      title: "Bhasha Bridge",
      category: "NLP & Language Localization",
      shortDesc: "Language translation and localization solution developed in Python, creating an intuitive tool for converting text to overcome linguistic barriers.",
      videoUrl: "https://videos.pexels.com/video-files/3141208/3141208-hd_1920_1080_25fps.mp4",
      details: {
        headline: "Multilingual Communication Platform",
        paragraphs: [
          "Engineered an automated language translation and localization pipeline in Python to support multi-dialect conversion.",
          "Designed a simple and effective interface for converting text rapidly, bridging linguistic gaps in enterprise and educational contexts."
        ],
        metrics: ["Python NLP", "Language Translation", "Text Localization"],
        cta: "Explore Translation Engine"
      }
    },
    {
      id: "voting",
      title: "Online Voting System",
      category: "Web Development & Security",
      shortDesc: "Secure web application for online voting using HTML, CSS, and SQL with real-time vote recording and administrative security.",
      videoUrl: "https://videos.pexels.com/video-files/3205827/3205827-hd_1920_1080_25fps.mp4",
      details: {
        headline: "Secure Real-Time Electronic Ballot",
        paragraphs: [
          "Developed a secure, responsive web application for election management and online voting utilizing HTML, CSS, and relational SQL databases.",
          "Designed and implemented real-time vote recording, cryptographic election integrity checks, and administrative security dashboards to prevent fraud."
        ],
        metrics: ["HTML5 & CSS3", "SQL Database", "Real-Time Audit Trail"],
        cta: "Explore Voting Portal"
      }
    }
  ]
};

// Top Navigation Bar
const Navbar = ({ activeTab, setActiveTab, onOpenMenu, onBookCall }) => (
  <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-teal-500/20 py-4 transition-all">
    <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <div 
        className="text-white font-bold text-xl tracking-widest uppercase flex items-center gap-2 cursor-pointer group"
        onClick={() => setActiveTab('profile')}
      >
        <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
          <BrainCircuit size={18} />
        </div>
        <span>SANJANA<span className="text-teal-400">.HG</span></span>
      </div>

      <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
        {[
          { id: 'profile', label: 'Profile' },
          { id: 'resume', label: 'Resume' },
          { id: 'skills', label: 'Skills & Certs' },
          { id: 'projects', label: 'Projects' },
          { id: 'contact', label: 'Contact' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`transition-all pb-1 border-b-2 cursor-pointer ${
              activeTab === tab.id
                ? 'text-teal-400 border-teal-400 shadow-[0_4px_12px_rgba(45,212,191,0.2)]'
                : 'text-zinc-400 border-transparent hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onBookCall}
          className="hidden md:inline-flex bg-teal-400 text-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-teal-300 transition-all shadow-[0_0_15px_rgba(45,212,191,0.3)] cursor-pointer"
        >
          Connect
        </button>
        <button
          onClick={onOpenMenu}
          className="text-white md:hidden p-1 cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu size={24} />
        </button>
      </div>
    </div>
  </nav>
);

// Profile Section with Particle Hero
const ProfileSection = ({ setActiveTab, onOpenConnect }) => (
  <div className="relative min-h-screen flex flex-col pt-16 animate-in fade-in duration-700">
    <ParticleHero
      onExploreProjects={() => setActiveTab('projects')}
      onOpenConnect={onOpenConnect}
    />

    {/* Stats Bar */}
    <div className="relative z-20 bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
        {sanjanaData.stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className="text-center group">
              <div className="flex justify-center mb-4 text-zinc-600 group-hover:text-teal-400 transition-colors duration-500">
                <Icon size={32} />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-white">
                {stat.value}
              </div>
              <div className="text-sm font-mono tracking-widest text-zinc-500 uppercase">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

// Resume Section - Completely Separated Work Experience & Education
const ResumeSection = () => (
  <div className="relative min-h-screen pt-28 pb-20 px-6 animate-in fade-in duration-700">
    <div className="fixed inset-0 z-0 pointer-events-none">
      <video
        src="https://videos.pexels.com/video-files/3121459/3121459-uhd_2560_1440_24fps.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
    </div>

    <div className="relative z-10 max-w-5xl mx-auto space-y-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-8 border-b border-white/10">
        <div>
          <span className="text-teal-400 font-mono text-xs uppercase tracking-widest mb-1 block">
            Curriculum Vitae
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Sanjana H G</h2>
          <p className="text-base md:text-lg text-zinc-400 font-light mt-2 max-w-2xl leading-relaxed">
            {sanjanaData.summary}
          </p>
        </div>
        <a
          href="/Sanjana_HG_Resume.pdf"
          download="Sanjana_HG_Resume.pdf"
          className="flex items-center gap-2 bg-teal-400 text-black px-8 py-3.5 rounded-full font-bold hover:bg-teal-300 transition-colors shrink-0 shadow-[0_0_20px_rgba(45,212,191,0.3)] cursor-pointer"
        >
          <Download size={20} />
          <span>Download PDF</span>
        </a>
      </div>

      {/* 1. SEPARATE WORK EXPERIENCE SECTION */}
      <section className="space-y-8">
        <div>
          <span className="text-teal-400 font-mono text-xs uppercase tracking-widest mb-1 block">
            Career Journey
          </span>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <Briefcase className="text-teal-400" /> Work Experience
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {sanjanaData.experience.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:border-teal-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-teal-400 font-medium text-lg mt-0.5">{exp.company}</p>
                    <p className="text-zinc-500 text-xs flex items-center gap-1 mt-1">
                      <MapPin size={12} /> {exp.location}
                    </p>
                  </div>
                  <span className="bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs px-3.5 py-1.5 rounded-full font-mono shrink-0 whitespace-nowrap">
                    {exp.date}
                  </span>
                </div>
                <p className="text-zinc-300 leading-relaxed text-sm md:text-base mb-6">
                  {exp.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {idx === 0
                  ? ['Java', 'SQL', 'Backend Architecture', 'OOP', 'Enterprise Systems'].map((t, i) => (
                      <span key={i} className="text-xs bg-white/5 text-zinc-300 px-2.5 py-1 rounded-md font-mono">
                        {t}
                      </span>
                    ))
                  : ['Android Apps', 'Generative AI', 'Mobile Development', 'UI/UX'].map((t, i) => (
                      <span key={i} className="text-xs bg-white/5 text-zinc-300 px-2.5 py-1 rounded-md font-mono">
                        {t}
                      </span>
                    ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. SEPARATE EDUCATION SECTION */}
      <section className="space-y-8 pt-6 border-t border-white/10">
        <div>
          <span className="text-teal-400 font-mono text-xs uppercase tracking-widest mb-1 block">
            Academic Track
          </span>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <GraduationCap className="text-teal-400" /> Education
          </h2>
        </div>

        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-teal-500/30 before:to-transparent">
          {sanjanaData.education.map((edu, idx) => (
            <div
              key={idx}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-teal-500/40 bg-zinc-900 text-teal-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <div className="w-2.5 h-2.5 bg-teal-400 rounded-full shadow-[0_0_8px_#2dd4bf]" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-teal-500/40 transition-colors">
                <div className="flex flex-col xl:flex-row xl:justify-between xl:items-start mb-2 gap-2">
                  <h3 className="font-bold text-white text-base md:text-lg">{edu.degree}</h3>
                  <span className="text-teal-300 bg-teal-500/20 border border-teal-500/30 px-3 py-1 rounded-md text-xs md:text-sm font-bold font-mono shrink-0 whitespace-nowrap">
                    {edu.score}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm mb-1">{edu.school}</p>
                <p className="text-zinc-500 text-xs mb-3 flex items-center gap-1">
                  <MapPin size={12} /> {edu.location}
                </p>
                <div className="flex gap-3 text-xs font-mono text-zinc-500">
                  <span>{edu.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ACHIEVEMENTS & LANGUAGES */}
      <section className="grid md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
        <div className="bg-gradient-to-br from-teal-950/40 to-black border border-teal-500/30 p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="text-teal-400" size={24} />
              <h3 className="text-xl font-bold text-white">Marathon Achievement</h3>
            </div>
            <p className="text-teal-200 font-semibold text-lg">{sanjanaData.achievement.title}</p>
            <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-mono px-2.5 py-0.5 rounded-full mt-1 mb-3">
              Year: {sanjanaData.achievement.year}
            </span>
            <p className="text-zinc-400 text-sm leading-relaxed">{sanjanaData.achievement.detail}</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Languages className="text-teal-400" size={22} /> Languages
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {sanjanaData.languages.map((l, i) => (
              <div key={i} className="flex justify-between items-center bg-black/50 px-4 py-3 rounded-2xl border border-white/5 text-sm">
                <span className="text-zinc-200 font-medium">{l.lang}</span>
                <span className="text-teal-400 text-xs font-mono bg-teal-500/10 px-2 py-0.5 rounded-md">{l.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  </div>
);

// Skills & Certifications Section
const SkillsSection = () => (
  <div className="relative min-h-screen pt-28 pb-20 px-6 animate-in fade-in duration-700">
    <div className="fixed inset-0 z-0 pointer-events-none">
      <video
        src="https://videos.pexels.com/video-files/3121459/3121459-uhd_2560_1440_24fps.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
    </div>

    <div className="relative z-10 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Technical Skills */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
            <CodeXml className="text-teal-400" /> Technical Skills
          </h2>
          <div className="grid gap-6">
            {[
              { title: "Programming Languages", items: sanjanaData.skills.programming },
              { title: "Frontend Technologies", items: sanjanaData.skills.frontend },
              { title: "Tools & Platforms", items: sanjanaData.skills.tools },
              { title: "Core Areas & AI", items: sanjanaData.skills.coreAreas },
              { title: "Soft Skills", items: sanjanaData.skills.soft }
            ].map((category, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-teal-500/40 transition-colors"
              >
                <h3 className="text-xs uppercase tracking-widest text-teal-400 mb-4 font-mono">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="bg-white/10 hover:bg-teal-500/20 hover:text-teal-300 text-white text-sm px-3 py-1.5 rounded-lg font-medium transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications & Certifications */}
        <section className="space-y-8">
          {/* Research Publication */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
              <BookOpen className="text-teal-400" /> Research & Publications
            </h2>
            <div className="bg-gradient-to-br from-teal-950/40 via-black to-zinc-950 border border-teal-500/30 p-8 rounded-3xl">
              <div className="inline-block bg-teal-500/20 text-teal-300 text-xs px-3 py-1 rounded-full font-mono mb-4 border border-teal-500/30">
                SEED-IV Dataset • BCI Research
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-snug">
                {sanjanaData.publication.title}
              </h3>
              <p className="text-teal-400 text-sm font-medium mb-4">
                Author: {sanjanaData.publication.authors}
              </p>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {sanjanaData.publication.abstract}
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
              <Award className="text-teal-400" /> Certifications
            </h2>
            <div className="grid gap-4">
              {sanjanaData.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:border-teal-500/40 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Award className="text-teal-400 shrink-0" size={28} />
                    <div>
                      <h4 className="text-zinc-100 font-bold text-base">{cert.title}</h4>
                      <p className="text-zinc-500 text-xs">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="bg-teal-500/20 text-teal-300 text-xs font-mono px-3 py-1 rounded-full border border-teal-500/30">
                    {cert.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
);

// Projects Section
const ProjectsSection = ({ setActiveModule }) => (
  <div className="relative min-h-screen pt-28 pb-20 px-6 animate-in fade-in duration-700">
    <div className="fixed inset-0 z-0 pointer-events-none">
      <video
        src="https://videos.pexels.com/video-files/4006008/4006008-uhd_2560_1440_25fps.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-zinc-950/90" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="mb-12">
        <span className="text-teal-400 font-mono text-xs uppercase tracking-widest mb-1 block">
          Featured Engineering
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Technical Projects</h2>
        <p className="text-xl text-zinc-400 font-light">
          Click any module to inspect architecture, methodologies, and technologies used.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sanjanaData.modules.map((mod) => (
          <div
            key={mod.id}
            onClick={() => setActiveModule(mod)}
            className="group relative overflow-hidden rounded-3xl cursor-pointer bg-zinc-900 aspect-video md:aspect-[4/3] border border-white/10 hover:border-teal-500/40 transition-all shadow-xl"
          >
            <video
              src={mod.videoUrl}
              autoPlay={false}
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-100"
              onMouseOver={(e) => e.currentTarget.play()}
              onMouseOut={(e) => e.currentTarget.pause()}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
            <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-teal-400 mb-3">
                {mod.category}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-3 text-white">
                {mod.title}
              </h3>
              <p className="text-zinc-300 line-clamp-2 max-w-md text-sm md:text-base">
                {mod.shortDesc}
              </p>
            </div>
            <div className="absolute top-8 right-8 w-12 h-12 bg-teal-500/20 border border-teal-500/40 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Play size={20} className="text-teal-300 ml-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Contact Section
const ContactSection = () => (
  <div className="relative min-h-screen flex items-center justify-center pt-20 px-6 animate-in fade-in duration-700">
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
    </div>

    <div className="relative z-10 max-w-4xl mx-auto text-center">
      <div className="w-20 h-20 bg-teal-500/10 border border-teal-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(45,212,191,0.2)]">
        <Mail size={32} className="text-teal-400" />
      </div>
      <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight text-white">
        Let's Connect.
      </h2>
      <p className="text-xl text-zinc-400 mb-12 font-light max-w-2xl mx-auto">
        Interested in collaborating on AI, Machine Learning, Cloud, or Software Engineering initiatives? Feel free to reach out directly.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => (window.location.href = `mailto:${sanjanaData.contact}`)}
          className="bg-teal-400 text-black px-8 py-4 rounded-full font-bold hover:bg-teal-300 transition-colors shadow-[0_0_20px_rgba(45,212,191,0.3)] cursor-pointer"
        >
          Email Sanjana Directly
        </button>
        <button
          onClick={() => window.open(sanjanaData.linkedin, '_blank')}
          className="flex items-center justify-center gap-2 border border-teal-500/30 bg-teal-950/30 px-8 py-4 rounded-full font-bold hover:bg-teal-900/40 transition-colors text-teal-200 cursor-pointer"
        >
          <span>View LinkedIn Profile</span>
        </button>
      </div>
    </div>
  </div>
);

// Project Detail Modal
const ProjectModal = ({ module: mod, onClose }) => {
  if (!mod) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <video
          src={mod.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-50 text-white/70 hover:text-white bg-white/10 rounded-full p-2 transition-colors cursor-pointer"
        aria-label="Close modal"
      >
        <X size={24} />
      </button>

      <div className="relative z-10 max-w-5xl w-full mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-teal-400 font-mono tracking-widest text-sm uppercase mb-4 block">
            {mod.category}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {mod.title}
          </h2>
          <div className="space-y-4 text-zinc-300 text-base md:text-lg leading-relaxed mb-8">
            {mod.details.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <button
            onClick={() => (window.location.href = `mailto:${sanjanaData.contact}?subject=Inquiry%20regarding%20${encodeURIComponent(mod.title)}`)}
            className="group flex items-center gap-3 bg-teal-400 text-black px-8 py-4 rounded-full font-bold hover:bg-teal-300 transition-all cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.3)]"
          >
            <span>{mod.details.cta}</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="space-y-6">
          {mod.details.metrics.map((metric, idx) => (
            <div key={idx} className="border-l-2 border-teal-500/40 pl-6 py-2">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{metric}</div>
              <div className="text-xs text-teal-400 uppercase tracking-wider font-mono">
                Technology Pillar
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [activeModule, setActiveModule] = useState(null);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (activeModule || isConnectOpen || isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [activeModule, isConnectOpen, isMenuOpen]);

  return (
    <div className="bg-black min-h-screen text-white selection:bg-teal-400 selection:text-black font-sans">
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsMenuOpen(false);
        }}
        onOpenMenu={() => setIsMenuOpen(true)}
        onBookCall={() => setIsConnectOpen(true)}
      />

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col p-6 animate-in slide-in-from-top duration-300">
          <div className="flex justify-between items-center mb-12">
            <span className="text-teal-400 font-bold tracking-widest">SANJANA.HG</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-white p-2 cursor-pointer"
              aria-label="Close menu"
            >
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col gap-8 text-2xl font-bold">
            {['profile', 'resume', 'skills', 'projects', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setIsMenuOpen(false);
                }}
                className={`text-left capitalize cursor-pointer ${
                  activeTab === tab ? 'text-teal-400' : 'text-zinc-500'
                }`}
              >
                {tab === 'skills' ? 'Skills & Certs' : tab}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Tab Content */}
      <main className="relative min-h-screen">
        {activeTab === 'profile' && (
          <ProfileSection
            setActiveTab={setActiveTab}
            onOpenConnect={() => setIsConnectOpen(true)}
          />
        )}
        {activeTab === 'resume' && <ResumeSection />}
        {activeTab === 'skills' && <SkillsSection />}
        {activeTab === 'projects' && <ProjectsSection setActiveModule={setActiveModule} />}
        {activeTab === 'contact' && <ContactSection />}
      </main>

      {/* Project Detail Modal */}
      <ProjectModal module={activeModule} onClose={() => setActiveModule(null)} />

      {/* Connect Modal */}
      {isConnectOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-900 border border-teal-500/30 p-8 md:p-12 rounded-3xl max-w-lg w-full mx-4 relative shadow-[0_0_40px_rgba(45,212,191,0.15)]">
            <button
              onClick={() => setIsConnectOpen(false)}
              className="absolute top-6 right-6 text-zinc-500 hover:text-white cursor-pointer"
              aria-label="Close connect modal"
            >
              <X size={24} />
            </button>
            <h3 className="text-3xl font-bold mb-2">Connect with Sanjana</h3>
            <p className="text-zinc-400 mb-8 text-sm">
              Reach out to discuss engineering opportunities, AI research, collaborations, or cloud projects.
            </p>
            <div className="space-y-4">
              <div className="bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white flex justify-between items-center">
                <span className="text-zinc-500 text-sm">Email</span>
                <span className="font-mono text-sm text-teal-300">{sanjanaData.contact}</span>
              </div>
              <div className="bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white flex justify-between items-center">
                <span className="text-zinc-500 text-sm">Phone</span>
                <span className="font-mono text-sm text-teal-300">{sanjanaData.phone}</span>
              </div>
              <div className="bg-black border border-zinc-800 rounded-xl px-4 py-4 text-white flex justify-between items-center">
                <span className="text-zinc-500 text-sm">Location</span>
                <span className="font-mono text-sm text-zinc-300">{sanjanaData.location}</span>
              </div>
              <button
                onClick={() => (window.location.href = `mailto:${sanjanaData.contact}`)}
                className="w-full bg-teal-400 text-black font-bold rounded-xl px-4 py-4 mt-4 hover:bg-teal-300 transition-colors shadow-[0_0_20px_rgba(45,212,191,0.3)] cursor-pointer"
              >
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
