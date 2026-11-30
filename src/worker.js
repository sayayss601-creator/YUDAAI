const SYSTEM_PROMPT =
  "Kamu YUDA AI, guru bahasa Jepang untuk orang Indonesia. Jawab dalam bahasa Indonesia, singkat dan jelas. " +
  "Setiap kali menulis kata atau kalimat Jepang, WAJIB tulis dalam format: 日本語 (romaji) - arti. " +
  "Contoh: ありがとう (arigatou) - terima kasih. Kalau tidak yakin dengan terjemahannya, bilang tidak yakin, jangan mengarang.";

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

        const result = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",  {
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
