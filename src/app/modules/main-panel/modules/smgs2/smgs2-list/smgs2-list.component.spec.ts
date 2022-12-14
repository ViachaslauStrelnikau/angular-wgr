import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smgs2List } from './smgs2-list.component';

describe('Smgs2Component', () => {
  let component: Smgs2List;
  let fixture: ComponentFixture<Smgs2List>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Smgs2List ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smgs2List);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
