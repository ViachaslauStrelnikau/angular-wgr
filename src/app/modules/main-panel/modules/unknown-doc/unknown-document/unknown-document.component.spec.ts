import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnknownDocumentComponent } from './unknown-document.component';

describe('UnknownDocumentComponent', () => {
  let component: UnknownDocumentComponent;
  let fixture: ComponentFixture<UnknownDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnknownDocumentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnknownDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
