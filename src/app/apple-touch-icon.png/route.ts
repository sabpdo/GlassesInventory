import { APPLE_ICON_PNG_BASE64 } from "@/lib/brand-assets";

export function GET() {
  return new Response(Buffer.from(APPLE_ICON_PNG_BASE64, "base64"), {
    headers: { "content-type": "image/png", "cache-control": "public, max-age=31536000, immutable" },
  });
}
