import { useState } from "react";
import { Link } from "react-router-dom";
import { NomeSw3 } from "./Marca";
import { whatsappUrl } from "../content";

// O tema inicial é escolhido em index.html, antes da pintura; aqui só a troca pelo botão.
function trocarTema() {
  var root = document.documentElement;
  var tema = root.getAttribute("data-tema") === "dark" ? "light" : "dark";
  root.setAttribute("data-tema", tema);
  try { localStorage.setItem("sw3-tema", tema); } catch (e) { /* navegador sem armazenamento: vale só nesta página */ }
}

export default function Navbar({ t }) {
  var _m = useState(false);
  var aberto = _m[0];
  var setAberto = _m[1];

  return (
    <header className="top">
      <div className="wrap">
        <a href="#topo" className="brand" aria-label={t.ui.inicio}><NomeSw3 /></a>
        <nav className={aberto ? "nav open" : "nav"} id="menu" aria-label={t.ui.menu}>
          {t.nav.map(function(n) {
            return <a key={n.h} href={n.h} onClick={function() { setAberto(false); }}>{n.l}</a>;
          })}
        </nav>
        <div className="actions">
          <button type="button" className="icon-btn tema" aria-label={t.ui.tema} title={t.ui.tema} onClick={trocarTema}>
            <svg className="lua" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
            <svg className="sol" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <Link to={t.langSwitch.href} className="lang" aria-label={t.langSwitch.aria}>{t.langSwitch.label}</Link>
          <a href={whatsappUrl(t.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{t.ui.falar}</a>
          <button type="button" className="icon-btn menu-btn" aria-expanded={aberto} aria-controls="menu" aria-label={t.ui.abrirMenu} onClick={function() { setAberto(!aberto); }}>
            <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M3 6h12M3 12h12" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
