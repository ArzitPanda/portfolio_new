import { useState } from 'react';
import pfp from './img/pfp.png';
import './Profile.css';

const moods = ['Booting up…', 'Warming up.', 'Fully operational.', 'Reading logs for fun.', 'Please send help (or sleep).'];

export default function Profile() {
  const [cups, setCups] = useState(0);
  const hour = new Date().getHours();
  const time = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';

  return (
    <section id="about" className="profile">
      <figure>
        <img src={pfp} alt="Cartoon portrait of Arijit" />
        <figcaption>Subject: Arijit</figcaption>
      </figure>
      <div>
        <p className="label">ନମସ୍କାର · Good {time}</p>
        <h2>A dev without coffee ☕</h2>
        <p>I’m from Cuttack, Odisha. I studied at Trident Academy of Technology in Bhubaneswar, wrote backend and mobile code, and moved into application security.</p>
        <dl>
          <dt>Speaks</dt><dd>Odia, Hindi, English</dd>
          <dt>Status</dt><dd aria-live="polite">{moods[cups]}</dd>
        </dl>
        <button onClick={() => setCups((cups + 1) % 5)}>
          {cups < 4 ? 'Pour me a coffee' : 'Too much. Reset'} {'☕'.repeat(cups)}
        </button>
      </div>
    </section>
  );
}
