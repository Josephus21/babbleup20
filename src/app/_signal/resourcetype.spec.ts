import { TestBed } from '@angular/core/testing';

import { Resourcetype } from './resourcetype';

describe('Resourcetype', () => {
  let service: Resourcetype;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Resourcetype);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
