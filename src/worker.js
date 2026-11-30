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
          return Response.json({
  answer: result.response || result.choices?.[0]?.message?.content || "AI tidak memberikan jawaban."
});
        }

        const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fast", {
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: message }
          ],
          max_tokens: 400
        });

        return Response.json({ answer: result.response || "AI tidak memberikan jawaban." });
      } catch (e) {
        return Response.json({ error: "AI error: " + e.message }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
