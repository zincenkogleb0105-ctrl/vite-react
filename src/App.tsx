import { useState } from 'react';

const SERVER_IP = 'ReziSMPend.aternos.me:52659';

const DISCORD_LINKS = [
  { label: 'Основной Discord', url: 'https://discord.gg' },
  { label: 'Новости и тикеты', url: 'https://discord.gg' },
];

const styles = `
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    background: #090e1a;
    color: #f8fafc;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    overflow-x: hidden;
  }

  .rezi-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 58px;
    padding: 0 clamp(16px, 3vw, 36px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: rgba(5, 7, 12, 0.88);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(14px);
    z-index: 50;
  }

  .rezi-brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
    text-decoration: none;
    white-space: nowrap;
  }

  .rezi-brand-star {
    font-size: 16px;
    color: #cbd5e1;
  }

  .rezi-nav-links {
    display: flex;
    align-items: center;
    gap: clamp(12px, 2vw, 24px);
    list-style: none;
  }

  .rezi-nav-link {
    background: none;
    border: none;
    font: inherit;
    font-size: 13px;
    font-weight: 500;
    color: rgba(226, 232, 240, 0.85);
    text-decoration: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 6px 2px;
    transition: color 0.18s ease;
    white-space: nowrap;
  }

  .rezi-nav-link:hover {
    color: #ffffff;
  }

  .rezi-dropdown {
    position: relative;
  }

  .rezi-dropdown-menu {
    position: absolute;
    top: calc(100% + 10px);
    left: 50%;
    transform: translateX(-50%);
    min-width: 190px;
    padding: 6px;
    border-radius: 12px;
    background: rgba(10, 14, 24, 0.96);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .rezi-dropdown-item {
    padding: 9px 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #e2e8f0;
    text-decoration: none;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .rezi-dropdown-item:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }

  .rezi-nav-right {
    display: flex;
    align-items: center;
    gap: 14px;
    white-space: nowrap;
  }

  .rezi-hero {
    position: fixed;
    inset: 0;
    overflow-y: auto;
    padding: 86px clamp(20px, 4vw, 52px) 36px;
    display: grid;
    grid-template-columns: minmax(250px, 1fr) auto minmax(270px, 1fr);
    align-items: center;
    gap: clamp(20px, 3vw, 44px);
    background:
      radial-gradient(circle at 14% 18%, rgba(71, 130, 204, 0.36), transparent 46%),
      radial-gradient(circle at 88% 82%, rgba(180, 118, 40, 0.3), transparent 45%),
      linear-gradient(135deg, #0b1324 0%, #090e1a 52%, #141110 100%);
  }

  .rezi-side {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 22px 24px;
    border-radius: 18px;
    background: rgba(11, 18, 32, 0.56);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(12px);
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.38);
  }

  .rezi-side-left {
    align-items: flex-start;
    text-align: left;
    transform: rotate(-1.5deg);
    animation: reziSlideLeft 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .rezi-side-right {
    align-items: flex-end;
    text-align: right;
    transform: rotate(1.5deg);
    animation: reziSlideRight 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
  }

  .rezi-side-copy {
    font-size: clamp(14px, 1.15vw, 16px);
    font-weight: 600;
    line-height: 1.6;
    color: rgba(241, 245, 249, 0.94);
    text-shadow: 0 0 16px rgba(255, 255, 255, 0.14);
  }

  .rezi-ip-row {
    margin-top: 4px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .rezi-ip-code {
    padding: 6px 10px;
    border-radius: 9px;
    background: rgba(7, 11, 20, 0.85);
    border: 1px solid rgba(147, 197, 253, 0.35);
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 13px;
    font-weight: 700;
    color: #fcd34d;
    user-select: all;
  }

  .rezi-copy-btn {
    padding: 6px 12px;
    border-radius: 9px;
    border: 1px solid rgba(147, 197, 253, 0.45);
    background: rgba(59, 130, 246, 0.25);
    color: #eff6ff;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease;
  }

  .rezi-copy-btn:hover {
    background: rgba(59, 130, 246, 0.42);
    transform: translateY(-1px);
  }

  .rezi-center {
    text-align: center;
    animation: reziFade 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .rezi-hero-title {
    font-size: clamp(42px, 6vw, 84px);
    font-weight: 900;
    letter-spacing: 0.06em;
    line-height: 1;
    color: #ffffff;
    text-transform: uppercase;
    white-space: nowrap;
    text-shadow:
      0 0 18px rgba(255, 255, 255, 0.78),
      0 0 42px rgba(186, 230, 253, 0.56);
    animation: reziGlow 3.6s ease-in-out infinite alternate;
  }

  .rezi-hero-sub {
    margin-top: 14px;
    font-size: clamp(11px, 1.15vw, 14px);
    font-weight: 600;
    letter-spacing: 0.44em;
    padding-left: 0.44em;
    text-transform: uppercase;
    color: rgba(203, 213, 225, 0.86);
  }

  @media (max-width: 960px) {
    .rezi-nav-links {
      display: none;
    }

    .rezi-hero {
      grid-template-columns: 1fr;
      align-content: start;
    }

    .rezi-center {
      order: -1;
    }

    .rezi-side-left,
    .rezi-side-right {
      transform: none;
    }
  }

  @keyframes reziFade {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }

  @keyframes reziSlideLeft {
    from { opacity: 0; transform: translateX(-28px) rotate(-1.5deg); }
    to { opacity: 1; transform: translateX(0) rotate(-1.5deg); }
  }

  @keyframes reziSlideRight {
    from { opacity: 0; transform: translateX(28px) rotate(1.5deg); }
    to { opacity: 1; transform: translateX(0) rotate(1.5deg); }
  }

  @keyframes reziGlow {
    from {
      text-shadow:
        0 0 14px rgba(255, 255, 255, 0.65),
        0 0 32px rgba(186, 230, 253, 0.42);
    }
    to {
      text-shadow:
        0 0 22px rgba(255, 255, 255, 0.92),
        0 0 52px rgba(186, 230, 253, 0.74);
    }
  }
`;

function App() {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
    } catch {
      const input = document.createElement('textarea');
      input.value = SERVER_IP;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <style>{styles}</style>

      <nav className="rezi-nav">
        <a className="rezi-brand" href="#top">
          <span className="rezi-brand-star" aria-hidden="true">
            ✧
          </span>
          Rezi SMP
        </a>

        <ul className="rezi-nav-links">
          <li>
            <a className="rezi-nav-link" href="#about">
              О сервере
            </a>
          </li>
          <li>
            <a className="rezi-nav-link" href="#history">
              История
            </a>
          </li>
          <li className="rezi-dropdown">
            <button
              type="button"
              className="rezi-nav-link"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              Discord ⌄
            </button>
            {menuOpen && (
              <div className="rezi-dropdown-menu">
                {DISCORD_LINKS.map((item) => (
                  <a
                    key={item.label}
                    className="rezi-dropdown-item"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </li>
        </ul>

        <div className="rezi-nav-right">
          <a
            className="rezi-nav-link"
            href={DISCORD_LINKS[0].url}
            target="_blank"
            rel="noreferrer"
          >
            Вступить в Discord
          </a>
        </div>
      </nav>

      <main id="top" className="rezi-hero">
        <section id="about" className="rezi-side rezi-side-left">
          <p className="rezi-side-copy">
            Rezi SMP - Сервер сделанный тиктокером Noizveshy. Раньше был просто
            городом, а сейчас полноценный сервер.
          </p>
          <div className="rezi-ip-row">
            <code className="rezi-ip-code">{SERVER_IP}</code>
            <button
              type="button"
              className="rezi-copy-btn"
              onClick={handleCopyIp}
            >
              {copied ? 'Скопировано!' : 'Копировать'}
            </button>
          </div>
        </section>

        <div className="rezi-center">
          <h1 className="rezi-hero-title">REZI SMP</h1>
          <p className="rezi-hero-sub">MINECRAFT SERVER</p>
        </div>

        <section id="history" className="rezi-side rezi-side-right">
          <p className="rezi-side-copy">
            Все началось с меня - Cr3ngle_techtocks. Я написал Noizveshy -
            &quot;перейди по приколу на энкохост&quot; он ответил &quot;я
            доволен атерносом&quot; и задумался - &quot;хм а что если бы создать
            свой сервер?&quot; и он создал самый первый сервер: Rezi SMP -
            обычный город. Но его разрушили. Появилась 2 версия- новая. Потом
            старая версия была удалена по неизвестной причине... И появилась 3
            версия: Игровой сервер Minecraft &quot;ReziSMP&quot;, в котором есть
            ранги, сеты и ресы
          </p>
        </section>
      </main>
    </>
  );
}

export default App;
