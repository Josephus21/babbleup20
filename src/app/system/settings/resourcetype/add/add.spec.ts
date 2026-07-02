import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceTypeAdd } from './add';

describe('ResourceTypeAdd', () => {
  let component: ResourceTypeAdd;
  let fixture: ComponentFixture<ResourceTypeAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResourceTypeAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResourceTypeAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
