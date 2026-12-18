function Tagline() {
  return (
    <p className="tagline absolute flex items-center uppercase whitespace-nowrap">
      Events <span aria-hidden="true" /> Connect <span aria-hidden="true" /> People
    </p>
  );
}

export function Hero() {
  return (
    <section className="hero relative" aria-label="Introduction">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id="letter-bevel" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="edge" />
            <feSpecularLighting in="edge" surfaceScale="6" specularConstant=".86" specularExponent="38" lightingColor="#e0d6c8">
              <feDistantLight azimuth="225" elevation="28" />
            </feSpecularLighting>
            <feComposite in2="SourceAlpha" operator="in" />
            <feComposite in2="SourceGraphic" operator="arithmetic" k2="1" k3="1" />
          </filter>
        </defs>
      </svg>
      <h1 className="display">
        <span className="first-word">Lorem</span>{" "}
        <span className="second-word">Ipsum</span>
      </h1>
      <Tagline />
    </section>
  );
}
