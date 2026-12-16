import { whatsappUrl } from "../content";

export default function Hero({ t, whatsappText }) {
  return (
    <section id="topo" className="hero">
      <div className="wrap">
        <span className="mono">{t.eyebrow}</span>
        <h1>{t.title[0]}<span className="out">{t.title[1]}</span>{t.title[2]}</h1>
        <div className="hero-foot">
          <p>{t.subtitle[0]}<b>{t.subtitle[1]}</b>{t.subtitle[2]}</p>
          <div className="hero-btns">
            <a href={whatsappUrl(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.cta} <span className="arrow">↗</span></a>
            <a href="#navvier" className="btn btn-line">{t.secondary}</a>
          </div>
        </div>
      </div>
      {/* A lista vai duas vezes: a animação anda metade da faixa e recomeça sem emenda. */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {t.ticker.concat(t.ticker).map(function(w, i) { return <span key={i}>{w}</span>; })}
        </div>
      </div>
      <nav className="index" aria-label={t.indexLabel}>
        {t.index.map(function(n) {
          return (
            <a key={n.h} href={n.h}>
              <div className="row"><span className="mono">{n.k}</span><span className="arrow">↘</span></div>
              <div><b>{n.t}</b><small>{n.d}</small></div>
            </a>
          );
        })}
      </nav>
    </section>
  );
}
