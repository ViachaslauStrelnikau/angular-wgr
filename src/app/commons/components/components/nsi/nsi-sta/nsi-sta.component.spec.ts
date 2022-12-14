import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiStaComponent } from './nsi-sta.component';

describe('NsiStaComponent', () => {
  let component: NsiStaComponent;
  let fixture: ComponentFixture<NsiStaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiStaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiStaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
