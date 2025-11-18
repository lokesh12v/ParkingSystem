import { TestBed } from '@angular/core/testing';

import { FlatServices } from './flat-services';

describe('FlatServices', () => {
  let service: FlatServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlatServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
