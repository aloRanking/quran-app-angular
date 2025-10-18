import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { QuranService } from '../../services/quran-services';
import { Surah } from '../../models/surah.model';

@Component({
  selector: 'app-surah-detail',
  imports: [CommonModule],
  templateUrl: './surah-detail.html',
  styleUrl: './surah-detail.css'
})
export class SurahDetail implements OnInit {
  surah?: Surah;
  isLoading = true;

   constructor(
    private route: ActivatedRoute,
    private router: Router,
    private quranService: QuranService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.quranService.getSurahByNumber(id).subscribe((res) => {
      this.surah = res;
      this.isLoading = false;
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
