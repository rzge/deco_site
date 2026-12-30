import type { ImageLoaderProps } from "next/image";

/**
 * Для статического preview на GitHub Pages изображения из /public
 * должны учитывать basePath репозитория. В production-сборке этот
 * загрузчик не используется.
 */
export default function previewImageLoader({ src }: ImageLoaderProps) {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return src;
  }

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalized = src.startsWith("/") ? src : `/${src}`;
  return `${basePath}${normalized}`;
}
