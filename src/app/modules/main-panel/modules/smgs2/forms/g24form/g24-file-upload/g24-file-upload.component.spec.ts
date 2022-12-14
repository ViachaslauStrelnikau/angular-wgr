import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G24FileUploadComponent } from './g24-file-upload.component';

describe('G24FileUploadComponent', () => {
  let component: G24FileUploadComponent;
  let fixture: ComponentFixture<G24FileUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G24FileUploadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G24FileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
