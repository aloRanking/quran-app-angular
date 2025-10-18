export interface Ayah {
  numberInSurah: number;
  arabic: string;
  transliteration: string;
  translation: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  ayahs: Ayah[];
}