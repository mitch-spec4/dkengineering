import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/config/site";

const FooterSection = () => {
  const socials = site.socials.filter((s) => s.url);

  return (
    <footer id="contact" className="section-padding border-t border-border">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 mb-16">
          <div>
            <span className="text-primary text-xs uppercase tracking-[0.3em] mb-6 block">Get in Touch</span>
            <h2 className="font-heading text-6xl md:text-8xl text-foreground leading-[0.9]">
              LET'S BUILD<br />
              <span className="text-primary red-glow">TOGETHER</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-8">
            <a href={`mailto:${site.email}`} className="group flex items-center justify-between border-b border-border pb-4 hover:border-primary transition-colors">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-foreground text-lg break-all">{site.email}</span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="group flex items-center justify-between border-b border-border pb-4 hover:border-primary transition-colors">
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-foreground text-lg">{p.display}</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-border pb-4 hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-4">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-foreground text-lg">{site.address}</span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>

        {/* Map */}
        <div className="mb-16 overflow-hidden border border-border">
            <iframe
              title="DK Engineering Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.4!2d36.8969!3d-1.3197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11b58a0ddf6d%3A0x2ba01011e5e2b0a0!2sDK%20Engineering%20Co%20Ltd!5e0!3m2!1sen!2ske!4v1710000000000"
              width="100%"
              height="300"
              className="dk-map-iframe"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
        </div>

        {/* Social links */}
        {socials.length > 0 && (
        <div className="flex flex-wrap gap-6 mb-12">
          {socials.map(s => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
            >
              {s.label}
            </a>
          ))}
        </div>
        )}

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-border">
          <span className="font-heading text-2xl text-foreground">
            <span className="text-primary">DK</span> ENGINEERING
          </span>
          <Link to="/privacy" className="text-muted-foreground text-xs uppercase tracking-wider hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <p className="text-muted-foreground text-xs tracking-wider text-center">
            © {new Date().getFullYear()} {site.legalName.toUpperCase()}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
