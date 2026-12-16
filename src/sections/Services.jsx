import SectionHead from "../components/SectionHead";

export default function Services({ t }) {
  return (
    <section id="sob-medida" className="sec">
      <div className="wrap">
        <SectionHead t={t} />
        <div className="cols3 g12">
          {t.items.map(function(item, i) {
            return (
              <article className="svc" key={item.title}>
                <span className="mono">{"2." + (i + 1)}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <ul>{item.points.map(function(p) { return <li key={p}>{p}</li>; })}</ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
