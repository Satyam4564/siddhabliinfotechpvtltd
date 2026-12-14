import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { OFFICES, directionsUrl } from "@/lib/offices";

export function OfficesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-medium text-primary">Our Locations</p>
          <h2 className="mt-2 text-3xl font-display font-bold">
            Visit Our <span className="gradient-text">Offices</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Connect with our teams at our Head Office in Gorakhpur or our Branch
            Office in Noida.
          </p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-8">
        {OFFICES.map((office, idx) => {
          const mapEmbedUrl = `https://maps.google.com/maps?q=${office.lat},${office.lng}&z=15&output=embed`;
          const mapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapsQuery)}`;

          return (
            <Reveal key={office.id} delay={idx * 0.08}>
              <div className="glass rounded-2xl overflow-hidden flex flex-col h-full">
                <div className="aspect-[16/9] w-full bg-muted relative">
                  <iframe
                    title={`${office.city} — ${office.badge}`}
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                      <MapPin className="size-3.5" />
                      {office.badge}
                    </div>
                    <h3 className="mt-3 text-xl font-display font-bold">
                      {office.city}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                      {office.addressLines.join("\n")}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={directionsUrl(office)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl animated-gradient px-4 py-2 text-sm font-medium text-white hover:opacity-95 transition"
                    >
                      <Navigation className="size-4" />
                      Get Directions
                    </a>
                    <a
                      href={mapsOpenUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent transition"
                    >
                      <ExternalLink className="size-4" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
