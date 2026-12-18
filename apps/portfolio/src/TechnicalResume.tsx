import { useEffect, useState } from 'react';
import { BENJAMIN_PROFILE as profile, SIDE_PROJECTS, TECHNICAL_WORK as projects } from './data-raw';
import { Portrait } from './Portrait';
import { Blueprint } from './Blueprint';
import './technical.css';

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', hourCycle: 'h23', hour: '2-digit', minute: '2-digit',
  second: '2-digit',
});

function Clock() {
  const [time, setTime] = useState(() => localTime.format());
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="bs-clock">San Francisco <time>{time}</time></span>;
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={down ? 'M10 2v16m-7-7 7 7 7-7' : 'M3 17 17 3M4 3h13v13'} stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Orbit() {
  return (
    <svg width="50" height="42" fill="none" viewBox="-28 -23 56 46" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} rx="9" ry="19" transform={`rotate(37) translate(${(i - 2.5) * 3.5} 0)`} stroke="currentColor" strokeWidth="1.65" />
      ))}
    </svg>
  );
}

const writing = 'https://blog.benjaminshafii.com';
const github = 'https://github.com/benjaminshafii';
const differentAI = 'https://github.com/different-ai';

function SideProject({ project }: { project: (typeof SIDE_PROJECTS)[number] }) {
  const [playing, setPlaying] = useState(false);
  const preview = `/side-projects/${project.id}`;
  function play() {
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) setPlaying(true);
  }
  const stop = () => setPlaying(false);
  return (
    <a className="bs-side-project" href={`${differentAI}/${project.id}`}
      onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}>
      <div className="bs-demo">
        <img src={`${preview}.webp`} loading="lazy" alt="" />
        {playing && <video src={`${preview}.mp4`} muted playsInline autoPlay aria-hidden="true" onEnded={stop} onError={stop} />}
      </div>
      <h3>{project.title} <Arrow /></h3>
      <p>{project.description}</p>
    </a>
  );
}

export function TechnicalResume() {
  const mail = `mailto:${profile.email}`;
  return (
    <main className="bs" id="profile">
      <section className="bs-cover" aria-labelledby="bs-title">
        <header className="bs-header">
          <div className="bs-identity"><Orbit /><Clock /></div>
          <nav aria-label="Portfolio">
            <a href="#work">Work</a>
            <a href="#side-projects">Side projects</a>
            <a href={writing}>Writing <Arrow /></a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <div className="bs-intro">
          <div className="bs-label"><span />Founder & engineer</div>
          <h1 id="bs-title">Benjamin <br />Shafii<span className="bs-period">.</span></h1>
        </div>
        <div className="bs-bio">
          <p>
            I started <a href={projects[0].url}>OpenWork<Arrow /></a> because you shouldn’t have to open a terminal to use an AI agent.
          </p>
          <div className="bs-links">
            <a href={github}>GitHub <Arrow /></a>
            <a href={profile.twitter}>X <Arrow /></a>
            <a href={profile.linkedin}>LinkedIn <Arrow /></a>
          </div>
        </div>
        <Portrait />
        <a className="bs-next" href="#work"><span><Arrow down /></span>Selected work</a>
      </section>

      <section id="work" className="bs-work" aria-labelledby="bs-work-title">
        <div className="bs-section-head">
          <h2 id="bs-work-title">Selected work</h2>
          <span>2018 — Present</span>
        </div>
        <div id="cv-section">
          {projects.map(project => (
            <a className="bs-project" key={project.id} href={project.url} id={project.id}>
              <Blueprint id={project.id} />
              <div>
                <h3>{project.title}</h3>
                <span className="bs-role"><span className="bs-year">{project.year}</span> / {project.role}</span>
              </div>
              <p>{project.description}</p>
              <Arrow />
            </a>
          ))}
        </div>
        <button className="bs-print" onClick={() => window.print()}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M4 5V1h8v4M4 12H1V5h14v7h-3M4 9h8v6H4zM11 7h2" />
          </svg>
          Print résumé
        </button>
      </section>
      <section id="side-projects" className="bs-work bs-side" aria-labelledby="bs-side-title">
        <div className="bs-section-head">
          <h2 id="bs-side-title">Side projects</h2>
          <a className="bs-role" href={differentAI}><span>Dec 2026 / </span>Different AI <Arrow /></a>
        </div>
        <div className="bs-side-grid">
          {SIDE_PROJECTS.map(project => <SideProject key={project.id} project={project} />)}
        </div>
      </section>
      <footer className="bs-footer" id="contact">
        <div className="bs-label"><span />Contact</div>
        <h2><a href={mail}>Say hello <Arrow /></a></h2>
        <div className="bs-footer-row">
          <a href={mail}>{profile.email}</a>
          <a href="#profile">Back to top <Arrow down /></a>
        </div>
      </footer>
    </main>
  );
}
