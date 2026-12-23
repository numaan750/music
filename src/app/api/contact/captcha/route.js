import { createCaptcha } from "@/lib/contactCaptcha";

export async function GET() {
  if (!process.env.CAPTCHA_SECRET) {
    console.error("CAPTCHA_SECRET is not configured");
    return Response.json(
      { error: "The security check is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const captcha = createCaptcha();
  return Response.json(captcha, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
