import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionAdd } from './add';

describe('ActionAdd', () => {
  let component: ActionAdd;
  let fixture: ComponentFixture<ActionAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActionAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActionAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
