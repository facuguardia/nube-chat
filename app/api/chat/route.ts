import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(request: NextRequest) {
  try {
    // Check if API key is available
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("OPENAI_API_KEY no está configurada");
      return NextResponse.json(
        { error: "API key no configurada" },
        { status: 500 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json({ error: "Mensaje requerido" }, { status: 400 });
    }

    console.log(
      "Iniciando request a OpenAI con mensaje:",
      message.substring(0, 50) + "..."
    );

    // Initialize OpenAI client
    const openai = new OpenAI({
      apiKey: apiKey,
    });

    // Make request to OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "Eres un asistente AI útil y amigable. Responde de manera clara y concisa en español.",
        },
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response =
      completion.choices[0]?.message?.content ||
      "No se pudo generar una respuesta";

    console.log(
      "Respuesta de OpenAI recibida:",
      response.substring(0, 50) + "..."
    );

    return NextResponse.json({ message: response });
  } catch {
    console.error("Error detallado en la API de chat:");
  }

  return NextResponse.json({ error: `Error del servidor` }, { status: 500 });
}
