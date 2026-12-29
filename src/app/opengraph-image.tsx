import { OG_IMAGE_PNG_BASE64 } from "@/lib/brand-assets";

export const alt = "Link preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new Response(Buffer.from(OG_IMAGE_PNG_BASE64, "base64"), {
    headers: { "content-type": "image/png", "cache-control": "public, max-age=31536000, immutable" },
  });
}
