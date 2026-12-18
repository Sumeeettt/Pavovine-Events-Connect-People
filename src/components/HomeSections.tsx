import Image from "next/image";
import copy from "../content/home.json";
import { navigation } from "../content/navigation";

function Heading({ children, aside }: { children: string; aside?: string }) {
  return <h2 className="section-heading">{children}<span />{aside && <small>{aside}</small>}</h2>;
}

export function About() {
  const [opening, ending] = copy.about.split("consectetur");
  return (
    <section id="about" className="about">
      <Heading aside="Since 2015">About</Heading>
      <div className="about-copy">
        <p>{opening}<em>consectetur</em>{ending}</p>
        <p>{copy.aboutMuted}</p>
      </div>
      <Image src="/home/venue.png" alt="Cutaway of a gold-accented event venue" width={1774} height={887} sizes="(max-width: 700px) 96vw, 61vw" className="venue" />
    </section>
  );
}

export function Insho() {
  return (
    <section id="insho" aria-label="Insho by Pavonine" className="insho">
      <Image className="room" src="/home/room.png" alt="" fill sizes="100vw" />
      <div className="fan">
        {["outer", "middle", "inner"].map(depth => (
          <div key={depth} className={`glass-pair ${depth}`} aria-hidden="true" />
        ))}
        <div className="feature-card">
          <div className="insho-mark">
            <span className="monogram" />
            <Image src="/home/insho.svg" alt="Inshō" width={210} height={49} />
            <Image src="/home/by-pavonine.svg" alt="By Pavonine" width={257} height={18} />
          </div>
          <p><strong>Lorem Ipsum</strong>{copy.insho.slice("Lorem Ipsum".length)}</p>
        </div>
      </div>
      <div className="insho-label"><i aria-label="Inshō logo"><b className="monogram" /></i><span>Insho</span></div>
    </section>
  );
}

const clients = [
  { file: "careers", name: "Click to Careers", width: 264, height: 381 },
  { file: "pint", name: "Pint", width: 2559, height: 2824 },
  { file: "violet", name: "Violet & Petals", width: 439, height: 311 },
  { file: "arvind", name: "Arvind SmartSpaces", width: 314, height: 116 },
  { file: "thera", name: "Theara", width: 422, height: 416 },
  { file: "profunda", name: "Profunda Consulting", width: 2194, height: 1201 },
];

export function Clients() {
  return (
    <section className="clients" aria-label="Clients">
      {clients.map(({ file, name, width, height }) => (
        <Image key={file} src={`/home/${file}.png`} alt={name} width={width} height={height} sizes="(max-width: 700px) 24vw, 8vw" />
      ))}
    </section>
  );
}

function SideTiles({ reverse = false }: { reverse?: boolean }) {
  return <div aria-hidden="true" className={`side-tiles${reverse ? " reverse" : ""}`}><i /><i /><i /></div>;
}

export function Lounge() {
  return (
    <section id="lounge" className="lounge">
      <Heading>Lounge</Heading>
      <div className="mosaic">
        <SideTiles />
        <div className="article-tiles">
          <Image src="/home/article.svg" alt="" width={713} height={527} />
          <h3>Articles</h3>
          <div className="lower-tiles">
            <Image src="/home/lower-a.svg" alt="" width={343} height={514} />
            <Image src="/home/lower-b.svg" alt="" width={343} height={514} />
          </div>
          <Image className="swirl" src="/home/swirl.png" alt="" width={1254} height={1254} sizes="(max-width: 700px) 35vw, 21vw" />
        </div>
        <SideTiles reverse />
      </div>
    </section>
  );
}

export function Showcase() {
  return (
    <section id="showcase" className="showcase">
      <Heading>Showcase</Heading>
      <p><strong>Lorem Ipsum</strong>{copy.showcase.slice("Lorem Ipsum".length)}</p>
      <div className="gallery">
        {["far-left", "near-left", "center", "near-right", "far-right"].map(position => (
          <figure className={position} key={position}><div /><figcaption>{position === "center" ? "Lorem Ipsum" : "Lorem Ipsum is simply"}</figcaption></figure>
        ))}
      </div>
      <div className="gallery-arrows" aria-hidden="true"><span /><span /></div>
    </section>
  );
}

const offerings = ["Curations", "Venues & Destinations", "Signature", "Artist Management", "Experiences"];

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-columns">
        <Image src="/brand/pavonine.png" alt="Pavonine" width={1201} height={719} sizes="(max-width: 700px) 160px, 13vw" className="footer-logo" />
        <nav aria-label="Quick links"><h3>Quick Links</h3>
          {navigation.map(({ label, href }) => href ? <a key={label} href={href}>{label === "About" ? "About Us" : label}</a> : <span key={label}>{label}</span>)}
        </nav>
        <div><h3>Our World</h3><a href="#insho">Insho by Pavonine</a>
          {offerings.map(label => <span key={label}>{label}</span>)}
        </div>
        <address><h3>Address</h3><p>{copy.address}</p><h3>Phone</h3>
          <a href={`tel:${copy.phone.replace(/[^+0-9]/g, "")}`}>{copy.phone}</a>
        </address>
      </div>
      <div className="footer-base">
        <div><Image src="/home/instagram.svg" alt="Instagram" width={43} height={43} /><Image src="/home/social-b.svg" alt="Facebook" width={40} height={37} /></div>
        Copyright.All rights reserved
      </div>
    </footer>
  );
}
