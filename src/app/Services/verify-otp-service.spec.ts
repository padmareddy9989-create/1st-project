import { TestBed } from '@angular/core/testing';

import { VeriyOtpService } from './veriy-otp-service';

describe('VeriyOtpService', () => {
  let service: VeriyOtpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VeriyOtpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
