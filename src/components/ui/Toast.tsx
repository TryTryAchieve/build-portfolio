"use client";

import { useEffect, useState, useCallback } from "react";

interface ToastMessage {
  id: string;
  type: "success" | "error";
  message: string;
}

const DURATION_SUCCESS = 3000;
const DURATION_ERROR = 8000;

let addToastFn: ((type: "success" | "error", message: string) => void) | null = null;

export function toast(type: "success" | "error", message: string) {
  addToastFn?.(type, message);
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type: "success" | "error", message: string) => {
      const id = crypto.randomUUID();
      setToasts((prev) => [...prev, { id, type, message }]);
      const duration = type === "error" ? DURATION_ERROR : DURATION_SUCCESS;
      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  useEffect(() => {
    addToastFn = addToast;
    return () => {
      addToastFn = null;
    };
  }, [addToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-start gap-3 px-4 py-3 border shadow-lg ${
            t.type === "success"
              ? "bg-surface-container border-success/20"
              : "bg-surface-container border-error/20"
          }`}
        >
          <span
            className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${
              t.type === "success" ? "text-success" : "text-error"
            }`}
          >
            {t.type === "success" ? "check_circle" : "error"}
          </span>
          <p
            className={`text-sm flex-1 ${
              t.type === "success" ? "text-success" : "text-error"
            }`}
          >
            {t.message}
          </p>
          <button
            onClick={() => removeToast(t.id)}
            className="text-on-surface-variant hover:text-primary transition-colors shrink-0 mt-0.5"
            aria-label="Dismiss"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      ))}
    </div>
  );
}
