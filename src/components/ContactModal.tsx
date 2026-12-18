"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { onOpenContactModal } from "./shortcutsBus";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ContactModal = () => {
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(
    () =>
      onOpenContactModal(() => {
        triggerRef.current = document.activeElement as HTMLElement | null;
        setOpen(true);
      }),
    []
  );

  useEffect(() => {
    if (!open) return;

    nameRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const nodes = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      );
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (dialogRef.current?.contains(event.target as Node)) return;
      event.preventDefault();
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("wheel", onWheel);
      triggerRef.current?.focus();
    };
  }, [open, close]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const subject = encodeURIComponent("Portfolio Enquiry");
    const body = encodeURIComponent(
      `Hi ${personalInfo.name.split(" ")[0]},\n\n${formState.message}\n\n---\nFrom: ${formState.name}\nEmail: ${formState.email}`
    );

    setOpen(false);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="absolute inset-0 bg-black/70"
            onClick={close}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full max-w-lg max-h-full overflow-y-auto rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)]"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            <div className="flex items-center justify-between border-b border-[var(--card-border)] px-5 py-3">
              <h2
                id="contact-modal-title"
                className="font-mono text-sm text-gray-100"
              >
                <span className="text-[rgb(var(--accent-rgb))]">$</span> compose
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-[3px] p-1 text-gray-400 hover:text-[rgb(var(--accent-rgb))] transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <p className="text-sm text-gray-400 mb-6">
                Your email app opens with this filled in. Nothing is sent until you press send there.
              </p>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-modal-name"
                    className="block text-sm text-gray-200 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="contact-modal-name"
                    ref={nameRef}
                    value={formState.name}
                    onChange={(event) =>
                      setFormState({ ...formState, name: event.target.value })
                    }
                    required
                    className="w-full px-3.5 py-2.5 rounded-[3px] border border-gray-700 bg-[var(--background)] text-gray-100 placeholder:text-gray-500 focus:border-[rgb(var(--accent-rgb))] transition-colors outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-modal-email"
                    className="block text-sm text-gray-200 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-modal-email"
                    value={formState.email}
                    onChange={(event) =>
                      setFormState({ ...formState, email: event.target.value })
                    }
                    required
                    className="w-full px-3.5 py-2.5 rounded-[3px] border border-gray-700 bg-[var(--background)] text-gray-100 placeholder:text-gray-500 focus:border-[rgb(var(--accent-rgb))] transition-colors outline-none"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-modal-message"
                    className="block text-sm text-gray-200 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-modal-message"
                    rows={5}
                    value={formState.message}
                    onChange={(event) =>
                      setFormState({ ...formState, message: event.target.value })
                    }
                    required
                    className="w-full px-3.5 py-2.5 rounded-[3px] border border-gray-700 bg-[var(--background)] text-gray-100 placeholder:text-gray-500 focus:border-[rgb(var(--accent-rgb))] transition-colors outline-none resize-none"
                    placeholder="Hi, I'd like to discuss a project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-[3px] bg-[rgb(var(--accent-rgb))] text-[var(--background)] font-bold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-rgb))] flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Open in your email app
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
