import React from "react";

const skills = [
  { name: "JavaScript", color: "bg-yellow-400 text-black" },
  { name: "TypeScript", color: "bg-blue-500 text-white" },
  { name: "Python", color: "bg-blue-700 text-white" },
  { name: "React", color: "bg-cyan-400 text-black" },
  { name: "Node.js", color: "bg-green-600 text-white" },
  { name: "Java", color: "bg-orange-500 text-white" },
  { name: "C++", color: "bg-blue-800 text-white" },
  { name: "Tailwind CSS", color: "bg-teal-500 text-white" },
  { name: "Git", color: "bg-red-500 text-white" },
  { name: "AI/ML", color: "bg-purple-600 text-white" },
];

const projects = [
  {
    title: "TaskFlow",
    desc: "Full-stack task management app with priority filtering and CRUD operations.",
    tech: ["Node.js", "Express", "MongoDB"],
    link: "https://github.com/moh2t/taskflow",
  },
  {
    title: "Sentiment Analyzer",
    desc: "NLP-powered sentiment analysis tool with a Flask web interface.",
    tech: ["Python", "Flask", "TextBlob"],
    link: "https://github.com/moh2t/sentiment-analyzer",
  },
  {
    title: "Portfolio",
    desc: "This website — my personal portfolio built with React & Tailwind.",
    tech: ["React", "Tailwind CSS"],
    link: "https://github.com/moh2t/portfolio",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-gray-950/80 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-white">Moh</span>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <p className="text-indigo-400 text-lg mb-2">Hi, I'm</p>
        <h1 className="text-6xl font-extrabold text-white mb-4">Moh</h1>
        <p className="text-xl text-gray-400 max-w-lg">
          CS Student & Developer — building for the web and beyond.
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-medium transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-gray-600 hover:border-gray-400 rounded-lg text-gray-300 font-medium transition"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed text-lg">
          I'm a Computer Science student passionate about building software that
          solves real problems. I enjoy working across the stack — from crafting
          clean frontend interfaces to building robust backend systems. I'm
          currently exploring AI/ML and systems programming alongside my web
          development work.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span
              key={s.name}
              className={`px-4 py-2 rounded-full text-sm font-medium ${s.color}`}
            >
              {s.name}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-3xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid gap-6">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="block p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-indigo-500 transition group"
            >
              <h3 className="text-xl font-semibold text-white group-hover:text-indigo-400 transition">
                {p.title}
              </h3>
              <p className="text-gray-400 mt-2">{p.desc}</p>
              <div className="flex gap-2 mt-4">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Let's Connect</h2>
        <p className="text-gray-400 mb-8">
          I'm always open to new opportunities and collaborations.
        </p>
        <a
          href="mailto:akinwunmimuhammed8@gmail.com"
          className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-medium transition"
        >
          Say Hello
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Moh. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;
