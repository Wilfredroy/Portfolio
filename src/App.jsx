import { useState, useEffect, useRef } from 'react'
import './App.css'

const normalize = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/gi, "")
    .trim();
};

const containsAny = (text, keywords) => {
  return keywords.some(word => text.includes(word));
};

const ruleEngine = (query) => {

  const q = normalize(query);

  /* INTRODUCTION */

  if (
    containsAny(q, ["who", "about", "introduce"]) &&
    containsAny(q, ["wilfred", "he", "developer"])
  ) {
    return "Wilfred Roy is a Full Stack Developer and AI enthusiast currently pursuing a B.Tech in Artificial Intelligence and Data Science at SNS College of Engineering, Coimbatore.";
  }


  /* EDUCATION */

  if (
    containsAny(q, ["study", "studies", "studying", "pursuing", "degree", "field", "course", "education"])
  ) {
    return "Wilfred Roy is pursuing a B.Tech in Artificial Intelligence and Data Science at SNS College of Engineering, Coimbatore.";
  }

  if (
    containsAny(q, ["college", "university", "institution"])
  ) {
    return "Wilfred Roy studies at SNS College of Engineering in Coimbatore.";
  }

  if (
    containsAny(q, ["cgpa", "grade", "score", "academic"])
  ) {
    return "Wilfred Roy currently holds a CGPA of 8.54 in his B.Tech program.";
  }

  if (
    containsAny(q, ["graduate", "graduation", "finish", "complete degree"])
  ) {
    return "Wilfred Roy is expected to graduate in April 2026.";
  }


  /* SKILLS */

const skills = {
  python: "Yes. Wilfred has strong experience with Python and uses it for backend development, AI systems, and automation tools.",
  javascript: "Yes. Wilfred uses JavaScript primarily for frontend development with React and for full stack applications.",
  java: "Wilfred has foundational knowledge in Java and understands object-oriented programming concepts using it.",
  react: "Yes. Wilfred builds responsive frontend interfaces using React and has developed several production style web applications.",
  flask: "Yes. Wilfred develops backend APIs and AI powered applications using Flask.",
  fastapi: "Wilfred has experience building high performance backend services using FastAPI.",
  node: "Wilfred has worked with Node.js for backend service development and full stack applications.",
  mongodb: "Wilfred uses MongoDB for NoSQL data storage in web applications.",
  sql: "Wilfred has experience working with SQL databases for structured data management.",
  nlp: "Wilfred has experience working with Natural Language Processing techniques for AI driven applications.",
  huggingface: "Wilfred has worked with HuggingFace tools for working with NLP models and AI pipelines.",
  ollama: "Wilfred uses Ollama to run large language models locally for offline AI systems.",
  selenium: "Wilfred uses Selenium for browser automation and workflow automation tasks.",
  git: "Wilfred uses Git for version control and collaborative development."
};

const skillVerificationWords = [
  "know",
  "experience",
  "familiar",
  "use",
  "work",
  "worked",
  "skilled",
  "good",
  "expert",
  "proficient"
];
/* SKILL VERIFICATION */

for (const skill in skills) {

  if (
    q.includes(skill) &&
    skillVerificationWords.some(word => q.includes(word)) ||
    q.startsWith("does he know") ||
    q.startsWith("does wilfred know")
  ) {
    return skills[skill];
  }

}


  /* INTERNSHIP */

  if (
    containsAny(q, ["internship", "ceeras"])
  ) {
    return "Wilfred completed a 6-month internship at Ceeras as a Full Stack Developer where he worked on frontend development, backend fixes, and performance optimization.";
  }

  if (
    containsAny(q, ["responsibility", "work", "role"]) &&
    containsAny(q, ["internship", "ceeras"])
  ) {
    return "During his internship at Ceeras, Wilfred developed frontend components using React, fixed backend issues with Python, and improved application performance.";
  }


  /* GHOST PROJECT */

  if (
    containsAny(q, ["ghost"])
  ) {
    return "GHOST is an offline AI Operator built by Wilfred Roy. It automates tasks locally on a computer and improves productivity by launching apps and executing workflows without relying on cloud AI services.";
  }

  if (
    containsAny(q, ["ghost", "ai operator"]) &&
    containsAny(q, ["technology", "stack", "built", "developed"])
  ) {
    return "GHOST was developed using Python and Ollama to run AI models locally without internet dependency.";
  }


  /* PREPMIND */

  if (
    containsAny(q, ["prepmind", "interview platform", "mock interview"])
  ) {
    return "PrepMind is an AI powered interview preparation platform that simulates HR interviews and generates personalized questions from a user's resume.";
  }

  if (
    containsAny(q, ["resume parsing", "parse resume"])
  ) {
    return "PrepMind extracts resume data using PyPDF and NLP processing before sending the data to an LLM to generate interview questions.";
  }

  if (
    containsAny(q, ["llama", "llm", "model"])
  ) {
    return "PrepMind uses the LLAMA 3.3 70B language model integrated through the Groq API.";
  }


  /* CAREER PLATFORM */

  if (
    containsAny(q, ["career evaluation", "career platform", "career recommendation"])
  ) {
    return "The Career Evaluation Platform analyzes user answers to structured questions and recommends suitable career paths based on their mindset, skills, and interests.";
  }

  if (
    containsAny(q, ["career", "recommendation", "career path"])
  ) {
    return "The system evaluates responses using a rule based backend engine to determine the most suitable career direction.";
  }


  /* CONTACT */

  if (
    containsAny(q, ["contact", "email", "reach"])
  ) {
    return "You can reach Wilfred Roy via email at wilfredroy97@gmail.com.";
  }

  return "Thank you for your question. If you would like more details, please contact Wilfred Roy directly.";
};

function AIAssistant({ placeholder }) {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [active, setActive] = useState(false);

  const handleAsk = () => {
    const query = input.trim();
    if (!query) return;
    setResponse('Analyzing query...');
    setActive(true);
    setTimeout(() => setResponse(ruleEngine(query)), 500);
  };

  return (
    <div className="ai-assistant-card">
      <div className="ai-header"><span></span> Ask AI Assistant</div>
      <div className="ai-input-group">
        <input
          type="text"
          className="ai-input"
          placeholder={placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
        />
        <button className="ai-ask-btn" onClick={handleAsk}>→</button>
      </div>
      {active && <div className="ai-response active">{response}</div>}
    </div>
  );
}

function App() {
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const Day = days[new Date().getDay()];

  // Navbar scroll effect
  useEffect(() => {
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fade-in scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="aurora-bg">
        <div className="aurora-blob-1"></div>
        <div className="aurora-blob-2"></div>
      </div>
      <div className="noise-overlay"></div>

      <nav id="navbar">
        <div className="logo">wilfred.</div>
        <ul className="nav-links">
          <li><a href="#home">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>
        <a href="#contact" className="btn-outline">Contact Me</a>
      </nav>

      <section id="home">
        <div className="badge fade-in" style={{ fontSize: '1.1rem', padding: '0.5rem 1.5rem' }}>
          Happy {Day}
        </div>
        <h1 className="hero-title fade-in">Engineering the Web,<br /><i>Empowered</i> by AI</h1>
        <p className="hero-desc fade-in">
          I'm Wilfred Roy, a Full Stack Developer specializing in React, Node.js, and Python, with a strong focus on building intelligent web applications and Generative AI platforms.
        </p>
        <div className="fade-in">
          <a href="#projects" className="btn-primary">View My Work</a>
        </div>
        <p className="hero-disclaimer fade-in">B.Tech in AI & Data Science (Expected 2026)</p>
        <div className="trusted-by fade-in">
          <p>Certified By Industry Leaders</p>
          <div className="logos">
            <span>AWS</span><span>Oracle</span><span>Google</span><span>IBM</span><span>Nasscom</span>
          </div>
        </div>
      </section>

      <section id="about">
        <h2 className="section-title fade-in">About Me</h2>
        <p className="section-subtitle fade-in">Crafting digital experiences at the intersection of full stack engineering and artificial intelligence.</p>
        <div className="glass-card fade-in" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            I am a Full Stack Developer currently pursuing my B.Tech in Artificial Intelligence and Data Science at SNS College of Engineering (graduating May 2026). I have a proven track record of delivering production-ready web applications using Python, Flask, React, and Node.js.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
            During my internship at Ceeras, I developed reusable React components and integrated Express.js APIs, improving page load times by 30%. I am deeply passionate about integrating advanced Generative AI (like LLAMA 3) into practical, real-world platforms.
          </p>
        </div>
        <div className="ai-assistant-wrapper fade-in">
          <AIAssistant placeholder="e.g., What is his main focus?" />
        </div>
      </section>

      <section id="skills">
        <h2 className="section-title fade-in">My Expertise</h2>
        <p className="section-subtitle fade-in">Technologies I use to bring ideas to life.</p>
        <div className="skills-grid fade-in">
          {['Python & Java','React & JavaScript','Node.js & Express.js','Flask & REST APIs',
            'Generative AI (LLAMA)','NLP & Hugging Face','MongoDB & SQL','Selenium & Automation']
            .map(skill => <div key={skill} className="skill-pill">{skill}</div>)}
        </div>
        <div className="ai-assistant-wrapper fade-in">
          <AIAssistant placeholder="What technologies are used?" />
        </div>
      </section>

      <section id="projects">
        <h2 className="section-title fade-in">Selected Work</h2>
        <p className="section-subtitle fade-in">A showcase of intelligent systems and web applications.</p>
        <div className="projects-grid fade-in">
          {[
            { title: 'PrepMind - AI Interview Coach', desc: 'An AI-powered interview platform using LLAMA 3.3 70B that parses PDF resumes and conducts tailored 8-question mock interviews with scored feedback.', tags: ['Python','Flask','LLAMA 3.3','Groq API'] },
            { title: 'GHOST - AI Desktop Assistant', desc: 'A voice-activated Python assistant that processes speech input and executes 15+ system and browser automation tasks, reducing manual effort by 60%.', tags: ['Python','Flask','Selenium'] },
            { title: 'Career Evaluation Platform', desc: 'A full-stack career evaluation tool that processes user form inputs in real-time to generate customized career path recommendations backed by a Node.js database schema.', tags: ['React','Node.js','Express'] },
            { title: 'Ceeras Client Dashboards', desc: 'Developed reusable React components and integrated Express.js APIs for 3 client applications during my full-stack internship, improving page load speeds by 30%.', tags: ['React','MongoDB','REST APIs'] },
          ].map(p => (
            <div key={p.title} className="glass-card project-card">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="tech-tags">
                {p.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div className="ai-assistant-wrapper fade-in">
          <AIAssistant placeholder="e.g., How does GHOST work?" />
        </div>
      </section>

<section id="contact">
  <h2 className="section-title fade-in">Let's Connect</h2>
  <p className="section-subtitle fade-in">Reach out to discuss opportunities or collaboration.</p>

  <div className="contact-container fade-in">
    <div className="contact-links" style={{ flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
      
      <a 
        href="mailto:wilfredroy97@gmail.com" 
        className="btn-primary"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
      >
        ✉ Send Email
      </a>

      <a href="tel:+91 8610841032" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
        📞 +91 8610841032
      </a>

      <a href="https://linkedin.com/in/wilfred-roy" target="_blank" rel="noreferrer" 
         style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
        LinkedIn
      </a>

      <a href="https://github.com/Wilfredroy" target="_blank" rel="noreferrer"
         style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
        GitHub
      </a>

    </div>
  </div>
</section>

      <footer>
        <p>© Wilfred Roy – Built with precision and elegant design principles.</p>
      </footer>
    </>
  );
}

export default App