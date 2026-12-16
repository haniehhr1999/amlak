"use client";

import { Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("لینک کپی شد.");
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-primary"
    >
      <Share2 className="h-4 w-4" />
      اشتراک‌گذاری
    </button>
  );
}