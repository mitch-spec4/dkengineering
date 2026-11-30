import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Wrench, ShieldCheck, Clock, Truck, HeadphonesIcon, Settings, X, ArrowRight, ArrowLeft, MessageCircle } from "lucide-react";
import serviceInstallation from "@/assets/service-installation.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceCalibration from "@/assets/service-calibration.jpg";
import serviceWarranty from "@/assets/service-warranty.jpg";
import serviceSpareparts from "@/assets/service-spareparts.jpg";
import serviceSupport from "@/assets/service-support.jpg";
import { mailtoLink, whatsappLink } from "@/config/site";

const services = [
  {
    icon: Wrench,
    title: "EQUIPMENT INSTALLATION",
    desc: "Professional installation by certified engineers with full commissioning and testing.",
    image: serviceInstallation,
    fullDesc:
      "Our engineers handle end-to-end equipment installation — from site survey and floor planning to electrical and plumbing connections, commissioning and operator training. We install bakery lines, restaurant kitchens and processing plants across East Africa.",
    details: ["Site Survey & Planning", "Electrical & Plumbing Setup", "Equipment Commissioning", "Operator Training", "Safety Checks", "Post-Install Support"],
  },
  {
    icon: ShieldCheck,
    title: "WARRANTY & SUPPORT",
    desc: "Warranty cover on the equipment we supply, with a dedicated technical support team.",
    image: serviceWarranty,
    fullDesc:
      "Equipment we supply comes with the manufacturer's warranty, and our support team handles your claims for you — from diagnosing the fault to replacing parts — so your business gets back up and running quickly.",
    details: ["Manufacturer Warranty", "Claim Processing", "Parts Replacement", "Documentation Support"],
  },
  {
    icon: Clock,
    title: "SERVICE & MAINTENANCE",
    desc: "Scheduled maintenance programs to maximize equipment lifespan and minimize downtime.",
    image: serviceMaintenance,
    fullDesc:
      "Our preventive maintenance programs include regular inspections, cleaning, lubrication and part replacements on a schedule that suits your operation. Catching wear early helps prevent unexpected breakdowns and extends the working life of your equipment.",
    details: ["Scheduled Inspections", "Cleaning & Lubrication", "Wear Part Replacement", "Performance Testing", "Maintenance Reports"],
  },
  {
    icon: Truck,
    title: "GENUINE SPARE PARTS",
    desc: "We source genuine replacement parts for the equipment we supply — mixer blades, heating elements, thermostats, belts, gaskets and control boards.",
    image: serviceSpareparts,
    fullDesc:
      "When a part wears out, we help you identify exactly what's needed and source genuine replacements — from mixer blades and heating elements to thermostats, belts, gaskets and control boards — and our technicians can fit them for you.",
    details: ["Genuine Replacement Parts", "Part Identification", "Sourcing from Manufacturers", "Fitting by Our Technicians"],
  },
  {
    icon: HeadphonesIcon,
    title: "TECHNICAL SUPPORT",
    desc: "A helpline for breakdowns and technical troubleshooting, with technicians sent on-site when needed.",
    image: serviceSupport,
    fullDesc:
      "Call or WhatsApp our technical team when something goes wrong. Our engineers will talk you through troubleshooting and, where needed, send a technician to your site for repairs.",
    details: ["Phone Helpline", "WhatsApp Assistance", "Troubleshooting Guidance", "On-Site Repairs"],
  },
  {
    icon: Settings,
    title: "EQUIPMENT CALIBRATION",
    desc: "Precision calibration and optimization to ensure peak performance and energy efficiency.",
    image: serviceCalibration,
    fullDesc:
      "Our calibration services keep your ovens, mixers, pasteurizers and other precision equipment operating within specification. Proper calibration improves product consistency, reduces energy use and supports food safety compliance.",
    details: ["Temperature Calibration", "Speed & Timer Setting", "Pressure Adjustment", "Energy Optimisation"],
  },
];

const ServiceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const step = (dir: number) =>
    setSelectedIdx((p) => (p === null ? null : (p + dir + services.length) % services.length));

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx]);

  const selected = selectedIdx !== null ? services[selectedIdx] : null;

  return (
    <>
      <section id="services" ref={ref} className="section-padding">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="flex items-center gap-4 mb-6"
          >
            <span className="h-px w-12 bg-primary" />
            <span className="text-primary text-xs uppercase tracking-[0.3em]">Service & Maintenance</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="font-heading text-5xl md:text-7xl text-foreground"
            >
              AFTER-SALES<br />
              <span className="text-primary red-glow">EXCELLENCE</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-base leading-relaxed self-end"
            >
              Our commitment doesn't end at delivery. DK Engineering provides comprehensive
              after-sales service and maintenance programs to ensure your equipment operates at
              peak performance throughout its entire lifecycle.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-background p-10 hover:bg-card transition-colors duration-500 cursor-pointer relative overflow-hidden"
                onClick={() => setSelectedIdx(i)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSelectedIdx(i))}
                role="button"
                tabIndex={0}
                aria-label={`View details: ${s.title}`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-700">
                  <img src={s.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="relative z-10">
                  <s.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors duration-300 mb-6" />
                  <h3 className="font-heading text-xl text-foreground group-hover:text-primary transition-colors mb-3">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  <div className="flex items-center gap-2 mt-4 text-primary text-xs uppercase tracking-wider md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    View Details <ArrowRight className="w-3 h-3" />
                  </div>
                  <div className="h-px w-0 bg-primary mt-4 group-hover:w-full transition-all duration-700" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Service images strip */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mt-12">
            {services.map((s, i) => (
              <motion.button
                key={s.title + "-img"}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.6 }}
                className="group relative aspect-square overflow-hidden text-left"
                onClick={() => setSelectedIdx(i)}
              >
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-foreground text-[11px] font-heading">{s.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedIdx(null)}
          >
            <button
              className="fixed top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all z-[110]"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
            <button
              className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-border items-center justify-center hover:border-primary hover:bg-primary/10 transition-all z-[110]"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous service"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-border items-center justify-center hover:border-primary hover:bg-primary/10 transition-all z-[110]"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next service"
            >
              <ArrowRight className="w-5 h-5 text-foreground" />
            </button>

            <motion.div
              key={selectedIdx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="w-full max-w-4xl mx-auto px-4 py-16 md:py-20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden mb-8">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
                  <selected.icon className="w-8 h-8 text-primary mb-2" />
                  <h3 className="font-heading text-2xl md:text-4xl text-foreground">{selected.title}</h3>
                </div>
              </div>

              <div className="african-border mb-8" />

              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-8">{selected.fullDesc}</p>

              <h4 className="font-heading text-lg text-foreground mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />
                What's Included
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                {selected.details.map((d) => (
                  <div key={d} className="border border-border p-4 hover:border-primary transition-colors group/d">
                    <selected.icon className="w-5 h-5 text-muted-foreground group-hover/d:text-primary transition-colors mb-2" />
                    <span className="text-xs uppercase tracking-wider text-foreground">{d}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-3 mb-8">
                {services.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setSelectedIdx(i)}
                    aria-label={`Go to ${s.title}`}
                    className={`h-2 rounded-full transition-all ${i === selectedIdx ? "bg-primary w-6" : "w-2 bg-border hover:bg-muted-foreground"}`}
                  />
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={mailtoLink(`Service request: ${selected.title}`, `Hi DK Engineering, I'd like to ask about your ${selected.title.toLowerCase()} service.`)}
                  className="inline-flex items-center gap-3 border border-primary text-primary px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Request Service <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={whatsappLink(`Hi DK Engineering, I'd like to ask about your ${selected.title.toLowerCase()} service.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 text-xs uppercase tracking-[0.2em] hover:brightness-110 transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ServiceSection;
