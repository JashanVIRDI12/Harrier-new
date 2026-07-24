"use client";

import { Toaster as Sonner } from "sonner";

export default function Toaster() {
  return (
    <Sonner
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "font-sans border border-white/10 bg-purple-dark text-white shadow-lg",
          title: "text-white",
          description: "text-white/70",
          success: "border-purple-light/40",
          error: "border-orange-light/40",
          closeButton: "border-white/15 bg-white/10 text-white",
        },
      }}
    />
  );
}
