import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators/contact";

function buildBackendUrl(baseUrl: string, path: string) {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const payload = contactSchema.parse(rawBody);

    const baseUrl = process.env.BACKEND_API_BASE_URL;
    const contactPath = process.env.BACKEND_CONTACT_PATH ?? "/api/contact";

    if (!baseUrl) {
      return NextResponse.json(
        {
          ok: false,
          message: "BACKEND_API_BASE_URL is not configured. Add it to your environment variables before deploying."
        },
        { status: 500 }
      );
    }

    const upstreamResponse = await fetch(buildBackendUrl(baseUrl, contactPath), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-portfolio-source": "vercel-frontend"
      },
      body: JSON.stringify(payload),
      cache: "no-store"
    });

    const contentType = upstreamResponse.headers.get("content-type") ?? "";

    if (contentType.includes("application/json")) {
      const upstreamJson = await upstreamResponse.json();
      return NextResponse.json(upstreamJson, { status: upstreamResponse.status });
    }

    const upstreamText = await upstreamResponse.text();

    return NextResponse.json(
      {
        ok: upstreamResponse.ok,
        message: upstreamText || (upstreamResponse.ok ? "Message sent successfully." : "Backend returned an unexpected response.")
      },
      { status: upstreamResponse.status }
    );
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json(
        {
          ok: false,
          message: error.message
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process the request."
      },
      { status: 500 }
    );
  }
}
