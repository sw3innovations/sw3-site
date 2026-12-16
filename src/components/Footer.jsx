import Contact from "../sections/Contact";
import { NomeSw3 } from "./Marca";
import { EMPRESA, NAVVIER_URL } from "../content";

// Contato e rodapé na mesma faixa invertida. Produtos e políticas são páginas estáticas: <a>, nunca <Link>.
export default function Footer({ t }) {
  return (
    <footer id="contato" className="contact inv">
      <div className="wrap">
        <Contact t={t.contact} whatsappText={t.whatsappText} />
        <div className="foot g12">
          <div>
            <a href="#topo" className="brand" aria-label={t.ui.inicio}><NomeSw3 /></a>
            <p>{t.footer.tagline}</p>
          </div>
          <div>
            <h4 className="mono">{t.footer.site}</h4>
            <ul>{t.nav.map(function(n) { return <li key={n.h}><a href={n.h}>{n.l}</a></li>; })}</ul>
          </div>
          <div>
            <h4 className="mono">{t.footer.company}</h4>
            <ul>{t.footer.links.map(function(n) { return <li key={n.h}><a href={n.h}>{n.l}</a></li>; })}</ul>
          </div>
          <div>
            <h4 className="mono">{t.footer.product}</h4>
            <ul><li><a href={NAVVIER_URL} target="_blank" rel="noopener noreferrer">navvier.com</a></li></ul>
          </div>
        </div>
        <div className="legal">
          <span><b>{EMPRESA.razao}</b> · CNPJ {EMPRESA.cnpj}<br />{EMPRESA.rua}, {EMPRESA.cidade}, {t.footer.country}</span>
          <span>© 2026 {EMPRESA.razao}.</span>
        </div>
      </div>
      <div className="giant" aria-hidden="true">SW3</div>
    </footer>
  );
}
