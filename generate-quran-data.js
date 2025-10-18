/**
 * Run: node generate-quran-data.js
 *
 * Generates:
 *   - src/assets/quran/surahs.json
 *   - src/assets/quran/surah_1.json ... surah_114.json
 *
 * Includes: Arabic, transliteration, and English translation (Sahih International)
 */

import fs from "fs";
import path from "path";
import https from "https";

const BASE_URL = "https://api.alquran.cloud/v1";
const OUT_DIR = "src/assets/quran";

// Helper to fetch JSON over HTTPS
async function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
  });
}

async function main() {
  console.log("🕌 Generating Quran JSON files...");
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // 1️⃣ Get all surahs metadata
  const surahsRes = await fetchJson(`${BASE_URL}/surah`);
  const surahs = surahsRes.data.map((s) => ({
    number: s.number,
    name: s.name,
    englishName: s.englishName,
    englishNameTranslation: s.englishNameTranslation,
    numberOfAyahs: s.numberOfAyahs,
  }));

  fs.writeFileSync(
    path.join(OUT_DIR, "surahs.json"),
    JSON.stringify(surahs, null, 2)
  );
  console.log("✅ surahs.json created");

  // 2️⃣ Download each surah (Arabic, transliteration, translation)
  for (const surah of surahs) {
    const number = surah.number;

    console.log(`📖 Fetching Surah ${number}: ${surah.englishName}`);

    const [arabicRes, translitRes, translationRes] = await Promise.all([
      fetchJson(`${BASE_URL}/surah/${number}/ar.alafasy`), // Arabic text
      fetchJson(`${BASE_URL}/surah/${number}/en.transliteration`), // Transliteration
      fetchJson(`${BASE_URL}/surah/${number}/en.sahih`), // Translation
    ]);

    const arabicAyahs = arabicRes.data.ayahs;
    const translitAyahs = translitRes.data.ayahs;
    const translationAyahs = translationRes.data.ayahs;

    const combinedAyahs = arabicAyahs.map((a, i) => ({
      numberInSurah: a.numberInSurah,
      arabic: a.text,
      transliteration: translitAyahs[i]?.text || "",
      translation: translationAyahs[i]?.text || "",
    }));

    const fullSurah = {
      number,
      name: surah.name,
      englishName: surah.englishName,
      englishNameTranslation: surah.englishNameTranslation,
      ayahs: combinedAyahs,
    };

    fs.writeFileSync(
      path.join(OUT_DIR, `surah_${number}.json`),
      JSON.stringify(fullSurah, null, 2)
    );
    console.log(`✅ Saved surah_${number}.json`);
  }

  console.log("🎉 All 114 surahs generated successfully!");
}

main().catch((err) => console.error("❌ Error:", err));