"use client";

import { CSSProperties, ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

const overlayStyle: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 9999,
  overflowY: "auto",
  backgroundColor: "rgba(2, 6, 24, 0.72)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  isolation: "isolate",
};

const frameStyle: CSSProperties = {
  minHeight: "100%",
  display: "grid",
  placeItems: "center",
  padding: "2rem 1rem",
};

const panelStyle: CSSProperties = {
  position: "relative",
  width: "100%",
  maxWidth: "32rem",
  backgroundColor: "white",
};

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (open) document.addEventListener("keydown", handleKey);

    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;

    const { body } = document;
    const previousOverflow = body.style.overflow;

    body.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      aria-modal="true"
      role="dialog"
      style={overlayStyle}
      onClick={onClose}
    >
      <div style={frameStyle}>
        <div
          className="p-6 md:p-7"
          style={panelStyle}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}