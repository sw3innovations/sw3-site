import SectionHead from "../components/SectionHead";
import { MarcaSw3 } from "../components/Marca";
import { EMAIL_CONTATO, EMPRESA, WHATSAPP_EXIBICAO } from "../content";

// Os links daqui são <a>, não <Link>: as políticas e os produtos são páginas estáticas, fora das rotas do React.
export default function Company({ t }) {
  return (
    <section id="empresa" className="sec">
      <div className="wrap">
        <SectionHead t={t} />
        <div className="company g12">
          <div className="co-left">
            <p className="lead">{t.lead}</p>
            <div className="pol-grid">
              {t.policies.map(function(p) {
                return <a className="pol" key={p.h} href={p.h}><span className="mono">{t.policy}</span><b>{p.t}</b><span className="d">{p.d}</span><span className="arrow">↗</span></a>;
              })}
            </div>
            <div className="more">
              <a className="btn btn-line" href="/politicas/">{t.allPolicies} <span className="arrow">↗</span></a>
              <a className="btn btn-line" href="/produtos/">{t.products} <span className="arrow">↗</span></a>
            </div>
          </div>
          <aside className="ficha inv" aria-label={t.card}>
            <div className="ficha-top"><MarcaSw3 /><span className="mono">{t.card}</span></div>
            <b className="razao">{EMPRESA.razao}</b>
            <span className="sub">{t.cardSub}</span>
            <div className="cnpj"><span className="mono">CNPJ</span><b>{EMPRESA.cnpj}</b></div>
            <dl>
              <div><dt className="mono">{t.address}</dt><dd>{EMPRESA.rua}<br />{EMPRESA.cidade}</dd></div>
              <div><dt className="mono">WhatsApp</dt><dd>{WHATSAPP_EXIBICAO}</dd></div>
              <div><dt className="mono">{t.email}</dt><dd>{EMAIL_CONTATO}</dd></div>
              <div><dt className="mono">Meta</dt><dd>{t.meta}</dd></div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
