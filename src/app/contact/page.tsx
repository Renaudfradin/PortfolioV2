import type { Metadata } from "next";
import PageContent from "@/components/Content/PageContent";
import { getPageBlock } from "@/lib/blocks";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Renaud Fradin - Développeur Full-Stack - Renaud Fradin",
  keywords: [
    "Renaud Fradin",
    "Développeur Full-Stack",
    "Portfolio",
    "Contact Renaud Fradin",
  ],
  icons: {
    icon: "/logo.ico",
  },
};

export default async function ContactPage() {
  const block = await getPageBlock("travaillons-ensemble");

  return (
    <div className="contactCard">
      <h1 className="contactTitle">
        {block?.title ?? "Travaillons ensemble !"}
      </h1>
      <PageContent blocks={block?.content ?? []} />
    </div>
  );
}
