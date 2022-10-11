import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LangComboComponent } from './lang-combo.component';

describe('LangComboComponent', () => {
  let component: LangComboComponent;
  let fixture: ComponentFixture<LangComboComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LangComboComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LangComboComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
