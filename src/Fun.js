import { useEffect, useRef, useState } from 'react';
import './Fun.css';

const lines = {
  top: 'Hi, I’m Byte. I inspect things. Mostly this page.',
  work: 'Service record. I checked: the dates are in order.',
  projects: 'Exhibits! Move your cursor over one.',
  contact: 'End of file. Go on, send a mail.',
};
const quips = ['Hey, no fuzzing the inspector.', 'Did you sanitise that click?', 'Trust nothing. Except snacks.', '403: tickles forbidden.'];

export default function Fun() {
  const [say, setSay] = useState(lines.top);
  const [hop, setHop] = useState(0);
  const eyes = useRef(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tilted;
    const reset = () => {
      if (tilted) tilted.style.transform = '';
      tilted = null;
    };
    const move = (e) => {
      const box = eyes.current.getBoundingClientRect();
      const a = Math.atan2(e.clientY - box.y, e.clientX - box.x);
      eyes.current.style.setProperty('--x', `${Math.cos(a) * 4}px`);
      eyes.current.style.setProperty('--y', `${Math.sin(a) * 4}px`);
      if (calm) return;
      const card = e.target.closest('.exhibits article, .stamp');
      if (card !== tilted) reset();
      if (!card) return;
      tilted = card;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.x) / r.width - 0.5;
      const y = (e.clientY - r.y) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 22}deg) rotateX(${-y * 22}deg) scale(1.04)`;
    };

    // Click the stamp to slam it down
    const stamp = document.querySelector('.stamp');
    const slam = () => {
      stamp.animate([{ scale: 2.2, opacity: 0 }, { scale: 0.9, opacity: 1 }, { scale: 1 }], 450);
      setSay('APPROVED. Very official.');
    };
    stamp?.addEventListener('click', slam);

    const reveal = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      if (!calm) {
        en.target.animate([
          { opacity: 0, transform: 'perspective(900px) rotateX(-35deg) translateY(50px)' },
          { opacity: 1, transform: 'none' },
        ], { duration: 800, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
      reveal.unobserve(en.target);
    }), { threshold: 0.2 });
    document.querySelectorAll('.row, .exhibits article, .head, .mail').forEach((el) => reveal.observe(el));

    const talk = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) setSay(lines[en.target.id || 'top']);
    }), { rootMargin: '-40% 0px -50% 0px' });
    document.querySelectorAll('header, #work, #projects, #contact').forEach((el) => talk.observe(el));

    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      stamp?.removeEventListener('click', slam);
      reveal.disconnect();
      talk.disconnect();
    };
  }, []);

  const poke = () => {
    setSay(quips[hop % quips.length]);
    setHop(hop + 1);
  };

  return (
    <div className="byte">
      <p key={say} aria-live="polite">{say}</p>
      <button key={hop} onClick={poke} aria-label="Poke Byte, the inspector">
        <span ref={eyes} className="eyes"><i /><i /></span>
        <span className="mouth" />
      </button>
    </div>
  );
}
