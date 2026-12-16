import Hero from "../sections/Hero";
import Navvier from "../sections/Navvier";
import Services from "../sections/Services";
import Cases from "../sections/Cases";
import HowWeWork from "../sections/HowWeWork";
import Company from "../sections/Company";

export default function Home({ t }) {
  return (
    <main>
      <Hero t={t.hero} whatsappText={t.whatsappText} />
      <Navvier t={t.navvier} />
      <Services t={t.services} />
      <Cases t={t.cases} />
      <HowWeWork t={t.how} />
      <Company t={t.company} />
    </main>
  );
}
