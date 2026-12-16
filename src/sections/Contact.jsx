import { useState } from "react";
import { emailUrl, whatsappUrl } from "../content";

// Sem servidor: a mensagem vira um link do WhatsApp ou do e-mail, já preenchido. Nada passa pelo site.
export default function Contact({ t, whatsappText }) {
  var _m = useState("");
  var msg = _m[0];
  var setMsg = _m[1];
  var texto = msg.trim() ? whatsappText + "\n\n" + msg.trim() : whatsappText;

  return (
    <>
      <div className="contact-head g12">
        <span className="mono">{t.badge}</span>
        <h2>{t.title}</h2>
        <p>{t.subtitle}</p>
      </div>
      <div className="compose-row g12">
        <form className="compose" onSubmit={function(e) { e.preventDefault(); }}>
          <label className="mono" htmlFor="msg">{t.label}</label>
          <textarea id="msg" placeholder={t.placeholder} value={msg} onChange={function(e) { setMsg(e.target.value); }} />
          <div className="compose-foot">
            <span className="hint">{t.hint}</span>
            <div className="btns">
              <a className="btn btn-solid" href={whatsappUrl(texto)} target="_blank" rel="noopener noreferrer">{t.whatsapp} <span className="arrow">↗</span></a>
              <a className="btn btn-line" href={emailUrl(t.emailSubject, texto)}>{t.email}</a>
            </div>
          </div>
        </form>
        <div className="tips">
          <span className="mono">{t.tipsLabel}</span>
          {t.tips.map(function(d, i) {
            return <div className="tip" key={d.t}><span className="n">{i + 1}</span><b>{d.t}</b><span>{d.d}</span></div>;
          })}
        </div>
      </div>
    </>
  );
}
