import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupAdd } from './add';

describe('GroupAdd', () => {
  let component: GroupAdd;
  let fixture: ComponentFixture<GroupAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
