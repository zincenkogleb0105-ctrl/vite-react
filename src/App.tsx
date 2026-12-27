import { useCallback, useEffect, useRef, useState } from "react";

const SERVER_IP = "ReziSMPend.aternos.me:52659";
const DISCORD_URL = "https://discord.gg/thAJmVxQP";
const DISCORD_FORUM_URL = "https://discord.gg/Qgady2FKb";
const PROFILE_LINKS = [
  {
    id: "noizveshy",
    label: "Тикток Аккаунт",
    handle: "@noizveshy",
    url: "https://www.tiktok.com/@noizveshy",
  },
  {
    id: "blood_moon499",
    label: "Тикток Аккаунт",
    handle: "@blood_moon499",
    url: "https://www.tiktok.com/@blood_moon499?_r=1&_t=ZS-9CaBuKBUFTI",
  },
];

const PREVIEW_IMAGE_URL =
  "https://raw.githubusercontent.com/zincenkogleb0105-ctrl/vite-react/main/image.png";
const PHOTO_1_URL =
  "https://raw.githubusercontent.com/zincenkogleb0105-ctrl/vite-react/main/Photo1.jpe";
const PHOTO_2_URL =
  "https://raw.githubusercontent.com/zincenkogleb0105-ctrl/vite-react/main/photo2.jpe";
const PHOTO_3_URL =
  "https://raw.githubusercontent.com/zincenkogleb0105-ctrl/vite-react/main/photo3.jpe";

const ABOUT_IMAGE_URL = PREVIEW_IMAGE_URL;
const HISTORY_IMAGE_URL = PHOTO_1_URL;

const GALLERY_IMAGES = [
  { src: PREVIEW_IMAGE_URL, alt: "Rezi SMP" },
  { src: PHOTO_1_URL, alt: "Rezi SMP — фото 1" },
  { src: PHOTO_2_URL, alt: "Rezi SMP — фото 2" },
  { src: PHOTO_3_URL, alt: "Rezi SMP — фото 3" },
];

const ABOUT_TEXT =
  "Rezi SMP - Сервер сделанный тиктокером Noizveshy. Раньше был просто городом, а сейчас полноценный сервер.";

const HISTORY_TEXT =
  'Все началось с меня - Cr3ngle_techtocks. Я написал Noizveshy - "перейди по приколу на энкохост" он ответил "я доволен атерносом" и задумался - "хм а что если бы создать свой сервер?" и он создал самый первый сервер: Rezi SMP - обычный город. Но его разрушили. Появилась 2 версия- новая. Потом старая версия была удалена по неизвестной причине... И появилась 3 версия: Игровой сервер Minecraft "ReziSMP", в котором есть ранги, сеты и ресы';

type View = "home" | "about" | "history" | "gallery" | "profiles";

const styles = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html,
  body {
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: "Inter", "Segoe UI", system-ui, sans-serif;
    background: #07111e;
    color: #f4f7fb;
  }

  button,
  a {
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  .hero {
    position: relative;
    min-height: 100vh;
    min-height: 100dvh;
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
    animation: pulseGlow 14s ease-in-out infinite alternate;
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
    animation-delay: 4s;
  }

  .topbar {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    max-width: calc(100vw - 24px);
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
    transition: background 0.5s ease, color 0.5s ease;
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
    transition: transform 0.7s ease, border-color 0.7s ease, box-shadow 0.7s ease;
  }

  .card--left {
    transform: rotate(-3.5deg);
    animation: slideInLeft 1.7s cubic-bezier(0.22, 1, 0.36, 1) both,
      floatLeft 12s ease-in-out 1.8s infinite;
  }

  .card--right {
    transform: rotate(3.5deg);
    animation: slideInRight 1.7s cubic-bezier(0.22, 1, 0.36, 1) both,
      floatRight 13s ease-in-out 2.2s infinite;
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
    max-width: 100%;
    overflow-wrap: anywhere;
    word-break: break-word;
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
    transition: transform 0.4s ease, background 0.5s ease;
  }

  .btn-pill:hover {
    background: rgba(245, 190, 96, 0.28);
    transform: translateY(-1px);
  }

  .center-title {
    text-align: center;
    animation: zoomTitle 1.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .center-title__main {
    font-size: clamp(32px, 5.6vw, 76px);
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
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    background: rgba(4, 9, 18, 0.62);
    backdrop-filter: blur(8px);
    animation: backdropIn 0.48s ease both;
  }

  .modal-backdrop.is-closing {
    animation: backdropOut 0.48s ease both;
  }

  .detail-card {
    position: relative;
    z-index: 2;
    max-width: 720px;
    width: 100%;
    max-height: 90vh;
    max-height: 90dvh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    background: rgba(17, 25, 38, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 22px;
    padding: 32px;
    backdrop-filter: blur(14px);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
  }

  .detail-card__header {
    display: flex;
    align-items: center;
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

  .detail-card__image {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 20px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.14);
  }

  .profile-row {
    margin-top: 20px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 16px 18px;
    border-radius: 14px;
    background: rgba(10, 16, 26, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.12);
  }

  .profile-row__info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .profile-row__label {
    font-size: 13px;
    font-weight: 600;
    color: rgba(235, 242, 252, 0.72);
  }

  .profile-row__link {
    font-size: 15px;
    font-weight: 700;
    color: #f5be60;
    text-decoration: none;
    word-break: break-all;
  }

  .profile-row__link:hover {
    text-decoration: underline;
  }

  .profile-row__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .detail-card--about {
    animation: flyFromLeft 0.56s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .detail-card--about.is-closing {
    animation: flyToLeft 0.48s cubic-bezier(0.4, 0, 1, 1) both;
  }

  .detail-card--history {
    animation: flyFromRight 0.56s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .detail-card--history.is-closing {
    animation: flyToRight 0.48s cubic-bezier(0.4, 0, 1, 1) both;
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

  @keyframes mobileModalIn {
    from {
      opacity: 0;
      transform: translateY(24px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes mobileModalOut {
    from {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    to {
      opacity: 0;
      transform: translateY(20px) scale(0.96);
    }
  }

  @media (max-width: 1024px) {
    .hero {
      padding: 108px 24px 40px;
    }

    .stage {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .center-title {
      order: -1;
    }

    .card--left,
    .card--right {
      transform: none;
      animation: zoomTitle 0.9s ease both;
    }

    .card__text--right {
      text-align: left;
    }
  }

  @media (max-width: 768px) {
    .hero {
      justify-content: flex-start;
      gap: 20px;
      padding:
        max(16px, env(safe-area-inset-top))
        max(14px, env(safe-area-inset-right))
        max(36px, env(safe-area-inset-bottom))
        max(14px, env(safe-area-inset-left));
    }

    .hero__glow {
      width: 240px;
      height: 240px;
      filter: blur(80px);
      opacity: 0.28;
    }

    .topbar {
      position: relative;
      top: auto;
      left: auto;
      transform: none;
      width: 100%;
      max-width: 100%;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      padding: 0;
      border: none;
      border-radius: 0;
      background: transparent;
      backdrop-filter: none;
    }

    .topbar__link {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 46px;
      padding: 10px 12px;
      font-size: 14px;
      line-height: 1.25;
      text-align: center;
      white-space: normal;
      border-radius: 14px;
      background: rgba(17, 25, 38, 0.86);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
      transition: transform 0.18s ease, background 0.2s ease, border-color 0.2s ease;
    }

    .topbar__link:hover {
      background: rgba(255, 255, 255, 0.12);
    }

    .topbar__link:active {
      transform: scale(0.97);
      background: rgba(245, 190, 96, 0.2);
      border-color: rgba(245, 190, 96, 0.45);
    }

    .stage {
      gap: 16px;
      margin: 0;
    }

    .center-title {
      padding: 4px 4px 2px;
    }

    .center-title__main {
      font-size: clamp(32px, 11.5vw, 52px);
      letter-spacing: 0.03em;
      line-height: 1.05;
      white-space: normal;
    }

    .center-title__sub {
      margin-top: 6px;
      font-size: 12px;
      letter-spacing: 0.22em;
    }

    .card {
      padding: 18px 16px;
      border-radius: 16px;
    }

    .card__text {
      font-size: 15px;
      line-height: 1.55;
    }

    .ip-row {
      margin-top: 16px;
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }

    .ip-badge {
      text-align: center;
      padding: 11px 14px;
      font-size: 13px;
      border-radius: 12px;
    }

    .btn-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding: 10px 16px;
      font-size: 14px;
      border-radius: 12px;
    }

    .btn-pill:active {
      transform: scale(0.98);
    }

    .ip-row .btn-pill {
      width: 100%;
    }

    .modal-backdrop {
      align-items: flex-start;
      padding:
        max(12px, env(safe-area-inset-top))
        max(12px, env(safe-area-inset-right))
        max(12px, env(safe-area-inset-bottom))
        max(12px, env(safe-area-inset-left));
    }

    .detail-card {
      max-height: calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom));
      padding: 16px;
      border-radius: 18px;
    }

    .detail-card__header {
      position: sticky;
      top: -16px;
      z-index: 3;
      margin: -16px -16px 0;
      padding: 14px 16px 12px;
      background: rgba(17, 25, 38, 0.94);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(12px);
    }

    .detail-card__title {
      margin-top: 14px;
      font-size: 22px;
    }

    .detail-card__text {
      margin-top: 10px;
      font-size: 15px;
      line-height: 1.6;
    }

    .detail-card__image {
      margin-top: 14px;
      border-radius: 12px;
    }

    .profile-row {
      flex-direction: column;
      align-items: stretch;
      padding: 14px;
      gap: 14px;
    }

    .profile-row__actions {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .profile-row__actions .btn-pill {
      width: 100%;
    }

    .detail-card--about,
    .detail-card--history {
      animation: mobileModalIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .detail-card--about.is-closing,
    .detail-card--history.is-closing {
      animation: mobileModalOut 0.48s ease-in both;
    }
  }

  @media (max-width: 350px) {
    .topbar {
      grid-template-columns: 1fr;
    }
  }
`;

function getViewFromHash(): View {
  if (window.location.hash === "#about") return "about";
  if (window.location.hash === "#history") return "history";
  if (window.location.hash === "#gallery") return "gallery";
  if (window.location.hash === "#profiles") return "profiles";
  return "home";
}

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
    osc.frequency.exponentialRampToValueAtTime(opening ? 480 : 190, now + 0.32);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
    osc.onended = () => ctx.close();
  } catch {
    // браузер может заблокировать звук до первого клика
  }
}

export default function App() {
  const [view, setView] = useState<View>(getViewFromHash);
  const [closing, setClosing] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const openView = useCallback((next: Exclude<View, "home">) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setClosing(false);
    setView(next);
    window.location.hash = `#${next}`;
    playCardSound(true);
  }, []);

  const closeView = useCallback(() => {
    if (view === "home" || closing) return;
    setClosing(true);
    playCardSound(false);
    closeTimerRef.current = window.setTimeout(() => {
      setView("home");
      setClosing(false);
      closeTimerRef.current = null;
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
    }, 480);
  }, [view, closing]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeView();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeView]);

  useEffect(() => {
    const onHashChange = () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setClosing(false);
      setView(getViewFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement("input");
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedKey(key);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      copyTimerRef.current = null;
    }, 1800);
  };

  useEffect(() => {
    if (view === "home") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [view]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const modalAnimClass =
    view === "about" ? "detail-card--about" : "detail-card--history";

  const modalTitle =
    view === "about"
      ? "О сервере"
      : view === "history"
        ? "История"
        : view === "profiles"
          ? "Профили"
          : "Галерея";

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
            О сервере
          </button>
          <button
            type="button"
            className="topbar__link"
            onClick={() => openView("history")}
          >
            История
          </button>
          <button
            type="button"
            className="topbar__link"
            onClick={() => openView("gallery")}
          >
            Галерея
          </button>
          <button
            type="button"
            className="topbar__link"
            onClick={() => openView("profiles")}
          >
            Профили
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
                onClick={() => copyText(SERVER_IP, "ip")}
              >
                {copiedKey === "ip" ? "Скопировано!" : "Копировать"}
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
              className={`detail-card ${modalAnimClass} ${closing ? "is-closing" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="detail-card__header">
                <button type="button" className="btn-pill" onClick={closeView}>
                  ← Назад
                </button>
              </div>
              <h2 className="detail-card__title">{modalTitle}</h2>

              {view === "about" && (
                <>
                  <p className="detail-card__text">{ABOUT_TEXT}</p>
                  <img
                    className="detail-card__image"
                    src={ABOUT_IMAGE_URL}
                    alt="Rezi SMP — о сервере"
                  />
                </>
              )}

              {view === "history" && (
                <>
                  <p className="detail-card__text">{HISTORY_TEXT}</p>
                  <img
                    className="detail-card__image"
                    src={HISTORY_IMAGE_URL}
                    alt="Rezi SMP — история"
                  />
                </>
              )}

              {view === "gallery" &&
                GALLERY_IMAGES.map((img) => (
                  <img
                    key={img.src}
                    className="detail-card__image"
                    src={img.src}
                    alt={img.alt}
                  />
                ))}

              {view === "profiles" &&
                PROFILE_LINKS.map((profile) => {
                  const handleKey = `${profile.id}-handle`;
                  const urlKey = `${profile.id}-url`;
                  return (
                    <div key={profile.id} className="profile-row">
                      <div className="profile-row__info">
                        <span className="profile-row__label">
                          {profile.label}
                        </span>
                        <a
                          className="profile-row__link"
                          href={profile.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {profile.url}
                        </a>
                      </div>
                      <div className="profile-row__actions">
                        <button
                          type="button"
                          className="btn-pill"
                          onClick={() => copyText(profile.handle, handleKey)}
                        >
                          {copiedKey === handleKey
                            ? "Скопировано!"
                            : "Копировать ник"}
                        </button>
                        <button
                          type="button"
                          className="btn-pill"
                          onClick={() => copyText(profile.url, urlKey)}
                        >
                          {copiedKey === urlKey
                            ? "Скопировано!"
                            : "Копировать ссылку"}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </section>
          </div>
        )}
      </main>
    </>
  );
}
