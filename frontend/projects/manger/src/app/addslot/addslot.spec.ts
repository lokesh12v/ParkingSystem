import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Addslot } from './addslot';

describe('Addslot', () => {
  let component: Addslot;
  let fixture: ComponentFixture<Addslot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Addslot]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Addslot);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
