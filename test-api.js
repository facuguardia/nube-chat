const OpenAI = require("openai");
require("dotenv").config({ path: ".env.local" });

async function testOpenAI() {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    console.log("API Key encontrada:", !!apiKey);
    console.log("Longitud de API Key:", apiKey?.length);

    if (!apiKey) {
      console.error("❌ No se encontró la API key");
      return;
    }

    const openai = new OpenAI({
      apiKey: apiKey,
    });

    console.log("🔍 Probando conexión con OpenAI...");

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: "Hola, responde solo 'Hola mundo'",
        },
      ],
      max_tokens: 10,
    });

    console.log("✅ Conexión exitosa!");
    console.log("Respuesta:", completion.choices[0]?.message?.content);
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error("Código:", error.code);
    console.error("Tipo:", error.type);
  }
}

testOpenAI();
