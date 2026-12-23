import './App.css';

function App() {
  return (
    <div className="page">
      <div className="glow glow-green" aria-hidden="true" />
      <div className="glow glow-cyan" aria-hidden="true" />

      <header className="header">
        <span className="badge">Minecraft Server</span>
        <h1>Rezi SMP - Сервер по майнкрафту, созданный Noizveshy.</h1>
      </header>

      <main className="content">
        <section className="card left">
          <div className="card-line" aria-hidden="true" />
          <p className="card-text">история</p>
        </section>

        <section className="card right">
          <div className="card-line" aria-hidden="true" />
          <p className="card-text">Твой текст</p>
        </section>
      </main>
    </div>
  );
}

export default App;
