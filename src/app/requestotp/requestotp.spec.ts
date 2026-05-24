import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Requestotp } from './requestotp';

describe('Requestotp', () => {
  let component: Requestotp;
  let fixture: ComponentFixture<Requestotp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Requestotp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Requestotp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
