import { NomeNavvier, SimboloNavvier } from "../components/Marca";
import { NAVVIER_URL } from "../content";

export default function Navvier({ t }) {
  return (
    <section id="navvier" className="sec inv">
      <div className="wrap">
        <div className="nv g12">
          <div className="nv-text">
            <span className="mono">{t.badge}</span>
            <h2 className="nv-word" aria-label="Navvier">
              <SimboloNavvier width={46} height={32} />
              <NomeNavvier width={230} height={29} />
            </h2>
            <h3>{t.title[0]}<br />{t.title[1]}</h3>
            <p className="lead">{t.lead}</p>
            <ul className="feats">
              {t.feats.map(function(f, i) { return <li key={f}><span className="mono">{"0" + (i + 1)}</span>{f}</li>; })}
            </ul>
            <div className="hero-btns">
              <a href={NAVVIER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">navvier.com <span className="arrow">↗</span></a>
              <a href="/produtos/" className="btn btn-line">{t.products}</a>
            </div>
            <p className="nv-note"><i />{t.note}</p>
          </div>
          <div className="win" aria-hidden="true">
            <div className="win-bar"><span className="dots"><i /><i /><i /></span><SimboloNavvier width={18} height={13} /><span className="mono">{t.mock.bar}</span></div>
            <div className="win-body">
              <div className="bub">{t.mock.ask}</div>
              <div className="chg">
                <div className="chg-head"><SimboloNavvier width={16} height={11} />{t.mock.name}<span className="tag">{t.mock.draft}</span></div>
                {t.mock.diff.map(function(d, i) { return <div className="diff" key={d}><i>{i === 2 ? "~" : "+"}</i>{d}</div>; })}
                <div className="chg-foot"><span>{t.mock.foot}</span><span><span className="mini">{t.mock.no}</span><span className="mini go">{t.mock.yes}</span></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
