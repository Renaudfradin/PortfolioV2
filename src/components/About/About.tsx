import PageContent from "@/components/Content/PageContent";
import { getPageBlock } from "@/lib/blocks";
import "./about.css";

export default async function AboutComponent() {
  const block = await getPageBlock("presentation");

  return (
    <div className="presentationCard">
      <h3 className="presentationtitle">{block?.title ?? "Présentation"}</h3>
      <PageContent blocks={block?.content ?? []} />
    </div>
  );
}
