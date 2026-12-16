import SectionHead from "../components/SectionHead";

export default function HowWeWork({ t }) {
  return (
    <section id="como-trabalhamos" className="sec inv">
      <div className="wrap">
        <SectionHead t={t} />
        <div className="steps">
          {t.steps.map(function(s, i) {
            return <div className="step" key={s.title}><span className="num">{"0" + (i + 1)}</span><h3>{s.title}</h3><p>{s.desc}</p></div>;
          })}
        </div>
        <div className="after g12">
          <div><span className="mono">{t.afterBadge}</span><h3>{t.afterTitle}</h3></div>
          <div className="after-list">
            {t.plans.map(function(p) {
              return <div key={p.name}><b>{p.name}</b><span>{p.desc}</span><span className="mono">{t.price}</span></div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
