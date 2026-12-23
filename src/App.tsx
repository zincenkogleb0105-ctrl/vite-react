import { useState } from 'react';

const SERVER_IP = 'ReziSMPend.aternos.me:52659';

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

  .rezi-page {
    position: fixed;
    inset: 0;
    overflow-y: auto;
    padding: 36px 28px 56px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
    background-color: #090e1a;
    background-image:
      radial-gradient(circle at 14% 16%, rgba(56, 114, 186, 0.36), transparent 44%),
      radial-gradient(circle at 86% 42%, rgba(168, 112, 42, 0.28), transparent 42%);
  }

  .rezi-hero {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    min-height: 290px;
    padding: 56px 28px;
    border-radius: 22px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    overflow: hidden;
    background:
      radial-gradient(circle at 16% 18%, rgba(71, 130, 204, 0.32), transparent 48%),
      radial-gradient(circle at 88% 86%, rgba(180, 118, 40, 0.28), transparent 45%),
      linear-gradient(135deg, #0b1324 0%, #090e1a 55%, #121012 100%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    animation: reziDrop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .rezi-hero-row {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: clamp(16px, 3vw, 34px);
  }

  .rezi-side-word {
    font-size: clamp(16px, 2vw, 24px);
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(241, 245, 249, 0.92);
    text-shadow: 0 0 18px rgba(255, 255, 255, 0.28);
  }

  .rezi-side-left {
    transform: rotate(-8deg) translateY(4px);
  }

  .rezi-side-right {
    transform: rotate(8deg) translateY(4px);
  }

  .rezi-hero-title {
    font-size: clamp(44px, 7.2vw, 88px);
    font-weight: 900;
    letter-spacing: 0.06em;
    line-height: 1;
    color: #ffffff;
    text-transform: uppercase;
    text-shadow:
      0 0 18px rgba(255, 255, 255, 0.75),
      0 0 42px rgba(186, 230, 253, 0.55);
    animation: reziGlow 3.6s ease-in-out infinite alternate;
  }

  .rezi-hero-sub {
    margin-top: 14px;
    font-size: clamp(12px, 1.3vw, 15px);
    font-weight: 600;
    letter-spacing: 0.44em;
    padding-left: 0.44em;
    text-transform: uppercase;
    color: rgba(203, 213, 225, 0.85);
  }

  .rezi-grid {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
    min-height: 300px;
  }

  .rezi-card {
    position: relative;
    padding: 32px;
    border-radius: 22px;
    background: rgba(13, 19, 34, 0.82);
    border: 1px solid rgba(148, 163, 184, 0.2);
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45);
    backdrop-filter: blur(14px);
    overflow: hidden;
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
  }

  .rezi-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #60a5fa, #f59e0b);
  }

  .rezi-card:hover {
    transform: translateY(-6px);
    border-color: rgba(147, 197, 253, 0.5);
    box-shadow: 0 24px 55px rgba(0, 0, 0, 0.55);
  }

  .rezi-left {
    text-align: left;
    animation: reziSlideLeft 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
  }

  .rezi-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: right;
    animation: reziSlideRight 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;
  }

  .rezi-label {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #93c5fd;
    margin-bottom: 14px;
  }

  .rezi-text {
    font-size: 19px;
    font-weight: 600;
    line-height: 1.65;
    color: #f1f5f9;
  }

  .rezi-ip-box {
    margin-top: 22px;
    padding: 14px 16px;
    border-radius: 14px;
    background: rgba(8, 12, 22, 0.88);
    border: 1px solid rgba(147, 197, 253, 0.32);
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
  }

  .rezi-ip-label {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #fcd34d;
  }

  .rezi-ip-value {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 15px;
    font-weight: 700;
    color: #f8fafc;
    user-select: all;
  }

  .rezi-copy-btn {
    padding: 8px 14px;
    border-radius: 10px;
    border: 1px solid rgba(147, 197, 253, 0.45);
    background: rgba(59, 130, 246, 0.22);
    color: #eff6ff;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease, border-color 0.2s ease;
  }

  .rezi-copy-btn:hover {
    background: rgba(59, 130, 246, 0.38);
    border-color: #93c5fd;
    transform: translateY(-1px);
  }

  .rezi-copy-btn:active {
    transform: translateY(0);
  }

  @keyframes reziDrop {
    from { opacity: 0; transform: translateY(-24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes reziSlideLeft {
    from { opacity: 0; transform: translateX(-34px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes reziSlideRight {
    from { opacity: 0; transform: translateX(34px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes reziGlow {
    from {
      text-shadow:
        0 0 14px rgba(255, 255, 255, 0.65),
        0 0 32px rgba(186, 230, 253, 0.4);
    }
    to {
      text-shadow:
        0 0 22px rgba(255, 255, 255, 0.9),
        0 0 52px rgba(186, 230, 253, 0.72);
    }
  }
`;

function App() {
  const [copied, setCopied] = useState(false);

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
      <div className="rezi-page">
        <header className="rezi-hero">
          <div className="rezi-hero-row">
            <span className="rezi-side-word rezi-side-left">ТВОЯ</span>
            <h1 className="rezi-hero-title">REZI SMP</h1>
            <span className="rezi-side-word rezi-side-right">ТЕКСТ</span>
          </div>
          <p className="rezi-hero-sub">MINECRAFT SERVER</p>
        </header>

        <main className="rezi-grid">
          <section className="rezi-card rezi-left">
            <p className="rezi-label">История</p>
            <p className="rezi-text">
              Все началось с меня - Cr3ngle_techtocks. Я написал Noizveshy -
              &quot;перейди по приколу на энкохост&quot; он ответил &quot;я
              доволен атерносом&quot; и задумался - &quot;хм а что если бы
              создать свой сервер?&quot; и он создал самый первый сервер: Rezi
              SMP - обычный город. Но его разрушили. Появилась 2 версия- новая.
              Потом старая версия была удалена по неизвестной причине... И
              появилась 3 версия: Игровой сервер Minecraft
              &quot;ReziSMP&quot;, в котором есть ранги, сеты и ресы
            </p>
          </section>

          <section className="rezi-card rezi-right">
            <p className="rezi-label">О сервере</p>
            <p className="rezi-text">
              Rezi SMP - Сервер сделанный тиктокером Noizveshy. Раньше был
              просто городом, а сейчас полноценный сервер.
            </p>

            <div className="rezi-ip-box">
              <span className="rezi-ip-label">IP сервера</span>
              <code className="rezi-ip-value">{SERVER_IP}</code>
              <button
                type="button"
                className="rezi-copy-btn"
                onClick={handleCopyIp}
              >
                {copied ? 'Скопировано!' : 'Копировать'}
              </button>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default App;
