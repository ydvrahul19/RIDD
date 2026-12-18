'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { photo, PHOTOS } from '@/lib/photo';
import { site, callLink, waLink } from '@/config/site';

const SLIDES = [
  { img: PHOTOS.pharmacy, alt: 'Pharmacist checking medicines at the shelves', kicker: 'Clinic & medical store · Bhagwanpura, Alwar',
    title: ['Your health,', 'our priority.'], hi: true,
    text: 'Experienced doctors and 500+ genuine medicines under one roof — open 24 hours, every day.',
    primary: { label: 'Book appointment', href: '/book' } },
  { img: PHOTOS.bp, alt: 'Doctor checking a patient’s blood pressure', kicker: 'General physician',
    title: ['Expert care for', 'the whole family.'],
    text: 'Fever, diabetes, BP, thyroid and more — Dr. Babulal Yadav (Ex-Army, 18+ years) listens, examines and explains.',
    primary: { label: 'Book with Dr. Babulal', href: '/book?doctor=babulal' } },
  { img: PHOTOS.ultrasound, alt: 'Pregnancy ultrasound scan', kicker: 'Women’s health & pregnancy',
    title: ['Gentle care for', 'every mother.'],
    text: 'Gynaecology, antenatal check-ups and high-risk pregnancy care with Dr. Sarita Yadav.',
    primary: { label: 'Book with Dr. Sarita', href: '/book?doctor=sarita' } },
  { img: PHOTOS.store, alt: 'Medical store shelves stocked with medicines', kicker: 'Medical store',
    title: ['Genuine medicines,', 'day and night.'],
    text: 'Send your prescription on WhatsApp — we’ll confirm availability and keep it ready for you.',
    primary: { label: 'Visit the store', href: '/medical-store' } },
];
const N = SLIDES.length, DELAY = 6000;

export default function HeroSlider() {
  const [pos, setPos] = useState(0);
  const [anim, setAnim] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const drag = useRef(null), track = useRef(null);
  const active = pos % N;

  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)'); const r = () => setReduced(m.matches); r(); m.addEventListener('change', r);
    const v = () => setHidden(document.hidden); document.addEventListener('visibilitychange', v);
    return () => { m.removeEventListener('change', r); document.removeEventListener('visibilitychange', v); };
  }, []);
  const go = useCallback(i => { setAnim(true); setPos(i); }, []);
  const next = useCallback(() => setPos(p => { setAnim(true); return p >= N ? 1 : p + 1; }), []);
  const prev = useCallback(() => {
    if (pos === 0) { setAnim(false); setPos(N); requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(true); setPos(N - 1); })); }
    else go(pos - 1);
  }, [pos, go]);
  useEffect(() => { if (paused || hidden || reduced) return; const t = setTimeout(next, DELAY); return () => clearTimeout(t); }, [pos, paused, hidden, reduced, next]);
  const onEnd = () => { if (pos === N) { setAnim(false); setPos(0); } };
  const down = e => { drag.current = { x: e.clientX, dx: 0 }; };
  const move = e => { if (!drag.current) return; drag.current.dx = e.clientX - drag.current.x; if (Math.abs(drag.current.dx) > 8 && track.current) track.current.style.translate = `${drag.current.dx}px 0`; };
  const up = () => { const d = drag.current; drag.current = null; if (track.current) track.current.style.translate = ''; if (!d) return; if (d.dx < -50) next(); else if (d.dx > 50) prev(); };

  return (
    <section className="slider" aria-roledescription="carousel" aria-label="Riddhi Medical highlights"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onKeyDown={e => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); }}>
      <div className="slider-view" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={() => drag.current && up()}>
        <div ref={track} className="slider-track" onTransitionEnd={onEnd} style={{ transform: `translateX(-${pos * 100}%)`, transition: anim ? undefined : 'none' }}>
          {[...SLIDES, SLIDES[0]].map((s, i) => {
            const p = photo(s.img), isOn = i === pos, clone = i === N;
            const H = i === 0 ? 'h1' : 'h2';
            return (
              <div key={i} className={`slide ${isOn ? 'on' : ''}`} role="group" aria-roledescription="slide" aria-label={`${(i % N) + 1} of ${N}`}
                aria-hidden={!isOn || clone ? true : undefined} inert={!isOn || clone ? true : undefined}>
                <img className="slide-img" src={p.src} srcSet={p.srcSet} sizes="100vw" alt={s.alt} draggable={false}
                  loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} />
                <div className="slide-shade" />
                <div className="wrap slide-copy">
                  <p className="slide-kicker"><Icon name="plus" size={16} />{s.kicker}</p>
                  <H>{s.title[0]}<br /><span>{s.title[1]}</span></H>
                  {s.hi && <p className="hi slide-hi">{site.taglineHi}</p>}
                  <p className="slide-text">{s.text}</p>
                  <div className="row-btns">
                    <Link className="btn btn-cyan btn-lg" href={s.primary.href}><Icon name="cal" size={20} />{s.primary.label}</Link>
                    <a className="btn btn-glass btn-lg" href={callLink()}><Icon name="phone" size={20} />{site.phoneDisplay}</a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="wrap slider-ui">
        <div className="slider-dots" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, i) => (
            <button key={i} role="tab" aria-selected={i === active} aria-label={`Slide ${i + 1}: ${s.kicker}`} onClick={() => go(i)}>
              <span key={i === active ? pos : 'x'} className={i === active ? (paused || reduced ? 'full' : 'run') : ''} style={i === active ? { animationDuration: `${DELAY}ms` } : undefined} />
            </button>
          ))}
        </div>
        <div className="slider-arrows">
          <button onClick={prev} aria-label="Previous slide"><Icon name="arrow" size={22} style={{ transform: 'scaleX(-1)' }} /></button>
          <button onClick={next} aria-label="Next slide"><Icon name="arrow" size={22} /></button>
        </div>
      </div>
    </section>
  );
}
