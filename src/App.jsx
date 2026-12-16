import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "./estilo.css";
import { content } from "./content";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function Site({ lang }) {
  var t = content[lang];

  useEffect(function() {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = t.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.meta.description);
    // O conteúdo só existe depois do React montar: quem chega com #secao no endereço precisa ser levado até ela.
    var alvo = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (alvo) alvo.scrollIntoView({ behavior: "instant" });
  }, [lang]);

  return (
    <>
      <Navbar t={t} />
      <Home t={t} />
      <Footer t={t} />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Site lang="pt" />} />
      <Route path="/en" element={<Site lang="en" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
