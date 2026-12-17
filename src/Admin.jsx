
import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  get,
  onValue,
  push,
  ref,
  remove,
  set,
} from "firebase/database";
import { auth, database, isFirebaseConfigured } from "./firebase";

import "./admin.css";
import "./admin-content-enhancements.css";

const CLOUDINARY_CLOUD_NAME = "nkbb2x7p";
const CLOUDINARY_UPLOAD_PRESET = "portfolio_profile";

const collections = [
  { key: "projects", label: "Projects" },
  { key: "certificates", label: "Certificates" },
  { key: "skills", label: "Skills" },
  { key: "experiences", label: "Experience" },
  { key: "leadership", label: "Leadership" },
];

const projectCategories = [
  "AI & Machine Learning",
  "Web Development",
  "UI/UX Design",
  "Healthcare Technology",
  "Cybersecurity",
  "Business Intelligence",
  "Data Analytics",
  "Mobile App Development",
];

const projectTypes = [
  "Academic Project",
  "Personal Project",
  "Team Project",
  "Hackathon Project",
  "Client Project",
];

const organizations = [
  "Google",
  "Microsoft",
  "IBM",
  "Coursera",
  "UNESCO",
  "freeCodeCamp",
  "Meta",
  "AWS",
  "Harvard University",
  "Cisco",
  "Canva",
  "Figma",
];

const certificateSkills = [
  "Artificial Intelligence",
  "AI Ethics",
  "Cybersecurity",
  "Web Development",
  "UI/UX Design",
  "Graphic Design",
  "Data Analytics",
  "Cloud Computing",
  "Digital Marketing",
  "Prompt Engineering",
  "Programming",
];

const technologies = [
  "React",
  "JavaScript",
  "Python",
  "Machine Learning",
  "HTML",
  "CSS",
  "Firebase",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "Java",
  "PHP",
  "Tableau",
  "Power BI",
  "Figma",
  "UI/UX",
  "GitHub",
  "Flask",
  "Dask",
  "HCI",
];

const emptyItem = {
  projects: {
    title: "",
    category: "",
    description: "",
    projectType: "Academic Project",
    role: "Full-Stack Developer & UI/UX Designer",
    tags: [],
    githubUrl: "",
    liveDemoUrl: "",
    image: "",
    symbol: "✦",
    style: "purple",
    links: [],
  },
  certificates: {
    title: "",
    organization: "",
    skill: "",
    issueDate: "",
    credentialUrl: "",
    image: "",
    color: "certificate-purple",
  },
  skills: {
    name: "",
  },
  experiences: {
    organization: "",
    role: "",
    duration: "",
    status: "",
    description: "",
    style: "experience-purple",
    symbol: "✦",
  },
  leadership: {
    organization: "",
    role: "",
    duration: "",
    description: "",
    symbol: "✦",
    style: "leadership-purple",
  },
};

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
};

function normalizeRecords(value) {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value.map((item, index) => ({
      ...(typeof item === "string" ? { name: item } : item),
      id: String(index),
    }));
  }

  return Object.entries(value).map(([id, item]) => ({
    ...(typeof item === "string" ? { name: item } : item || {}),
    id,
  }));
}

function parseTags(value) {
  if (Array.isArray(value)) return value;

  return String(value || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function Admin() {
  const [user, setUser] = useState(null);
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(isFirebaseConfigured);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [active, setActive] = useState("projects");
  const [records, setRecords] = useState({});

  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({});

  const [siteContent, setSiteContent] = useState(defaultSiteContent);
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingRecordImage, setUploadingRecordImage] = useState(false);

  const [imagePreview, setImagePreview] = useState("");

  // AUTHENTICATION
  useEffect(() => {
    if (!auth || !database) return undefined;

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthorized(false);

      if (!currentUser) {
        setChecking(false);
        return;
      }

      try {
        const adminSnapshot = await get(
          ref(database, `admins/${currentUser.uid}`)
        );

        setAuthorized(adminSnapshot.val() === true);
      } catch {
        setError(
          "Admin access could not be verified. Check your database rules."
        );
      } finally {
        setChecking(false);
      }
    });

    return unsubscribe;
  }, []);

  // LOAD PORTFOLIO COLLECTIONS
  useEffect(() => {
    if (!authorized || !database) return undefined;

    const unsubscribers = collections.map(({ key }) =>
      onValue(
        ref(database, `portfolio/${key}`),
        (snapshot) => {
          setRecords((current) => ({
            ...current,
            [key]: normalizeRecords(snapshot.val()),
          }));
        },
        () => {
          setError(`Could not load ${key}. Check database permissions.`);
        }
      )
    );

    return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
  }, [authorized]);

  // LOAD WEBSITE SETTINGS
  useEffect(() => {
    if (!authorized || !database) return undefined;

    const unsubscribe = onValue(
      ref(database, "portfolio/siteContent"),
      (snapshot) => {
        const updated = {
          ...defaultSiteContent,
          ...(snapshot.val() || {}),
        };

        setSiteContent(updated);
        setImagePreview(updated.heroImage || "");
      },
      () => setError("Could not load website settings.")
    );

    return unsubscribe;
  }, [authorized]);

  // LOGIN
  async function login(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch {
      setError("Login failed. Check your email and password.");
    }
  }

  async function logout() {
    if (auth) await signOut(auth);
  }

  // COLLECTION EDITING
  function startNew() {
    setEditingId("new");
    setDraft({
      ...emptyItem[active],
    });
    setError("");
    setNotice("");
  }

  function startEdit(item) {
    const { id, ...data } = item;
    setEditingId(id);

    if (active === "skills") {
      setDraft({ name: data.name || "" });
    } else if (active === "projects") {
      const projectLinks = Array.isArray(data.links) ? data.links : [];

      setDraft({
        ...emptyItem.projects,
        ...data,
        tags: parseTags(data.tags).join(", "),
        githubUrl:
          data.githubUrl ||
          projectLinks.find((link) => /github/i.test(link.label || ""))?.url ||
          "",
        liveDemoUrl:
          data.liveDemoUrl ||
          projectLinks.find((link) => /live|demo|website/i.test(link.label || ""))?.url ||
          "",
      });
    } else {
      setDraft({
        ...emptyItem[active],
        ...data,
      });
    }

    setError("");
    setNotice("");
  }

  function updateDraft(key, value) {
    setDraft((current) => ({
      ...current,
      [key]: value,
    }));
  }

  // CLOUDINARY RECORD IMAGE UPLOAD
  async function uploadRecordImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setNotice("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setUploadingRecordImage(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      );

      const result = await response.json();

      if (!response.ok || !result.secure_url) {
        throw new Error(result.error?.message || "Image upload failed.");
      }

      updateDraft("image", result.secure_url);
      setNotice("Image uploaded. Save the item to publish it.");
    } catch (uploadError) {
      setError(uploadError.message || "Could not upload image.");
    } finally {
      setUploadingRecordImage(false);
      event.target.value = "";
    }
  }

  function removeDraftImage() {
    updateDraft("image", "");
  }

  // SAVE COLLECTION ITEM
  async function saveItem(event) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!database) return;

    try {
      let itemToSave = { ...draft };

      if (active === "projects") {
        const tags = parseTags(draft.tags);
        const links = [];

        if (draft.githubUrl?.trim()) {
          links.push({
            label: "GitHub Repository",
            url: draft.githubUrl.trim(),
          });
        }

        if (draft.liveDemoUrl?.trim()) {
          links.push({
            label: "Live Demo",
            url: draft.liveDemoUrl.trim(),
          });
        }

        itemToSave = {
          ...draft,
          tags,
          links,
        };

        delete itemToSave.githubUrl;
        delete itemToSave.liveDemoUrl;
      }

      if (active === "certificates") {
        itemToSave = {
          ...draft,
          image: draft.image || "",
        };
      }

      const collectionRef = ref(database, `portfolio/${active}`);

      if (editingId === "new") {
        const newRef = push(collectionRef);
        await set(newRef, itemToSave);
      } else {
        await set(
          ref(database, `portfolio/${active}/${editingId}`),
          itemToSave
        );
      }

      setEditingId(null);
      setNotice("Changes saved successfully.");
    } catch (saveError) {
      console.error(saveError);
      setError(
        "Could not save. Confirm that your admin database rules are deployed."
      );
    }
  }

  async function deleteItem(id) {
    if (!window.confirm("Delete this item from your public portfolio?")) {
      return;
    }

    try {
      await remove(ref(database, `portfolio/${active}/${id}`));
      setNotice("Item deleted successfully.");
      setError("");
    } catch {
      setError("Delete failed. Check database permissions.");
    }
  }

  // WEBSITE CONTENT
  function updateSiteContent(key, value) {
    setSiteContent((current) => ({
      ...current,
      [key]: value,
    }));
  }

  async function saveSiteContent(event) {
    event.preventDefault();
    setSavingProfile(true);
    setError("");
    setNotice("");

    try {
      await set(ref(database, "portfolio/siteContent"), siteContent);
      setNotice("Website settings saved successfully.");
    } catch {
      setError("Could not save website settings. Check database permissions.");
    } finally {
      setSavingProfile(false);
    }
  }

  // HERO IMAGE UPLOAD
  async function uploadProfileImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setNotice("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    if (!database || !user) {
      setError("Please sign in with your authorized admin account first.");
      event.target.value = "";
      return;
    }

    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.secure_url) {
        throw new Error(
          result.error?.message || "Cloudinary could not upload this image."
        );
      }

      const updatedContent = {
        ...siteContent,
        heroImage: result.secure_url,
      };

      await set(ref(database, "portfolio/siteContent"), updatedContent);

      setSiteContent(updatedContent);
      setImagePreview(result.secure_url);
      setNotice("Profile picture uploaded successfully.");
    } catch (uploadError) {
      setError(
        uploadError.message ||
          "Image upload failed. Check your Cloudinary upload preset settings."
      );
    } finally {
      setUploadingImage(false);
      event.target.value = "";
    }
  }

  async function removeProfileImage() {
    if (!window.confirm("Remove your profile picture?")) return;

    try {
      const updatedContent = {
        ...siteContent,
        heroImage: "",
      };

      await set(ref(database, "portfolio/siteContent"), updatedContent);

      setSiteContent(updatedContent);
      setImagePreview("");
      setNotice("Profile picture removed.");
      setError("");
    } catch {
      setError("Could not remove the profile picture.");
    }
  }

  async function saveImagePosition() {
    try {
      await set(ref(database, "portfolio/siteContent"), siteContent);
      setNotice("Image position saved successfully.");
      setError("");
    } catch {
      setError("Could not save image position.");
    }
  }

  // FIREBASE NOT CONFIGURED
  if (!isFirebaseConfigured) {
    return (
      <div className="admin-shell">
        <div className="admin-panel">
          <a className="admin-brand" href="/">
            hiba<span>.</span>
          </a>
          <p className="admin-kicker">ADMIN SETUP</p>
          <h1>Connect Firebase first</h1>
          <p className="admin-muted">
            Add your Firebase environment variables, enable Email/Password
            Authentication, and create your admin record.
          </p>
          <a className="admin-back" href="/">← Back to portfolio</a>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="admin-shell">
        <div className="admin-panel">
          <p className="admin-muted">Checking secure admin access…</p>
        </div>
      </div>
    );
  }

  // LOGIN
  if (!user) {
    return (
      <div className="admin-shell">
        <form className="admin-panel login-panel" onSubmit={login}>
          <a className="admin-brand" href="/">
            hiba<span>.</span>
          </a>
          <p className="admin-kicker">PRIVATE WORKSPACE</p>
          <h1>Welcome back.</h1>
          <p className="admin-muted">
            Sign in to manage your portfolio content.
          </p>

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          {error && <p className="admin-error">{error}</p>}

          <button className="admin-primary">Sign in securely</button>
          <a className="admin-back" href="/">← View public portfolio</a>
        </form>
      </div>
    );
  }

  // UNAUTHORIZED
  if (!authorized) {
    return (
      <div className="admin-shell">
        <div className="admin-panel">
          <p className="admin-kicker">ACCESS RESTRICTED</p>
          <h1>Admin approval required.</h1>
          <p className="admin-muted">
            This account is signed in, but its UID is not marked as an
            administrator in Realtime Database.
          </p>
          <code>{user.uid}</code>
          <button className="admin-primary" onClick={logout}>Sign out</button>
          <a className="admin-back" href="/">← Public portfolio</a>
        </div>
      </div>
    );
  }

  const currentRecords = records[active] || [];

  const siteFields = [
    {
      heading: "Hero Section",
      fields: [
        ["availability", "Availability Label"],
        ["heroIntro", "Hero Intro"],
        ["heroTitle", "Hero Main Heading"],
        ["heroDescription", "Hero Description"],
        ["heroCardTitle", "Hero Card Title"],
        ["heroCardDescription", "Hero Card Description"],
      ],
    },
    {
      heading: "About Section",
      fields: [
        ["aboutTitle", "About Heading"],
        ["aboutLead", "About Lead Text"],
        ["aboutDescription", "About Description"],
      ],
    },
    {
      heading: "Education",
      fields: [
        ["educationDegree", "Degree"],
        ["educationInstitute", "Institute"],
        ["educationDuration", "Degree Duration"],
        ["educationCGPA", "CGPA"],
        ["intermediateTitle", "Intermediate Title"],
        ["intermediateDetails", "Intermediate Details"],
        ["matricTitle", "Matric Title"],
        ["matricDetails", "Matric Details"],
      ],
    },
    {
      heading: "Contact Section",
      fields: [
        ["contactTitle", "Contact Heading"],
        ["contactDescription", "Contact Description"],
        ["contactEmail", "Contact Email"],
      ],
    },
    {
      heading: "Social Links",
      fields: [
        ["github", "GitHub URL"],
        ["linkedin", "LinkedIn URL"],
        ["email", "Email Address"],
      ],
    },
  ];

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/">
          hiba<span>.</span>
        </a>

        <p className="admin-kicker">CONTENT MANAGER</p>

        <button
          className={active === "site" ? "admin-nav active" : "admin-nav"}
          onClick={() => {
            setActive("site");
            setEditingId(null);
            setError("");
          }}
        >
          Website Settings
        </button>

        <button
          className={active === "hero" ? "admin-nav active" : "admin-nav"}
          onClick={() => {
            setActive("hero");
            setEditingId(null);
            setError("");
          }}
        >
          Hero Profile Picture
        </button>

        {collections.map((item) => (
          <button
            key={item.key}
            className={active === item.key ? "admin-nav active" : "admin-nav"}
            onClick={() => {
              setActive(item.key);
              setEditingId(null);
              setError("");
              setNotice("");
            }}
          >
            {item.label}
          </button>
        ))}

        <div className="admin-sidebar-bottom">
          <a href="/" target="_blank" rel="noreferrer">
            View live portfolio ↗
          </a>
          <button onClick={logout}>Sign out</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-kicker">YOUR PORTFOLIO / CONTENT</p>
            <h1>
              {active === "site"
                ? "Website Settings"
                : active === "hero"
                  ? "Hero Profile Picture"
                  : collections.find((item) => item.key === active)?.label}
            </h1>
          </div>
          <span className="admin-user">{user.email}</span>
        </header>

        {error && <p className="admin-error admin-message">{error}</p>}
        {notice && <p className="admin-success">{notice}</p>}

        {/* WEBSITE SETTINGS */}
        {active === "site" && (
          <div className="admin-settings">
            <div className="admin-content-head">
              <div>
                <h2>Portfolio Content</h2>
                <p className="admin-muted">
                  Edit your website text without changing its design.
                </p>
              </div>
            </div>

            <form className="editor-card" onSubmit={saveSiteContent}>
              {siteFields.map((section) => (
                <div key={section.heading}>
                  <div className="editor-heading">
                    <h2>{section.heading}</h2>
                  </div>

                  {section.fields.map(([key, label]) => (
                    <label key={key}>
                      {label}
                      {String(siteContent[key] || "").length > 90 ? (
                        <textarea
                          rows="4"
                          value={siteContent[key] || ""}
                          onChange={(event) =>
                            updateSiteContent(key, event.target.value)
                          }
                        />
                      ) : (
                        <input
                          value={siteContent[key] || ""}
                          onChange={(event) =>
                            updateSiteContent(key, event.target.value)
                          }
                        />
                      )}
                    </label>
                  ))}
                </div>
              ))}

              <div className="editor-actions">
                <button className="admin-primary" disabled={savingProfile}>
                  {savingProfile ? "Saving..." : "Save Website Settings"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* HERO IMAGE */}
        {active === "hero" && (
          <div className="admin-settings">
            <div className="admin-content-head">
              <div>
                <h2>Profile Picture</h2>
                <p className="admin-muted">
                  Upload an optional image for your hero section.
                </p>
              </div>
            </div>

            <div className="editor-card">
              <div className="editor-heading">
                <h2>Image Preview</h2>
              </div>

              <div
                className="hero-image-preview"
                style={{
                  width: "100%",
                  maxWidth: "480px",
                  height: "340px",
                  margin: "12px 0 24px",
                  overflow: "hidden",
                  position: "relative",
                  borderRadius: "18px",
                  background: "#171517",
                  border: "1px solid #393438",
                }}
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Hero profile preview"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      maxWidth: "none",
                      objectFit: "contain",
                      objectPosition: `${siteContent.heroImageX ?? 50}% ${siteContent.heroImageY ?? 50}%`,
                      transform: `scale(${(siteContent.heroImageZoom ?? 100) / 100})`,
                      transformOrigin: "center center",
                    }}
                  />
                ) : (
                  <div className="hero-image-placeholder">
                    <span>H</span>
                    <p>No profile picture uploaded</p>
                  </div>
                )}
              </div>

              <label className="admin-upload-label">
                Upload Profile Picture
                <input
                  type="file"
                  accept="image/*"
                  onChange={uploadProfileImage}
                  disabled={uploadingImage}
                />
              </label>

              {uploadingImage && <p className="admin-muted">Uploading image...</p>}

              {imagePreview && (
                <>
                  <div className="editor-heading">
                    <h2>Adjust Image Position</h2>
                  </div>

                  <label>
                    Horizontal Position: {siteContent.heroImageX}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={siteContent.heroImageX}
                      onChange={(event) =>
                        updateSiteContent("heroImageX", Number(event.target.value))
                      }
                    />
                  </label>

                  <label>
                    Vertical Position: {siteContent.heroImageY}%
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={siteContent.heroImageY}
                      onChange={(event) =>
                        updateSiteContent("heroImageY", Number(event.target.value))
                      }
                    />
                  </label>

                  <label style={{ display: "block", marginTop: "18px" }}>
                    Image Zoom: {siteContent.heroImageZoom ?? 100}%
                    <input
                      type="range"
                      min="80"
                      max="160"
                      step="1"
                      value={siteContent.heroImageZoom ?? 100}
                      onChange={(event) =>
                        updateSiteContent("heroImageZoom", Number(event.target.value))
                      }
                    />
                  </label>

                  <div className="editor-actions">
                    <button
                      type="button"
                      className="admin-primary"
                      onClick={saveImagePosition}
                    >
                      Save Image Position
                    </button>
                    <button
                      type="button"
                      className="admin-quiet"
                      onClick={() =>
                        setSiteContent((current) => ({
                          ...current,
                          heroImageX: 50,
                          heroImageY: 50,
                          heroImageZoom: 100,
                        }))
                      }
                    >
                      Reset Position
                    </button>
                    <button
                      type="button"
                      className="admin-quiet"
                      onClick={removeProfileImage}
                    >
                      Remove Picture
                    </button>
                  </div>
                </>
              )}

              <p className="admin-muted">
                Supported image formats depend on your browser. Maximum file
                size: 5 MB.
              </p>
            </div>
          </div>
        )}

        {/* COLLECTIONS */}
        {collections.some((item) => item.key === active) && (
          <>
            <div className="admin-content-head">
              <p className="admin-muted">
                Manage the content displayed on your public website.
              </p>

              <button className="admin-primary" onClick={startNew}>
                + Add{" "}
                {{
                  projects: "project",
                  certificates: "certificate",
                  skills: "skill",
                  experiences: "experience",
                  leadership: "leadership role",
                }[active]}
              </button>
            </div>

            {editingId && (
              <form className="editor-card" onSubmit={saveItem}>
                <div className="editor-heading">
                  <h2>
                    {editingId === "new" ? "Add New Item" : "Edit Item"}
                  </h2>
                  <button
                    type="button"
                    className="admin-quiet"
                    onClick={() => setEditingId(null)}
                  >
                    Close
                  </button>
                </div>

                {/* PROJECT FORM */}
                {active === "projects" && (
                  <div className="portfolio-item-form">
                    <label>
                      Project Title
                      <input
                        value={draft.title || ""}
                        onChange={(e) => updateDraft("title", e.target.value)}
                        required
                        placeholder="e.g. SmartSkillPath 1.2"
                      />
                    </label>

                    <label>
                      Project Category
                      <input
                        list="project-category-options"
                        value={draft.category || ""}
                        onChange={(e) => updateDraft("category", e.target.value)}
                        required
                        placeholder="Type or select a category"
                      />
                      <datalist id="project-category-options">
                        {projectCategories.map((value) => (
                          <option key={value} value={value} />
                        ))}
                      </datalist>
                    </label>

                    <label>
                      Project Type
                      <input
                        list="project-type-options"
                        value={draft.projectType || ""}
                        onChange={(e) =>
                          updateDraft("projectType", e.target.value)
                        }
                        placeholder="Type or select project type"
                      />
                      <datalist id="project-type-options">
                        {projectTypes.map((value) => (
                          <option key={value} value={value} />
                        ))}
                      </datalist>
                    </label>

                    <label>
                      Your Role
                      <input
                        value={draft.role || ""}
                        onChange={(e) => updateDraft("role", e.target.value)}
                        placeholder="e.g. Full-Stack Developer & UI/UX Designer"
                      />
                    </label>

                    <label className="portfolio-form-wide">
                      Project Description
                      <textarea
                        rows="4"
                        value={draft.description || ""}
                        onChange={(e) =>
                          updateDraft("description", e.target.value)
                        }
                        required
                        placeholder="Explain the problem, solution and key features..."
                      />
                    </label>

                    <label className="portfolio-form-wide">
                      Technologies / Skills
                      <input
                        value={
                          Array.isArray(draft.tags)
                            ? draft.tags.join(", ")
                            : draft.tags || ""
                        }
                        onChange={(e) => updateDraft("tags", e.target.value)}
                        placeholder="React, JavaScript, Python, Firebase..."
                        list="technology-options"
                      />
                      <datalist id="technology-options">
                        {technologies.map((value) => (
                          <option key={value} value={value} />
                        ))}
                      </datalist>
                      <small>
                        Type any technologies you used. Separate multiple
                        values with commas.
                      </small>
                    </label>

                    <label>
                      Card Accent
                      <select
                        value={draft.style || "purple"}
                        onChange={(e) => updateDraft("style", e.target.value)}
                      >
                        <option value="purple">Purple</option>
                        <option value="blue">Blue</option>
                        <option value="orange">Orange</option>
                        <option value="pink">Pink</option>
                        <option value="green">Green</option>
                      </select>
                    </label>

                    <label>
                      GitHub Repository URL
                      <input
                        type="url"
                        value={draft.githubUrl || ""}
                        onChange={(e) =>
                          updateDraft("githubUrl", e.target.value)
                        }
                        placeholder="https://github.com/..."
                      />
                    </label>

                    <label>
                      Live Demo URL
                      <input
                        type="url"
                        value={draft.liveDemoUrl || ""}
                        onChange={(e) =>
                          updateDraft("liveDemoUrl", e.target.value)
                        }
                        placeholder="https://... (optional)"
                      />
                    </label>

                    <div className="portfolio-form-wide">
                      <label>
                        Project Cover Image{" "}
                        <span className="portfolio-optional">Optional</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={uploadRecordImage}
                          disabled={uploadingRecordImage}
                        />
                      </label>

                      {uploadingRecordImage && (
                        <p className="admin-muted">Uploading image...</p>
                      )}

                      {draft.image && (
                        <div className="portfolio-upload-preview">
                          <img src={draft.image} alt="Project cover preview" />
                          <button
                            type="button"
                            className="admin-quiet"
                            onClick={removeDraftImage}
                          >
                            Remove image
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* CERTIFICATE FORM */}
                {active === "certificates" && (
                  <div className="portfolio-item-form">
                    <label>
                      Certificate Title
                      <input
                        value={draft.title || ""}
                        onChange={(e) => updateDraft("title", e.target.value)}
                        required
                        placeholder="e.g. Foundations of Cybersecurity"
                      />
                    </label>

                    <label>
                      Issuing Organization
                      <input
                        list="organization-options"
                        value={draft.organization || ""}
                        onChange={(e) =>
                          updateDraft("organization", e.target.value)
                        }
                        required
                        placeholder="Type or select organization"
                      />
                      <datalist id="organization-options">
                        {organizations.map((value) => (
                          <option key={value} value={value} />
                        ))}
                      </datalist>
                    </label>

                    <label>
                      Skill / Category
                      <input
                        list="certificate-skill-options"
                        value={draft.skill || ""}
                        onChange={(e) => updateDraft("skill", e.target.value)}
                        required
                        placeholder="Type or select a skill"
                      />
                      <datalist id="certificate-skill-options">
                        {certificateSkills.map((value) => (
                          <option key={value} value={value} />
                        ))}
                      </datalist>
                    </label>

                    <label>
                      Issue Date
                      <input
                        type="month"
                        value={draft.issueDate || ""}
                        onChange={(e) =>
                          updateDraft("issueDate", e.target.value)
                        }
                      />
                    </label>

                    <label>
                      Credential / Verification URL
                      <input
                        type="url"
                        value={draft.credentialUrl || ""}
                        onChange={(e) =>
                          updateDraft("credentialUrl", e.target.value)
                        }
                        placeholder="https://... (optional)"
                      />
                    </label>

                    <label>
                      Card Accent
                      <select
                        value={draft.color || "certificate-purple"}
                        onChange={(e) => updateDraft("color", e.target.value)}
                      >
                        <option value="certificate-purple">Purple</option>
                        <option value="certificate-blue">Blue</option>
                        <option value="certificate-orange">Orange</option>
                        <option value="certificate-pink">Pink</option>
                        <option value="certificate-cyan">Cyan</option>
                        <option value="certificate-green">Green</option>
                      </select>
                    </label>

                    <div className="portfolio-form-wide">
                      <label>
                        Certificate Image{" "}
                        <span className="portfolio-optional">Optional</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={uploadRecordImage}
                          disabled={uploadingRecordImage}
                        />
                      </label>

                      {uploadingRecordImage && (
                        <p className="admin-muted">Uploading image...</p>
                      )}

                      {draft.image ? (
                        <div className="portfolio-upload-preview certificate-upload-preview">
                          <img
                            src={draft.image}
                            alt="Certificate preview"
                          />
                          <button
                            type="button"
                            className="admin-quiet"
                            onClick={removeDraftImage}
                          >
                            Remove image
                          </button>
                        </div>
                      ) : (
                        <p className="admin-muted">
                          You can save the certificate without an image and
                          upload it later.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* SKILLS FORM */}
                {active === "skills" && (
                  <label>
                    Skill Name
                    <input
                      value={draft.name || ""}
                      onChange={(e) => updateDraft("name", e.target.value)}
                      required
                      placeholder="Enter skill name"
                    />
                  </label>
                )}

                {/* EXPERIENCE FORM */}
                {active === "experiences" && (
                  <div className="portfolio-item-form">
                    <label>
                      Organization
                      <input
                        value={draft.organization || ""}
                        onChange={(e) =>
                          updateDraft("organization", e.target.value)
                        }
                        placeholder="Company or organization name"
                      />
                    </label>

                    <label>
                      Role
                      <input
                        value={draft.role || ""}
                        onChange={(e) => updateDraft("role", e.target.value)}
                        placeholder="Your designation"
                      />
                    </label>

                    <label>
                      Duration
                      <input
                        value={draft.duration || ""}
                        onChange={(e) =>
                          updateDraft("duration", e.target.value)
                        }
                        placeholder="e.g. April 2026 – September 2026"
                      />
                    </label>

                    <label>
                      Status
                      <input
                        value={draft.status || ""}
                        onChange={(e) => updateDraft("status", e.target.value)}
                        placeholder="e.g. Completed / Current"
                      />
                    </label>

                    <label className="portfolio-form-wide">
                      Description
                      <textarea
                        rows="4"
                        value={draft.description || ""}
                        onChange={(e) =>
                          updateDraft("description", e.target.value)
                        }
                        placeholder="Describe your responsibilities and work..."
                      />
                    </label>
                  </div>
                )}

                {/* LEADERSHIP FORM */}
                {active === "leadership" && (
                  <div className="portfolio-item-form">
                    <label>
                      Organization
                      <input
                        value={draft.organization || ""}
                        onChange={(e) =>
                          updateDraft("organization", e.target.value)
                        }
                        placeholder="Organization name"
                      />
                    </label>

                    <label>
                      Role
                      <input
                        value={draft.role || ""}
                        onChange={(e) => updateDraft("role", e.target.value)}
                        placeholder="Your position"
                      />
                    </label>

                    <label>
                      Duration
                      <input
                        value={draft.duration || ""}
                        onChange={(e) =>
                          updateDraft("duration", e.target.value)
                        }
                        placeholder="e.g. 2025 – 2026"
                      />
                    </label>

                    <label className="portfolio-form-wide">
                      Description
                      <textarea
                        rows="4"
                        value={draft.description || ""}
                        onChange={(e) =>
                          updateDraft("description", e.target.value)
                        }
                        placeholder="Describe your contribution..."
                      />
                    </label>
                  </div>
                )}

                <div className="editor-actions">
                  <button
                    className="admin-primary"
                    disabled={uploadingRecordImage}
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="admin-quiet"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* RECORD LIST */}
            <div className="admin-record-list">
              {currentRecords.length === 0 ? (
                <div className="admin-empty">
                  <span>✦</span>
                  <h2>No content yet</h2>
                  <p>
                    Add your first item. It will appear on the public portfolio.
                  </p>
                </div>
              ) : (
                currentRecords.map((item) => (
                  <article className="admin-record" key={item.id}>
                    <div>
                      <strong>
                        {item.title ||
                          item.name ||
                          item.role ||
                          item.organization ||
                          "Untitled Item"}
                      </strong>
                      <p>
                        {item.category ||
                          item.organization ||
                          item.skill ||
                          item.description ||
                          ""}
                      </p>
                    </div>

                    <div className="record-actions">
                      <button onClick={() => startEdit(item)}>Edit</button>
                      <button
                        className="delete-action"
                        onClick={() => deleteItem(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Admin;
