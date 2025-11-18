import { TestBed } from '@angular/core/testing';

import { ParkingServices } from './parking-services';

describe('ParkingServices', () => {
  let service: ParkingServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParkingServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
