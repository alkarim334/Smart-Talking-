import { createClient } from "npm:@supabase/supabase-js@2";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type" };
const S = { type: "STRING" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const fail = (m: string, status: number) => new Response(m, { status, headers: cors });
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!);
  const { data: { user } } = await db.auth.getUser((req.headers.get("Authorization") ?? "").replace("Bearer ", ""));
  if (!user) return fail("Belum login", 401);
  const p = await req.json();
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: `Bantu user menjawab temannya. jawaban_en: Inggris sederhana, 1-3 kalimat, sebagai user. jawaban_id: artinya dalam Indonesia natural. Jangan mengarang pengalaman yang tidak ada di profil.\nProfil: ${p.profil}\nRiwayat: ${JSON.stringify(p.riwayat)}` }] },
    contents: [{ role: "user", parts: [{ text: p.text }] }],
    generationConfig: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties: { jawaban_en: S, jawaban_id: S }, required: ["jawaban_en", "jawaban_id"] } },
  });
  let res: Response | undefined;
  for (const m of ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-3.1-flash-lite"]) {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,
      { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": Deno.env.get("GEMINI_API_KEY")! }, body });
    if (res.status !== 404 && res.status !== 429) break;
  }
  if (!res!.ok) return fail("Gemini " + res!.status, 502);
  return new Response((await res!.json()).candidates[0].content.parts[0].text, { headers: { ...cors, "Content-Type": "application/json" } });
});
