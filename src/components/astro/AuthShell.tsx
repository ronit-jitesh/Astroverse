"use client";

import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { Mandala, StarField } from "./Mandala";
import { LanguageToggle } from "./LanguageToggle";
import { Divider } from "./Divider";

interface AuthShellProps {
  title: string;
  sub: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthShell({ title, sub, children, footer }: AuthShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-cream">
      <StarField count={20} />
      <div className="absolute -top-40 -right-40 hidden lg:block">
        <Mandala size={500} variant="lotus" rotate opacity={0.20} />
      </div>
      <div className="absolute -bottom-40 -left-40 hidden lg:block">
        <Mandala size={400} variant="navagraha" opacity={0.18} />
      </div>

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5">
        <Logo size="sm" />
        <LanguageToggle compact />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full"
        >
          <div className="text-center">
            <h1 className="font-display text-4xl font-light text-charcoal md:text-5xl">{title}</h1>
            <p className="mt-3 text-base text-ink/70">{sub}</p>
          </div>

          <Divider className="my-8" variant="diamond" />

          <div className="border-gold-leaf rounded-card bg-cream/80 p-8 backdrop-blur-md">
            {children}
          </div>

          {footer && <div className="mt-6 text-center text-sm text-ink/65">{footer}</div>}
        </motion.div>
      </div>
    </div>
  );
}
