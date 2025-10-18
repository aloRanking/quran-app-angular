import {  Routes } from '@angular/router';
import { SurahList} from './pages/surah-list/surah-list';
import { SurahDetail } from './pages/surah-detail/surah-detail';


export const routes: Routes = [
  { path: '', component: SurahList },
  { path: 'surah/:id', component: SurahDetail }
];





