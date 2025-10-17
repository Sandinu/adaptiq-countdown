'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  // Target: October 19, 2025 at 8:00 AM Sri Lankan Time (UTC+5:30)
  const [targetDate] = useState(new Date('2025-10-19T08:30:00+05:30'));
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [countdownPhase, setCountdownPhase] = useState('running'); // 'running' | 'epilepsy' | 'timesup'
  const [epilepsyCount, setEpilepsyCount] = useState(10);

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Get current time in Sri Lankan timezone
      const now = new Date();
      const target = new Date(targetDate);
      const difference = target.getTime() - now.getTime();

      if (difference > 0) {
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ hours, minutes, seconds });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        if (countdownPhase === 'running') {
          setCountdownPhase('epilepsy');
        }
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate, countdownPhase]);

  // Epilepsy countdown effect
  useEffect(() => {
    if (countdownPhase === 'epilepsy' && epilepsyCount > 0) {
      const timer = setTimeout(() => {
        setEpilepsyCount(epilepsyCount - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdownPhase === 'epilepsy' && epilepsyCount === 0) {
      setCountdownPhase('timesup');
    }
  }, [countdownPhase, epilepsyCount]);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/bg.png)' }}
      />
      {/* Color Blend Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: 'rgba(250, 76, 11, 0.12)',
          mixBlendMode: 'color'
        }}
      />
      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_28%,rgba(0,0,0,0.9)_100%)]" />
      {/* Ambient sweep */}
      <div className="pointer-events-none absolute inset-0 opacity-10" style={{ background: 'linear-gradient(100deg, rgba(250,76,11,0) 0%, rgba(250,76,11,0.2) 50%, rgba(250,76,11,0) 100%)', animation: 'sweep 14s linear infinite' }} />
      {/* Grain */}
      <div className="pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100%25\' height=\'100%25\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.25\'/%3E%3C/svg%3E"' }} />

      {/* Blurred Ellipse for Glow */}
      <div
        className="absolute -top-20 -left-40 w-[160rem] h-[35rem] bg-orange-rcl rounded-full blur-2xl opacity-10"
      />



      {/* Logo */}
      <div className="absolute top-8  left-1/2 transform -translate-x-1/2 z-10">
        <Image
          src="/logo.png"
          alt="Logo"
          width={437}
          height={151}
          className="w-auto h-32"
        />
      </div>

      {/* Countdown Boxes - Running Phase */}
      {countdownPhase === 'running' && (
        <div className="absolute top-44 scale-80 left-1/2 transform -translate-x-1/2  flex space-x-8 z-10 animate-fade-in">
          {/* Hours */}
          <div className="relative">
            <div className="w-72 h-60 bg-orange-rcl/10 border-2 border-orange-rcl rounded-3xl flex flex-col items-center justify-center shadow-lg shadow-orange-rcl/20 backdrop-blur-xl overflow-hidden">
              <div className="shine" />
              <div className="text-9xl font-semibold text-orange-rcl font-poppins leading-none">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="text-4xl font-semibold text-white font-poppins mt-4">
                HOURS
              </div>
            </div>
          </div>

          {/* Minutes */}
          <div className="relative">
            <div className="w-72 h-60 bg-orange-rcl/10 border-2 border-orange-rcl rounded-3xl flex flex-col items-center justify-center shadow-lg shadow-orange-rcl/20 backdrop-blur-xl overflow-hidden">
              <div className="shine" />
              <div className="text-9xl font-semibold text-orange-rcl font-poppins leading-none">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="text-4xl font-semibold text-white font-poppins mt-4">
                MINUTES
              </div>
            </div>
          </div>

          {/* Seconds */}
          <div className="relative">
            <div className="w-72 h-60 bg-orange-rcl/10 border-2 border-orange-rcl rounded-3xl flex flex-col items-center justify-center shadow-lg shadow-orange-rcl/20 backdrop-blur-xl overflow-hidden">
              <div className="shine" />
              <div className="text-9xl font-semibold text-orange-rcl font-poppins leading-none animate-pulse">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <div className="text-4xl font-semibold text-white font-poppins mt-4">
                SECONDS
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Epilepsy Countdown - Epic Fullscreen */}
      {countdownPhase === 'epilepsy' && (
        <div className="fixed inset-0 z-50 epic-countdown-container">
          {/* Background intense flash */}
          <div className="absolute inset-0 epic-flash-bg" />
          
          {/* Particle explosions */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="epic-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${0.8 + Math.random() * 0.4}s`
                }}
              />
            ))}
          </div>

          {/* Expanding rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="epic-ring epic-ring-1" />
            <div className="epic-ring epic-ring-2" />
            <div className="epic-ring epic-ring-3" />
          </div>

          {/* Main number with chromatic effect */}
          <div className="absolute inset-0 flex items-center justify-center epic-shake">
            <div className="relative">
              {/* Chromatic layers */}
              <div className="absolute inset-0 epic-chromatic-r">
                <div className="text-[32rem] font-black text-orange-rcl font-poppins leading-none select-none">
                  {epilepsyCount}
                </div>
              </div>
              <div className="absolute inset-0 epic-chromatic-b">
                <div className="text-[32rem] font-black text-orange-rcl font-poppins leading-none select-none">
                  {epilepsyCount}
                </div>
              </div>
              {/* Main number */}
              <div className="relative epic-number-scale">
                <div className="text-[32rem] font-black text-white font-poppins leading-none select-none epic-glow-intense">
                  {epilepsyCount}
                </div>
              </div>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-40 h-40 border-t-8 border-l-8 border-orange-rcl epic-corner-pulse" />
          <div className="absolute top-0 right-0 w-40 h-40 border-t-8 border-r-8 border-orange-rcl epic-corner-pulse" style={{ animationDelay: '0.1s' }} />
          <div className="absolute bottom-0 left-0 w-40 h-40 border-b-8 border-l-8 border-orange-rcl epic-corner-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="absolute bottom-0 right-0 w-40 h-40 border-b-8 border-r-8 border-orange-rcl epic-corner-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
      )}

      {/* TIME'S UP - Epic Final State */}
      {countdownPhase === 'timesup' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Radial burst background */}
          <div className="absolute inset-0 timesup-radial-burst" />
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="timesup-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          <div className="relative z-10 text-center">
            {/* Background text layer - glitch effect */}
            <div className="absolute inset-0 timesup-glitch-1">
              <div className="text-[14rem] font-black text-orange-rcl/30 font-poppins leading-none select-none">
                TIME'S UP
              </div>
            </div>
            <div className="absolute inset-0 timesup-glitch-2">
              <div className="text-[14rem] font-black text-orange-rcl/30 font-poppins leading-none select-none">
                TIME'S UP
              </div>
            </div>

            {/* Main text with epic entrance */}
            <div className="relative timesup-entrance">
              <div className="text-[14rem] font-black font-poppins leading-none select-none timesup-gradient-text">
                TIME'S UP
              </div>
            </div>

            {/* Subtitle with fade in */}
            <div className="mt-12 timesup-subtitle">
              <div className="text-5xl font-semibold text-white/90 font-poppins tracking-wide">
                THE COUNTDOWN HAS ENDED
              </div>
              <div className="mt-4 w-64 h-1 bg-gradient-to-r from-transparent via-orange-rcl to-transparent mx-auto timesup-line" />
            </div>

            {/* Bottom accent */}
            <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 timesup-bottom-glow">
              <div className="w-96 h-96 bg-orange-rcl/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
