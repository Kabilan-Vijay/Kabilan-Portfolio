
import { useEffect, useRef, useState } from "react";
import VKCreationCaseStudy from "./VKCreationCaseStudy";
import KineticText from "./KineticText";

import {
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Code2,
  BrainCircuit,
  Palette,
  Mail,
  MapPin,
  Lightbulb,
  Menu,
  X
} from "lucide-react";

const photos = `${import.meta.env.BASE_URL}assets/photos/`;
const posters = `${import.meta.env.BASE_URL}assets/posters/`;
const projectCovers = `${import.meta.env.BASE_URL}images/projects/`;


const projects = [
  {
    number: "01",
    title: "Disease Prediction Using Machine Learning",
    shortTitle: "Disease Prediction",
    subtitle: "Intelligent Healthcare Risk Assessment",
    tagline: "Know Earlier. Act Smarter. Live Better.",
    category: "Healthcare AI / Machine Learning",
    year: "2025",
    team: "Independent project",
    art: "health",
    cover: `${projectCovers}disease-prediction-cover.webp`,
    coverMark: ["DATA", "TO INSIGHT"],
    overview: "A supervised machine learning framework that analyses structured patient clinical information to estimate potential disease risk and support preliminary screening.",
    problem: [
      "Traditional screening can require considerable manual interpretation.",
      "Specialist availability may be limited.",
      "Clinical information can be fragmented.",
      "Early identification of potential disease risk is challenging.",
      "Manual analysis can introduce inconsistency."
    ],
    objectives: [
      "Develop a structured ML-based screening framework.",
      "Process clinical patient data.",
      "Compare multiple classification algorithms.",
      "Identify important predictive features.",
      "Generate explainable prediction results.",
      "Provide an accessible prediction interface."
    ],
    solution: "Build an end-to-end machine learning pipeline that accepts patient clinical information, preprocesses it, trains classification models, evaluates their performance and produces interpretable predictions.",
    workflow: [
      "Collect labelled clinical datasets",
      "Clean and preprocess patient data",
      "Handle missing values and encode features",
      "Address imbalance and select features",
      "Train and tune multiple models",
      "Evaluate and explain predictions",
      "Deploy through a backend API"
    ],
    innovations: [
      ["01", "Multi-model comparison", "Evaluate several algorithms instead of relying on a single model."],
      ["02", "Explainable predictions", "Use SHAP or LIME to reveal the factors influencing a result."],
      ["03", "Modular retraining", "Keep preprocessing, training and deployment independent and maintainable."],
      ["04", "Accessible screening", "Present results through a clear and understandable interface."]
    ],
    comparison: {
      existing: ["Manual interpretation", "Single-source clinical review", "Limited explainability"],
      proposed: ["Structured preprocessing", "Multi-model evaluation", "Feature importance and risk explanation"]
    },
    architecture: ["Patient data", "Data pipeline", "ML model", "Explainability", "Prediction API"],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "SHAP", "LIME", "Flask / FastAPI", "Joblib"],
    feasibility: "Uses established Python ML libraries, publicly available benchmark datasets and standard computing resources.",
    viability: "Potential for preliminary screening, healthcare research and clinical decision-support applications, subject to professional and clinical validation.",
    limitations: ["Dataset size and representation", "Model bias", "Clinical validation requirements", "Not a substitute for professional diagnosis"],
    futureScope: ["Validate with more representative clinical datasets", "Add longitudinal patient records", "Improve model calibration", "Integrate clinical decision-support workflows"],
    impact: "Supports earlier risk awareness and more consistent preliminary screening while keeping clinical professionals in control.",
    contribution: "I served as the team leader and main content developer in a five-member team. I led project planning and coordination, developed core content and documentation, contributed to the technical implementation as a programmer, and helped connect the system design, development workflow and final presentation.",
    demo: null
  },
  {
    number: "02",
    title: "ThunderGuard AI",
    shortTitle: "ThunderGuard AI",
    subtitle: "AI-Powered Thunderstorm and Lightning Nowcasting",
    tagline: "Sense the Storm. Predict the Danger. Protect with Intelligence.",
    category: "Artificial Intelligence / Weather Intelligence",
    year: "2026",
    team: "Cifer Nova",
    art: "storm",
    cover: `${projectCovers}thunderguard-cover.webp`,
    coverMark: ["0–60", "MINUTE NOWCAST"],
    overview: "An AI-powered multimodal weather intelligence platform designed to combine radar, satellite, lightning and atmospheric observations to generate localised thunderstorm and lightning nowcasts over a 0–60 minute horizon.",
    problem: ["Rapid thunderstorm development", "Fragmented atmospheric observations", "Difficulty understanding complex weather signals", "Limited localised short-term insights", "Need for actionable risk communication"],
    objectives: ["Integrate atmospheric observation sources", "Analyse storm evolution", "Generate short-term nowcasts", "Identify lightning and thunderstorm risk", "Communicate uncertainty and prediction quality", "Provide understandable alerts"],
    solution: "A multimodal AI platform that fuses atmospheric information, performs spatiotemporal analysis, identifies storm development patterns and generates risk-oriented outputs.",
    workflow: ["Collect radar, satellite, lightning and model data", "Clean and synchronise observations", "Regrid and fuse spatial data", "Extract spatiotemporal features", "Run ConvLSTM / ConvGRU inference", "Evaluate risk and prediction quality", "Deliver maps, alerts and replay"],
    innovations: [["01", "Multimodal data fusion", "Combine radar, satellite, lightning and atmospheric observations."], ["02", "0–60 minute nowcasting", "Generate local short-term storm intelligence."], ["03", "Transparent prediction quality", "Expose confidence and uncertainty instead of a blind alert."], ["04", "Replay and Safe Mode", "Explore historical storms or simplify risk communication."]],
    comparison: { existing: ["Broad separate forecasts", "Delayed updates", "Limited local actionability"], proposed: ["Unified multimodal analysis", "Local 0–60 minute nowcasts", "Risk maps, uncertainty and alerts"] },
    architecture: ["Atmospheric sources", "Data pipeline", "Spatiotemporal AI", "Risk engine", "Geospatial alerts"],
    technologies: ["Python", "PyTorch", "Flask", "PostgreSQL", "Leaflet", "GDAL", "HTML", "CSS", "JavaScript"],
    feasibility: "Modular architecture, established deep-learning techniques, available meteorological data formats and simulation-based development make a staged prototype feasible.",
    viability: "Potential users include disaster management authorities, aviation, agriculture, utility providers and outdoor event operators.",
    limitations: ["Reliable high-resolution observation availability", "Data synchronisation", "Model validation", "Geographical generalisation", "Atmospheric uncertainty"],
    futureScope: ["Add broader real-time data coverage", "Improve regional model calibration", "Integrate agency alert systems", "Expand radar and satellite fidelity"],
    impact: "Turns complex weather observations into short-term, local risk information that can help people act before severe weather escalates.",
    contribution: "I served as the team leader and main content developer in a five-member team. I led project planning and coordination, developed core content and documentation, contributed to the technical implementation as a programmer, and helped connect the system design, development workflow and final presentation.",
    demo: "https://kabilan-vijay.github.io/ThunderGuardAI/"
  },
  {
    number: "03",
    title: "Craft2Commerce",
    shortTitle: "Craft2Commerce",
    subtitle: "AI-Powered Digital Business Manager for Artisans",
    tagline: "Craft with Heritage. Create with Intelligence. Sell with Confidence.",
    category: "AI / E-Commerce / Social Impact",
    year: "2026",
    team: "Cifer Nova",
    art: "craft",
    cover: `${projectCovers}craft2commerce-cover.webp`,
    coverMark: ["CRAFT", "MEETS COMMERCE"],
    overview: "A mobile-first AI-powered ecosystem designed to help traditional artisans digitise their products, improve online presentation, understand market demand and connect with potential buyers.",
    problem: ["Limited professional product photography", "Language and digital literacy barriers", "Difficulty creating online catalogues", "Unclear product pricing", "Limited market visibility", "Lack of relevant buyer access"],
    objectives: ["Digitise traditional artisan products", "Simplify catalogue creation", "Improve product presentation", "Provide multilingual interaction", "Assist with pricing", "Predict demand", "Connect artisans with buyers"],
    solution: "A mobile application that acts as a virtual business manager for artisans, from image enhancement and catalogue generation through pricing, demand analysis and buyer matching.",
    workflow: ["Artisan registration", "Add craft and product details", "Capture image or voice input", "Enhance visual presentation", "Generate multilingual catalogue", "Suggest pricing and demand", "Publish and track sales"],
    innovations: [["01", "AI image enhancement", "Improve basic product photography for stronger catalogue presentation."], ["02", "Multilingual cataloger", "Convert voice or text input into structured listings."], ["03", "Smart pricing and demand", "Support informed decisions using cost and market context."], ["04", "Cultural storytelling", "Preserve heritage while communicating product provenance."]],
    comparison: { existing: ["Simple marketplace listing", "Manual catalogue creation", "Limited artisan business guidance"], proposed: ["AI-assisted digitisation", "Pricing and demand intelligence", "Buyer matching and cultural storytelling"] },
    architecture: ["Artisan or buyer", "Flutter app", "Flask services", "AI modules", "PostgreSQL catalogue"],
    technologies: ["Flutter", "Dart", "Python", "Flask", "PostgreSQL", "Image processing", "Multilingual AI"],
    feasibility: "Build through independent modules using existing mobile development frameworks, image processing, language tools, backend services and database technologies.",
    viability: "Potential users include rural artisans, self-help groups, cooperatives, handicraft producers, wholesalers and retail customers.",
    limitations: ["Regional market data availability", "Language model accuracy", "Image quality variance", "Marketplace adoption", "Buyer and seller trust"],
    futureScope: ["Add offline cataloguing", "Expand regional languages", "Introduce cooperative dashboards", "Add verified buyer programmes"],
    impact: "Supports digital inclusion, market access, traditional craftsmanship and stronger artisan business capabilities.",
    contribution: "I served as the team leader and main content developer in a five-member team. I led project planning and coordination, developed core content and documentation, contributed to the technical implementation as a programmer, and helped connect the system design, development workflow and final presentation.",
    demo: "https://kabilan-vijay.github.io/craft2commerce/"
  },
  {
    number: "04",
    title: "HopeNET – ResQApp",
    shortTitle: "HopeNET",
    subtitle: "Community-Centred Disaster Preparedness and Emergency Response",
    tagline: "Be Prepared. Stay Safe. Leave No One Behind.",
    category: "Disaster Management / Community Safety",
    year: "2026",
    team: "Cifer Nova",
    art: "hopenet",
    cover: `${projectCovers}hopenet-cover.webp`,
    coverMark: ["HOPE", "IN EVERY RESPONSE"],
    overview: "A community-first disaster management ecosystem designed to connect citizens, volunteers, authorities and animal welfare organisations through preparedness, emergency response and post-disaster recovery.",
    problem: ["Delayed emergency communication", "Limited access in remote areas", "Fragmented rescue coordination", "Difficulty identifying vulnerable communities", "Inefficient resource distribution", "Disconnected post-disaster recovery"],
    objectives: ["Improve disaster preparedness", "Enable emergency SOS communication", "Connect citizens and volunteers", "Support rescue coordination", "Assist with essential resources", "Include animals in disaster response", "Enable rehabilitation"],
    solution: "An inclusive mobile-first disaster coordination platform that connects people, emergency services and community resources before, during and after a disaster.",
    workflow: ["Monitor weather and warnings", "Identify vulnerable communities", "Send SOS and location details", "Coordinate volunteers and resources", "Coordinate rescue and animal welfare", "Track recovery and rehabilitation"],
    innovations: [["01", "Whole-disaster lifecycle", "Plan before, coordinate during and recover after a disaster."], ["02", "Inclusive communication", "Offer SMS and offline-oriented alternatives for limited connectivity."], ["03", "Human and animal welfare", "Include vulnerable people and animals in rescue coordination."], ["04", "Community resource network", "Connect citizens, volunteers and authorities through one ecosystem."]],
    comparison: { existing: ["Fragmented response channels", "Limited offline access", "Delayed coordination"], proposed: ["One community network", "SMS and offline alternatives", "People, animals and resources coordinated"] },
    architecture: ["Citizen / authority", "Mobile client", "FastAPI services", "PostgreSQL / Firebase", "Maps and alerts"],
    technologies: ["Flutter", "Dart", "Python", "FastAPI", "PostgreSQL", "Firebase", "Google Maps SDK", "TensorFlow Lite", "SMS", "Bluetooth LE", "Wi-Fi Direct", "AES-256", "TLS / SSL"],
    feasibility: "Built around established mobile technologies, weather APIs, communication protocols and modular backend services. Institutional partnerships are necessary for real-world deployment.",
    viability: "Potential users and partners include district disaster management authorities, police, NGOs, volunteers, animal welfare organisations and local communities.",
    limitations: ["Connectivity gaps", "Institutional integration", "Volunteer verification", "Real-time information quality", "Secure privacy handling"],
    futureScope: ["Integrate official alert providers", "Add mesh-network support", "Improve verification and trust", "Expand offline emergency workflows"],
    impact: "Builds community resilience, inclusive emergency communication, volunteer participation and coordinated post-disaster recovery.",
    contribution: "I served as the team leader and main content developer in a five-member team. I led project planning and coordination, developed core content and documentation, contributed to the technical implementation as a programmer, and helped connect the system design, development workflow and final presentation.",
    demo: "https://youtube.com/shorts/aqdNUtElaJU"
  }
];


const gallery = [
  ["mbbs-journey.jpg", "MBBS Journey"],
  ["diwali-navy.jpg", "Diwali Campaign"],
  ["ganesh-chaturthi.jpg", "Ganesh Chaturthi"],
  ["diwali-pink.jpg", "Diwali Festival of Lights"],
  ["ujjivan-job-opening.jpg", "Ujjivan Job Opening"],
  ["ayudha-pooja.jpg", "Ayudha Pooja"]
];

let radioAudioContext;
let heroGlitchTimer = null;

function playRadioSignal() {
  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) return;

  if (!radioAudioContext || radioAudioContext.state === "closed") {
    radioAudioContext = new AudioContextConstructor();
  }

  const context = radioAudioContext;
  if (context.state === "suspended") void context.resume();

  const duration = 0.13;
  const sampleCount = Math.ceil(context.sampleRate * duration);
  const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  const startTime = context.currentTime;

  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 2400;
  filter.Q.value = 0.8;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.035, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  source.start(startTime);
  source.stop(startTime + duration);
}

function triggerHeroGlitch() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const text = document.querySelector(".hero-back-text");
  if (!text) return;

  text.classList.add("is-glitching");
  if (heroGlitchTimer !== null) window.clearTimeout(heroGlitchTimer);
  heroGlitchTimer = window.setTimeout(() => {
    text.classList.remove("is-glitching");
    heroGlitchTimer = null;
  }, 240);
}

function Reveal({ children, className = "" }) {
  return <div className={"reveal " + className}>{children}</div>;
}

function Label({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function Header({ darkMode, onToggleTheme }) {
  const [atFooter, setAtFooter] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [pastHero, setPastHero] = useState(false);
  const [swingId, setSwingId] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const logoRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    let frame = null;
    let shouldGlitchHero = false;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateScrollState = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const scrollY = window.scrollY;
        const hero = document.querySelector(".hero-layered");
        const contact = document.getElementById("contact");
        const heroEnd = hero
          ? hero.getBoundingClientRect().bottom + scrollY
          : viewportHeight;
        if (shouldGlitchHero && !reduceMotion && hero) {
          const heroRect = hero.getBoundingClientRect();
          if (heroRect.bottom > 0 && heroRect.top < viewportHeight) {
            triggerHeroGlitch();
          }
        }
        shouldGlitchHero = false;

        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - viewportHeight
        );
        const returnStart = contact
          ? Math.min(
              maxScroll,
              Math.max(heroEnd, contact.getBoundingClientRect().top + scrollY)
            )
          : Math.max(heroEnd, maxScroll - viewportHeight);
        const nextPastHero = scrollY > heroEnd;
        setPastHero(current => (
          current === nextPastHero ? current : nextPastHero
        ));

        const logo = logoRef.current;
        if (logo && !reduceMotion) {
          const logoWidth = logo.offsetWidth;
          const logoHeight = logo.offsetHeight;
          const leftInset = viewportWidth <= 620 ? 20 : viewportWidth * 0.045;
          const startX = leftInset + logoWidth / 2;
          const startY = 24 + logoHeight / 2;
          const centerX = viewportWidth / 2;
          const centerY = viewportHeight * 0.94;
          let x = centerX;
          let y = centerY;

          if (scrollY < heroEnd) {
            const progress = heroEnd > 0 ? scrollY / heroEnd : 1;
            x = startX + (centerX - startX) * progress;
            y = startY + (centerY - startY) * progress;
          } else if (scrollY > returnStart) {
            const returnDuration = maxScroll - returnStart;
            const progress = returnDuration > 0
              ? Math.min((scrollY - returnStart) / returnDuration, 1)
              : 1;
            x = centerX + (startX - centerX) * progress;
            y = centerY + (viewportHeight - 30 - centerY) * progress;
          }

          logo.style.setProperty("--logo-x", `${x}px`);
          logo.style.setProperty("--logo-y", `${y}px`);
          logo.style.setProperty(
            "--logo-rotation",
            `${maxScroll > 0 ? (scrollY / maxScroll) * 1080 : 0}deg`
          );
          logo.style.setProperty(
            "--logo-tilt",
            `${Math.sin((scrollY / Math.max(maxScroll, 1)) * Math.PI * 2) * 16}deg`
          );
        }

        const sections = Array.from(
          document.querySelectorAll("main section[id]:not(#top)")
        );
        const currentSection = sections
          .filter(
            section => section.getBoundingClientRect().top <= viewportHeight * 0.35
          )
          .pop();
        const nextActiveSection = currentSection?.id || "";
        setActiveSection(current => (
          current === nextActiveSection ? current : nextActiveSection
        ));

        frame = null;
      });
    };

    const handleScroll = () => {
      shouldGlitchHero = true;
      updateScrollState();
    };

    const footer = document.getElementById("site-footer");
    const footerObserver = footer
      ? new IntersectionObserver(
          ([entry]) => setAtFooter(entry.isIntersecting),
          { threshold: 0.1 }
        )
      : null;

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);
    if (footer && footerObserver) footerObserver.observe(footer);
    updateScrollState();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollState);
      footerObserver?.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`header${pastHero ? " past-hero" : ""}`}>
      <a
        ref={logoRef}
        className={`logo crystal-logo header-logo kinetic-target${atFooter ? " at-footer" : ""}`}
        data-text="KABILAN V"
        aria-label="Kabilan V home"
        href="#top"
      >
        <KineticText>KABILAN V</KineticText>
      </a>

      <button
        ref={menuButtonRef}
        type="button"
        className="mobile-menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        {menuOpen
          ? <X size={20} aria-hidden="true" />
          : <Menu size={20} aria-hidden="true" />}
      </button>

      <div className="theme-control">
        <button
          className="theme-rope"
          type="button"
          onClick={() => setSwingId(id => id + 1)}
          aria-label="Pull the cord to swing the light"
          title="Pull the cord to swing the light"
        />
        <span
          className={`theme-toggle__pendulum${swingId ? " is-swinging" : ""}`}
          key={swingId}
        >
          <span className="theme-toggle__cord" aria-hidden="true" />
          <button
            className={`theme-toggle kinetic-target${darkMode ? "" : " is-on"}`}
            type="button"
            onClick={() => {
              onToggleTheme();
              playRadioSignal();
              triggerHeroGlitch();
            }}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={darkMode}
            title={darkMode ? "Turn the lights on" : "Turn the lights off"}
          >
            <span className="theme-toggle__bulb" aria-hidden="true">
              <Lightbulb size={22} strokeWidth={1.8} />
            </span>
          </button>
        </span>
      </div>

      <nav
        id="primary-navigation"
        className={`nav${menuOpen ? " open" : ""}`}
        aria-label="Main navigation"
        onClick={() => setMenuOpen(false)}
      >
        {["About", "Expertise", "Work", "Studio", "Journey"].map(x => (
          <a
            key={x}
            href={"#" + x.toLowerCase()}
            className={`kinetic-target${activeSection === x.toLowerCase() ? " active" : ""}`}
            aria-current={activeSection === x.toLowerCase() ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <KineticText>{x}</KineticText>
          </a>
        ))}
        <a
          className={`nav-cta kinetic-target${activeSection === "contact" ? " active" : ""}`}
          href="#contact"
          aria-current={activeSection === "contact" ? "location" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <KineticText>Let's talk ↗</KineticText>
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  useEffect(() => {
    const hero = document.querySelector(".hero-stage");
    const text = document.querySelector(".hero-back-text");
    const portrait = document.querySelector(".hero-portrait-layer");
    const colorLayer = portrait?.querySelector(".hero-portrait-color");

    if (!hero || !text || !portrait || !colorLayer) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    let frame = null;
    let touchTimer = null;
    let clickTimer = null;
    let revealRadius = 0;
    let lastPointerType = "mouse";

    const hideReveal = () => {
      portrait.classList.remove("is-revealing", "is-clicked");
      colorLayer.style.setProperty("--hero-reveal-radius", "0px");
      if (touchTimer !== null) {
        window.clearTimeout(touchTimer);
        touchTimer = null;
      }
      if (clickTimer !== null) {
        window.clearTimeout(clickTimer);
        clickTimer = null;
      }
    };

    const isInsidePortrait = event => {
      const rect = portrait.getBoundingClientRect();
      return (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      );
    };

    const updateReveal = event => {
      const rect = portrait.getBoundingClientRect();
      if (!rect.width || !rect.height || !isInsidePortrait(event)) {
        hideReveal();
        return false;
      }

      lastPointerType = event.pointerType || "mouse";
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      colorLayer.style.setProperty("--hero-reveal-x", `${x}%`);
      colorLayer.style.setProperty("--hero-reveal-y", `${y}%`);

      revealRadius = Math.min(125, rect.width * 0.2, rect.height * 0.2);
      colorLayer.style.setProperty("--hero-reveal-radius", `${revealRadius}px`);
      portrait.classList.add("is-revealing");

      if (lastPointerType === "touch") {
        if (touchTimer !== null) window.clearTimeout(touchTimer);
        touchTimer = window.setTimeout(hideReveal, 1200);
      }
      return true;
    };

    const handlePointerDown = event => {
      if (!updateReveal(event)) return;
      portrait.classList.add("is-clicked");
      colorLayer.style.setProperty(
        "--hero-reveal-radius",
        `${Math.min(150, revealRadius * 1.35)}px`
      );

      if (clickTimer !== null) window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => {
        portrait.classList.remove("is-clicked");
        colorLayer.style.setProperty("--hero-reveal-radius", `${revealRadius}px`);
        clickTimer = null;
      }, 280);
    };

    const handlePointerLeave = event => {
      if (event.relatedTarget && hero.contains(event.relatedTarget)) return;

      if (lastPointerType === "touch") {
        if (touchTimer !== null) window.clearTimeout(touchTimer);
        touchTimer = window.setTimeout(hideReveal, 1200);
      } else {
        hideReveal();
      }
    };

    const updateParallax = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(-rect.top, hero.offsetHeight));

        text.style.setProperty("--parallax-y", `${-progress * 0.08}px`);

        frame = null;
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    hero.addEventListener("pointermove", updateReveal);
    hero.addEventListener("pointerdown", handlePointerDown);
    hero.addEventListener("pointerleave", handlePointerLeave);
    updateParallax();

    return () => {
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      hero.removeEventListener("pointermove", updateReveal);
      hero.removeEventListener("pointerdown", handlePointerDown);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      if (touchTimer !== null) window.clearTimeout(touchTimer);
      if (clickTimer !== null) window.clearTimeout(clickTimer);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <link rel="preload" as="image" href={photos + "hero-cutout.png"} />
      <section className="hero hero-layered wrap" id="top">
        <div className="hero-stage">
          <div className="hero-back-text" data-text="KABILAN V" aria-hidden="true">
            KABILAN <span>V</span>
          </div>

          <div className="hero-photo hero-portrait-layer">
            <img
              className="hero-portrait-silhouette"
              src={photos + "hero-cutout.png"}
              alt=""
              aria-hidden="true"
            />
            <img
              className="hero-portrait-color"
              src={photos + "hero-cutout.png"}
              alt="Kabilan in a white shirt"
              fetchPriority="high"
              loading="eager"
              onError={(event) => { event.currentTarget.src = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`; }}
            />
          </div>

          <div className="hero-front-copy">
            <h1>
              Design. Develop.
              <br />
              <em>Innovate.</em>
            </h1>
            <p className="intro">
              I'm Kabilan — a creative technologist blending design,
              frontend development and intelligent technologies.
            </p>
            <div className="actions">
              <a className="btn kinetic-target" href="#work"><KineticText>Explore my work ↗</KineticText></a>
              <a className="under kinetic-target" href="#contact"><KineticText>Let's connect ↗</KineticText></a>
            </div>
          </div>

        </div>

        <a className="scroll kinetic-target" href="#about">
          <ArrowDown size={14} /> <KineticText>SCROLL TO EXPLORE</KineticText>
        </a>
      </section>
    </>
  );
}

function Marquee() {
  const words = ["DESIGN", "DEVELOP", "INNOVATE", "CREATE WITH PURPOSE"];
  return (
    <div className="marquee-band" aria-label="Design, develop, innovate">
      <div className="marquee-track">
        {[0, 1, 2, 3].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy > 0}>
            {words.map((word, index) => (
              <span key={`${copy}-${word}`}>{word}<i>✳</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="wrap section" id="about">
      <Reveal className="heading">
        <Label>01 / THE PERSON BEHIND THE PIXELS</Label>
        <h2>A little about <em>me.</em></h2>
      </Reveal>

      <div className="about-grid">
        <Reveal>
          <img
            className="about-photo"
            src={photos + "portrait-orange-shirt.jpg"}
            alt="Kabilan in an orange shirt"
            onError={(event) => { event.currentTarget.src = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`; }}
          />
          <small className="caption">KABILAN V · ALWAYS LEARNING</small>
        </Reveal>

        <Reveal className="about-copy">
          <p className="lead">
            I'm Kabilan V, a Computer Science and Engineering student
            specializing in Artificial Intelligence and Data Science.
          </p>

          <p>
            My interests extend beyond programming. I'm passionate about
            understanding how people interact with technology, how thoughtful
            design creates better experiences, and how intelligent systems
            can solve real-world challenges.
          </p>

          <p>
            From designing interfaces and developing websites to exploring
            AI-driven applications and building creative brands, I believe
            in continuously learning and creating.
          </p>

          <blockquote>
            “Creativity is not limited to design, and technology is not
            limited to code. They work best together.”
          </blockquote>

          <div className="facts">
            <span><b>01</b>Design-minded<small>Thoughtful experiences</small></span>
            <span><b>02</b>Tech-curious<small>Ideas into solutions</small></span>
            <span><b>03</b>Always evolving<small>Learning by building</small></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const skills = [
  ["01", Sparkles, "UI / UX Design",
    "Designing intuitive interfaces and meaningful user experiences with clarity, purpose and attention to detail.",
    "RESEARCH · WIREFRAMES · PROTOTYPES"],

  ["02", Code2, "Frontend Development",
    "Turning visual concepts into responsive, accessible and engaging digital experiences on the web.",
    "HTML · CSS · JAVASCRIPT · REACT"],

  ["03", BrainCircuit, "AI & Data Science",
    "Exploring intelligent systems, data-driven thinking and practical applications of emerging technologies.",
    "PYTHON · MACHINE LEARNING · DATA"],

  ["04", Palette, "Creative Design",
    "Building visual identities and communication that help ideas and brands connect with people.",
    "BRANDING · GRAPHICS · CONTENT"]
];

function Expertise() {
  return (
    <section className="tinted section" id="expertise">
      <div className="wrap">
        <Reveal className="heading">
          <Label>02 / WHAT I BRING TO THE TABLE</Label>
          <h2>Curiosity meets <em>capability.</em></h2>
          <p className="muted">
            A blend of creative thinking and technical exploration,
            growing with every project.
          </p>
        </Reveal>

        <div className="skill-grid">
          {skills.map(([n, Icon, title, copy, foot]) => (
            <Reveal key={n}>
              <article className="skill">
                <small>{n}</small>
                <Icon />
                <h3>{title}</h3>
                <p>{copy}</p>
                <b>{foot}</b>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


function ProjectDetail({ project, onClose, darkMode, onToggleTheme }) {
  const detailRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    detailRef.current?.focus();
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  return (
    <div
      ref={detailRef}
      className="project-detail"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project case study`}
      tabIndex="-1"
    >
      <button
        type="button"
        className="project-detail-theme kinetic-target"
        onClick={() => {
          onToggleTheme();
          playRadioSignal();
        }}
        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={darkMode}
        title={darkMode ? "Turn the lights on" : "Turn the lights off"}
      >
        <Lightbulb size={18} strokeWidth={1.8} />
      </button>
      <button type="button" className="project-detail-back" onClick={onClose}>
        <span aria-hidden="true">←</span> Back to projects
      </button>

      <div className="case-study">
        <section className={`case-study-cover ${project.art}`}>
          <img
            src={project.cover}
            alt={`${project.title} project cover`}
            onError={event => { event.currentTarget.src = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`; }}
          />
          <div className="case-study-cover-shade" />
          <div className="case-study-cover-copy">
            <small>{project.number} / 04 — {project.category}</small>
            <h2>{project.title}</h2>
            <p>{project.tagline}</p>
            <div className="case-study-meta">
              <span><small>TEAM</small><b>{project.team}</b></span>
              <span><small>YEAR</small><b>{project.year}</b></span>
              <span><small>FOCUS</small><b>{project.subtitle}</b></span>
            </div>
          </div>
        </section>

        <div className="case-study-body">
          <section className="case-study-section case-study-overview">
            <Label>01 / OVERVIEW</Label>
            <h3>Project <em>overview.</em></h3>
            <p className="case-study-lead">{project.overview}</p>
          </section>

          <section className="case-study-section case-study-challenge">
            <div>
              <Label>02 / THE CHALLENGE</Label>
              <h3>Why this problem <em>matters.</em></h3>
            </div>
            <ul className="case-study-list">
              {project.problem.map(item => <li key={item}><span>01</span>{item}</li>)}
            </ul>
          </section>

          <section className="case-study-section case-study-objectives">
            <Label>03 / OUR OBJECTIVE</Label>
            <h3>A clear <em>mission.</em></h3>
            <div className="case-study-objective-grid">
              {project.objectives.map((item, index) => (
                <article key={item}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-study-section case-study-solution">
            <Label>04 / OUR SOLUTION</Label>
            <h3>How the system <em>works.</em></h3>
            <p className="case-study-lead">{project.solution}</p>
          </section>

          <section className="case-study-section case-study-workflow">
            <Label>05 / PROCESS AND WORKFLOW</Label>
            <h3>From signal to <em>action.</em></h3>
            <div className="case-study-workflow-line">
              {project.workflow.map((step, index) => (
                <article key={step} style={{ "--workflow-index": index }}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i />
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-study-section case-study-innovations">
            <Label>06 / KEY INNOVATIONS</Label>
            <h3>What makes it <em>distinct.</em></h3>
            <div className="case-study-feature-grid">
              {project.innovations.map(([number, title, description]) => (
                <article key={number}>
                  <small>{number}</small>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-study-section case-study-comparison">
            <Label>07 / EXISTING VS OUR APPROACH</Label>
            <h3>A more focused <em>approach.</em></h3>
            <div className="case-study-comparison-grid">
              <article>
                <small>EXISTING APPROACH</small>
                {project.comparison.existing.map(item => <p key={item}>{item}</p>)}
              </article>
              <article>
                <small>OUR APPROACH</small>
                {project.comparison.proposed.map(item => <p key={item}>{item}</p>)}
              </article>
            </div>
          </section>

          <section className="case-study-section case-study-architecture">
            <Label>08 / TECHNICAL ARCHITECTURE</Label>
            <h3>Designed for a <em>clear flow.</em></h3>
            <div className="case-study-architecture-flow" aria-label="Technical architecture">
              {project.architecture.map((layer, index) => (
                <div key={layer}>
                  <article>
                    <small>{String(index + 1).padStart(2, "0")}</small>
                    <strong>{layer}</strong>
                  </article>
                  {index < project.architecture.length - 1 && <span aria-hidden="true">→</span>}
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section case-study-technology">
            <Label>09 / TECHNOLOGY STACK</Label>
            <h3>Tools selected for <em>purpose.</em></h3>
            <div className="case-study-tech-list">
              {project.technologies.map((technology, index) => (
                <span key={technology} style={{ "--tech-index": index }}>{technology}</span>
              ))}
            </div>
          </section>

          <section className="case-study-section case-study-feasibility">
            <Label>10 / FEASIBILITY AND VIABILITY</Label>
            <div className="case-study-duo">
              <article>
                <small>TECHNICAL FEASIBILITY</small>
                <h3>Can it be <em>built?</em></h3>
                <p>{project.feasibility}</p>
              </article>
              <article>
                <small>ECONOMIC AND ADOPTION VIABILITY</small>
                <h3>Can it create <em>value?</em></h3>
                <p>{project.viability}</p>
              </article>
            </div>
          </section>

          <section className="case-study-section case-study-impact">
            <Label>11 / IMPACT AND FUTURE SCOPE</Label>
            <h3>Designed beyond <em>the prototype.</em></h3>
            <p className="case-study-lead">{project.impact}</p>
            <div className="case-study-impact-grid">
              <article>
                <small>LIMITATIONS</small>
                {project.limitations.map(item => <p key={item}>{item}</p>)}
              </article>
              <article>
                <small>FUTURE SCOPE</small>
                {project.futureScope.map(item => <p key={item}>{item}</p>)}
              </article>
            </div>
          </section>

          <section className="case-study-section case-study-contribution">
            <Label>12 / MY CONTRIBUTION</Label>
            <h3>Individual <em>role.</em></h3>
            <p>{project.contribution}</p>
          </section>

          {project.demo && (
            <section className="case-study-section case-study-prototype">
              <Label>13 / PROTOTYPE</Label>
              <h3>Explore the <em>live concept.</em></h3>
              <a href={project.demo} target="_blank" rel="noreferrer" className="case-study-demo">
                View prototype <span aria-hidden="true">↗</span>
              </a>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function Work({ darkMode, onToggleTheme }) {
  const [activeProject, setActiveProject] = useState(0);
  const [detailProject, setDetailProject] = useState(null);
  const dragStart = useRef(null);
  const wheelLock = useRef(false);

  useEffect(() => {
    if (detailProject === null) return undefined;
    const closeOnEscape = event => {
      if (event.key === "Escape") setDetailProject(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [detailProject]);

  const getOffset = index => {
    let offset = index - activeProject;
    if (offset > projects.length / 2) offset -= projects.length;
    if (offset < -projects.length / 2) offset += projects.length;
    return offset;
  };

  const moveProject = direction => {
    setActiveProject(current =>
      (current + direction + projects.length) % projects.length
    );
  };

  const handleWheel = event => {
    if (detailProject !== null || wheelLock.current) return;
    if (Math.abs(event.deltaX) + Math.abs(event.deltaY) < 12) return;
    event.preventDefault();
    wheelLock.current = true;
    moveProject(event.deltaY + event.deltaX > 0 ? 1 : -1);
    window.setTimeout(() => { wheelLock.current = false; }, 420);
  };

  const handlePointerDown = event => {
    dragStart.current = event.clientX;
  };

  const handlePointerUp = event => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) < 45) return;
    moveProject(distance < 0 ? 1 : -1);
  };

  const active = projects[activeProject];

  return (
    <section className="wrap section work-section" id="work">
      <Reveal className="heading split work-heading">
        <div>
          <Label>03 / SELECTED EXPLORATIONS</Label>
          <h2>Ideas in <em>progress.</em></h2>
        </div>
        <p className="muted">
          A selection of academic and independent concepts across
          technology, design and problem-solving.
        </p>
      </Reveal>

      <Reveal className="project-wheel-reveal">
        <div
          className="project-wheel"
          role="region"
          aria-label="Selected project explorer"
          tabIndex="0"
          onKeyDown={event => {
            if (event.key === "ArrowRight") moveProject(1);
            if (event.key === "ArrowLeft") moveProject(-1);
            if (event.key === "Enter") setDetailProject(activeProject);
          }}
          onWheel={handleWheel}
        >
          <div
            className="project-wheel-stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {projects.map((project, index) => {
              const offset = getOffset(index);
              const distance = Math.abs(offset);
              return (
                <button
                  type="button"
                  key={project.number}
                  className={`project-wheel-card${offset === 0 ? " is-active" : ""}`}
                  style={{ "--project-offset": offset, "--project-distance": distance }}
                  aria-label={`${project.title}. ${offset === 0 ? "Open project" : "View project"}`}
                  aria-hidden={distance > 2}
                  tabIndex={distance > 2 ? -1 : 0}
                  onClick={() => {
                    if (offset === 0) setDetailProject(index);
                    else setActiveProject(index);
                  }}
                >
                  <span className={`project-wheel-art ${project.art}`}>
                    <img
                      src={project.cover}
                      alt=""
                      aria-hidden="true"
                      onError={event => { event.currentTarget.src = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`; }}
                    />
                    <span className="project-wheel-art-shade" />
                    <span className="project-wheel-orbit project-wheel-orbit-one" />
                    <span className="project-wheel-orbit project-wheel-orbit-two" />
                    <span className="project-wheel-art-copy">
                      <small>{project.number} / 04 — FEATURED PROJECT</small>
                      <b>{project.coverMark[0]}</b>
                      <em>{project.coverMark[1]}</em>
                    </span>
                    <span className="project-wheel-mark">↗</span>
                  </span>
                </button>
              );
            })}
          </div>

          <button type="button" className="project-wheel-arrow project-wheel-arrow-left" onClick={() => moveProject(-1)} aria-label="Previous project">←</button>
          <button type="button" className="project-wheel-arrow project-wheel-arrow-right" onClick={() => moveProject(1)} aria-label="Next project">→</button>

          <div className="project-wheel-caption" key={active.number} aria-live="polite">
            <small>{active.category}</small>
            <h3>{active.title}</h3>
            <p>{active.overview}</p>
            <span>{active.technologies.slice(0, 5).join(" · ")}</span>
          </div>

          <div className="project-wheel-timeline" aria-label="Project timeline">
            <span className="project-wheel-timeline-line" />
            {projects.map(project => (
              <button
                type="button"
                key={project.number}
                className={project.number === active.number ? "is-active" : ""}
                onClick={() => setActiveProject(Number(project.number) - 1)}
                aria-label={`View ${project.title}`}
              >
                <i />
                <small>{project.number}</small>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {detailProject !== null && (
        <ProjectDetail
          project={projects[detailProject]}
          onClose={() => setDetailProject(null)}
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
        />
      )}
    </section>
  );
}

function Studio() {
  const [selected, setSelected] = useState(null);
  const [activePoster, setActivePoster] = useState(0);
  const dragStart = useRef(null);
  const dragged = useRef(false);
  const posterWheelLock = useRef(false);

  useEffect(() => {
    if (!selected) return;

    const key = e => {
      if (e.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [selected]);

  const services = [
    ["01", "Graphic & Poster Design", "Visual communication for campaigns, announcements and occasions."],
    ["02", "Brand Identity", "A consistent visual direction for a brand, from its look to its communication."],
    ["03", "Social Media Creatives", "Digital-first graphics designed to communicate clearly in social feeds."],
    ["04", "UI / UX Design", "User-focused layouts and interface concepts for digital products."],
    ["05", "Video Editing", "Edited visual content to support storytelling and communication."],
    ["06", "Marketing Design", "Creative assets for promotions, events and business communication."]
  ];

  const steps = [
    ["Discover", "Understand the brief, audience, purpose and message."],
    ["Explore", "Collect references and explore visual directions, hierarchy and tone."],
    ["Design", "Develop the selected direction into a clear and engaging creative."],
    ["Refine & deliver", "Review details, make refinements and prepare the final asset for its intended use."]
  ];

  const movePoster = direction => {
    setActivePoster(current =>
      (current + direction + gallery.length) % gallery.length
    );
  };

  const handlePosterWheel = event => {
    if (posterWheelLock.current || Math.abs(event.deltaX) + Math.abs(event.deltaY) < 12) return;
    event.preventDefault();
    posterWheelLock.current = true;
    movePoster(event.deltaY + event.deltaX > 0 ? 1 : -1);
    window.setTimeout(() => { posterWheelLock.current = false; }, 420);
  };

  const handlePosterPointerDown = event => {
    dragStart.current = event.clientX;
    dragged.current = false;
  };

  const handlePosterPointerUp = event => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) < 45) return;
    dragged.current = true;
    movePoster(distance < 0 ? 1 : -1);
    window.setTimeout(() => { dragged.current = false; }, 0);
  };

  return (
    <section className="studio section" id="studio">
      <div className="wrap">

        <Reveal className="studio-intro">
          <Label>04 / INDEPENDENT CREATIVE STUDIO · CASE STUDY 01</Label>
          <p className="case-kicker">VK'S CREATION</p>
          <h2>Ideas shaped<br />into <em>visual stories.</em></h2>

          <p>
            VK's Creation is my creative initiative focused on graphic
            design, visual storytelling and brand communication. It brings
            together creative exploration and practical design work to
            help ideas communicate with clarity.
          </p>

          <div className="studio-ctas">
            <a
              className="studio-cta studio-cta-contact kinetic-target"
              href="mailto:vkscreation30@gmail.com?subject=VK%27s%20Creation%20Enquiry"
            >
              <span>Discuss a creative project</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="studio-cta studio-cta-case kinetic-target"
              href={`${import.meta.env.BASE_URL}#/projects/vks-creation`}
            >
              <span>View full case study</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="case-overview">
          <div><small>PROJECT TYPE</small><b>Independent creative studio</b></div>
          <div><small>FOCUS</small><b>Design & visual communication</b></div>
          <div><small>LOCATION</small><b>Tamil Nadu, India</b></div>
        </div>

        <div className="case-section">
          <div className="case-heading">
            <Label>01 / THE CREATIVE OFFERING</Label>
            <h3>Design that gives<br /><em>ideas a voice.</em></h3>
          </div>

          <div className="case-services">
            {services.map(([n, t, d]) => (
              <article key={n}>
                <span>{n}</span>
                <div><h4>{t}</h4><p>{d}</p></div>
                <ArrowUpRight size={17} />
              </article>
            ))}
          </div>
        </div>

        <div className="case-section case-process">
          <div className="case-heading">
            <Label>02 / HOW I APPROACH A BRIEF</Label>
            <h3>From first thought<br />to <em>final creative.</em></h3>
            <p>
              This is the repeatable workflow I use as a framework for
              creative projects; each brief can require a different
              level of exploration and refinement.
            </p>
          </div>

          <div className="process-grid">
            {steps.map(([t, d], i) => (
              <article key={t}>
                <span>0{i + 1}</span>
                <h4>{t}</h4>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="case-section case-gallery-showcase">
          <div
            className="vk-record-wall case-gallery-wall"
            onKeyDown={event => {
              if (event.key === "ArrowRight") movePoster(1);
              if (event.key === "ArrowLeft") movePoster(-1);
              if (event.key === "Enter") setSelected(gallery[activePoster]);
            }}
            onWheel={handlePosterWheel}
            tabIndex="0"
            role="region"
            aria-label="Selected VK's Creation posters"
          >
            <div
              className="vk-record-stage"
              onPointerDown={handlePosterPointerDown}
              onPointerUp={handlePosterPointerUp}
              onPointerCancel={() => { dragStart.current = null; }}
            >
              {gallery.map(([file, title], index) => {
                let offset = index - activePoster;
                if (offset > gallery.length / 2) offset -= gallery.length;
                if (offset < -gallery.length / 2) offset += gallery.length;
                const distance = Math.abs(offset);
                return (
                  <button
                    type="button"
                    key={file}
                    className={`vk-record-cover${offset === 0 ? " is-active" : ""}`}
                    style={{ "--poster-offset": offset, "--poster-distance": distance }}
                    aria-label={`${title}${offset === 0 ? ". Open enlarged view" : ". View poster"}`}
                    aria-hidden={distance > 2}
                    tabIndex={distance > 2 ? -1 : 0}
                    onClick={() => {
                      if (dragged.current) return;
                      if (offset === 0) setSelected([file, title]);
                      else setActivePoster(index);
                    }}
                  >
                    <img
                      src={posters + file}
                      alt=""
                      aria-hidden="true"
                      draggable="false"
                      onError={event => { event.currentTarget.src = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`; }}
                    />
                    <span className="vk-record-cover-meta">
                      <small>{String(index + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</small>
                      <b>{title}</b>
                    </span>
                  </button>
                );
              })}
            </div>

            <button type="button" className="vk-record-arrow vk-record-arrow-left" onClick={() => movePoster(-1)} aria-label="Previous poster">←</button>
            <button type="button" className="vk-record-arrow vk-record-arrow-right" onClick={() => movePoster(1)} aria-label="Next poster">→</button>

            <div className="vk-record-caption" key={gallery[activePoster][0]} aria-live="polite">
              <small>{String(activePoster + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</small>
              <h3>{gallery[activePoster][1]}</h3>
              <p>Selected creative output · VK's Creation</p>
            </div>

            <div className="vk-record-timeline" aria-label="Poster navigation">
              {gallery.map(([file, title], index) => (
                <button
                  type="button"
                  key={file}
                  className={index === activePoster ? "is-active" : ""}
                  onClick={() => setActivePoster(index)}
                  aria-label={`View ${title}`}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="case-close">
          <Label>04 / THE INTENTION</Label>
          <h3>Make every visual<br /><em>feel considered.</em></h3>
          <p>
            My focus is to keep developing VK's Creation through stronger
            visual systems, thoughtful design decisions and work that
            serves a clear communication goal. The gallery above represents
            selected creative outputs; project-specific briefs and outcomes
            can be added as each case is documented.
          </p>
          <a className="btn kinetic-target"
            href="mailto:vkscreation30@gmail.com?subject=Creative%20Project%20Enquiry">
            <KineticText>Start a project enquiry ↗</KineticText>
          </a>
        </div>
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="kinetic-target" aria-label="Close"><KineticText>×</KineticText></button>
          <img src={posters + selected[0]} alt={selected[1]} onError={(event) => { event.currentTarget.src = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`; }} />
          <p>{selected[1]}</p>
        </div>
      )}
    </section>
  );
}

const journey = [
  ["EDUCATION", "BE Computer Science & Engineering",
    "Specialization in Artificial Intelligence and Data Science. Building foundations in computer science, programming and intelligent systems."],

  ["JUNE — AUG 2026", "Cybersecurity Analyst Intern",
    "Edu Tantr, Bangalore · Three-month internship gaining exposure to cybersecurity concepts and professional technical practices."],

  ["CREATIVE PRACTICE", "VK's Creation",
    "Developing a creative initiative around graphic design, branding and digital content."],

  ["ONGOING", "Always exploring",
    "Continuously learning across UI/UX, frontend development, AI and emerging technologies."]
];

function Journey() {
  return (
    <section className="wrap section" id="journey">
      <Reveal className="heading">
        <Label>05 / THE JOURNEY SO FAR</Label>
        <h2>Learning, making,<br /><em>becoming.</em></h2>
      </Reveal>

      {journey.map(([date, title, copy], i) => (
        <Reveal key={title}>
          <article className="timeline">
            <small>{date}</small>
            <div><h3>{title}</h3><p>{copy}</p></div>
            <span>0{i + 1}</span>
          </article>
        </Reveal>
      ))}
    </section>
  );
}

function Beyond() {
  return (
    <section className="tinted section">
      <div className="wrap beyond">
        <Label>06 / CURRENTLY EXPLORING</Label>
        <h2>Stay curious.<br /><em>Keep creating.</em></h2>
        <div>
          {[
            "Advanced UI / UX & Interaction Design",
            "React & Modern Frontend Development",
            "AI-powered Applications",
            "Digital Marketing & Brand Growth"
          ].map(x => <p key={x}>{x}</p>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="wrap section contact" id="contact">
      <Reveal>
        <Label>07 / OPEN TO IDEAS & OPPORTUNITIES</Label>
        <h2>Have something<br />in <em>mind?</em></h2>

        <div className="contact-bottom">
          <p>
            Great ideas begin with conversations. Whether it's a creative
            collaboration, a development opportunity or an interesting
            project, I'd love to connect.
          </p>
          <a className="btn kinetic-target"
            href="mailto:vkscreation30@gmail.com?subject=Let's%20connect">
            <KineticText>Start a conversation ↗</KineticText>
          </a>
        </div>

        <div className="contact-links">
          <a className="kinetic-target" href="mailto:vkscreation30@gmail.com">
            <Mail size={18} /> <KineticText>Email: vkscreation30@gmail.com</KineticText>
          </a>
          <span>
            <a className="kinetic-target" href="https://www.linkedin.com/in/kabilan-vk/"
              target="_blank" rel="noreferrer"><KineticText>LinkedIn ↗</KineticText></a>
            <a className="kinetic-target" href="https://github.com/Kabilan-Vijay"
              target="_blank" rel="noreferrer"><KineticText>GitHub ↗</KineticText></a>
          </span>
        </div>

        <p className="location"><MapPin size={13} /> Tamil Nadu, India</p>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer id="site-footer">
      <div className="wrap foot">
        <a
          className="logo crystal-logo kinetic-target"
          data-text="KABILAN V"
          aria-label="Kabilan V home"
          href="#top"
        >
          <KineticText>KABILAN V</KineticText>
        </a>
        <span>DESIGN. DEVELOP. INNOVATE.</span>
        <span>© {new Date().getFullYear()} PORTFOLIO WEBSITE</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const isVKPage = currentHash === "#/projects/vks-creation";
  const [introPhase, setIntroPhase] = useState(isVKPage ? "done" : "visible");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const updateRoute = () => setCurrentHash(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    if (isVKPage) return;

    const fadeDelay = 6500;
    const fadeTimer = window.setTimeout(() => {
      setIntroPhase("leaving");
    }, fadeDelay);
    const finishTimer = window.setTimeout(() => {
      setIntroPhase("done");
    }, fadeDelay + 500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(finishTimer);
    };
  }, [isVKPage]);

  useEffect(() => {
    if (introPhase === "done") return undefined;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [introPhase]);

  useEffect(() => {
    if (isVKPage) return;

    const obs = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach(x =>
      obs.observe(x)
    );

    return () => obs.disconnect();
  }, [isVKPage]);

  if (isVKPage) {
    return <VKCreationCaseStudy />;
  }

  return (
    <>
      {introPhase !== "done" && (
        <div
          className={`intro-screen${introPhase === "leaving" ? " is-leaving" : ""}`}
          role="status"
          aria-live="polite"
          aria-label="Portfolio introduction"
          aria-hidden={introPhase === "leaving"}
        >
          <div className="intro-content">
            <p
              className="intro-signature"
              aria-label="You gotta let go of that stuff from the past, because it just doesn't matter! The only thing that matters is what you choose to be now."
            >
              <span>You gotta let go of that stuff from the past, because it just doesn't matter!</span>
              <span>The only thing that matters is what you choose to be now.</span>
            </p>
            <div className="intro-progress" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      )}
      <div
        className={`portfolio-page${darkMode ? " dark-mode" : ""}`}
        aria-hidden={introPhase !== "done"}
        inert={introPhase !== "done"}
      >
        <Header
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(mode => !mode)}
        />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Expertise />
          <Work
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode(mode => !mode)}
          />
          <Studio />
          <Journey />
          <Beyond />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
