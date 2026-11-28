export interface ProjectDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string | string[];
  url?: string;
  url_github?: string;
  stack?: string | string[];
}

export interface Projects {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  url?: string;
  url_github?: string;
  stack?: string | string[];
}

export interface Experience {
  id: string;
  title: string;
  slug: string;
  company: string;
  description: string;
  start_date: string;
  end_date: string;
  type: string;
  position?: number;
}

export interface HeadingBlock {
  type: "heading";
  content: string;
  level?: string;
}

export interface ParagraphBlock {
  type: "paragraph";
  content: string;
}

export interface TextBlock {
  type: "text";
  content: string;
}

export interface ImageBlock {
  type: "image";
  url?: string;
  alt?: string;
}

export interface FileBlock {
  type: "file";
  url?: string;
  label?: string;
}

export type ContentBlock =
  | HeadingBlock
  | ParagraphBlock
  | TextBlock
  | ImageBlock
  | FileBlock;

export interface PageBlock {
  id: number | string;
  title: string;
  slug: string;
  content: ContentBlock[];
}

export type ApiMethod = "GET";

export interface CallApiOptions {
  method?: ApiMethod;
  body?: BodyInit | null;
  headers?: Record<string, string>;
  timeout?: number;
  enableRetry?: boolean;
  enablePerformanceLog?: boolean;
  cache?: RequestCache;
}
