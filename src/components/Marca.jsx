// A marca da SW3 em preto; o CSS a inverte no modo escuro e nas faixas invertidas (`--logo`).
export function MarcaSw3() {
  return <img className="logo-img" src="/sw3_marca.png" alt="" width="120" height="91" />;
}

export function NomeSw3() {
  return <><MarcaSw3 /><b>SW3</b><span>Innovations</span></>;
}

// A marca do Navvier, a mesma de navvier.com.
export function SimboloNavvier({ width, height }) {
  return (
    <svg width={width} height={height} viewBox="0 0 112 78" aria-hidden="true">
      <path fill="currentColor" d="M56 4L110 56L96 72L76 54L56 74L36 54L16 72L2 56Z" />
    </svg>
  );
}

export function NomeNavvier({ width, height }) {
  return (
    <svg width={width} height={height} viewBox="0 0 475 60" aria-hidden="true">
      <path fill="currentColor" d="M0 0h10v60h-10ZM50 0h10v60h-10ZM0 0h13.5L60 60h-13.5ZM76 60L87.5 60L108 21.5625L128.5 60L140 60L108 0ZM146 0L157.5 0L178 38.4375L198.5 0L210 0L178 60ZM224 0L235.5 0L256 38.4375L276.5 0L288 0L256 60ZM310 0h10v60h-10ZM346 0h10v60h-10ZM346 0h46v10h-46ZM346 25h38v10h-38ZM346 50h46v10h-46ZM418 0h10v60h-10ZM418 0H454a18 18 0 0 1 0 36H418ZM428 10v16H454a8 8 0 0 0 0 -16ZM442 34h13L475 60h-13Z" />
    </svg>
  );
}
