import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Lightbulb } from "lucide-react";
import KineticText from "./KineticText";

const posterBase = `${import.meta.env.BASE_URL}assets/posters/`;
const placeholder = `${import.meta.env.BASE_URL}assets/image-placeholder.svg`;
const posters = [
  ["mbbs-journey.jpg", "MBBS Journey"],
  ["diwali-navy.jpg", "Diwali Campaign"],
  ["ganesh-chaturthi.jpg", "Ganesh Chaturthi"],
  ["diwali-pink.jpg", "Festival of Lights"],
  ["ujjivan-job-opening.jpg", "Ujjivan Job Opening"],
  ["ayudha-pooja.jpg", "Ayudha Pooja"]
];
const services = [
  ["01", "Graphic & Poster Design", "Campaigns, announcements and visual communication."],
  ["02", "Brand Identity", "Visual systems that help brands build recognition."],
  ["03", "Social Media Creatives", "Digital-first content for social platforms."],
  ["04", "UI / UX Design", "Clear, user-focused digital experiences."],
  ["05", "Video Editing", "Short-form and long-form visual storytelling."],
  ["06", "Marketing Design", "Creative assets for promotions and business communication."]
];

export default function VKCreationCaseStudy() {
  const [activePoster, setActivePoster] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [swingId, setSwingId] = useState(0);
  const [selectedPoster, setSelectedPoster] = useState(null);
  const dragStart = useRef(null);

  useEffect(() => {
    if (!selectedPoster) return undefined;
    const closeOnEscape = event => {
      if (event.key === "Escape") setSelectedPoster(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedPoster]);

  const movePoster = direction => {
    setActivePoster(current =>
      (current + direction + posters.length) % posters.length
    );
  };

  const handleDragStart = event => {
    dragStart.current = event.clientX;
  };

  const handleDragEnd = event => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) < 45) return;
    movePoster(distance < 0 ? 1 : -1);
  };

  return (
    <main className={`vk-case-page${darkMode ? " is-dark" : ""}`}>
      <div className="theme-control vk-theme-control">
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
              setDarkMode(mode => !mode);
              setSwingId(id => id + 1);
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
      <nav className="vk-case-nav">
        <a className="kinetic-target" href={import.meta.env.BASE_URL}><KineticText>KABILAN V</KineticText></a>
        <a className="kinetic-target" href={import.meta.env.BASE_URL}><KineticText>BACK TO PORTFOLIO</KineticText> <ArrowUpRight size={14} /></a>
      </nav>
      <header className="vk-case-hero">
        <p>INDEPENDENT CREATIVE STUDIO · CASE STUDY 01</p>
        <p className="case-kicker">VK'S CREATION</p>
        <h1>Ideas into <span>visual stories.</span></h1>
        <h2>A creative initiative by Kabilan V.</h2>
        <p>VK's Creation brings together graphic design, brand identity, social media creatives and digital communication. The goal is simple: make every visual clear, purposeful and memorable.</p>
        <a className="kinetic-target" href="mailto:vkscreation30@gmail.com?subject=VK%27s%20Creation%20Enquiry"><KineticText>START A PROJECT</KineticText> <ArrowUpRight size={16} /></a>
      </header>
      <section className="vk-case-overview">
        <div><small>ROLE</small><b>Founder & Creative Designer</b></div>
        <div><small>FOCUS</small><b>Design & Visual Communication</b></div>
        <div><small>LOCATION</small><b>Tamil Nadu, India</b></div>
      </section>
      <section className="vk-case-section">
        <p>01 / WHAT THE STUDIO DOES</p>
        <h2>Design that gives <em>ideas a voice.</em></h2>
        <div className="vk-service-grid">
          {services.map(([number, title, description]) => <article key={number}><small>{number}</small><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>
      <section className="vk-case-section vk-case-gallery-section">
        <div className="vk-wall-head">
          <div>
            <p>02 / SELECTED CREATIVE OUTPUT</p>
            <h2>The work <em>on view.</em></h2>
          </div>
        </div>

        <div
          className="vk-record-wall"
          onKeyDown={event => {
            if (event.key === "ArrowRight") movePoster(1);
            if (event.key === "ArrowLeft") movePoster(-1);
            if (event.key === "Enter") setSelectedPoster(posters[activePoster]);
          }}
          onWheel={event => {
            if (Math.abs(event.deltaX) + Math.abs(event.deltaY) < 12) return;
            event.preventDefault();
            movePoster(event.deltaY + event.deltaX > 0 ? 1 : -1);
          }}
          tabIndex="0"
          role="region"
          aria-label="VK's Creation creative showcase"
        >
          <div
            className="vk-record-stage"
            onPointerDown={handleDragStart}
            onPointerUp={handleDragEnd}
          >
            {posters.map(([file, title], index) => {
              let offset = index - activePoster;
              if (offset > posters.length / 2) offset -= posters.length;
              if (offset < -posters.length / 2) offset += posters.length;
              const distance = Math.abs(offset);
              return (
                <button
                  type="button"
                  key={file}
                  className={`vk-record-cover${offset === 0 ? " is-active" : ""}`}
                  style={{ "--poster-offset": offset, "--poster-distance": distance }}
                  aria-label={`${title}${offset === 0 ? ". Open enlarged view" : ". View in wall"}`}
                  aria-hidden={distance > 2}
                  tabIndex={distance > 2 ? -1 : 0}
                  onClick={() => {
                    if (offset === 0) setSelectedPoster([file, title]);
                    else setActivePoster(index);
                  }}
                >
                  <img
                    src={posterBase + file}
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                    onError={(event) => { event.currentTarget.src = placeholder; }}
                  />
                  <span className="vk-record-cover-meta">
                    <small>{String(index + 1).padStart(2, "0")} / {String(posters.length).padStart(2, "0")}</small>
                    <b>{title}</b>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="vk-record-arrow vk-record-arrow-left"
            onClick={() => movePoster(-1)}
            aria-label="Previous creative"
          >
            ←
          </button>
          <button
            type="button"
            className="vk-record-arrow vk-record-arrow-right"
            onClick={() => movePoster(1)}
            aria-label="Next creative"
          >
            →
          </button>

          <div className="vk-record-caption" aria-live="polite">
            <small>{String(activePoster + 1).padStart(2, "0")} / {String(posters.length).padStart(2, "0")}</small>
            <h3>{posters[activePoster][1]}</h3>
            <p>Selected creative output · VK's Creation</p>
          </div>

          <div className="vk-record-timeline" aria-label="Creative work timeline">
            {posters.map(([file, title], index) => (
              <button
                type="button"
                key={`timeline-${file}`}
                className={index === activePoster ? "is-active" : ""}
                onClick={() => setActivePoster(index)}
                aria-label={`View ${title}`}
              >
                <i />
              </button>
            ))}
          </div>
        </div>

        {selectedPoster && (
          <div
            className="vk-record-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedPoster[1]} enlarged preview`}
            onClick={event => {
              if (event.target === event.currentTarget) setSelectedPoster(null);
            }}
          >
            <button type="button" onClick={() => setSelectedPoster(null)} aria-label="Close enlarged preview">
              Close ×
            </button>
            <img
              src={posterBase + selectedPoster[0]}
              alt={selectedPoster[1]}
              onError={(event) => { event.currentTarget.src = placeholder; }}
            />
            <p>{selectedPoster[1]}</p>
          </div>
        )}
      </section>
      <section className="vk-case-section vk-case-final">
        <p>03 / THE INTENTION</p>
        <h2>Make every visual <em>feel considered.</em></h2>
        <p>VK's Creation is an ongoing creative journey. The focus is to keep improving the visual craft, build stronger brand systems and create work that solves real communication needs.</p>
        <a className="kinetic-target" href="mailto:vkscreation30@gmail.com"><KineticText>LET'S CREATE TOGETHER</KineticText> <ArrowUpRight size={16} /></a>
      </section>
      <footer className="vk-case-footer"><span>© {new Date().getFullYear()} KABILAN V</span><a className="kinetic-target" href={import.meta.env.BASE_URL}><KineticText>RETURN TO HOME ↗</KineticText></a></footer>
    </main>
  );
}
