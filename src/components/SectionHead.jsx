// Etiqueta em cima, título à esquerda e o texto de apoio à direita, na grade de 12 colunas da página.
export default function SectionHead({ t }) {
  return (
    <div className="sec-head g12">
      <span className="mono">{t.badge}</span>
      <h2>{t.title}</h2>
      <p>{t.subtitle}</p>
    </div>
  );
}
