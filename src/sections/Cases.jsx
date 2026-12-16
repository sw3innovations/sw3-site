import SectionHead from "../components/SectionHead";
import { ARTES } from "../components/Artes";

export default function Cases({ t }) {
  return (
    <section id="casos" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead t={t} />
        <div className="cases g12">
          {t.items.map(function(c, i) {
            var Arte = ARTES[i];
            return (
              <article className="case" key={c.title}>
                <div className="case-art" aria-hidden="true"><Arte r={c.art} /></div>
                <div className="case-body">
                  <div className="case-meta"><span className="mono">{c.sector}</span><span className="mono">{"0" + (i + 1)}</span></div>
                  <h3>{c.title}</h3>
                  <p className="tagline">{c.tagline}</p>
                  <p className="txt">{c.desc}</p>
                  <div className="chips">{c.stack.map(function(s) { return <span key={s}>{s}</span>; })}</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
