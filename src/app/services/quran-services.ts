import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Surah } from '../models/surah.model';

@Injectable({ providedIn: 'root' })
export class QuranService {
  private baseUrl = 'https://api.alquran.cloud/v1';

  constructor(private http: HttpClient) {}

  // Get all Surahs
//   getSurahs(): Observable<any> {
//     return this.http.get(`${this.baseUrl}/surah`);
//   }

//   // Get a specific Surah with all Ayahs
//   getSurahByNumber(number: number): Observable<any> {
//     return this.http.get(`${this.baseUrl}/surah/${number}`);
//   }

getSurahs(): Observable<any> {
    return this.http.get('assets/quran/surahs.json');
  }

  getSurahByNumber(number: number): Observable<any> {
    return this.http.get<Surah>(`assets/quran/surah_${number}.json`);
  }
}