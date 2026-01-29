import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmiCalc } from './emi-calc';

describe('EmiCalc', () => {
  let component: EmiCalc;
  let fixture: ComponentFixture<EmiCalc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmiCalc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmiCalc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
