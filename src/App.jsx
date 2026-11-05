
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "SmartSkillPath",
    category: "CAREER RECOMMENDATION PLATFORM",
    description:
      "A career guidance platform that helps users explore career paths and discover the skills they need to develop.",
    tags: ["React", "Python", "UI/UX"],
    symbol: "✳",
    style: "purple",
    links: [
      { label: "GitHub Repository", url: "https://github.com/Hibashakeel/SmartSkillPath-V2" },
    ],
  },
  {
    number: "02",
    title: "CareTrack",
    category: "HEALTHCARE MONITORING SYSTEM",
    description:
      "A patient self-monitoring platform connecting patients with healthcare staff through daily reports and updates.",
    tags: ["React", "Firebase", "HCI"],
    symbol: "✚",
    style: "blue",
    links: [
      { label: "GitHub Repository", url: "https://github.com/Hibashakeel/CareTrack_v-1.0" },
    ],
  },
  {
    number: "03",
    title: "Phishing URL Detection",
    category: "CYBERSECURITY & BUSINESS INTELLIGENCE",
    description:
      "A phishing website detection project combining URL analysis, research, and Tableau visualizations to explore phishing and legitimate websites.",
    tags: ["Python", "Tableau", "BI"],
    symbol: "⌁",
    style: "orange",
    links: [
      { label: "GitHub Repository", url: "https://github.com/Hibashakeel/PhishingWebsiteDetection_ML-BI" },
    ],
  },
  {
    number: "04",
    title: "ItemNest",
    category: "FOUND & LOST PORTAL",
    description:
      "A web-based portal focused on connecting people with lost and found items.",
    tags: ["PHP", "Web Development"],
    symbol: "⌂",
    style: "pink",
    links: [
      { label: "GitHub Repository", url: "https://github.com/Hibashakeel/ItemNest_Found-Lost_Portal" },
    ],
  },
  {
    number: "05",
    title: "Trinity Protocol",
    category: "FUTURISTIC INTERACTIVE LANDING PAGE",
    description:
      "An immersive landing page featuring a custom animated cursor, gradient scroll progress, Canvas swirl animations, and responsive glassmorphism UI.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    symbol: "✦",
    style: "purple",
    links: [
      { label: "GitHub Repository", url: "https://github.com/Hibashakeel/Trinity_Protocol" },
    ],
  },
  {
    number: "06",
    title: "DaskFlow",
    category: "PARALLEL DATA PROCESSING PLATFORM",
    description:
      "An educational platform demonstrating parallel and distributed data processing with dataset uploads, processing workflows, analytics, and Dask cluster monitoring.",
    tags: ["React", "Python", "Dask", "Flask"],
    symbol: "⟳",
    style: "blue",
    links: [
      { label: "GitHub Repository", url: "https://github.com/Hibashakeel/DaskFlow" },
    ],
  },
];

const certificates = [
  {
    number: "01",
    title: "Global MOOC on the Ethics of AI",
    organization: "UNESCO",
    skill: "Artificial Intelligence Ethics",
    image: "/certificates/ethics-of-ai.png",
    color: "certificate-purple",
  },
  {
    number: "02",
    title: "Foundations of Cybersecurity",
    organization: "Google",
    skill: "Cybersecurity",
    image: "/certificates/foundations-cybersecurity.png",
    color: "certificate-blue",
  },
  {
    number: "03",
    title: "Google Digital Marketing & E-commerce",
    organization: "Google",
    skill: "Digital Marketing",
    image: "/certificates/digital-marketing.png",
    color: "certificate-orange",
  },
  {
    number: "04",
    title: "Google Prompting Essentials",
    organization: "Google",
    skill: "Prompt Engineering",
    image: "/certificates/prompting-essentials.png",
    color: "certificate-pink",
  },
  {
    number: "05",
    title: "Create a Mockup in Figma",
    organization: "Add organization",
    skill: "UI/UX Design",
    image: "/certificates/figma-mockup.png",
    color: "certificate-cyan",
  },
  {
    number: "06",
    title: "Use Canva to Design Digital Course Collateral",
    organization: "Add organization",
    skill: "Graphic Design",
    image: "/certificates/canva-design.png",
    color: "certificate-green",
  },
];

const skills = [
  "JavaScript",
  "React",
  "HTML & CSS",
  "Python",
  "Java",
  "SQL",
  "Firebase",
  "Figma",
  "Power BI",
  "Tableau",
  "GitHub",
  "UI/UX Design",
];

const experiences = [
  {
    number: "01",
    organization: "Grandnetx",
    role: "Business Developer",
    duration: "October 2026 – Present",
    status: "Currently working",
    description: "Professional experience in business development.",
    style: "experience-purple",
    symbol: "↗",
  },
  {
    number: "02",
    organization: "ConnecToLead",
    role: "Operations Manager",
    duration: "April 2026 – October 2026",
    status: "Completed",
    description: "Professional experience in operations management.",
    style: "experience-blue",
    symbol: "◈",
  },
  {
    number: "03",
    organization: "ConnecToLead",
    role: "Graphic Design Intern",
    duration: "January 2026",
    status: "Internship",
    description: "Graphic design internship experience.",
    style: "experience-orange",
    symbol: "✳",
  },
  {
    number: "04",
    organization: "Universal Grammar Secondary School",
    role: "Computer Science Teacher",
    duration: "2022 – 2023",
    status: "Teaching experience",
    description: "Experience teaching Computer Science.",
    style: "experience-pink",
    symbol: "▤",
  },
];

const leadership = [
  {
    number: "01",
    organization: "JTECH'26",
    role: "Head of Graphics",
    duration: "2026",
    description: "Leadership role in the graphics team.",
    symbol: "✦",
    style: "leadership-purple",
  },
  {
    number: "02",
    organization: "She Matters",
    role: "Ambassador",
    duration: "August – September 2026",
    description: "Represented the organization as an ambassador.",
    symbol: "◇",
    style: "leadership-orange",
  },
  {
    number: "03",
    organization: "PALS Karachi Central Chapter",
    role: "Graphic Director",
    duration: "Date not specified",
    description: "Leadership role in graphic design.",
    symbol: "✳",
    style: "leadership-blue",
  },
];

function CertificateCard({ certificate, index, onPreview }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      className="certificate-card"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
    >
      <button
        className="certificate-image-button"
        onClick={() => onPreview(certificate)}
        aria-label={`Preview ${certificate.title}`}
      >
        {!imageError ? (
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate`}
            className="certificate-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={`certificate-placeholder ${certificate.color}`}>
            <span className="placeholder-icon">✦</span>
            <span className="placeholder-label">CERTIFICATE</span>
            <strong>{certificate.title}</strong>
            <span className="placeholder-organization">
              {certificate.organization}
            </span>
            <span className="placeholder-upload">
              Add your certificate image
            </span>
          </div>
        )}

        <span className="certificate-view">View certificate ↗</span>
      </button>

      <div className="certificate-info">
        <span className="certificate-number">
          CERTIFICATE {certificate.number}
        </span>
        <h3>{certificate.title}</h3>
        <p>{certificate.organization}</p>
        <span className="certificate-skill">{certificate.skill}</span>
      </div>
    </motion.article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const navigation = [
    "Home",
    "About",
    "Projects",
    "Certificates",
    "Experience",
    "Leadership",
    "Skills",
    "Contact",
  ];

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          hiba<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability">
              <span className="availability-dot"></span>
              SOFTWARE ENGINEERING STUDENT
            </div>

            <p className="hero-intro">Hello, I'm Hiba Shakeel</p>

            <h1>
              Building digital
              <br />
              experiences with
              <br />
              <span className="gradient-text">purpose & creativity.</span>
            </h1>

            <p className="hero-description">
              Software Engineer and UI/UX Designer passionate about
              creating meaningful digital products through thoughtful
              design and technology.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>
              <a href="#contact" className="secondary-button">
                Contact Me ✉
              </a>
            </div>

            <div className="hero-socials">
              <span>LET'S CONNECT</span>
              <a
                href="https://github.com/Hibashakeel"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GH
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a href="mailto:your-email@example.com">✉</a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="visual-card">
              <div className="visual-top">
                <span>MY CREATIVE SPACE</span>
                <span>✦</span>
              </div>

              <div className="profile-art">
                <div className="profile-initial">H</div>
              </div>

              <h2>Design. Develop. Create.</h2>
              <p>Turning ideas into digital experiences.</p>

              <div className="visual-bottom">
                <span>⌘ Development</span>
                <span>✿ Design</span>
              </div>
            </div>

            <div className="floating-tag tag-design">✿ UI/UX Design</div>
            <div className="floating-tag tag-code">{"</>"} Development</div>
            <div className="sparkle sparkle-one">✳</div>
            <div className="sparkle sparkle-two">✦</div>
          </motion.div>

          <a className="scroll-indicator" href="#about">
            ↓ SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <span className="eyebrow">01 — ABOUT ME</span>
            <h2>
              A little about <span className="gradient-text">my journey.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I enjoy bringing ideas to life through a combination
                of technology, creativity, and user-focused thinking.
              </p>

              <p>
                I'm currently pursuing a Bachelor's degree in Software
                Engineering at Jinnah University for Women. My interests
                include frontend development, UI/UX design, and building
                practical digital solutions.
              </p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </div>

            <div className="education-card">
              <span className="card-icon">✦</span>
              <span className="eyebrow">MY EDUCATION</span>
              <h3>BS Software Engineering</h3>
              <p>Jinnah University for Women</p>

              <div className="education-meta">
                <span>2024 — 2027</span>
                <strong>CGPA 3.51</strong>
              </div>

              <div className="education-divider"></div>
              <h4>Intermediate — Computer Science</h4>
              <p>2021 — 2023 · Grade A</p>
              <h4>Matriculation — Computer Science</h4>
              <p>2021 · Grade A1</p>
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading heading-row">
            <div>
              <span className="eyebrow">02 — SELECTED WORK</span>
              <h2>
                Projects that bring{" "}
                <span className="gradient-text">ideas to life.</span>
              </h2>
            </div>
            <span className="project-count">
              {String(projects.length).padStart(2, "0")} PROJECTS
            </span>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className={`project-art ${project.style}`}>
                  <span className="project-art-symbol">{project.symbol}</span>
                  <span className="project-number">{project.number}</span>
                  <span className="project-art-caption">SELECTED PROJECT</span>
                </div>

                <div className="project-info">
                  <span className="eyebrow">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginTop: "18px",
                    }}
                  >
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${link.label} for ${project.title}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          color: "#7667E8",
                          textDecoration: "none",
                        }}
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="project-note">
            More projects and design explorations will be added to this portfolio.
          </p>
        </section>

        <section className="certificates section" id="certificates">
          <div className="section-heading heading-row">
            <div>
              <span className="eyebrow">03 — LEARNING & ACHIEVEMENTS</span>
              <h2>
                Certifications &{" "}
                <span className="gradient-text">learning journey.</span>
              </h2>
              <p className="section-description">
                A collection of courses and certifications reflecting
                my interest in technology, design, and continuous learning.
              </p>
            </div>
            <span className="project-count">06 CERTIFICATES</span>
          </div>

          <div className="certificate-grid">
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.number}
                certificate={certificate}
                index={index}
                onPreview={setSelectedCertificate}
              />
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading heading-row">
            <div>
              <span className="eyebrow">04 — PROFESSIONAL JOURNEY</span>
              <h2>
                My work <span className="gradient-text">experience.</span>
              </h2>
              <p className="section-description">
                Roles and professional experiences that have contributed
                to my growth.
              </p>
            </div>
            <span className="project-count">04 EXPERIENCES</span>
          </div>

          <div className="experience-grid">
            {experiences.map((item, index) => (
              <motion.article
                className="experience-card"
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
              >
                <div className={`experience-art ${item.style}`}>
                  <span className="experience-symbol">{item.symbol}</span>
                  <span className="experience-number">{item.number}</span>
                </div>

                <div className="experience-info">
                  <span className="experience-status">{item.status}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.organization}</h4>
                  <p>{item.description}</p>
                  <div className="experience-duration">
                    <span>◷</span> {item.duration}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="leadership section" id="leadership">
          <div className="section-heading heading-row">
            <div>
              <span className="eyebrow">05 — LEADERSHIP & ACTIVITIES</span>
              <h2>
                Beyond the <span className="gradient-text">work.</span>
              </h2>
              <p className="section-description">
                Leadership, representation, and creative contributions
                across different communities and activities.
              </p>
            </div>
            <span className="project-count">03 ROLES</span>
          </div>

          <div className="leadership-grid">
            {leadership.map((item, index) => (
              <motion.article
                className="leadership-card"
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
              >
                <div className={`leadership-icon ${item.style}`}>
                  {item.symbol}
                </div>

                <span className="leadership-number">ROLE {item.number}</span>
                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>
                <p>{item.description}</p>
                <span className="leadership-duration">{item.duration}</span>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading">
            <span className="eyebrow">06 — MY TOOLKIT</span>
            <h2>
              Tools I use to <span className="gradient-text">create.</span>
            </h2>
            <p className="section-description">
              Technologies and creative tools I have worked with across my projects.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-item"
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <span className="skill-star">✳</span>
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card">
            <span className="eyebrow">07 — GET IN TOUCH</span>
            <h2>
              Have an idea? Let's make it{" "}
              <span className="gradient-text">happen.</span>
            </h2>
            <p>
              I'm always interested in learning, collaborating,
              and exploring creative opportunities.
            </p>
            <a href="mailto:your-email@example.com" className="primary-button">
              Say Hello ✉
            </a>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="certificate-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              className="certificate-modal-content"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="certificate-modal-close"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close preview"
              >
                ×
              </button>

              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="certificate-modal-details">
                <span className="eyebrow">CERTIFICATE PREVIEW</span>
                <h3>{selectedCertificate.title}</h3>
                <p>{selectedCertificate.organization}</p>
                <span>{selectedCertificate.skill}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="footer">
        <a href="#home" className="logo">
          hiba<span>.</span>
        </a>
        <p>Designed & developed with creativity by Hiba Shakeel.</p>
        <span>© {new Date().getFullYear()} Hiba Shakeel</span>
      </footer>
    </div>
  );
}

export default App;
