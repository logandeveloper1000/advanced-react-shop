// src/utils/images.ts
export function safeImageUrl(src: string | undefined, placeholder = "/no-image.png"): string {
  if (!src) return placeholder;
  try {
    const url = new URL(src);
    url.pathname = url.pathname.replace(/\+/g, "%2B");
    return url.toString();
  } catch {
    return src.replace(/\+/g, "%2B");
  }
}
