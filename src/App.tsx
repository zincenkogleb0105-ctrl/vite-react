import { useState } from "react";
import "./App.css";
import { useEffect, useState } from "react";


const SERVER_IP = "ReziSMPend.aternos.me:52659";
const DISCORD_URL = "https://discord.gg/thAJmVxQP";
const DISCORD_FORUM_URL = "https://discord.gg/Qgady2FKb";

const ABOUT_TEXT =
  "Rezi SMP - Сервер сделанный тиктокером Noizveshy. Раньше был просто городом, а сейчас полноценный сервер.";

const HISTORY_TEXT =
  'Все началось с меня - Cr3ngle_techtocks. Я написал Noizveshy - "перейди по приколу на энкохост" он ответил "я доволен атерносом" и задумался - "хм а что если бы создать свой сервер?" и он создал самый первый сервер: Rezi SMP - обычный город. Но его разрушили. Появилась 2 версия- новая. Потом старая версия была удалена по неизвестной причине... И появилась 3 версия: Игровой сервер Minecraft "ReziSMP", в котором есть ранги, сеты и ресы';

type View = "home" | "about" | "history";

const styles = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    background: #07111e;
    color: #f4f7fb;
    overflow-x: hidden;
  }

  .hero {
    position: relative;
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 84px 36px 48px;
    background:
      radial-gradient(circle at 18% 58%, rgba(28, 72, 118, 0.45), transparent 48%),
      radial-gradient(circle at 82% 28%, rgba(217, 149, 54, 0.14), transparent 44%),
      linear-gradient(135deg, #060e19 0%, #0d2036 52%, #131c29 100%);
    overflow: hidden;
  }

  .hero__glow {
    position: absolute;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    filter: blur(110px);
    opacity: 0.35;
    pointer-events: none;
    animation: pulseGlow 7s ease-in-out infinite alternate;
  }

  .hero__glow--left {
    left: -90px;
    bottom: -100px;
    background: #1f5ea8;
  }

  .hero__glow--right {
    right: -90px;
    top: -80px;
    background: #d89638;
    animation-delay: 2s;
  }

  .topbar {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    display: flex;
    gap: 10px;
    padding: 8px 14px;
    border-radius: 999px;
    background: rgba(12, 22, 36, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(12px);
  }

  .topbar__link {
    background: transparent;
    border: none;
    color: #dbe6f5;
    font-size: 14px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 999px;
    cursor: pointer;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.25s ease, color 0.25s ease;
  }

  .topbar__link:hover {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
  }

  .stage {
    position: relative;
    z-index: 2;
    max-width: 1360px;
    width: 100%;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 32px;
  }

  .card {
    cursor: pointer;
    background: rgba(17, 25, 38, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 20px;
    padding: 26px 28px;
    backdrop-filter: blur(14px);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
  }

  .card--left {
    transform: rotate(-3.5deg);
    animation: slideInLeft 0.85s cubic-bezier(0.22, 1, 0.36, 1) both,
      floatLeft 6s ease-in-out 0.9s infinite;
  }

  .card--right {
    transform: rotate(3.5deg);
    animation: slideInRight 0.85s cubic-bezier(0.22, 1, 0.36, 1) both,
      floatRight 6.5s ease-in-out 1.1s infinite;
  }

  .card:hover {
    border-color: rgba(245, 190, 96, 0.48);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.6);
  }

  .card__text {
    font-size: 16px;
    line-height: 1.55;
    font-style: italic;
    font-weight: 600;
    color: #eef3fa;
  }

  .card__text--right {
    text-align: right;
  }

  .ip-row {
    margin-top: 22px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .ip-badge {
    background: rgba(10, 16, 26, 0.88);
    border: 1px solid rgba(245, 190, 96, 0.28);
    color: #f5be60;
    padding: 9px 14px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
  }

  .btn-pill {
    background: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #ffffff;
    padding: 9px 18px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.2s ease, background 0.25s ease;
  }

  .btn-pill:hover {
    background: rgba(245, 190, 96, 0.28);
    transform: translateY(-1px);
  }

  .center-title {
    text-align: center;
    animation: zoomTitle 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .center-title__main {
    font-size: clamp(46px, 5.6vw, 76px);
    font-weight: 900;
    letter-spacing: 0.04em;
    color: #ffffff;
    text-shadow: 0 12px 34px rgba(0, 0, 0, 0.55);
    white-space: nowrap;
  }

  .center-title__sub {
    margin-top: 10px;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.34em;
    color: rgba(235, 242, 252, 0.78);
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 40;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(4, 9, 18, 0.62);
    backdrop-filter: blur(8px);
    animation: backdropIn 0.24s ease both;
  }

  .modal-backdrop.is-closing {
    animation: backdropOut 0.24s ease both;
  }

  .detail-card {
    position: relative;
    z-index: 2;
    max-width: 720px;
    width: 100%;
    background: rgba(17, 25, 38, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 22px;
    padding: 32px;
    backdrop-filter: blur(14px);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
  }

  .detail-card__title {
    margin-top: 20px;
    font-size: 28px;
  }

  .detail-card__text {
    margin-top: 14px;
    font-size: 17px;
    line-height: 1.65;
    color: #e6eef9;
  }

  .detail-card--about {
    animation: flyFromLeft 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .detail-card--about.is-closing {
    animation: flyToLeft 0.24s cubic-bezier(0.4, 0, 1, 1) both;
  }

  .detail-card--history {
    animation: flyFromRight 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .detail-card--history.is-closing {
    animation: flyToRight 0.24s cubic-bezier(0.4, 0, 1, 1) both;
  }

  @keyframes backdropIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes backdropOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }

  @keyframes flyFromLeft {
    from {
      opacity: 0.4;
      transform: translate(-34vw, 4vh) rotate(-14deg) scale(0.58);
    }
    to {
      opacity: 1;
      transform: translate(0, 0) rotate(0deg) scale(1);
    }
  }

  @keyframes flyToLeft {
    from {
      opacity: 1;
      transform: translate(0, 0) rotate(0deg) scale(1);
    }
    to {
      opacity: 0;
      transform: translate(-34vw, 4vh) rotate(-14deg) scale(0.58);
    }
  }

  @keyframes flyFromRight {
    from {
      opacity: 0.4;
      transform: translate(34vw, 4vh) rotate(14deg) scale(0.58);
    }
    to {
      opacity: 1;
      transform: translate(0, 0) rotate(0deg) scale(1);
    }
  }

  @keyframes flyToRight {
    from {
      opacity: 1;
      transform: translate(0, 0) rotate(0deg) scale(1);
    }
    to {
      opacity: 0;
      transform: translate(34vw, 4vh) rotate(14deg) scale(0.58);
    }
  }

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-48px) rotate(-6deg);
    }
    to {
      opacity: 1;
      transform: translateX(0) rotate(-3.5deg);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(48px) rotate(6deg);
    }
    to {
      opacity: 1;
      transform: translateX(0) rotate(3.5deg);
    }
  }

  @keyframes zoomTitle {
    from {
      opacity: 0;
      transform: scale(0.92);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes floatLeft {
    0%, 100% {
      transform: translateY(0) rotate(-3.5deg);
    }
    50% {
      transform: translateY(-8px) rotate(-2.5deg);
    }
  }

  @keyframes floatRight {
    0%, 100% {
      transform: translateY(0) rotate(3.5deg);
    }
    50% {
      transform: translateY(-8px) rotate(2.5deg);
    }
  }

  @keyframes pulseGlow {
    from {
      opacity: 0.28;
      transform: scale(0.95);
    }
    to {
      opacity: 0.44;
      transform: scale(1.06);
    }
  }

  @media (max-width: 1024px) {
    .stage {
      grid-template-columns: 1fr;
      gap: 24px;
    }

    .center-title {
      order: -1;
    }

    .card--left,
    .card--right {
      transform: none;
      animation: zoomTitle 0.7s ease both;
    }

    .card__text--right {
      text-align: left;
    }
  }
`;

function playCardSound(opening: boolean) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = "sine";
    osc.frequency.setValueAtTime(opening ? 220 : 460, now);
    osc.frequency.exponentialRampToValueAtTime(opening ? 480 : 190, now + 0.16);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
    osc.onended = () => ctx.close();
  } catch {
    // браузер может заблокировать звук до первого клика
  }
}

export default function App() {
  const [view, setView] = useState<View>(() => {
    if (window.location.hash === "#about") return "about";
    if (window.location.hash === "#history") return "history";
    return "home";
  });
  const [closing, setClosing] = useState(false);
  const [copied, setCopied] = useState(false);

  const openView = (next: "about" | "history") => {
    setClosing(false);
    setView(next);
    window.location.hash = `#${next}`;
    playCardSound(true);
  };

  const closeView = () => {
    if (view === "home" || closing) return;
    setClosing(true);
    playCardSound(false);
    window.setTimeout(() => {
      setView("home");
      setClosing(false);
      window.location.hash = "";
    }, 240);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeView();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
    } catch {
      const input = document.createElement("input");
      input.value = SERVER_IP;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <style>{styles}</style>
      <main className="hero">
        <div className="hero__glow hero__glow--left" />
        <div className="hero__glow hero__glow--right" />

        <header className="topbar">
          <button
            type="button"
            className="topbar__link"
            onClick={() => openView("about")}
          >
            Об сервере
          </button>
          <button
            type="button"
            className="topbar__link"
            onClick={() => openView("history")}
          >
            История
          </button>
          <a
            className="topbar__link"
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
          >
            Discord
          </a>
          <a
            className="topbar__link"
            href={DISCORD_FORUM_URL}
            target="_blank"
            rel="noreferrer"
          >
            Discord (форум)
          </a>
        </header>

        <section className="stage">
          <article className="card card--left" onClick={() => openView("about")}>
            <p className="card__text">{ABOUT_TEXT}</p>
            <div className="ip-row" onClick={(e) => e.stopPropagation()}>
              <code className="ip-badge">{SERVER_IP}</code>
              <button
                type="button"
                className="btn-pill"
                onClick={handleCopyIp}
              >
                {copied ? "Скопировано!" : "Копировать"}
              </button>
            </div>
          </article>

          <div className="center-title">
            <h1 className="center-title__main">REZI SMP</h1>
            <p className="center-title__sub">MINECRAFT SERVER</p>
          </div>

          <article className="card card--right" onClick={() => openView("history")}>
            <p className="card__text card__text--right">{HISTORY_TEXT}</p>
          </article>
        </section>

        {view !== "home" && (
          <div
            className={`modal-backdrop ${closing ? "is-closing" : ""}`}
            onClick={closeView}
          >
            <section
              className={`detail-card detail-card--${view} ${closing ? "is-closing" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="btn-pill" onClick={closeView}>
                ← Назад
              </button>
              <h2 className="detail-card__title">
                {view === "about" ? "Об сервере" : "История"}
              </h2>
              <p className="detail-card__text">
                {view === "about" ? ABOUT_TEXT : HISTORY_TEXT}
              </p>
            </section>
          </div>
        )}
      </main>
    </>
  );
}
