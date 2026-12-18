import Link from "next/link";
import Image from "next/image";

import { navigation } from "../content/navigation";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <Link className="brand absolute block" href="/">
        <Image
          src="/brand/pavonine.png"
          alt="Pavonine — Events Connect People"
          width={1201}
          height={719}
          priority
          unoptimized
        />
      </Link>
      <nav aria-label="Main" className="navigation absolute flex items-center justify-between uppercase">
        {navigation.map(({ label, href }) => href ? (
          <a key={label} href={href} aria-current={href === "/" ? "page" : undefined}>
            {label}
            {label === "Lounge" && <i className="chevron" aria-hidden="true" />}
          </a>
        ) : <span key={label}>{label}</span>)}
      </nav>
    </header>
  );
}
