import Link from "next/link";
import { Orbitron, Share_Tech_Mono } from "next/font/google";
import "./notFound.css";

const display = Orbitron({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display",
});

const mono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
});

export default function NotFoundComponent() {
  return (
    <section className={`nf ${display.variable} ${mono.variable}`}>
      <div className="nfSky" aria-hidden="true" />
      <div className="nfStars" aria-hidden="true" />
      <div className="nfStars nfStarsFar" aria-hidden="true" />
      <div className="nfSun" aria-hidden="true" />
      <svg
        className="nfMountains"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#2a0c3c"
          d="M0 220V168l120-78 90 52 150-112 100 70 80-96 120 88 160-130 100 74 90-48 130 92 160-120 90 64 50-30V220Z"
        />
        <path
          fill="#120318"
          d="M0 220V190l80-36 70 28 110-62 90 48 70-40 100 56 140-78 90 50 80-28 120 64 130-70 90 42 80-24V220Z"
        />
      </svg>
      <div className="nfFloor" aria-hidden="true">
        <div className="nfGrid" />
      </div>
      <div className="nfContent">
        <p className="nfKicker">ERR-404 · SIGNAL LOST</p>
        <h1 className="nfCode" data-text="404">
          <span>404</span>
        </h1>
        <p className="nfMessage">Page Not Found</p>
        <Link href="/" className="nfHome">
          Go Home
        </Link>
      </div>
      <div className="nfVignette" aria-hidden="true" />
      <div className="nfScan" aria-hidden="true" />
    </section>
  );
}
