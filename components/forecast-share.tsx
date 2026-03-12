"use client";

import { useState } from "react";

type ForecastShareProps = {
  shareHref: string;
  shareText: string;
  title: string;
};

export function ForecastShare({
  shareHref,
  shareText,
  title,
}: ForecastShareProps) {
  const [status, setStatus] = useState("Copy forecast");

  async function handleShare() {
    try {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const url = `${origin}${shareHref}`;

      if (navigator.share) {
        await navigator.share({
          title: `emotiondi: ${title}`,
          text: shareText,
          url,
        });
        setStatus("Shared");
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText}\n\n${url}`);
        setStatus("Copied");
        return;
      }

      setStatus("Share unavailable");
    } catch {
      setStatus("Share cancelled");
    }
  }

  return (
    <button className="button button-secondary" onClick={() => void handleShare()}>
      {status}
    </button>
  );
}
