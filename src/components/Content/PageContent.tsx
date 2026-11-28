import DownloadLink from "@/components/Content/DownloadLink";
import { ContentBlock } from "@/types";

function downloadLink(html: string): { href: string; label: string } | null {
  const match = html
    .trim()
    .match(/^<p[^>]*>\s*<a\b[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>\s*<\/p>$/i);

  if (!match) {
    return null;
  }

  const href = match[1];
  if (!href.endsWith(".pdf") && !href.includes("/cv/")) {
    return null;
  }

  return { href, label: match[2].trim() };
}

export default function PageContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          const download = downloadLink(block.content ?? "");
          if (download) {
            return (
              <DownloadLink
                key={index}
                href={download.href}
                label={download.label}
                className="btnCV"
              />
            );
          }

          return (
            <div
              key={index}
              dangerouslySetInnerHTML={{ __html: block.content ?? "" }}
            />
          );
        }

        if (block.type === "heading") {
          const Tag =
            block.level === "h3" || block.level === "h4" ? block.level : "h2";

          return <Tag key={index}>{block.content}</Tag>;
        }

        if (block.type === "text") {
          return <p key={index}>{block.content}</p>;
        }

        if (block.type === "image" && block.url) {
          return <img key={index} src={block.url} alt={block.alt ?? ""} />;
        }

        if (block.type === "file" && block.url) {
          return (
            <DownloadLink
              key={index}
              href={block.url}
              label={block.label || "Télécharger"}
              className="btnCV"
            />
          );
        }

        return null;
      })}
    </>
  );
}
