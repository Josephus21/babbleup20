import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceTypeList } from './list';

describe('ResourceTypeList', () => {
  let component: ResourceTypeList;
  let fixture: ComponentFixture<ResourceTypeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResourceTypeList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResourceTypeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
