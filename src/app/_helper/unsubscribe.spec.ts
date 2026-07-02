import { TestBed } from '@angular/core/testing';

import { Unsubscribe } from './unsubscribe';

describe('Unsubscribe', () => {
  let service: Unsubscribe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Unsubscribe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
