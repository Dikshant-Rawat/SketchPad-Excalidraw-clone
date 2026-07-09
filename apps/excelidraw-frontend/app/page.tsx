"use client";

import Link from "next/link";

const NAV_LINKS = ["Product", "Features", "Pricing", "Blog", "Docs"];

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Hand-drawn feel",
    desc: "Sketchy, expressive strokes that make diagrams feel human and alive — not another sterile SaaS canvas.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Real-time rooms",
    desc: "Invite your team with a link. See cursors, sketches, and ideas appear instantly — no refresh, no lag.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "End-to-end encrypted",
    desc: "Your room key never leaves the URL. We literally cannot read your canvas. Privacy, not a promise.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Open source",
    desc: "Built in the open. Self-host it, fork it, extend it. The canvas is yours — forever.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "CRDT-powered sync",
    desc: "Every keystroke lands in perfect order across the globe, powered by conflict-free replicated data types.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Zero sign-up",
    desc: "Open a canvas, share the link, start drawing. No accounts, no onboarding. Just a blank canvas.",
  },
];

const COLLAB_ITEMS = [
  {
    title: "Unlimited collaborators",
    desc: "Rooms scale to dozens of editors without breaking a sweat.",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Low-latency sync",
    desc: "CRDT-backed engine keeps every keystroke in perfect order, globally.",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M1.5 8.5a13 13 0 0121 0M5 12.5a9 9 0 0114 0M8.5 16.5a5 5 0 017 0M12 20.5h.01" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "End-to-end encrypted",
    desc: "Your room key never leaves the URL. We can't read it — ever.",
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function CanvasMockup() {
  return (
    <div className="mockup-wrapper">
      {/* Window chrome */}
      <div className="mockup-window">
        <div className="window-bar">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span className="window-title">untitled-canvas.sketch</span>
          <div className="window-avatars">
            {[
              { label: "A", color: "#a78bfa" },
              { label: "Y", color: "#34d399" },
              { label: "D", color: "#f97316" },
            ].map((a) => (
              <span key={a.label} className="avatar" style={{ background: a.color }}>
                {a.label}
              </span>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          {["✋", "↖", "▭", "◇", "○", "✏️", "T", "◻"].map((t, i) => (
            <button key={i} className={`tool-btn ${i === 1 ? "active" : ""}`}>
              {t}
            </button>
          ))}
        </div>

        {/* SVG canvas area */}
        <div className="canvas-area">
          <svg viewBox="0 0 580 340" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
            {/* dot grid */}
            {Array.from({ length: 15 }).map((_, row) =>
              Array.from({ length: 22 }).map((_, col) => (
                <circle key={`${row}-${col}`} cx={col * 28 + 14} cy={row * 24 + 12} r="1" fill="rgba(255,255,255,0.06)" />
              ))
            )}

            {/* Ideas box */}
            <path d="M52,90 Q54,88 56,90 L52,90" stroke="#a78bfa" strokeWidth="0" fill="none" />
            <rect x="52" y="88" width="190" height="110" rx="3" fill="none" stroke="#a78bfa" strokeWidth="1.8"
              strokeDasharray="0" style={{ filter: "url(#rough)" }} />
            <text x="130" y="150" fontFamily="'Caveat',cursive" fontSize="20" fill="#e2d9ff" textAnchor="middle" fontStyle="italic">ideas</text>
            {/* Ana cursor */}
            <polygon points="115,168 125,180 119,176" fill="#a78bfa" />
            <rect x="127" y="168" width="34" height="16" rx="4" fill="#a78bfa" />
            <text x="144" y="180" fontFamily="Inter,sans-serif" fontSize="9" fill="#0a0a0f" textAnchor="middle" fontWeight="700">Ana</text>

            {/* Arrow 1 */}
            <path d="M244,143 Q298,140 338,130" stroke="#67e8f9" strokeWidth="1.6" fill="none" markerEnd="url(#arrowCyan)" />

            {/* Decision diamond */}
            <path d="M420,80 L490,130 L420,180 L350,130 Z" fill="none" stroke="#f9a8d4" strokeWidth="1.8" />
            <text x="420" y="135" fontFamily="'Caveat',cursive" fontSize="16" fill="#fce7f3" textAnchor="middle" fontStyle="italic">decision?</text>

            {/* Arrow 2 */}
            <path d="M420,182 Q400,230 350,252" stroke="#fde68a" strokeWidth="1.6" fill="none" markerEnd="url(#arrowAmber)" />

            {/* Ship it ellipse */}
            <ellipse cx="250" cy="268" rx="110" ry="48" fill="none" stroke="#34d399" strokeWidth="1.8" />
            <text x="250" y="273" fontFamily="'Caveat',cursive" fontSize="20" fill="#d1fae5" textAnchor="middle" fontStyle="italic">ship it ~</text>
            {/* Diego cursor */}
            <polygon points="235,290 245,302 239,298" fill="#f97316" />
            <rect x="247" y="290" width="40" height="16" rx="4" fill="#f97316" />
            <text x="267" y="302" fontFamily="Inter,sans-serif" fontSize="9" fill="#0a0a0f" textAnchor="middle" fontWeight="700">Diego</text>

            {/* Arrow 3 */}
            <path d="M320,248 Q290,220 278,200" stroke="#67e8f9" strokeWidth="1.6" fill="none" markerEnd="url(#arrowCyan)" />

            {/* Yuki cursor */}
            <polygon points="355,215 365,227 359,223" fill="#34d399" />
            <rect x="367" y="215" width="38" height="16" rx="4" fill="#34d399" />
            <text x="386" y="227" fontFamily="Inter,sans-serif" fontSize="9" fill="#0a0a0f" textAnchor="middle" fontWeight="700">Yuki</text>

            <defs>
              <marker id="arrowCyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6" stroke="#67e8f9" strokeWidth="1.2" fill="none" />
              </marker>
              <marker id="arrowAmber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6" stroke="#fde68a" strokeWidth="1.2" fill="none" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Caveat:wght@500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0f;
          --bg2: #111118;
          --surface: #16161f;
          --border: rgba(255,255,255,0.07);
          --text: #e8e8f0;
          --muted: #6b6b80;
          --accent: #8b5cf6;
          --accent2: #a78bfa;
          --green: #34d399;
          --pink: #f9a8d4;
          --cyan: #67e8f9;
          --amber: #fde68a;
        }

        html { scroll-behavior: smooth; }
        body {
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--text);
          line-height: 1.6;
          overflow-x: hidden;
        }

        /* ── NAV ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 40px; height: 60px;
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(18px);
          background: rgba(10,10,15,0.8);
        }
        .nav-logo {
          display: flex; align-items: center; gap: 10px;
          font-size: 16px; font-weight: 600; letter-spacing: -0.3px;
          color: var(--text); text-decoration: none;
        }
        .nav-links { display: flex; gap: 28px; }
        .nav-links a {
          font-size: 13.5px; color: var(--muted);
          text-decoration: none; transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--text); }
        .nav-right { display: flex; align-items: center; gap: 8px; }

        .btn-signin {
          padding: 7px 16px; border-radius: 8px;
          border: 1px solid var(--border); background: transparent;
          color: var(--text); font-size: 13px; font-weight: 500;
          cursor: pointer; text-decoration: none;
          transition: border-color 0.2s, background 0.2s;
          display: inline-flex; align-items: center;
        }
        .btn-signin:hover { border-color: rgba(255,255,255,0.18); background: rgba(255,255,255,0.04); }

        .btn-signup {
          padding: 7px 16px; border-radius: 8px;
          border: none; background: var(--accent);
          color: #fff; font-size: 13px; font-weight: 500;
          cursor: pointer; text-decoration: none;
          display: inline-flex; align-items: center;
          transition: opacity 0.2s, transform 0.15s;
        }
        .btn-signup:hover { opacity: 0.85; transform: translateY(-1px); }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 48px;
          padding: 100px 64px 60px;
          position: relative; overflow: hidden;
        }
        .hero-content {
          display: flex; flex-direction: column; align-items: flex-start;
        }
        .hero-mockup-col {
          position: relative; z-index: 1;
          animation: fadeUp 0.8s 0.4s ease both;
        }
        .hero::before {
          content: ''; position: absolute;
          top: -180px; right: -120px;
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(139,92,246,0.13) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero::after {
          content: ''; position: absolute;
          bottom: -80px; left: -80px;
          width: 450px; height: 450px;
          background: radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 5px 13px; border-radius: 20px;
          border: 1px solid rgba(139,92,246,0.3);
          background: rgba(139,92,246,0.08);
          font-size: 12.5px; color: var(--accent2);
          margin-bottom: 28px;
          animation: fadeUp 0.55s ease both;
        }
        .badge-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--green);
          box-shadow: 0 0 8px var(--green);
          animation: pulse 2s infinite;
        }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

        .hero-h1 {
          font-size: clamp(50px, 7vw, 86px);
          font-weight: 600; line-height: 1.06;
          letter-spacing: -2.5px; margin-bottom: 14px;
          max-width: 680px;
          animation: fadeUp 0.6s 0.08s ease both;
        }
        .hero-h1 em {
          font-style: normal;
          font-family: 'Caveat', cursive; font-weight: 600;
          font-size: 1.08em;
          background: linear-gradient(135deg, #a78bfa 0%, #67e8f9 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-sub {
          font-size: 17px; color: var(--muted);
          max-width: 450px; line-height: 1.75; margin-bottom: 36px;
          animation: fadeUp 0.6s 0.16s ease both;
        }
        .hero-actions {
          display: flex; align-items: center; gap: 12px; margin-bottom: 32px;
          animation: fadeUp 0.6s 0.24s ease both;
        }
        .btn-primary {
          padding: 13px 28px; border-radius: 10px;
          border: none; background: #fff; color: #0a0a0f;
          font-size: 15px; font-weight: 600; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: opacity 0.2s, transform 0.15s; text-decoration: none;
        }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-2px); }
        .btn-ghost {
          padding: 13px 22px; border-radius: 10px;
          border: 1px solid var(--border); background: transparent;
          color: var(--text); font-size: 15px; cursor: pointer;
          display: inline-flex; align-items: center; gap: 8px;
          transition: border-color 0.2s, transform 0.15s; text-decoration: none;
        }
        .btn-ghost:hover { border-color: rgba(255,255,255,0.2); transform: translateY(-2px); }

        .hero-meta {
          display: flex; gap: 0; flex-wrap: wrap;
          animation: fadeUp 0.6s 0.32s ease both;
        }
        .hero-meta span {
          font-size: 12.5px; color: var(--muted);
          display: flex; align-items: center; gap: 6px;
          margin-right: 18px;
        }
        .hero-meta span::before { content: '·'; margin-right: 6px; color: rgba(255,255,255,0.18); }
        .hero-meta span:first-child::before { display: none; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── MOCKUP (inline in hero) ── */
        .mockup-wrapper { width: 100%; }
        .mockup-window {
          border-radius: 14px; overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: 0 40px 100px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04);
          background: #0d0d12;
        }
        .window-bar {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px; background: #16161f;
          border-bottom: 1px solid var(--border);
        }
        .dot { width: 11px; height: 11px; border-radius: 50%; }
        .dot.red { background: #ff5f56; }
        .dot.yellow { background: #ffbd2e; }
        .dot.green { background: #27c93f; }
        .window-title {
          flex: 1; text-align: center;
          font-size: 11.5px; color: var(--muted); letter-spacing: 0.3px;
        }
        .window-avatars { display: flex; gap: 4px; }
        .avatar {
          width: 22px; height: 22px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 9px; font-weight: 700; color: #0a0a0f;
        }
        .toolbar {
          display: flex; align-items: center; gap: 2px;
          padding: 7px 14px; justify-content: center;
          border-bottom: 1px solid var(--border);
          background: rgba(22,22,31,0.9);
        }
        .tool-btn {
          width: 30px; height: 30px; border-radius: 6px;
          border: none; background: transparent;
          color: var(--muted); cursor: pointer; font-size: 13px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s, color 0.15s;
        }
        .tool-btn:hover { background: rgba(255,255,255,0.06); color: var(--text); }
        .tool-btn.active { background: var(--accent); color: #fff; }
        .canvas-area { height: 340px; background: #0d0d12; }

        /* ── FEATURES ── */
        .features-section {
          padding: 100px 64px;
          background: linear-gradient(180deg, transparent 0%, rgba(139,92,246,0.03) 50%, transparent 100%);
        }
        .section-eyebrow {
          font-size: 11px; font-weight: 600; letter-spacing: 2px;
          text-transform: uppercase; color: var(--accent2); margin-bottom: 14px;
        }
        .section-title {
          font-size: clamp(30px, 4vw, 50px);
          font-weight: 600; line-height: 1.1;
          letter-spacing: -1.5px; margin-bottom: 14px; max-width: 520px;
        }
        .section-title .muted { color: var(--muted); }
        .section-sub {
          font-size: 15.5px; color: var(--muted);
          max-width: 420px; line-height: 1.75; margin-bottom: 60px;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1px; background: var(--border);
          border: 1px solid var(--border); border-radius: 14px; overflow: hidden;
        }
        .feature-card {
          background: var(--bg); padding: 30px;
          transition: background 0.22s;
        }
        .feature-card:hover { background: var(--bg2); }
        .feature-icon {
          width: 42px; height: 42px; border-radius: 10px;
          background: rgba(139,92,246,0.1);
          border: 1px solid rgba(139,92,246,0.18);
          display: flex; align-items: center; justify-content: center;
          color: var(--accent2); margin-bottom: 18px;
        }
        .feature-title { font-size: 14.5px; font-weight: 600; margin-bottom: 7px; }
        .feature-desc { font-size: 13px; color: var(--muted); line-height: 1.65; }

        /* ── COLLAB ── */
        .collab-section {
          padding: 100px 64px;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 72px; align-items: center;
        }
        .collab-visual {
          display: flex; flex-direction: column; gap: 12px;
        }
        .collab-card {
          border: 1px solid var(--border); border-radius: 12px;
          padding: 18px 20px; background: var(--bg2);
          transition: border-color 0.2s;
        }
        .collab-card:hover { border-color: rgba(255,255,255,0.13); }
        .collab-user {
          display: flex; align-items: center; gap: 8px;
          font-size: 11.5px; color: var(--muted); margin-bottom: 10px;
        }
        .collab-dot {
          width: 7px; height: 7px; border-radius: 50%;
          box-shadow: 0 0 5px currentColor;
        }
        .collab-sketch-text {
          font-family: 'Caveat', cursive; font-size: 20px; color: var(--text);
        }
        .collab-quote {
          font-size: 13.5px; color: var(--text); font-style: italic; line-height: 1.5;
        }
        .collab-list { list-style: none; }
        .collab-list li {
          display: flex; align-items: flex-start; gap: 14px; margin-bottom: 26px;
        }
        .collab-icon {
          width: 34px; height: 34px; flex-shrink: 0;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 8px; display: flex; align-items: center; justify-content: center;
          color: var(--cyan); margin-top: 2px;
        }
        .collab-item-title { font-size: 14px; font-weight: 600; margin-bottom: 3px; }
        .collab-item-desc { font-size: 13px; color: var(--muted); line-height: 1.6; }

        /* ── CTA ── */
        .cta-section {
          padding: 120px 64px; text-align: center; position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.09) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-title {
          font-size: clamp(34px, 5vw, 62px);
          font-weight: 600; letter-spacing: -2px;
          line-height: 1.08; margin-bottom: 18px;
        }
        .cta-title em {
          font-style: normal;
          font-family: 'Caveat', cursive; color: var(--accent2);
        }
        .cta-sub {
          font-size: 16px; color: var(--muted);
          max-width: 380px; margin: 0 auto 40px; line-height: 1.75;
        }
        .cta-buttons {
          display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;
        }
        .btn-outline {
          padding: 13px 24px; border-radius: 10px;
          border: 1px solid var(--border); background: transparent;
          color: var(--text); font-size: 15px; font-weight: 500;
          cursor: pointer; text-decoration: none;
          display: inline-flex; align-items: center; gap: 8px;
          transition: border-color 0.2s, transform 0.15s;
        }
        .btn-outline:hover { border-color: rgba(255,255,255,0.2); transform: translateY(-2px); }

        /* ── FOOTER ── */
        footer {
          border-top: 1px solid var(--border);
          padding: 28px 64px;
          display: flex; justify-content: space-between; align-items: center;
          color: var(--muted); font-size: 12.5px;
        }
        footer a { color: var(--muted); text-decoration: none; transition: color 0.2s; }
        footer a:hover { color: var(--text); }
        .footer-links { display: flex; gap: 22px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; min-height: auto; padding: 100px 24px 60px; gap: 40px; }
          .hero-mockup-col { display: none; }
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .features-section, .cta-section { padding-left: 24px; padding-right: 24px; }
          .collab-section { grid-template-columns: 1fr; padding: 60px 24px; gap: 48px; }
          footer { flex-direction: column; gap: 14px; padding: 24px; text-align: center; }
          .nav { padding: 0 20px; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <Link href="/" className="nav-logo">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path d="M12 2L2 19h20L12 2z" stroke="#a78bfa" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          SketchPad
        </Link>

        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>

        <div className="nav-right">
          <Link href="/signin" className="btn-signin">Sign in</Link>
          <Link href="/signup" className="btn-signup">Sign up free</Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Multiplayer rooms — now live
          </div>
          <h1 className="hero-h1">
            Think out loud.<br />
            <em>Together.</em>
          </h1>
          <p className="hero-sub">
            A minimal hand-drawn canvas for teams that move fast. Sketch diagrams,
            wireframe ideas, and collaborate in real time — end-to-end encrypted.
          </p>
          <div className="hero-actions">
            <Link href="/signup" className="btn-primary">
              Start drawing →
            </Link>
            <a href="#features" className="btn-ghost">
              <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              See features
            </a>
          </div>
          <div className="hero-meta">
            <span>No credit card</span>
            <span>Open source</span>
            <span>End-to-end encrypted</span>
          </div>
        </div>

        <div className="hero-mockup-col">
          <CanvasMockup />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="features-section">
        <p className="section-eyebrow">Features</p>
        <h2 className="section-title">
          Everything you need.<br />
          <span className="muted">Nothing you don&apos;t.</span>
        </h2>
        <p className="section-sub">
          A focused canvas with the few things that matter — designed to
          disappear so your ideas don&apos;t.
        </p>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── COLLAB ── */}
      <section className="collab-section">
        <div>
          <p className="section-eyebrow">Collaboration</p>
          <h2 className="section-title" style={{ fontSize: "clamp(26px,3.5vw,42px)", marginBottom: "20px" }}>
            Your whole team,<br />one canvas.
          </h2>
          <ul className="collab-list">
            {COLLAB_ITEMS.map((item) => (
              <li key={item.title}>
                <div className="collab-icon">{item.icon}</div>
                <div>
                  <div className="collab-item-title">{item.title}</div>
                  <div className="collab-item-desc">{item.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="collab-visual">
          {[
            { name: "Ana", color: "#a78bfa", action: "editing", content: "user flow", type: "sketch" },
            { name: "Yuki", color: "#34d399", action: "commenting", content: "Love this branch — should we add an empty state?", type: "quote" },
            { name: "Diego", color: "#f97316", action: "drawing", content: "ship it ~", type: "sketch" },
          ].map((u) => (
            <div key={u.name} className="collab-card">
              <div className="collab-user">
                <span className="collab-dot" style={{ color: u.color, backgroundColor: u.color }} />
                {u.name} · {u.action}
              </div>
              {u.type === "quote" ? (
                <div className="collab-quote">&ldquo;{u.content}&rdquo;</div>
              ) : (
                <div className="collab-sketch-text">{u.content}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <h2 className="cta-title">
          Open a canvas.<br />
          <em>Start anywhere.</em>
        </h2>
        <p className="cta-sub">
          No account friction. Just a blank canvas and your team — ready in seconds.
        </p>
        <div className="cta-buttons">
          <Link href="/signup" className="btn-primary" style={{ fontSize: "15px", padding: "14px 32px" }}>
            Create free account →
          </Link>
          <Link href="/signin" className="btn-outline">
            Sign in
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <span>© 2026 SketchPad · Open source</span>
        <div className="footer-links">
          {["GitHub", "Docs", "Blog", "Privacy"].map((l) => (
            <a key={l} href="#">{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}