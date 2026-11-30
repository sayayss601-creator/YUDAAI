const SYSTEM_PROMPT =
  "Kamu YUDA AI, asisten belajar bahasa Jepang. Jawab dalam bahasa Indonesia yang singkat dan jelas. " +
  "Kalau memberi contoh Jepang, tulis tulisan Jepang, romaji, dan artinya.";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const { message } = await request.json();

        if (!message || message.length > 1000) {
          return Response.json({ error: "Pesan kosong atau terlalu panjang." }, { status: 400 });
        }

        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${env.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: message }
            ]
          })
        });

        const data = await res.json();

        if (!res.ok) {
          return Response.json(
            { error: data.error?.message || "OpenAI error." },
            { status: 502 }
          );
        }

        return Response.json({ answer: data.choices[0].message.content });
      } catch (e) {
        return Response.json({ error: "Server error." }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
