// Replace with your own: put images in public/ (e.g. public/me-1.jpg) or use full URLs
const GALLERY_IMAGES = [
  "https://i.postimg.cc/wMyQhQxs/Raihanna-Jalloh-(1).jpg",
  "https://i.postimg.cc/cCTz6mHs/IMG-6675.avif",
  "https://i.postimg.cc/br7WbJPX/efe28ea5-0aaf-4099-a34d-eb8ae77cdec0.jpg",
  "https://i.postimg.cc/KYtPv8qs/12060d81-d275-496f-a50e-b090b0754330.jpg",
  "https://i.postimg.cc/C50BPCSH/IMG-4125.avif",
  "https://i.postimg.cc/hPd4zQnz/e02f9def-99bb-49b4-9b9b-abd9ddde9aea.jpg",
];

function Hero() {
  return (
    <div className="section-padding min-h-[85vh] flex flex-col justify-center pt-20">
      <div className="container-wide mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr,1fr] lg:gap-12 items-center">
          {/* Left: tagline + CTAs */}
          <div className="order-2 lg:order-1">
            <p className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-foreground tracking-tight">
              Software Engineer &amp; Tech Entrepreneur
            </p>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-lg">
              Building products that scale and ventures that make an impact.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground no-underline transition-colors hover:opacity-90 focus-visible:outline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View Projects
              </a>
              <a
                href="mailto:jallohraihanna123@gmail.com"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-transparent px-4 py-2 text-sm font-medium text-foreground no-underline transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Right: small photo gallery */}
          <div className="order-1 lg:order-2">
            <div
              className="grid grid-cols-3 gap-2 sm:gap-3"
              aria-label="Photo gallery"
            >
              {GALLERY_IMAGES.map((src, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg overflow-hidden bg-muted border border-border"
                >
                  <img
                    src={src}
                    alt={`Raihanna Jalloh — photo ${i + 1} of ${GALLERY_IMAGES.length}`}
                    className="w-full h-full object-cover"
                    loading={i < 3 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
