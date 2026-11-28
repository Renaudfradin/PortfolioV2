"use client";

import { MouseEvent } from "react";

function fileName(href: string, label: string) {
  const path = href.split("?")[0].split("#")[0];
  const base = decodeURIComponent(path.split("/").pop() || "document");
  const extension = base.match(/(\.[a-z0-9]{1,8})$/i)?.[1] ?? "";

  if (/\bcv\b/i.test(label)) {
    return "CV_RenaudFradin.pdf";
  }

  const fromLabel = label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return fromLabel ? `${fromLabel}${extension}` : base;
}

export default function DownloadLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const name = fileName(href, label);

  async function onClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();

    try {
      const response = await fetch(href);
      if (!response.ok) {
        throw new Error("download failed");
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = name;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.download = name;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }
  }

  return (
    <a href={href} className={className} download={name} onClick={onClick}>
      {label}
    </a>
  );
}
