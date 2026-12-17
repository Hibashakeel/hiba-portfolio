
import { useEffect, useState } from "react";
import { onValue, ref } from "firebase/database";
import { database, isFirebaseConfigured } from "./firebase";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "SmartSkillPath 1.2",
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
    duration: "Dates not specified",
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

const defaultSiteContent = {
  availability: "SOFTWARE ENGINEERING STUDENT",
  heroIntro: "Hello, I'm Hiba Shakeel",
  heroTitle: "Building digital experiences with purpose & creativity.",
  heroDescription:
    "Software Engineer and UI/UX Designer passionate about creating meaningful digital products through thoughtful design and technology.",
  heroCardTitle: "Design. Develop. Create.",
  heroCardDescription: "Turning ideas into digital experiences.",
  aboutTitle: "A little about my journey.",
  aboutLead:
    "I enjoy bringing ideas to life through a combination of technology, creativity, and user-focused thinking.",
  aboutDescription:
    "I'm currently pursuing a Bachelor's degree in Software Engineering at Jinnah University for Women. My interests include frontend development, UI/UX design, and building practical digital solutions.",
  educationDegree: "BS Software Engineering",
  educationInstitute: "Jinnah University for Women",
  educationDuration: "2024 — 2027",
  educationCGPA: "CGPA 3.51",
  intermediateTitle: "Intermediate — Computer Science",
  intermediateDetails: "2021 — 2023 · Grade A",
  matricTitle: "Matriculation — Computer Science",
  matricDetails: "2021 · Grade A1",
  contactTitle: "Have an idea? Let's make it happen.",
  contactDescription:
    "I'm always interested in learning, collaborating, and exploring creative opportunities.",
  contactEmail: "your-email@example.com",
  github: "https://github.com/Hibashakeel",
  linkedin: "https://linkedin.com/",
  email: "your-email@example.com",
  heroImage: "",
  heroImageX: 50,
  heroImageY: 50,
  heroImageZoom: 100,
  resumeUrl: "",
  resumeFileName: "Hiba_Shakeel_CV.pdf",
};

function normalizeData(value) {
  if (value === null || value === undefined) return [];

  if (Array.isArray(value)) return value;

  return Object.entries(value).map(([id, item]) => ({
    id,
    ...item,
  }));
}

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
      <div className={`certificate-artwork ${certificate.color || "certificate-purple"}`}>
        <div className="certificate-artwork-copy">
          <span className="placeholder-icon">✦</span>
          <span className="placeholder-label">CERTIFICATE</span>
          <strong>{certificate.title}</strong>
          <span className="placeholder-organization">
            {certificate.organization}
          </span>
        </div>

        {certificate.image && !imageError && (
          <button
            type="button"
            className="certificate-thumbnail-button"
            onClick={() => onPreview(certificate)}
            aria-label={`View ${certificate.title} certificate image`}
          >
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate thumbnail`}
              className="certificate-thumbnail"
              onError={() => setImageError(true)}
            />
            <span>Preview</span>
          </button>
        )}
      </div>

      <div className="certificate-info">
        <span className="certificate-number">
          CERTIFICATE {certificate.number || String(index + 1).padStart(2, "0")}
        </span>
        <h3>{certificate.title}</h3>
        <p>{certificate.organization}</p>
        <span className="certificate-skill">{certificate.skill}</span>

        <button
          type="button"
          className="certificate-open-button"
          onClick={() => onPreview(certificate)}
        >
          View Certificate <span aria-hidden="true">↗</span>
        </button>

        {certificate.issueDate && (
          <span className="certificate-date">{certificate.issueDate}</span>
        )}

        {certificate.credentialUrl && (
          <a
            className="certificate-credential-link"
            href={certificate.credentialUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            Verify credential ↗
          </a>
        )}
      </div>
    </motion.article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [certificateZoom, setCertificateZoom] = useState(1);
  const [liveData, setLiveData] = useState({});
  const [siteContent, setSiteContent] = useState(defaultSiteContent);

  useEffect(() => {
    if (!isFirebaseConfigured || !database) return undefined;

    const sections = [
      "projects",
      "certificates",
      "skills",
      "experiences",
      "leadership",
    ];

    const unsubscribers = sections.map((section) =>
      onValue(ref(database, `portfolio/${section}`), (snapshot) => {
        const value = snapshot.val();

        setLiveData((current) => ({
          ...current,
          [section]:
            value === null
              ? []
              : normalizeData(value),
        }));
      })
    );

    const siteContentUnsubscribe = onValue(
      ref(database, "portfolio/siteContent"),
      (snapshot) => {
        setSiteContent({
          ...defaultSiteContent,
          ...(snapshot.val() || {}),
        });
      }
    );

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
      siteContentUnsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertificate]);

  const openCertificate = (certificate) => {
    setCertificateZoom(1);
    setSelectedCertificate(certificate);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
    setCertificateZoom(1);
  };

  const displayProjects = liveData.projects ?? projects;
  const displayCertificates = liveData.certificates ?? certificates;
  const displaySkills = liveData.skills ?? skills;
  const displayExperiences = liveData.experiences ?? experiences;
  const displayLeadership = liveData.leadership ?? leadership;

  const resumeUrl = siteContent.resumeUrl || "";
  const resumeFileName =
    siteContent.resumeFileName || "Hiba_Shakeel_CV.pdf";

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
              {siteContent.availability}
            </div>

            <p className="hero-intro">{siteContent.heroIntro}</p>

            <h1 style={{ whiteSpace: "pre-line" }}>
              {siteContent.heroTitle === defaultSiteContent.heroTitle ? (
                <>
                  Building digital
                  <br />
                  experiences with
                  <br />
                  <span className="gradient-text">purpose & creativity.</span>
                </>
              ) : (
                <span className="gradient-text">{siteContent.heroTitle}</span>
              )}
            </h1>

            <p className="hero-description">
              {siteContent.heroDescription}
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me ✉
              </a>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button"
                  download={resumeFileName}
                >
                  Download Resume ↓
                </a>
              )}
            </div>

            <div className="hero-socials">
              <span>LET'S CONNECT</span>

              <a
                href={siteContent.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GH
              </a>

              <a
                href={siteContent.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>

              <a href={`mailto:${siteContent.email}`}>✉</a>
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

              <div
                className="profile-art"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "clamp(300px, 34vw, 390px)",
                  overflow: "hidden",
                  borderRadius: "18px",
                }}
              >
                {siteContent.heroImage ? (
                  <img
                    className="profile-photo"
                    src={siteContent.heroImage}
                    alt="Portfolio profile"
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "block",
                      width: "100%",
                      height: "100%",
                      maxWidth: "none",
                      objectFit: "contain",
                      objectPosition: `${siteContent.heroImageX ?? 50}% ${siteContent.heroImageY ?? 50}%`,
                      transform: `scale(${(siteContent.heroImageZoom ?? 100) / 100})`,
                      transformOrigin: "center center",
                      borderRadius: "18px",
                    }}
                  />
                ) : (
                  <div className="profile-initial">H</div>
                )}
              </div>

              <h2>{siteContent.heroCardTitle}</h2>
              <p>{siteContent.heroCardDescription}</p>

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
              {siteContent.aboutTitle === defaultSiteContent.aboutTitle ? (
                <>
                  A little about{" "}
                  <span className="gradient-text">my journey.</span>
                </>
              ) : (
                <span className="gradient-text">{siteContent.aboutTitle}</span>
              )}
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">{siteContent.aboutLead}</p>

              <p>{siteContent.aboutDescription}</p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                  download={resumeFileName}
                  style={{
                    display: "inline-block",
                    marginTop: "14px",
                  }}
                >
                  Download my resume ↓
                </a>
              )}
            </div>

            <div className="education-card">
              <span className="card-icon">✦</span>
              <span className="eyebrow">MY EDUCATION</span>

              <h3>{siteContent.educationDegree}</h3>
              <p>{siteContent.educationInstitute}</p>

              <div className="education-meta">
                <span>{siteContent.educationDuration}</span>
                <strong>{siteContent.educationCGPA}</strong>
              </div>

              <div className="education-divider"></div>

              <h4>{siteContent.intermediateTitle}</h4>
              <p>{siteContent.intermediateDetails}</p>

              <h4>{siteContent.matricTitle}</h4>
              <p>{siteContent.matricDetails}</p>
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
              {String(displayProjects.length).padStart(2, "0")} PROJECTS
            </span>
          </div>

          <div className="project-grid">
            {displayProjects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.id || project.number || index}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className={`project-art ${project.style || "purple"}`}>
                  {project.image ? (
                    <img
                      className="project-cover-image"
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                    />
                  ) : (
                    <span className="project-art-symbol">
                      {project.symbol || "✦"}
                    </span>
                  )}

                  <span className="project-number">
                    {project.number || String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="project-art-caption">
                    SELECTED PROJECT
                  </span>
                </div>

                <div className="project-info">
                  <span className="eyebrow">
                    {project.category || "SELECTED PROJECT"}
                  </span>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  {(project.role || project.projectType) && (
                    <p className="project-meta-line">
                      {project.role}
                      {project.role && project.projectType ? " · " : ""}
                      {project.projectType}
                    </p>
                  )}

                  <div className="project-tags">
                    {(Array.isArray(project.tags) ? project.tags : []).map(
                      (tag, tagIndex) => (
                        <span key={`${tag}-${tagIndex}`}>{tag}</span>
                      )
                    )}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginTop: "18px",
                    }}
                  >
                    {(Array.isArray(project.links) ? project.links : []).map(
                      (link, linkIndex) => (
                        <a
                          key={link.url || linkIndex}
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
                      )
                    )}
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

            <span className="project-count">
              {String(displayCertificates.length).padStart(2, "0")} CERTIFICATES
            </span>
          </div>

          <div className="certificate-grid">
            {displayCertificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id || certificate.number || index}
                certificate={certificate}
                index={index}
                onPreview={openCertificate}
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

            <span className="project-count">
              {String(displayExperiences.length).padStart(2, "0")} EXPERIENCES
            </span>
          </div>

          <div className="experience-grid">
            {displayExperiences.map((item, index) => (
              <motion.article
                className="experience-card"
                key={item.id || item.number || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
              >
                <div
                  className={`experience-art ${item.style || "experience-purple"}`}
                >
                  <span className="experience-symbol">
                    {item.symbol || "✦"}
                  </span>

                  <span className="experience-number">
                    {item.number || String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="experience-info">
                  <span className="experience-status">
                    {item.status || "Experience"}
                  </span>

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

            <span className="project-count">
              {String(displayLeadership.length).padStart(2, "0")} ROLES
            </span>
          </div>

          <div className="leadership-grid">
            {displayLeadership.map((item, index) => (
              <motion.article
                className="leadership-card"
                key={item.id || item.number || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
              >
                <div
                  className={`leadership-icon ${item.style || "leadership-purple"}`}
                >
                  {item.symbol || "✦"}
                </div>

                <span className="leadership-number">
                  ROLE {item.number || String(index + 1).padStart(2, "0")}
                </span>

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
            {displaySkills.map((skill, index) => {
              const skillName =
                typeof skill === "string" ? skill : skill.name;

              const allowedSkillStyles = [
                "skill-purple",
                "skill-blue",
                "skill-orange",
                "skill-pink",
                "skill-green",
                "skill-yellow",
              ];
              const savedSkillStyle =
                typeof skill === "string" ? "" : skill.style;
              const skillStyle = allowedSkillStyles.includes(savedSkillStyle)
                ? savedSkillStyle
                : "skill-purple";

              return (
                <motion.div
                  className={`skill-item ${skillStyle}`}
                  key={
                    typeof skill === "string"
                      ? skill
                      : skill.id || skill.name || index
                  }
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                >
                  <span className="skill-star">✳</span>
                  {skillName}
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-card">
            <span className="eyebrow">07 — GET IN TOUCH</span>

            <h2>
              {siteContent.contactTitle === defaultSiteContent.contactTitle ? (
                <>
                  Have an idea? Let's make it{" "}
                  <span className="gradient-text">happen.</span>
                </>
              ) : (
                <span className="gradient-text">
                  {siteContent.contactTitle}
                </span>
              )}
            </h2>

            <p>{siteContent.contactDescription}</p>

            <a
              href={`mailto:${siteContent.contactEmail || siteContent.email}`}
              className="primary-button"
            >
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
            onClick={closeCertificate}
          >
            <motion.div
              className="certificate-modal-content"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCertificate.title} certificate preview`}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="certificate-modal-close"
                onClick={closeCertificate}
                aria-label="Close preview"
              >
                ×
              </button>

              {selectedCertificate.image ? (
                <div className="certificate-modal-image-wrap">
                  <img
                    src={selectedCertificate.image}
                    alt={`${selectedCertificate.title} certificate`}
                    style={{ transform: `scale(${certificateZoom})` }}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              ) : (
                <div
                  className={`certificate-modal-placeholder ${selectedCertificate.color || "certificate-purple"}`}
                >
                  <span className="placeholder-icon">✦</span>
                  <span className="placeholder-label">CERTIFICATE</span>
                  <strong>{selectedCertificate.title}</strong>
                  <span className="placeholder-organization">
                    {selectedCertificate.organization}
                  </span>
                </div>
              )}

              {selectedCertificate.image && (
                <div className="certificate-zoom-controls" aria-label="Image zoom controls">
                  <button
                    type="button"
                    onClick={() => setCertificateZoom((zoom) => Math.max(0.6, +(zoom - 0.2).toFixed(2)))}
                    disabled={certificateZoom <= 0.6}
                  >
                    − Zoom Out
                  </button>
                  <span>{Math.round(certificateZoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => setCertificateZoom((zoom) => Math.min(2, +(zoom + 0.2).toFixed(2)))}
                    disabled={certificateZoom >= 2}
                  >
                    + Zoom In
                  </button>
                </div>
              )}

              <div className="certificate-modal-details">
                <span className="eyebrow">CERTIFICATE PREVIEW</span>
                <h3>{selectedCertificate.title}</h3>
                <p>{selectedCertificate.organization}</p>
                <span>{selectedCertificate.skill}</span>

                {selectedCertificate.issueDate && (
                  <p>{selectedCertificate.issueDate}</p>
                )}

                {selectedCertificate.credentialUrl && (
                  <a
                    href={selectedCertificate.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Verify credential ↗
                  </a>
                )}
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
