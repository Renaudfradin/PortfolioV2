import { callApi } from "@/lib/api";
import { ContentBlock, PageBlock } from "@/types";

function isContentBlock(value: unknown): value is ContentBlock {
  if (!value || typeof value !== "object" || !("type" in value)) {
    return false;
  }

  const type = value.type;

  return (
    type === "heading" ||
    type === "paragraph" ||
    type === "text" ||
    type === "image" ||
    type === "file"
  );
}

function pageBlockFromResponse(data: unknown): PageBlock | null {
  const payload =
    data &&
    typeof data === "object" &&
    "data" in data &&
    data.data &&
    typeof data.data === "object" &&
    !Array.isArray(data.data)
      ? data.data
      : data;

  if (!payload || typeof payload !== "object") {
    return null;
  }

  const record = payload as {
    id?: number | string;
    title?: unknown;
    slug?: unknown;
    content?: unknown;
  };

  if (typeof record.title !== "string" || typeof record.slug !== "string") {
    return null;
  }

  const content = Array.isArray(record.content)
    ? record.content.filter(isContentBlock)
    : [];

  return {
    id: record.id ?? record.slug,
    title: record.title,
    slug: record.slug,
    content,
  };
}

export async function getPageBlock(slug: string): Promise<PageBlock | null> {
  try {
    const response = await callApi<unknown>(`/api/block/${slug}`, {
      cache: "no-store",
    });
    return pageBlockFromResponse(response);
  } catch (error) {
    console.error(error);
    return null;
  }
}
