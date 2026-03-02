"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";

function useProgress(target: number, duration: number, delay: number) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const timeout = setTimeout(() => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * target));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);

    return () => clearTimeout(timeout);
  }, [target, duration, delay]);

  return value;
}

function useMouseParallax(intensity: number = 0.02) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setOffset({
        x: (e.clientX - cx) * intensity,
        y: (e.clientY - cy) * intensity,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [intensity]);

  return offset;
}

const PARTICLES = [
  { left: "10%", top: "20%", size: 3, cls: "float-1 drift-x-1", color: "bg-gold/40" },
  { left: "85%", top: "15%", size: 2, cls: "float-2 drift-x-2", color: "bg-gold/30" },
  { left: "20%", top: "70%", size: 4, cls: "float-3 drift-x-3", color: "bg-gold/20" },
  { left: "75%", top: "80%", size: 2, cls: "float-4 drift-x-1", color: "bg-gold-light/30" },
  { left: "50%", top: "30%", size: 3, cls: "float-5 drift-x-2", color: "bg-gold/25" },
  { left: "30%", top: "85%", size: 2, cls: "float-6 drift-x-3", color: "bg-white/20" },
  { left: "90%", top: "50%", size: 3, cls: "float-7 drift-x-1", color: "bg-gold/35" },
  { left: "5%",  top: "55%", size: 2, cls: "float-8 drift-x-2", color: "bg-gold-light/25" },
  { left: "60%", top: "10%", size: 2, cls: "float-2 drift-x-3", color: "bg-white/15" },
  { left: "40%", top: "90%", size: 3, cls: "float-4 drift-x-1", color: "bg-gold/20" },
  { left: "15%", top: "40%", size: 2, cls: "float-6 drift-x-2", color: "bg-gold-light/20" },
  { left: "70%", top: "60%", size: 4, cls: "float-1 drift-x-3", color: "bg-gold/15" },
  { left: "95%", top: "35%", size: 2, cls: "float-3 drift-x-1", color: "bg-white/10" },
  { left: "45%", top: "75%", size: 3, cls: "float-5 drift-x-2", color: "bg-gold/30" },
  { left: "55%", top: "45%", size: 2, cls: "float-7 drift-x-3", color: "bg-gold-light/15" },
  { left: "25%", top: "10%", size: 3, cls: "float-8 drift-x-1", color: "bg-gold/20" },
];

export default function ComingSoon() {
  const progress = useProgress(65, 2500, 3000);
  const mouse = useMouseParallax(0.03);
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animate = useCallback(() => {
    setTime((prev) => prev + 0.01);
    frameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [animate]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  const breathe = Math.sin(time * 2) * 0.5 + 0.5;

  return (
    <main className="relative min-h-screen bg-navy overflow-hidden flex flex-col items-center justify-center select-none">
      {/* Background image with parallax */}
      <div
        className="absolute inset-[-40px]"
        style={{
          transform: `translate(${mouse.x * 0.5}px, ${mouse.y * 0.5}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <Image
          src="/Images/Hero.png"
          alt=""
          fill
          className="object-cover opacity-[0.08]"
          priority
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/90 to-navy" />
      <div className="absolute inset-0 bg-noise" />

      {/* Scan line effect */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent scan-line pointer-events-none" />

      {/* Pulsing ambient glows */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px] glow-pulse"
        style={{
          left: `calc(30% + ${mouse.x * 2}px)`,
          top: `calc(40% + ${mouse.y * 2}px)`,
          transition: "left 0.5s ease-out, top 0.5s ease-out",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full bg-gold-dark/5 blur-[120px] glow-pulse-delayed"
        style={{
          right: `calc(20% + ${-mouse.x * 1.5}px)`,
          bottom: `calc(30% + ${-mouse.y * 1.5}px)`,
          transition: "right 0.5s ease-out, bottom 0.5s ease-out",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 reveal-particles pointer-events-none">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={`particle ${p.cls} ${p.color}`}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      {/* Orbiting rings around center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 reveal-rings pointer-events-none"
        style={{
          transform: `translate(calc(-50% + ${mouse.x * 0.8}px), calc(-50% + ${mouse.y * 0.8}px))`,
          transition: "transform 0.4s ease-out",
        }}
      >
        {/* Ring 1 - large, slow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] ring-orbit">
          <div className="absolute inset-0 rounded-full border border-gold/[0.08]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold/40" />
        </div>
        {/* Ring 2 - medium, reverse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] ring-orbit-reverse">
          <div className="absolute inset-0 rounded-full border border-dashed border-gold/[0.06]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1 h-1 rounded-full bg-gold-light/50" />
          <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-gold/30" />
        </div>
        {/* Ring 3 - inner, slow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] ring-orbit-slow">
          <div className="absolute inset-0 rounded-full border border-gold/[0.04]" />
          <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold/20 blur-[2px]" />
        </div>
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      {/* Content with mouse parallax */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto"
        style={{
          transform: `translate(${mouse.x * 0.3}px, ${mouse.y * 0.3}px)`,
          transition: "transform 0.2s ease-out",
        }}
      >
        {/* "Coming Soon" badge with breathing border */}
        <div className="reveal-fade mb-10" style={{ animationDelay: "1.8s" }}>
          <span className="inline-block text-[10px] tracking-[0.4em] uppercase text-gold/70 border border-breathe px-5 py-2 rounded-full backdrop-blur-sm">
            Coming Soon
          </span>
        </div>

        {/* Decorative lines that sweep in from sides */}
        <div className="flex items-center gap-4 w-56 mb-10">
          <span className="reveal-line-left flex-1 h-px bg-gradient-to-r from-transparent to-gold/40" />
          <span
            className="reveal-scale h-2.5 w-2.5 rotate-45 border border-gold/50"
            style={{
              animationDelay: "1.6s",
              animationDuration: "0.8s",
              transform: `rotate(${45 + time * 20}deg)`,
            }}
          />
          <span className="reveal-line-right flex-1 h-px bg-gradient-to-l from-transparent to-gold/40" />
        </div>

        {/* Logo with dramatic scale-in + continuous subtle float */}
        <div className="reveal-scale mb-8">
          <div
            className="relative w-28 h-28 mx-auto"
            style={{
              transform: `translateY(${Math.sin(time * 1.5) * 6}px)`,
            }}
          >
            <Image
              src="/Images/Logo.png"
              alt="Ofori Kuma Trust Crest"
              fill
              className="object-contain rounded-full"
              priority
            />
            {/* Glowing ring around logo */}
            <div
              className="absolute inset-[-6px] rounded-full border border-gold/30"
              style={{ opacity: 0.3 + breathe * 0.4 }}
            />
            <div
              className="absolute inset-[-14px] rounded-full border border-gold/10"
              style={{ opacity: 0.1 + breathe * 0.2 }}
            />
            {/* Radial glow behind logo */}
            <div
              className="absolute inset-[-30px] rounded-full bg-gold/5 blur-xl"
              style={{ opacity: 0.3 + breathe * 0.3 }}
            />
          </div>
        </div>

        {/* Title with dramatic vertical reveal */}
        <h1 className="reveal-title font-serif text-4xl sm:text-5xl md:text-7xl font-bold mb-3">
          <span className="text-gold-gradient tracking-dramatic">
            OFORI KUMA TRUST
          </span>
        </h1>

        {/* Tagline */}
        <p className="reveal-subtitle text-white/40 text-sm sm:text-base tracking-[0.15em] uppercase mb-16">
          A New Era of Development
          <br />
          <span className="text-white/20">is Coming</span>
        </p>

        {/* Progress bar section */}
        <div className="reveal-progress w-full max-w-sm mb-16">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] tracking-[0.2em] uppercase text-gold/50">
              Under Development
            </span>
            <span className="text-[11px] tracking-wider text-gold/70 font-medium tabular-nums">
              {progress}%
            </span>
          </div>
          <div className="relative h-[3px] bg-white/[0.06] rounded-full overflow-hidden progress-glow">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-dark via-gold to-gold-light rounded-full"
              style={{
                width: `${progress}%`,
                transition: "width 0.1s ease-out",
              }}
            />
            {/* Glowing trail behind bar */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-dark/0 via-gold/60 to-gold-light/80 rounded-full blur-sm"
              style={{
                width: `${progress}%`,
                transition: "width 0.1s ease-out",
              }}
            />
            {/* Bright tip */}
            {progress > 0 && (
              <div
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold-light blur-[3px]"
                style={{
                  left: `${progress}%`,
                  opacity: 0.5 + breathe * 0.5,
                  transition: "left 0.1s ease-out",
                }}
              />
            )}
          </div>
        </div>

        {/* Contact email */}
        <div className="reveal-footer flex flex-col items-center gap-3">
          <a
            href="mailto:info@oforikumatrust.org"
            className="group relative text-sm text-white/25 hover:text-gold transition-colors duration-500 tracking-wider"
          >
            <span className="relative z-10">info@oforikumatrust.org</span>
            <span className="absolute inset-x-0 bottom-0 h-px bg-gold/0 group-hover:bg-gold/40 transition-all duration-500 scale-x-0 group-hover:scale-x-100" />
          </a>
        </div>
      </div>

      {/* Bottom section */}
      <div className="absolute bottom-0 left-0 right-0 reveal-footer">
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="flex items-center justify-center py-6 px-6">
          <p className="text-[11px] text-white/15 tracking-wider">
            &copy; {new Date().getFullYear()} Ofori Kuma Trust
          </p>
        </div>
      </div>
    </main>
  );
}
