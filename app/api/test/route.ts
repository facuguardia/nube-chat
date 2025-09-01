import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "API funcionando correctamente",
    timestamp: new Date().toISOString(),
    env: {
      hasApiKey: !!process.env.OPENAI_API_KEY,
      apiKeyLength: process.env.OPENAI_API_KEY?.length || 0,
    },
  });
}
