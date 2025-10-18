import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurahList } from './surah-list';

describe('SurahList', () => {
  let component: SurahList;
  let fixture: ComponentFixture<SurahList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurahList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurahList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
