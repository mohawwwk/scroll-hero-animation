'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';

const HEADLINE = "W E L C O M E  I T Z F I Z Z".split("");

const STATS = [
  { number: "58%", desc: "Increase in pick up point use" },
  { number: "23%", desc: "Decreased in customer phone calls" },
  { number: "27%", desc: "Increase in pick up point use" },
  { number: "40%", desc: "Decreased in customer phone calls" },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const carRef = useRef<HTMLDivElement>(null);
  const hasAnimatedIn = useRef(false);

  useEffect(() => {
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const stats = statsRef.current.filter(Boolean) as HTMLDivElement[];
    const car = carRef.current;
    if (!car) return;

    // ── Set initial states ──
    letters.forEach(el => {
      el.style.transition = 'none';
      el.style.opacity = '0';
      el.style.transform = 'translateY(-50px)';
    });
    stats.forEach(el => {
      el.style.transition = 'none';
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
    });

    // Car starts centered but invisible and scaled down
    car.style.transition = 'none';
    car.style.opacity = '0';
    car.style.transform = 'translate(-50%, -50%) scale(0.8)';

    // ── Load animations ──

    // Car animates in
    setTimeout(() => {
      car.style.transition = 'opacity 1s ease, transform 1s ease';
      car.style.opacity = '1';
      car.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 300);

    // Letters animate in one by one
    setTimeout(() => {
      letters.forEach((el, i) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0px)';
        }, i * 40);
      });
    }, 500);

    // Stats animate in one by one
    setTimeout(() => {
      stats.forEach((el, i) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0px)';
        }, i * 150);
      });
      // Mark load animations as done
      setTimeout(() => {
        hasAnimatedIn.current = true;
      }, stats.length * 150 + 500);
    }, 1200);

    // ── Scroll handler ──
    const handleScroll = () => {
      if (!hasAnimatedIn.current) return;

      const scrollY = window.scrollY;
      const winH = window.innerHeight;

      // progress: 0 at top, 1 when scrolled full hero height
      const progress = Math.min(scrollY / winH, 1);

      // Car drives to the right and fades
      const carX = progress * 700;
      const carScale = 1 - progress * 0.4;
      const carOpacity = Math.max(0, 1 - progress * 0.8);
      car.style.transition = 'none';
      car.style.transform = `translate(calc(-50% + ${carX}px), -50%) scale(${carScale})`;
      car.style.opacity = String(carOpacity);

      // Letters fade out upward
      letters.forEach((el, i) => {
        const letterDelay = i * 0.03;
        const letterProgress = Math.max(0, Math.min((progress - letterDelay) / 0.5, 1));
        el.style.transition = 'none';
        el.style.opacity = String(Math.max(0, 1 - letterProgress));
        el.style.transform = `translateY(${-letterProgress * 60}px)`;
      });

      // Stats fade out downward
      stats.forEach((el, i) => {
        const statDelay = i * 0.05;
        const statProgress = Math.max(0, Math.min((progress - statDelay) / 0.5, 1));
        el.style.transition = 'none';
        el.style.opacity = String(Math.max(0, 1 - statProgress));
        el.style.transform = `translateY(${statProgress * 50}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero-section" ref={heroRef}>

      {/* Headline */}
      <div className="headline-wrapper">
        {HEADLINE.map((letter, i) => (
          <span
            key={i}
            className="headline-letter"
            ref={(el) => { lettersRef.current[i] = el; }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </div>

      {/* Car */}
      <div className="car-container" ref={carRef}>
        <Image
          src="/car.png"
          alt="Sports Car Top View"
          width={700}
          height={400}
          className="car-image"
          priority
        />
      </div>

      {/* Stats */}
      <div className="stats-wrapper">
        {STATS.map((stat, i) => (
          <div
            key={i}
            className="stat-item"
            ref={(el) => { statsRef.current[i] = el; }}
          >
            <span className="stat-number">{stat.number}</span>
            <span className="stat-desc">{stat.desc}</span>
          </div>
        ))}
      </div>

    </section>
  );
}