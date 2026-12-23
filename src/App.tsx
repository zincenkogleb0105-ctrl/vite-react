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
    background: #070b09;
    color: #f0fdf4;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    overflow-x: hidden;
  }

  .rezi-page {
    position: fixed;
    inset: 0;
    overflow-y: auto;
    padding: 40px 32px 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
    background-color: #070b09;
    background-image:
      radial-gradient(circle at 18% 12%, rgba(34, 197, 94, 0.24), transparent 42%),
      radial-gradient(circle at 82% 88%, rgba(20, 184, 166, 0.22), transparent 44%),
      linear-gradient(rgba(74, 222, 128, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(74, 222, 128, 0.06) 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 44px 44px, 44px 44px;
  }

  .rezi-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(90px);
    pointer-events: none;
    z-index: 0;
    animation: reziFloat 9s ease-in-out infinite alternate;
  }

  .rezi-orb-1 {
    width: 380px;
    height: 380px;
    top: -100px;
    left: -80px;
    background: rgba(34, 197, 94, 0.35);
  }

  .rezi-orb-2 {
    width: 360px;
    height: 360px;
    bottom: -100px;
    right: -80px;
    background: rgba(16, 185, 129, 0.3);
    animation-delay: -4.5s;
  }

  .rezi-header {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1200px;
    padding: 34px 32px;
    border-radius: 22px;
    text-align: center;
    background: linear-gradient(145deg, rgba(16, 28, 22, 0.9), rgba(10, 17, 14, 0.85));
    border: 1px solid rgba(74, 222, 128, 0.35);
    box-shadow:
      0 20px 50px rgba(0, 0, 0, 0.55),
      inset 0 1px 0 rgba(134, 239, 172, 0.2);
    backdrop-filter: blur(14px);
    animation: reziDrop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .rezi-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 14px;
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #86efac;
    background: rgba(34, 197, 94, 0.16);
    border: 1px solid rgba(74, 222, 128, 0.4);
  }

  .rezi-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 10px #4ade80;
    animation: reziPulse 1.8s ease-in-out infinite;
  }

  .rezi-title {
    font-size: clamp(22px, 2.8vw, 34px);
    font-weight: 800;
    line-height: 1.3;
    background: linear-gradient(90deg, #ffffff, #4ade80, #5eead4, #ffffff);
    background-size: 240% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: reziShine 5.5s linear infinite;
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
    min-height: 320px;
  }

  .rezi-card {
    position: relative;
    padding: 32px;
    border-radius: 22px;
    background: linear-gradient(160deg, rgba(15, 25, 20, 0.88), rgba(9, 15, 12, 0.84));
    border: 1px solid rgba(74, 222, 128, 0.22);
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
    height: 4px;
    background: linear-gradient(90deg, #22c55e, #2dd4bf);
  }

  .rezi-card:hover {
    transform: translateY(-6px);
    border-color: rgba(74, 222, 128, 0.65);
    box-shadow:
      0 24px 55px rgba(0, 0, 0, 0.55),
      0 0 28px rgba(34, 197, 94, 0.2);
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
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #4ade80;
    margin-bottom: 14px;
  }

  .rezi-text {
    font-size: 19px;
    font-weight: 600;
    line-height: 1.65;
    color: #ecfdf5;
  }

  .rezi-ip-box {
    margin-top: 22px;
    padding: 14px 16px;
    border-radius: 14px;
    background: rgba(7, 13, 10, 0.85);
    border: 1px solid rgba(74, 222, 128, 0.35);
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
    color: #86efac;
  }

  .rezi-ip-value {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 15px;
    font-weight: 700;
    color: #ecfdf5;
    user-select: all;
  }

  .rezi-copy-btn {
    padding: 8px 14px;
    border-radius: 10px;
    border: 1px solid rgba(74, 222, 128, 0.5);
    background: rgba(34, 197, 94, 0.2);
    color: #dcfce7;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease, border-color 0.2s ease;
  }

  .rezi-copy-btn:hover {
    background: rgba(34, 197, 94, 0.35);
    border-color: #4ade80;
    transform: translateY(-1px);
  }

  .rezi-copy-btn:active {
    transform: translateY(0);
  }

  @keyframes reziDrop {
    from { opacity: 0; transform: translateY(-26px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes reziSlideLeft {
    from { opacity: 0; transform: translateX(-36px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes reziSlideRight {
    from { opacity: 0; transform: translateX(36px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes reziFloat {
    from { transform: translate(0, 0) scale(1); }
    to { transform: translate(40px, 30px) scale(1.15); }
  }

  @keyframes reziShine {
    to { background-position: 240% center; }
  }

  @keyframes reziPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.4); opacity: 0.55; }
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
        <div className="rezi-orb rezi-orb-1" aria-hidden="true" />
        <div className="rezi-orb rezi-orb-2" aria-hidden="true" />

        <header className="rezi-header">
          <div className="rezi-badge">
            <span className="rezi-dot" aria-hidden="true" />
            Minecraft Server
          </div>
          <h1 className="rezi-title">
            Rezi SMP - Сервер по майнкрафту, созданный Noizveshy.
          </h1>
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
