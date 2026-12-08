import FAQChatbot from "./components/FAQChatbot";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Cloud,
  Container,
  Mail,
  Menu,
  Network,
  Settings2,
  X,
} from "lucide-react";

const skills = [
  ["Microsoft Azure", "Cloud"],
  ["Docker", "Containers"],
  ["Kubernetes", "Orchestration"],
  ["Linux", "Operating System"],
  ["GitHub Actions", "CI/CD"],
  ["Jenkins", "Automation"],
  ["Terraform", "Infrastructure"],
  ["Nginx", "Web Server"],
  ["Git & GitHub", "Version control"],
  ["PowerShell", "Scripting"],
  ["MongoDB", "Database"],
  ["Networking", "Infrastructure"],
];

const projects = [
  {
    title: "Azure VM Deployment",
    category: "Cloud",
    description: "Provisioned and secured a Linux virtual machine on Azure, with networking, SSH access and remote administration.",
    stack: ["Azure", "Linux", "SSH"],
  },
  {
    title: "Kubernetes Deployment",
    category: "DevOps",
    description: "Containerized an application and managed deployments, services and scaling using Kubernetes resources.",
    stack: ["Docker", "Kubernetes", "YAML"],
  },
  {
    title: "LeadFlow AI CI/CD",
    category: "DevOps",
    description: "Built an automated application delivery workflow covering build, test, environment setup and deployment.",
    stack: ["GitHub Actions", "Docker", "Node.js"],
  },
  {
    title: "Nginx Reverse Proxy",
    category: "Cloud",
    description: "Configured Nginx as a secure reverse proxy for a web application hosted on a Linux Azure virtual machine.",
    stack: ["Linux", "Nginx", "Azure"],
  },
];

function App() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 420);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to home">
            <span className="brand-mark">D</span>
            <span>Devendra</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let's talk <ArrowRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability"><span /> Available for opportunities</div>
              <p className="eyebrow">DevOps Engineer</p>
              <h1>Devendra <span>Kumar Singh.</span></h1>
              <p className="hero-description">
                I build reliable cloud infrastructure and automate the path from code to production.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">View selected work <ArrowRight size={16} /></a>
                <a className="button secondary" href="mailto:ajjuxpro@gmail.com">Get in touch</a>
              </div>
              <div className="hero-meta">
                <span><Cloud size={15} /> Cloud & Infrastructure</span>
                <span><Settings2 size={15} /> Automation & CI/CD</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="profile-glow" />
              <div className="profile-frame">
                <img
                  src="/profile.jpg"
                  alt="Devendra Kumar Singh"
                  className="profile-photo"
                  onError={(event) => { event.currentTarget.style.display = "none"; }}
                />
                <div className="profile-placeholder">DS</div>
                <div className="photo-overlay">
                  <span>BASED IN INDIA</span>
                  <h3>Devendra Kumar Singh</h3>
                  <p>Cloud Â· DevOps Â· Infrastructure</p>
                </div>
              </div>
              <div className="floating-chip chip-one"><Cloud size={14} /> Microsoft Azure</div>
              <div className="floating-chip chip-two"><Container size={14} /> Docker & Kubernetes</div>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Profile highlights">
          <div className="container stats-grid">
            <div><strong>12+</strong><span>Technologies</span></div>
            <div><strong>04</strong><span>Featured projects</span></div>
            <div><strong>2026</strong><span>Graduation year</span></div>
            <div><strong>Always</strong><span>Learning mindset</span></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">01 / About</p>
              <h2 className="section-title">Building systems that are ready for <span>what comes next.</span></h2>
            </div>
            <div className="about-copy">
              <p>
                I am a Computer Science graduate focused on DevOps engineering, cloud computing and infrastructure automation.
              </p>
              <p>
                My practical experience includes Azure virtual machines, Linux administration, Docker, Kubernetes, Nginx and CI/CD workflows.
              </p>
              <div className="education">
                <span>Education</span>
                <strong>B.Tech â€” Computer Science & Engineering</strong>
                <small>Institute of Technology and Management, Gida Â· 2022â€“2026</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="skills">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / Technical skills</p>
                <h2 className="section-title">Tools for modern <span>delivery.</span></h2>
              </div>
              <p className="section-subtitle">A focused toolkit for cloud infrastructure, containers and automation.</p>
            </div>
            <div className="skills-grid">
              {skills.map(([name, type], index) => (
                <div className="skill-card" key={name}>
                  <div className="skill-number">{String(index + 1).padStart(2, "0")}</div>
                  <div><h3>{name}</h3><p>{type}</p></div>
                  <ArrowUp className="skill-arrow" size={15} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow">03 / Selected work</p>
                <h2 className="section-title">Projects with <span>purpose.</span></h2>
              </div>
              <div className="filters" aria-label="Filter projects">
                {["All", "Cloud", "DevOps"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={filter === item ? "filter active" : "filter"}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-top">
                    <span>{project.category} / 0{index + 1}</span>
                    <ArrowUp size={18} />
                  </div>
                  <div className="project-art" aria-hidden="true">
                    {project.category === "Cloud" ? <Cloud /> : <Network />}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container workflow-grid">
            <div>
              <p className="eyebrow">04 / Approach</p>
              <h2 className="section-title">From source code to <span>stable systems.</span></h2>
              <p className="section-subtitle">A straightforward approach built around repeatability and visibility.</p>
            </div>
            <div className="workflow-list">
              {[
                ["01", "Plan", "Clarify requirements and infrastructure needs."],
                ["02", "Build", "Develop and containerize application components."],
                ["03", "Automate", "Create repeatable CI/CD workflows."],
                ["04", "Operate", "Deploy, monitor and improve the system."],
              ].map(([number, title, description]) => (
                <div className="workflow-item" key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-card">
            <div>
              <p className="eyebrow">05 / Get in touch</p>
              <h2>Let's build something <span>reliable.</span></h2>
            </div>
            <div className="contact-actions">
              <p>Open to DevOps, cloud and infrastructure opportunities.</p>
              <a className="button primary" href="mailto:ajjuxpro@gmail.com">
                <Mail size={16} /> Send an email
              </a>
            </div>
          </div>
        </section>
      </main>

      {showTop && (
        <button
          className="back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">D</span><span>Devendra</span></a>
          <p>DevOps Engineer Â· Cloud & Infrastructure</p>
          <div className="social-links" aria-label="Social links">
            <a href="mailto:ajjuxpro@gmail.com" aria-label="Email"><Mail size={17} /></a>
            <a href="https://github.com/devendrasingh-cmd" aria-label="GitHub">GH</a>
            <a href="https://linkedin.com" aria-label="LinkedIn">IN</a>
          </div>
        </div>
      </footer>
          <FAQChatbot />
    </div>
  );
}

export default App;

