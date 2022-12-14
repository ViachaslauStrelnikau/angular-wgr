import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiFieldsOptComponent } from './nsi-fields-opt.component';

describe('NsiFieldsOptComponent', () => {
  let component: NsiFieldsOptComponent;
  let fixture: ComponentFixture<NsiFieldsOptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiFieldsOptComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiFieldsOptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
