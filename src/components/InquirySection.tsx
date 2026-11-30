import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle, MessageCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mailtoLink, whatsappLink } from "@/config/site";

// Free key from https://web3forms.com — set VITE_WEB3FORMS_KEY in the hosting
// provider's environment variables so the form delivers straight to your inbox.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };

const InquirySection = () => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const subject = form.subject || "Inquiry from DK Engineering Website";
  const summary = () =>
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nSubject: ${subject}\n\n${form.message}`;

  const reset = () => {
    setTimeout(() => {
      setForm(emptyForm);
      setSent(false);
    }, 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!WEB3FORMS_KEY) {
      window.location.href = mailtoLink(subject, summary());
      toast({
        title: "Opening your email app",
        description: "Your message is pre-filled — press send in your email app to deliver it.",
      });
      return;
    }

    setSending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Website inquiry: ${subject}`,
          from_name: "DK Engineering Website",
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Failed");
      setSent(true);
      reset();
    } catch {
      toast({
        title: "Message not sent",
        description: "Something went wrong. Please try WhatsApp or call us instead.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const sendWhatsApp = () => {
    if (!formRef.current?.reportValidity()) return;
    window.open(whatsappLink(summary()), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="inquiry" ref={ref} className="section-padding section-alt">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex items-center gap-4 mb-6"
        >
          <span className="h-px w-12 bg-primary" />
          <span className="text-primary text-xs uppercase tracking-[0.3em]">Inquiry</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-5xl md:text-7xl text-foreground mb-16"
        >
          HAVE A<br /><span className="text-primary red-glow">QUESTION?</span>
        </motion.h2>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 gap-4"
          >
            <CheckCircle className="w-16 h-16 text-primary" />
            <p className="font-heading text-2xl text-foreground">Inquiry Sent!</p>
            <p className="text-muted-foreground text-sm">Thank you — our team will get back to you shortly.</p>
          </motion.div>
        ) : (
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="grid md:grid-cols-2 gap-6 max-w-4xl"
          >
            <input
              type="text"
              placeholder="Your Name *"
              aria-label="Your name"
              required
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-transparent border border-border px-5 py-4 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <input
              type="email"
              placeholder="Email Address *"
              aria-label="Email address"
              required
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-transparent border border-border px-5 py-4 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              aria-label="Phone number"
              maxLength={20}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="bg-transparent border border-border px-5 py-4 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <input
              type="text"
              placeholder="Subject"
              aria-label="Subject"
              maxLength={200}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="bg-transparent border border-border px-5 py-4 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <textarea
              placeholder="Your Message *"
              aria-label="Your message"
              required
              maxLength={1000}
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="md:col-span-2 bg-transparent border border-border px-5 py-4 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none"
            />
            <div className="md:col-span-2 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex items-center gap-3 border border-primary px-8 py-4 text-xs uppercase tracking-[0.2em] text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 disabled:opacity-60"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {sending ? "Sending..." : WEB3FORMS_KEY ? "Send Inquiry" : "Send by Email"}
              </button>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="inline-flex items-center gap-3 bg-[#25D366] px-8 py-4 text-xs uppercase tracking-[0.2em] text-white hover:brightness-110 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
};

export default InquirySection;
