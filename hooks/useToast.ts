"use client";

import { useCallback, useRef, useState } from "react";

const DEFAULT_DURATION_MS = 1900;

export function useToast() {
  const [message, setMessage] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showToast = useCallback((text: string, duration = DEFAULT_DURATION_MS) => {
    clearTimeout(timeoutRef.current);
    setMessage(text);
    timeoutRef.current = setTimeout(() => setMessage(null), duration);
  }, []);

  return { message, showToast };
}
