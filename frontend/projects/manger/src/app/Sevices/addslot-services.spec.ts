import { TestBed } from '@angular/core/testing';

import { AddslotServices } from './addslot-services';

describe('AddslotServices', () => {
  let service: AddslotServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddslotServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
