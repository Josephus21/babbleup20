import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionList } from './list';

describe('ActionList', () => {
  let component: ActionList;
  let fixture: ComponentFixture<ActionList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActionList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActionList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
