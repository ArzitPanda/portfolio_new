import { useEffect, useState } from 'react';
import client from './Sanity/Client';
import './App.css';
import Profile from './Profile';

const email = 'arzit43.143@gmail.com';
const work = [
  ['Now', 'Cybersecurity Analyst', 'TCS', 'Working mainly in application security.'],
  ['2024', 'Graduate Engineer Trainee', 'Go Digit Insurance', 'Backend services for travel insurance policies and claims.'],
  ['2023–24', 'SDE Intern', 'Spikewell', 'Android vehicle tracking and navigation with Google Maps.'],
];
const projects = [
  ['PathFinder', 'Shortest routes on a map you draw yourself, using Dijkstra’s algorithm.', 'Spring Boot, React'],
  ['AgileFlow', 'Task and issue tracking for agile teams, on web and mobile.', 'React, Node, Expo, MongoDB'],
  ['DonateRN', 'Connects donors with people and organisations in need.', 'Expo, Supabase, Postgres'],
];

const Head = ({ no, title }) => (
  <h2 className="head"><span>§{no}</span>{title}</h2>
);

export default function App() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    client
      .fetch('*[_type == "review" && length(comment) >= 10] | order(_updatedAt desc)[0...3]')
      .then(setReviews)
      .catch(console.error);
  }, []);

  return (
    <div className="dossier">
      <nav>
        <b>ARIJIT PANDA</b>
        <div>
          <a href="#about">Subject</a>
          <a href="#work">Record</a>
          <a href="#projects">Exhibits</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header>
        <p className="label">Assessment file · Application security</p>
        <h1>
          I used to <span className="redact">build</span> it.
          <br />
          Now I try to <span className="redact late">break</span> it.
        </h1>
        <p className="lead">Cybersecurity analyst at TCS, with a developer’s memory of where the shortcuts get taken.</p>
        <div className="stamp">APPSEC</div>
      </header>

      <Profile />

      <section id="work">
        <Head no="1" title="Service record" />
        {work.map(([when, role, company, text]) => (
          <article className="row" key={company}>
            <span className="label">{when}</span>
            <h3>{role}<em>{company}</em></h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section id="projects">
        <Head no="2" title="Exhibits" />
        <div className="exhibits">
          {projects.map(([name, text, stack], i) => (
            <article key={name}>
              <span className="label">Exhibit {'ABC'[i]}</span>
              <h3>{name}</h3>
              <p>{text}</p>
              <small>{stack}</small>
            </article>
          ))}
        </div>
        <a className="more" href="/projects">Open the full archive →</a>
      </section>

      {reviews.length > 0 && (
        <section>
          <Head no="3" title="Witness statements" />
          {reviews.map((r) => (
            <blockquote key={r._id}>
              “{r.comment}”
              <cite>{[r.name, r.position, r.company].filter(Boolean).join(', ')}</cite>
            </blockquote>
          ))}
        </section>
      )}

      <footer id="contact">
        <p className="label">End of file</p>
        <a className="mail" href={`mailto:${email}`}>{email}</a>
        <div>
          <a href="https://github.com/ArzitPanda">GitHub</a>
          <a href="https://www.linkedin.com/in/arijit-panda-a89b2721a/">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
