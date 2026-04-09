"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedModal } from "@/components/ui/animated-modal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send, MessageCircle, CheckCircle, Loader2 } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const BottomGradient = () => {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-[#408A71] to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-[#52B795] to-transparent" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};

function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("https://formsubmit.co/ajax/dhioputra234@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 py-8 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500/40 flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="text-white font-bold text-xl">Message Sent!</h3>
        <p className="text-white/60 text-sm">
          Thank you for reaching out. I&apos;ll get back to you soon.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="my-2 text-left">
      <LabelInputContainer className="mb-4">
        <label htmlFor="name" className="text-white/80 text-sm font-medium">Name</label>
        <Input
          id="name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Your name"
        />
      </LabelInputContainer>

      <LabelInputContainer className="mb-4">
        <label htmlFor="email" className="text-white/80 text-sm font-medium">Email</label>
        <Input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="your@email.com"
        />
      </LabelInputContainer>

      <LabelInputContainer className="mb-8">
        <label htmlFor="message" className="text-white/80 text-sm font-medium">Message</label>
        <Textarea
          id="message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about your project..."
        />
      </LabelInputContainer>

      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-[#408A71] relative group/btn block w-full text-white rounded-md h-12 font-semibold shadow-[0px_1px_0px_0px_var(--zinc-800)_inset,0px_-1px_0px_0px_var(--zinc-800)_inset] transition-all flex items-center justify-center gap-2 hover:bg-[#326B57] disabled:opacity-60 overflow-hidden"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={18} />
            Send Message
          </>
        )}
        <BottomGradient />
      </button>
    </form>
  );
}

export function ContactSection() {
  const socials = [
    { icon: IconBrandGithub, label: "GitHub", href: "https://github.com/dhiorizqi", color: "hover:text-white hover:bg-white/10" },
    { icon: IconBrandLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/dhiorizqi", color: "hover:text-blue-400 hover:bg-blue-500/10" },
    { icon: Mail, label: "Email", href: "mailto:dhio@example.com", color: "hover:text-[#52B795] hover:bg-[#408A71]/10" },
  ];

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#408A71]/10 border border-[#408A71]/20 text-[#52B795] text-sm font-medium mb-6"
        >
          <MessageCircle size={14} />
          Contact
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4"
        >
          Let&apos;s work together
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/60 text-lg mb-10"
        >
          Have a project in mind? I&apos;d love to hear about it. Send me a message and let&apos;s build something amazing together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <AnimatedModal
            trigger={
              <button
                id="contact-modal-btn"
                className="px-8 py-4 bg-[#408A71] hover:bg-[#326B57] text-white font-semibold rounded-full transition-all duration-200 shadow-lg shadow-[#408A71]/30 hover:shadow-[#408A71]/50 hover:scale-105 flex items-center gap-2"
              >
                <Send size={18} />
                Hubungi Saya
              </button>
            }
          >
            <ContactForm />
          </AnimatedModal>

          <a
            href="mailto:dhio@example.com"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white font-semibold rounded-full transition-all flex items-center gap-2"
          >
            <Mail size={18} />
            Direct Email
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-4"
        >
          {socials.map(({ icon: Icon, label, href, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 transition-all duration-200 hover:scale-110 ${color}`}
            >
              <Icon size={20} />
            </a>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-white/20 text-sm mt-16"
        >
          © {new Date().getFullYear()} Dhio Rizqi.
        </motion.p>
      </div>
    </section>
  );
}
