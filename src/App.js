import Reviews from './Components/Reviews';

const email = 'arzit43.143@gmail.com';
const links = [
  ['GitHub', 'https://github.com/ArzitPanda'],
  ['LinkedIn', 'https://www.linkedin.com/in/arijit-panda-a89b2721a/'],
];
const focus = [
  ['Application security', 'Finding security weaknesses in applications and helping teams fix them.'],
  ['Backend engineering', 'Java, Spring Boot and PostgreSQL, so fixes make sense in real code.'],
  ['Full-stack building', 'React, Node, Expo and MongoDB across web and mobile.'],
];
const work = [
  ['Now', 'Cybersecurity Analyst', 'TCS', 'Working mainly in application security.'],
  ['From 07/2024', 'Graduate Engineer Trainee', 'Go Digit Insurance', 'Backend services for travel insurance policies and claims.'],
  ['10/2023 – 05/2024', 'SDE Intern', 'Spikewell', 'Android vehicle tracking and navigation with Google Maps.'],
];
const projects = [
  ['PathFinder', 'Shortest routes on a user-built map using Dijkstra’s algorithm.', 'Spring Boot · React'],
  ['AgileFlow', 'Team task and issue tracker for web and mobile.', 'React · Node · Expo · MongoDB'],
  ['DonateRN', 'Mobile app connecting donors with people and organisations in need.', 'Expo · Supabase · Postgres'],
];

const card = 'rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-emerald-400/60';

const Section = ({ id, title, children }) => (
  <section id={id} className="py-16 scroll-mt-8">
    <h2 className="mb-8 text-2xl md:text-3xl font-semibold text-white">{title}</h2>
    {children}
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-mooli">
      <div className="mx-auto max-w-5xl px-6">
        <nav className="flex flex-wrap items-center justify-between gap-4 py-6">
          <span className="font-semibold text-white">Arijit Panda</span>
          <div className="flex gap-6 text-sm">
            <a className="hover:text-emerald-400" href="#work">Experience</a>
            <a className="hover:text-emerald-400" href="#projects">Projects</a>
            <a className="hover:text-emerald-400" href="#contact">Contact</a>
          </div>
        </nav>

        <header className="py-20 md:py-28">
          <p className="mb-4 font-mono text-sm text-emerald-400">Cybersecurity Analyst · TCS</p>
          <h1 className="max-w-3xl text-4xl md:text-6xl font-semibold leading-tight text-white">
            I build software, and now I help keep it secure.
          </h1>
          <p className="mt-6 max-w-2xl text-lg">
            Application security analyst with a backend and full-stack development background.
          </p>
          <a href={`mailto:${email}`} className="mt-8 inline-block rounded-full bg-emerald-400 px-7 py-3 font-semibold text-slate-950 hover:bg-emerald-300">
            Get in touch
          </a>
        </header>

        <Section id="focus" title="What I do">
          <div className="grid gap-4 md:grid-cols-3">
            {focus.map(([name, text]) => (
              <div key={name} className={card}>
                <h3 className="mb-2 font-semibold text-white">{name}</h3>
                <p className="text-sm">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" title="Experience">
          <ol className="border-l border-white/10">
            {work.map(([when, role, company, text]) => (
              <li key={company} className="mb-8 pl-6">
                <p className="font-mono text-xs text-emerald-400">{when}</p>
                <h3 className="mt-1 font-semibold text-white">{role} · {company}</h3>
                <p className="text-sm">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map(([name, text, stack]) => (
              <div key={name} className={card}>
                <h3 className="mb-2 font-semibold text-white">{name}</h3>
                <p className="text-sm">{text}</p>
                <p className="mt-4 font-mono text-xs text-emerald-400">{stack}</p>
              </div>
            ))}
          </div>
          <a href="/projects" className="mt-6 inline-block text-emerald-400 hover:underline">All projects →</a>
        </Section>
      </div>

      <Reviews />

      <footer id="contact" className="mx-auto max-w-5xl px-6 py-16 border-t border-white/10">
        <h2 className="text-2xl font-semibold text-white">Let’s talk</h2>
        <a className="mt-3 block text-emerald-400" href={`mailto:${email}`}>{email}</a>
        <div className="mt-4 flex gap-6 text-sm">
          {links.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="hover:text-white">{name}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
