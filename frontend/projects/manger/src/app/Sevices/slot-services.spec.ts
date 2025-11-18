import { TestBed } from '@angular/core/testing';

import { SlotServices } from './slot-services';

describe('SlotServices', () => {
  let service: SlotServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SlotServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
