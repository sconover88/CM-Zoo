"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { JourneyNode } from "@/lib/data";

interface JourneyModalProps {
  node: JourneyNode;
  onClose: () => void;
}

/**
 * Accessible modal panel that appears when a Guest Journey orb is clicked.
 * Shows the node's label, short description, and full detail narrative.
 * Closes on Escape key or backdrop click.
 */
export function JourneyModal({ node, onClose }: JourneyModalProps) {
  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#016744]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-lg bg-brand-cream-50 rounded-2xl shadow-2xl overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-[#016744]" aria-hidden="true" />

        <div className="p-8">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-brand-brown-700 hover:text-brand-brown-900 hover:bg-brand-cream-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-400"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Content */}
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-brand-sage-500 mb-2">
            Guest Journey
          </p>
          <h2
            id="journey-modal-title"
            className="font-sans text-2xl font-bold text-[#016744] mb-3"
          >
            {node.label}
          </h2>
          <p className="font-sans text-sm font-semibold text-brand-brown-700 mb-5 leading-relaxed">
            {node.shortDescription}
          </p>
          <p className="font-serif text-base leading-relaxed text-brand-brown-800">
            {node.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
