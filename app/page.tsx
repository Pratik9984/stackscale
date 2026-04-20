"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(id);
    };
  }, []);

  const stats = [
    { num: '100', label: 'PageSpeed Score' },
    { num: '< 1s', label: 'Time to Load' },
    { num: 'Top 3', label: 'SEO Rankings' },
    { num: '0', label: 'Generic Templates' },
  ];

  const services = [
    {
      num: '01',
      title: 'Custom Web Development',
      tag: 'Next.js · TypeScript · React',
      desc: 'Every pixel, every function — hand-coded from scratch. Blazing-fast, fully responsive, and built to rank #1 on Google.',
    },
    {
      num: '02',
      title: 'SEO & Digital Marketing',
      tag: 'Search · Growth · Analytics',
      desc: 'Technical SEO + content strategy that gets you onto the first page and keeps you there. Real rankings, real revenue.',
    },
    {
      num: '03',
      title: 'Brand Identity & UX',
      tag: 'Design · Systems · UX',
      desc: 'A visual language so sharp that your brand is recognised before a word is read. Trust built in milliseconds.',
    },
  ];

  const marqueeItems = [
    'Next.js', '·', 'TypeScript', '·', 'Performance', '·', 'Brand Identity', '·',
    'SEO Strategy', '·', 'UI / UX', '·', 'Core Web Vitals', '·', 'Digital Growth', '·',
    'Mobile-First', '·', 'Analytics', '·',
  ];

  return (
    <main
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        background: '#F0EAD8',
        color: '#0D0A06',
        overflowX: 'hidden',
        minHeight: '100vh',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --orange: #FF3D00;
          --orange-dim: rgba(255,61,0,0.09);
          --cream: #F0EAD8;
          --black: #0D0A06;
          --dim: rgba(13,10,6,0.42);
          --border: rgba(13,10,6,0.11);
          --border-strong: rgba(13,10,6,0.18);
        }

        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        button { font-family: 'Plus Jakarta Sans', sans-serif; cursor: pointer; }

        /* ─── keyframes ─────────────────────── */
        @keyframes spin      { to { transform: rotate(360deg); } }
        @keyframes marq      { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes fu        { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pingo     { 0% { transform: scale(1); opacity: 1; } 75%,100% { transform: scale(2.4); opacity: 0; } }
        @keyframes slideRight { from { width: 0; } to { width: 33.33%; } }

        .fu   { animation: fu 0.8s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-1 { animation: fu 0.8s 0.08s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-2 { animation: fu 0.8s 0.18s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-3 { animation: fu 0.8s 0.30s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-4 { animation: fu 0.8s 0.44s cubic-bezier(0.22,1,0.36,1) both; }
        .fu-5 { animation: fu 0.8s 0.58s cubic-bezier(0.22,1,0.36,1) both; }

        .spin-badge { animation: spin 18s linear infinite; }
        .live-dot::after {
          content: ''; position: absolute; inset: 0; border-radius: 50%;
          background: var(--orange); animation: pingo 2s cubic-bezier(0,0,0.2,1) infinite;
        }

        /* ─── nav ──────────────────────────── */
        .nav-root { position: fixed; top: 0; width: 100%; z-index: 50; transition: all 0.4s; }
        .nav-inner {
          max-width: 1360px; margin: 0 auto; padding: 0 32px;
          height: 68px; display: flex; align-items: center; justify-content: space-between;
        }
        .nav-mono {
          font-family: 'Space Mono', monospace; font-size: 10.5px;
          letter-spacing: 0.14em; text-transform: uppercase; color: var(--dim); transition: color 0.2s;
        }
        .nav-mono:hover { color: var(--black); }
        .nav-links { display: flex; align-items: center; gap: 36px; }
        .mob-btn { display: none; background: none; border: none; cursor: pointer; color: var(--black); padding: 6px; }
        .mob-menu {
          background: #EAE3CF; border-top: 1px solid var(--border);
          padding: 16px 32px; display: flex; flex-direction: column;
          animation: slideDown 0.25s ease-out;
        }
        .mob-item {
          padding: 15px 0; border-bottom: 1px solid var(--border);
          color: var(--dim); font-size: 15px; font-weight: 500; display: block;
        }

        /* ─── buttons ─────────────────────── */
        .btn-fill {
          background: var(--orange); color: #fff; border: none; border-radius: 10px;
          padding: 12px 26px; font-size: 14px; font-weight: 700;
          display: inline-flex; align-items: center; gap: 8px; transition: all 0.22s;
        }
        .btn-fill:hover { background: #FF5420; transform: translateY(-2px); box-shadow: 0 12px 40px rgba(255,61,0,0.28); }
        .btn-fill:active { transform: translateY(0); }

        .btn-outline {
          background: transparent; color: var(--black);
          border: 1.5px solid var(--border-strong); border-radius: 10px;
          padding: 11px 26px; font-size: 14px; font-weight: 600;
          display: inline-flex; align-items: center; gap: 8px; transition: all 0.22s;
        }
        .btn-outline:hover { border-color: var(--orange); color: var(--orange); background: var(--orange-dim); }

        .nav-cta {
          background: var(--black); color: var(--cream);
          border: none; border-radius: 9px; padding: 9px 20px;
          font-size: 13px; font-weight: 700; transition: all 0.22s;
        }
        .nav-cta:hover { background: var(--orange); box-shadow: 0 8px 24px rgba(255,61,0,0.28); }

        /* ─── hero ────────────────────────── */
        .hero-wrap { max-width: 1360px; margin: 0 auto; padding: 0 32px; }
        .hero { min-height: 100svh; padding-top: 96px; display: flex; flex-direction: column; }
        .hero-body { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 24px 0 40px; }

        .status-row {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px; margin-bottom: 40px;
        }
        .status-badge {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.12em; text-transform: uppercase; color: var(--dim);
          border: 1px solid var(--border); border-radius: 100px; padding: 7px 16px 7px 12px;
        }
        .live-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--orange); position: relative; flex-shrink: 0;
        }
        .time-badge {
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.1em; color: var(--dim);
          display: flex; align-items: center; gap: 8px;
          border: 1px solid var(--border); border-radius: 8px; padding: 6px 14px;
        }

        .headline-row {
          display: flex; align-items: flex-end;
          justify-content: space-between; gap: 20px; flex-wrap: wrap;
        }
        .headline {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: clamp(88px, 13.8vw, 196px); line-height: 0.87;
          letter-spacing: -0.025em; text-transform: uppercase; color: var(--black);
          flex: 1; min-width: 0;
        }
        .headline-orange { color: var(--orange); }
        .headline-italic { font-style: italic; }

        /* rotating badge */
        .badge-wrap { flex-shrink: 0; position: relative; width: 148px; height: 148px; }
        .badge-center {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .badge-inner {
          width: 84px; height: 84px; border-radius: 50%;
          border: 1.5px solid var(--border-strong); background: var(--cream);
          display: flex; align-items: center; justify-content: center;
        }

        .sub-row {
          display: flex; align-items: flex-end; justify-content: space-between;
          flex-wrap: wrap; gap: 24px; margin-top: 44px; padding-bottom: 56px;
          border-bottom: 1.5px solid var(--border-strong);
        }
        .hero-sub { font-size: 16px; color: var(--dim); line-height: 1.68; max-width: 420px; }
        .hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }

        /* ─── stats ───────────────────────── */
        .stats-bar {
          display: grid; grid-template-columns: repeat(4, 1fr);
          border-bottom: 1.5px solid var(--border-strong);
        }
        .stat-cell {
          padding: 30px 24px; border-right: 1px solid var(--border);
          transition: background 0.25s;
        }
        .stat-cell:last-child { border-right: none; }
        .stat-cell:hover { background: rgba(255,61,0,0.04); }
        .stat-num {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: clamp(38px, 5vw, 62px); letter-spacing: -0.03em;
          color: var(--black); line-height: 1; margin-bottom: 7px; transition: color 0.25s;
        }
        .stat-cell:hover .stat-num { color: var(--orange); }
        .stat-label {
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--dim);
        }

        /* ─── marquee ─────────────────────── */
        .marquee-strip { background: var(--black); padding: 15px 0; overflow: hidden; }
        .marq-inner { display: flex; width: max-content; animation: marq 28s linear infinite; }
        .marq-item {
          padding: 0 22px; font-family: 'Space Mono', monospace; font-size: 10.5px;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(240,234,216,0.38); white-space: nowrap;
        }
        .marq-item.dot { color: var(--orange); font-size: 8px; }

        /* ─── section ─────────────────────── */
        .section-wrap { max-width: 1360px; margin: 0 auto; padding: 0 32px; }
        .section-label {
          display: flex; align-items: center; gap: 14px;
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.16em; text-transform: uppercase; color: var(--dim);
          margin-bottom: 52px;
        }
        .section-label::before {
          content: ''; width: 28px; height: 2px; background: var(--orange); flex-shrink: 0;
        }

        /* ─── services ────────────────────── */
        .services-block { padding: 100px 0 80px; }
        .services-head {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 24px; flex-wrap: wrap; margin-bottom: 60px;
        }
        .services-title {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: clamp(52px, 6.5vw, 96px); line-height: 0.9;
          letter-spacing: -0.025em; text-transform: uppercase;
        }
        .services-title i { font-style: italic; color: var(--orange); }

        .srv-row {
          display: grid; grid-template-columns: 56px 1fr auto 40px;
          align-items: center; gap: 28px;
          padding: 30px 0; border-top: 1.5px solid var(--border);
          cursor: default; transition: all 0.3s; position: relative; overflow: hidden;
        }
        .srv-row::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0;
          width: 0; background: var(--orange); transition: width 0.3s ease;
        }
        .srv-row:last-child { border-bottom: 1.5px solid var(--border); }
        .srv-row:hover { padding-left: 18px; }
        .srv-row:hover::before { width: 3px; }
        .srv-row:hover .srv-num { color: var(--orange); }
        .srv-row:hover .srv-title { color: var(--orange); }
        .srv-row:hover .srv-arr { opacity: 1; transform: translate(4px,-4px); color: var(--orange); }

        .srv-num {
          font-family: 'Space Mono', monospace; font-size: 11px;
          color: var(--dim); transition: color 0.3s; align-self: flex-start; padding-top: 5px;
        }
        .srv-title {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
          font-size: clamp(24px, 2.6vw, 38px); letter-spacing: -0.015em;
          text-transform: uppercase; color: var(--black); transition: color 0.3s; margin-bottom: 8px;
        }
        .srv-desc { font-size: 14px; color: var(--dim); line-height: 1.62; max-width: 560px; }
        .srv-tag {
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.08em; color: var(--dim); text-align: right; white-space: nowrap;
        }
        .srv-arr { opacity: 0.18; transition: all 0.3s; flex-shrink: 0; }

        /* ─── offer section ───────────────── */
        .offer-section {
          background: var(--black); color: #F0EAD8;
          padding: 100px 0; position: relative; overflow: hidden;
        }
        .offer-section::before {
          content: 'PERFORMANCE';
          position: absolute; bottom: -40px; right: -40px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: 180px; line-height: 1; letter-spacing: -0.04em;
          color: transparent; -webkit-text-stroke: 1px rgba(240,234,216,0.04);
          text-transform: uppercase; pointer-events: none; user-select: none;
          white-space: nowrap;
        }
        .offer-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }

        .offer-giant {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: clamp(160px, 26vw, 380px); line-height: 0.78;
          letter-spacing: -0.06em; text-transform: uppercase;
          color: transparent; -webkit-text-stroke: 1px rgba(240,234,216,0.1);
          user-select: none; pointer-events: none; display: block;
        }
        .offer-sub-label {
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: rgba(240,234,216,0.3); margin-top: 12px;
        }

        .offer-badge {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid rgba(255,61,0,0.45); border-radius: 100px;
          padding: 7px 16px; font-family: 'Space Mono', monospace;
          font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--orange); background: rgba(255,61,0,0.08); margin-bottom: 28px;
        }
        .offer-title {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: clamp(40px, 5vw, 70px); line-height: 0.93;
          letter-spacing: -0.025em; text-transform: uppercase; margin-bottom: 18px;
        }
        .offer-title span { color: var(--orange); font-style: italic; }
        .offer-p { font-size: 14.5px; color: rgba(240,234,216,0.48); line-height: 1.68; margin-bottom: 36px; max-width: 380px; }

        /* capacity meter */
        .meter { margin-bottom: 36px; }
        .meter-head {
          display: flex; justify-content: space-between;
          font-family: 'Space Mono', monospace; font-size: 10px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(240,234,216,0.32); margin-bottom: 10px;
        }
        .meter-track { height: 3px; background: rgba(240,234,216,0.1); border-radius: 2px; overflow: hidden; }
        .meter-fill {
          height: 100%; width: 33.33%; background: var(--orange); border-radius: 2px;
          animation: slideRight 1.2s 0.3s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes slideRight { from { width: 0; } to { width: 33.33%; } }

        .perk {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 18px 0; border-top: 1px solid rgba(240,234,216,0.07);
        }
        .perk:last-of-type { margin-bottom: 36px; }
        .perk-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--orange); flex-shrink: 0; margin-top: 6px; }
        .perk-title { font-size: 14px; font-weight: 700; color: #F0EAD8; margin-bottom: 3px; }
        .perk-desc { font-size: 13px; color: rgba(240,234,216,0.42); line-height: 1.55; }

        /* ─── cta ─────────────────────────── */
        .cta-section { padding: 100px 0; }
        .cta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        .cta-title {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: clamp(48px, 6vw, 86px); line-height: 0.9;
          letter-spacing: -0.025em; text-transform: uppercase; margin-bottom: 20px;
        }
        .cta-title i { font-style: italic; color: var(--orange); }
        .cta-sub { font-size: 15px; color: var(--dim); line-height: 1.68; margin-bottom: 36px; max-width: 380px; }
        .cta-btns { display: flex; gap: 12px; flex-wrap: wrap; }

        .ig-card {
          display: block; border: 1.5px solid var(--border-strong);
          border-radius: 20px; overflow: hidden; transition: all 0.3s;
          background: #EAE3CF;
        }
        .ig-card:hover {
          border-color: rgba(255,61,0,0.4); transform: translateY(-5px);
          box-shadow: 0 24px 60px rgba(13,10,6,0.1);
        }
        .ig-inner { padding: 32px; }
        .ig-head { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
        .ig-avi { width: 54px; height: 54px; border-radius: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ig-name { font-size: 16px; font-weight: 800; color: var(--black); }
        .ig-handle { font-family: 'Space Mono', monospace; font-size: 10.5px; color: var(--dim); }
        .ig-sub { font-size: 13.5px; color: var(--dim); line-height: 1.65; margin-bottom: 20px; }
        .ig-cta { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: #c2185b; }

        /* ─── footer ──────────────────────── */
        .footer-outer { border-top: 1.5px solid var(--border-strong); }
        .footer {
          max-width: 1360px; margin: 0 auto; padding: 32px 32px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 16px;
        }
        .footer-brand {
          font-family: 'Barlow Condensed', sans-serif; font-weight: 800;
          font-size: 22px; letter-spacing: -0.01em; text-transform: uppercase;
        }
        .footer-brand span { color: var(--orange); }
        .footer-copy { font-family: 'Space Mono', monospace; font-size: 10px; color: var(--dim); letter-spacing: 0.05em; }
        .footer-links { display: flex; gap: 24px; }
        .footer-link { font-size: 12px; color: var(--dim); transition: color 0.2s; }
        .footer-link:hover { color: var(--orange); }

        /* ─── wa float ────────────────────── */
        .wa-float {
          position: fixed; bottom: 24px; right: 24px; z-index: 50;
          background: #25D366; border-radius: 16px; padding: 14px;
          box-shadow: 0 8px 32px rgba(37,211,102,0.28);
          transition: all 0.25s; display: flex;
        }
        .wa-float:hover { transform: scale(1.08); box-shadow: 0 12px 44px rgba(37,211,102,0.45); }

        /* ─── responsive ──────────────────── */
        @media (max-width: 960px) {
          .nav-links { display: none; }
          .mob-btn { display: block; }
          .offer-grid { grid-template-columns: 1fr; gap: 48px; }
          .offer-giant { font-size: clamp(100px, 22vw, 220px); }
          .cta-grid { grid-template-columns: 1fr; gap: 52px; }
          .srv-row { grid-template-columns: 48px 1fr 36px; }
          .srv-tag { display: none; }
          .stats-bar { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .hero-wrap, .section-wrap { padding: 0 20px; }
          .nav-inner, .footer { padding-left: 20px; padding-right: 20px; }
          .footer { flex-direction: column; align-items: flex-start; }
          .hero-cta, .cta-btns { flex-direction: column; width: 100%; }
          .hero-cta a, .hero-cta button,
          .cta-btns a, .cta-btns button { width: 100%; justify-content: center; }
          .badge-wrap { width: 112px; height: 112px; }
          .badge-inner { width: 66px; height: 66px; }
          .mob-menu { padding: 16px 20px; }
        }
      `}</style>

      {/* WhatsApp Float */}
      <a href="https://wa.me/918421526195" target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="WhatsApp">
        <svg width="26" height="26" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      {/* ── NAV ── */}
      <header
        className="nav-root"
        style={{
          background: scrolled ? 'rgba(240,234,216,0.93)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(13,10,6,0.1)' : '1px solid transparent',
        }}
      >
        <div className="nav-inner">
          <Link href="/">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, overflow: 'hidden', background: '#FF3D00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src="/icon.png" alt="Stack&Scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>
                Stack<span style={{ color: 'var(--orange)' }}>&Scale</span>
              </span>
            </div>
          </Link>

          <div className="nav-links">
            <a href="#services" className="nav-mono">Services</a>
            <a href="#offer" className="nav-mono">Offer</a>
            <Link href="/contact">
              <button className="nav-cta">Get in Touch</button>
            </Link>
          </div>

          <button className="mob-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
            {isMenuOpen
              ? <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
              : <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            }
          </button>
        </div>

        {isMenuOpen && (
          <div className="mob-menu">
            <a href="#services" className="mob-item" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#offer" className="mob-item" onClick={() => setIsMenuOpen(false)}>Special Offer</a>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
              <span style={{ display: 'block', padding: '15px 0', color: 'var(--orange)', fontWeight: 700, fontSize: 15 }}>Contact Us →</span>
            </Link>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <div className="hero-wrap">
        <section className="hero">
          <div className="hero-body">
            {/* Status row */}
            <div className="status-row fu">
              <div className="status-badge">
                <div className="live-dot" />
                Available for new projects · Pune, India
              </div>
              <div className="time-badge">
                <svg width="11" height="11" fill="none" stroke="var(--orange)" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                </svg>
                IST {time}
              </div>
            </div>

            {/* Headline + spinning badge */}
            <div className="headline-row fu-1">
              <h1 className="headline">
                <span style={{ display: 'block' }}>Built For</span>
                <span style={{ display: 'block', color: 'var(--orange)', fontStyle: 'italic' }}>Performance.</span>
                <span style={{ display: 'block' }}>Ranked To</span>
                <span style={{ display: 'block' }}>Win.</span>
              </h1>

              <div className="badge-wrap fu-2">
                <svg
                  viewBox="0 0 148 148"
                  width="148"
                  height="148"
                  style={{ position: 'absolute', inset: 0 }}
                  className="spin-badge"
                >
                  <defs>
                    <path id="cp" d="M 74,74 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0" />
                  </defs>
                  <text fontFamily="'Space Mono', monospace" fontSize="9.2" fill="rgba(13,10,6,0.52)" letterSpacing="3.4">
                    <textPath href="#cp">STACK &amp; SCALE · WEB STUDIO · BUILT TO RANK ·&nbsp;</textPath>
                  </text>
                </svg>
                <div className="badge-center">
                  <div className="badge-inner">
                    <svg width="30" height="30" fill="none" stroke="var(--orange)" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub + CTA */}
            <div className="sub-row fu-3">
              <p className="hero-sub">
                More than a website — a complete performance system. Custom Next.js builds + SEO strategy engineered to turn browsers into paying customers.
              </p>
              <div className="hero-cta">
                <Link href="/contact">
                  <button className="btn-fill" style={{ padding: '14px 28px', fontSize: 14 }}>
                    Start Your Project
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                </Link>
                <a href="#offer">
                  <button className="btn-outline" style={{ padding: '13px 28px', fontSize: 14 }}>Founding Offer</button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── STATS BAR ── */}
      <div className="stats-bar fu-4">
        {stats.map((s) => (
          <div key={s.num} className="stat-cell">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── MARQUEE ── */}
      <div className="marquee-strip">
        <div style={{ overflow: 'hidden' }}>
          <div className="marq-inner">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className={`marq-item ${item === '·' ? 'dot' : ''}`}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="services" className="services-block">
        <div className="section-wrap">
          <div className="section-label">What We Do</div>
          <div className="services-head">
            <h2 className="services-title">
              The Full Stack<br />
              <i>You Need.</i>
            </h2>
            <p style={{ fontSize: 14, color: 'var(--dim)', lineHeight: 1.7, maxWidth: 280 }}>
              Three disciplines. One studio. Every engagement covers the complete digital picture — no patchwork vendors.
            </p>
          </div>

          {services.map((s) => (
            <div key={s.num} className="srv-row">
              <span className="srv-num">{s.num}</span>
              <div>
                <div className="srv-title">{s.title}</div>
                <div className="srv-desc">{s.desc}</div>
              </div>
              <span className="srv-tag">{s.tag}</span>
              <svg className="srv-arr" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* ── OFFER (inverted dark) ── */}
      <section id="offer" className="offer-section">
        <div className="section-wrap">
          <div className="offer-grid">
            {/* Ghost giant number */}
            <div>
              <span className="offer-giant">3</span>
              <p className="offer-sub-label">Founding Partner Spots</p>
            </div>

            {/* Content */}
            <div>
              <div className="offer-badge">
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--orange)', display: 'inline-block' }} />
                Limited Launch — 3 Spots Only
              </div>

              <h2 className="offer-title">
                Become A<br />
                <span>Founding<br />Partner.</span>
              </h2>

              <p className="offer-p">
                We're opening our studio to exactly three clients at a heavily discounted rate — in exchange for testimonials and portfolio rights.
              </p>

              {/* Capacity meter */}
              <div className="meter">
                <div className="meter-head">
                  <span>Spots Taken</span>
                  <span>1 of 3 Filled</span>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" />
                </div>
              </div>

              <div className="perk">
                <div className="perk-dot" />
                <div>
                  <div className="perk-title">100% Focused Attention</div>
                  <div className="perk-desc">Your project is our only project. No templates, no shortcuts, no rush.</div>
                </div>
              </div>
              <div className="perk">
                <div className="perk-dot" />
                <div>
                  <div className="perk-title">Full Performance Build</div>
                  <div className="perk-desc">Custom Next.js coded for PageSpeed 100 and first-page Google rankings.</div>
                </div>
              </div>
              <div className="perk">
                <div className="perk-dot" />
                <div>
                  <div className="perk-title">Portfolio Pricing</div>
                  <div className="perk-desc">Premium agency output at a rate that makes sense for a first engagement.</div>
                </div>
              </div>

              <Link href="/contact">
                <button className="btn-fill" style={{ padding: '14px 32px', fontSize: 14 }}>
                  Claim Your Spot
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="section-wrap">
          <div className="cta-grid">
            <div>
              <div className="section-label">Let's Work Together</div>
              <h2 className="cta-title">
                Ready To<br />
                <i>Transform</i><br />
                Your Brand?
              </h2>
              <p className="cta-sub">
                Skip Wix. Skip WordPress. Get a blazing-fast, custom-coded asset that ranks on Google and actually converts visitors.
              </p>
              <div className="cta-btns">
                <Link href="/contact">
                  <button className="btn-fill" style={{ padding: '13px 28px' }}>
                    Start a Project
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                </Link>
                <a href="mailto:hello.stackandscale@gmail.com">
                  <button className="btn-outline" style={{ padding: '13px 28px' }}>Email Directly</button>
                </a>
              </div>
            </div>

            {/* Instagram card */}
            <a href="https://www.instagram.com/stack__and__scale?igsh=MWZwbWExb3hkdDdpeQ==" target="_blank" rel="noopener noreferrer" className="ig-card">
              <div className="ig-inner">
                <div className="ig-head">
                  <div className="ig-avi" style={{ background: 'linear-gradient(135deg,#8b5cf6,#ec4899,#f97316)' }}>
                    <svg width="26" height="26" fill="white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <div className="ig-name">@stack__and__scale</div>
                    <div className="ig-handle">Follow on Instagram</div>
                  </div>
                </div>
                <p className="ig-sub">Behind-the-scenes builds, digital strategy insights, and studio updates. Come say hi.</p>
                <div className="ig-cta">
                  Open Instagram
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <div className="footer-outer">
        <footer className="footer">
          <span className="footer-brand">Stack<span>&Scale</span></span>
          <span className="footer-copy">© {new Date().getFullYear()} Stack&Scale · All rights reserved.</span>
          <div className="footer-links">
            <a href="mailto:hello.stackandscale@gmail.com" className="footer-link">Email</a>
            <a href="https://wa.me/918421526195" className="footer-link">WhatsApp</a>
            <a href="https://www.instagram.com/stack__and__scale" className="footer-link">Instagram</a>
          </div>
        </footer>
      </div>
    </main>
  );
}