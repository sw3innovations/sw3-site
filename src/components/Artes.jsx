// Os desenhos dos casos, em traço e nas cores do tema. `r` são os rótulos (src/content.js), na ordem em que aparecem.

function PainelDeVendas({ r }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="28" y="26" width="104" height="58" rx="8"/>
      <rect x="148" y="26" width="104" height="58" rx="8"/>
      <rect x="268" y="26" width="104" height="58" rx="8" fill="currentColor"/>
      <text x="40" y="48">{r[0]}</text>
      <text className="t" x="40" y="72">{r[1]}</text>
      <text x="160" y="48">{r[2]}</text>
      <text className="t" x="160" y="72">{r[3]}</text>
      <text x="280" y="48" style={{ fill: "var(--soft)" }}>{r[4]}</text>
      <text className="t" x="280" y="72" style={{ fill: "var(--soft)" }}>{r[5]}</text>
      <path d="M28 222h344" strokeOpacity=".35"/>
      <rect x="40" y="168" width="26" height="54"/>
      <rect x="86" y="148" width="26" height="74"/>
      <rect x="132" y="158" width="26" height="64"/>
      <rect x="178" y="126" width="26" height="96"/>
      <rect x="224" y="138" width="26" height="84"/>
      <rect x="270" y="112" width="26" height="110" fill="currentColor"/>
      <rect x="316" y="132" width="26" height="90"/>
    </svg>
  );
}

function DesenhoTecnico({ r }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="96" y="58" width="176" height="150" rx="2"/>
      <path d="M112 74l40 40M112 96l22 22" strokeOpacity=".45"/>
      <path d="M96 40h176M96 34v12M272 34v12" />
      <text x="160" y="30">{r[0]}</text>
      <path d="M292 58v150M286 58h12M286 208h12"/>
      <text x="302" y="138">{r[1]}</text>
      <circle cx="104" cy="96" r="3"/>
      <circle cx="104" cy="170" r="3"/>
      <rect x="300" y="174" width="70" height="52" rx="6" strokeDasharray="3 3"/>
      <path d="M318 212l12-14 10 10 8-6 10 10" strokeOpacity=".6"/>
      <text x="306" y="190">{r[2]}</text>
      <rect x="28" y="170" width="52" height="26" rx="13" fill="currentColor"/>
      <text x="44" y="187" style={{ fill: "var(--soft)" }}>{r[3]}</text>
    </svg>
  );
}

function StatusDoPedido({ r }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M48 44v138" strokeOpacity=".35"/>
      <circle cx="48" cy="44" r="7" fill="currentColor"/>
      <circle cx="48" cy="90" r="7" fill="currentColor"/>
      <circle cx="48" cy="136" r="7" fill="currentColor"/>
      <circle cx="48" cy="182" r="7"/>
      <text className="t" x="68" y="48">{r[0]}</text>
      <text className="t" x="68" y="94">{r[1]}</text>
      <text className="t" x="68" y="140">{r[2]}</text>
      <text className="t" x="68" y="186" style={{ fill: "var(--muted)" }}>{r[3]}</text>
      <rect x="226" y="118" width="152" height="76" rx="14"/>
      <text x="240" y="140">{r[4]}</text>
      <text className="t" x="240" y="162">{r[5]}</text>
      <text className="t" x="240" y="180">{r[6]}</text>
      <rect x="226" y="58" width="96" height="40" rx="10" fill="currentColor"/>
      <text x="242" y="83" style={{ fill: "var(--soft)" }}>{r[7]}</text>
    </svg>
  );
}

function AgendaEConteudo({ r }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="28" y="28" width="200" height="194" rx="10"/>
      <path d="M28 60h200" strokeOpacity=".35"/>
      <text x="42" y="49">{r[0]}</text>
      <path d="M68 60v162M108 60v162M148 60v162M188 60v162M28 100h200M28 140h200M28 180h200" strokeOpacity=".18"/>
      <rect x="110" y="102" width="36" height="36" rx="5" fill="currentColor"/>
      <text x="115" y="124" style={{ fill: "var(--soft)" }}>{r[1]}</text>
      <rect x="246" y="28" width="126" height="84" rx="10"/>
      <path d="M299 58l16 12-16 12z" fill="currentColor"/>
      <text x="258" y="104">{r[2]}</text>
      <rect x="246" y="126" width="126" height="96" rx="10"/>
      <path d="M260 150h96M260 164h88M260 178h96M260 192h60" strokeOpacity=".45"/>
      <text x="258" y="212">{r[3]}</text>
    </svg>
  );
}

function LojaNoCelular({ r }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="40" y="16" width="128" height="226" rx="18"/>
      <path d="M88 28h32" strokeOpacity=".5"/>
      <rect x="54" y="44" width="46" height="46" rx="6"/>
      <rect x="108" y="44" width="46" height="46" rx="6"/>
      <rect x="54" y="98" width="46" height="46" rx="6"/>
      <rect x="108" y="98" width="46" height="46" rx="6" fill="currentColor"/>
      <path d="M54 156h100M54 168h70" strokeOpacity=".4"/>
      <rect x="54" y="186" width="100" height="30" rx="15" fill="currentColor"/>
      <text x="70" y="205" style={{ fill: "var(--soft)" }}>{r[0]}</text>
      <rect x="196" y="58" width="176" height="58" rx="14"/>
      <text x="210" y="80">{r[1]}</text>
      <text className="t" x="210" y="102">{r[2]}</text>
      <rect x="196" y="130" width="176" height="76" rx="14"/>
      <text x="210" y="152">{r[3]}</text>
      <path d="M210 170h60M210 184h120M210 196h90" strokeOpacity=".45"/>
      <circle cx="352" cy="152" r="6" fill="currentColor"/>
    </svg>
  );
}

function PerguntaDaCarteira({ r }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="28" y="24" width="344" height="44" rx="12"/>
      <text x="42" y="42">{r[0]}</text>
      <text className="t" x="42" y="59">{r[1]}</text>
      <path d="M28 92h344" strokeOpacity=".35"/>
      <text x="28" y="86">{r[2]}</text>
      <text x="236" y="86">{r[3]}</text>
      <text x="304" y="86">{r[4]}</text>
      <path d="M28 124h344M28 156h344M28 188h344" strokeOpacity=".15"/>
      <path d="M28 110h150M28 142h120M28 174h160M28 206h130" strokeOpacity=".5"/>
      <circle cx="242" cy="110" r="5" fill="currentColor"/>
      <circle cx="242" cy="142" r="5"/>
      <circle cx="242" cy="174" r="5" fill="currentColor"/>
      <circle cx="242" cy="206" r="5"/>
      <rect x="304" y="104" width="62" height="12" rx="3" fill="currentColor"/>
      <rect x="304" y="136" width="34" height="12" rx="3"/>
      <rect x="304" y="168" width="54" height="12" rx="3" fill="currentColor"/>
      <rect x="304" y="200" width="24" height="12" rx="3"/>
    </svg>
  );
}

export var ARTES = [PainelDeVendas, DesenhoTecnico, StatusDoPedido, AgendaEConteudo, LojaNoCelular, PerguntaDaCarteira];
