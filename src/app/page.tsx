import { Hero } from "../components/Hero";
import { SiteHeader } from "../components/SiteHeader";

import { About, Clients, Footer, Insho, Lounge, Showcase } from "../components/HomeSections";

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Insho />
        <Clients />
        <Lounge />
        <Showcase />
      </main>
      <Footer />
    </div>
  );
}
