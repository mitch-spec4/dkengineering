import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { site } from "@/config/site";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">{title}</h2>
    <div className="text-muted-foreground text-sm leading-relaxed space-y-3">{children}</div>
  </section>
);

const Privacy = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-28 section-padding">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 text-sm uppercase tracking-[0.2em]">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <h1 className="font-heading text-5xl md:text-7xl text-foreground mb-4">
          PRIVACY <span className="text-primary red-glow">POLICY</span>
        </h1>
        <p className="text-muted-foreground text-xs uppercase tracking-wider mb-12">Last updated: November 2026</p>

        <Section title="Who we are">
          <p>
            {site.legalName} ("we", "us") operates this website. We are based at {site.address}, Kenya. This policy
            explains how we handle personal data in line with the Kenya Data Protection Act, 2019.
          </p>
        </Section>

        <Section title="What we collect">
          <p>We only collect information you choose to give us when you:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>send an inquiry through our website form (name, email, phone number and your message);</li>
            <li>contact us by email, phone or WhatsApp, for example to order spare parts or request a quote.</li>
          </ul>
          <p>We do not ask for payment details on this website.</p>
        </Section>

        <Section title="How we use it">
          <ul className="list-disc pl-5 space-y-1">
            <li>to reply to your inquiry, prepare quotations and process orders;</li>
            <li>to arrange delivery, installation, servicing and warranty support;</li>
            <li>to keep records we are required to keep by law.</li>
          </ul>
          <p>We do not sell your data or use it for third-party marketing.</p>
        </Section>

        <Section title="Third-party services">
          <p>
            Messages sent through our form may be delivered via an email delivery service. If you choose WhatsApp or
            email, those services handle your message under their own privacy policies. Our contact section shows an
            embedded Google Map, which Google may use to set cookies.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep inquiry and customer records only as long as needed for the purposes above, or as required by
            Kenyan law (for example tax and accounting records).
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            You may ask to access, correct or delete the personal data we hold about you, or object to how we use it.
            You can also complain to the Office of the Data Protection Commissioner (ODPC).
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            For any privacy question, email{" "}
            <a href={`mailto:${site.email}`} className="text-primary hover:underline">{site.email}</a> or call{" "}
            {site.phones.map((p, i) => (
              <span key={p.tel}>
                {i > 0 && " / "}
                <a href={`tel:${p.tel}`} className="text-primary hover:underline">{p.display}</a>
              </span>
            ))}
            .
          </p>
        </Section>
      </div>
    </main>
    <FooterSection />
  </div>
);

export default Privacy;
