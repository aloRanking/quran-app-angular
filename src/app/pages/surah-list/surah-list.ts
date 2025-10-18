import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuranService } from '../../services/quran-services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-surah-list',
  imports: [CommonModule],
  templateUrl: './surah-list.html',
  styleUrl: './surah-list.css'
})
export class SurahList implements OnInit{

  surahs: any[] = [];
  isLoading = true;

  constructor(private quranService: QuranService, private router: Router) {}

   ngOnInit() {
    this.quranService.getSurahs().subscribe({
      next: (data) => {
        this.surahs = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.log('❌ Error loading surahs:', err);
        this.isLoading = false;
      },
    });
  }

  openSurah(id: number) {
    this.router.navigate(['/surah', id]);
  }

}
