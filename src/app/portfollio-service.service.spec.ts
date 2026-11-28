/// <reference types="jasmine" />

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { PortfollioServiceService } from './portfollio-service.service';

describe('PortfollioServiceService', () => {
  let service: PortfollioServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(PortfollioServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
