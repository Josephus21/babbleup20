import { TestBed } from '@angular/core/testing';

import { Fleetmanagement } from './fleetmanagement';

describe('Fleetmanagement', () => {
  let service: Fleetmanagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Fleetmanagement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
