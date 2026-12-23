import { useState } from "react";
import "./App.css";

const SERVER_IP = "ReziSMPend.aternos.me:52659";
const DISCORD_URL = "https://discord.gg/thAJmVxQP";
const DISCORD_FORUM_URL = "https://discord.gg/Qgady2FKb";

const ABOUT_TEXT =
  "Rezi SMP - Сервер сделанный тиктокером Noizveshy. Раньше был просто городом, а сейчас полноценный сервер.";

const HISTORY_TEXT =
  'Все началось с меня - Cr3ngle_techtocks. Я написал Noizveshy - "перейди по приколу на энкохост" он ответил "я доволен атерносом" и задумался - "хм а что если бы создать свой сервер?" и он создал самый первый сервер: Rezi SMP - обычный город. Но его разрушили. Появилась 2 версия- новая. Потом старая версия была удалена по неизвестной причине... И появилась 3 версия: Игровой сервер Minecraft "ReziSMP", в котором есть ранги, сеты и ресы';

type View = "home" | "about" | "history";

export default function App() {
  const [view, setView] = useState<View>(() => {
    if (window.location.hash === "#about") return "about";
    if (window.location.hash === "#history") return "history";
    return "home";
  });
  const [copied, setCopied] = useState(false);

  const openView = (next: View) => {
    setView(next);
    window.location.hash = next === "home" ? "" : `#${next}`;
  };

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const input = document.createElement("input");
      input.value = SERVER_IP;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  if (view === "about" || view === "history") {
    return (
      <main className="hero hero--page">
        <div className="hero__glow hero__glow--left" />
        <div className="hero__glow hero__glow--right" />
        <section className="detail-card">
          <button
            type="button"
            className="btn-pill"
            onClick={() => openView("home")}
          >
            ← Назад
          </button>
          <h2 className="detail-card__title">
            {view === "about" ? "Об сервере" : "История"}
          </h2>
          <p className="detail-card__text">
            {view === "about" ? ABOUT_TEXT : HISTORY_TEXT}
          </p>
        </section>
      </main>
    );
  }

  return (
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
        <article className="card card--left">
          <p className="card__text">{ABOUT_TEXT}</p>
          <div className="ip-row">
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

        <article className="card card--right">
          <p className="card__text card__text--right">{HISTORY_TEXT}</p>
        </article>
      </section>
    </main>
  );
}
