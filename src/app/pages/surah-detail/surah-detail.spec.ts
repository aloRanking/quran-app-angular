import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurahDetail } from './surah-detail';

describe('SurahDetail', () => {
  let component: SurahDetail;
  let fixture: ComponentFixture<SurahDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurahDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurahDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
