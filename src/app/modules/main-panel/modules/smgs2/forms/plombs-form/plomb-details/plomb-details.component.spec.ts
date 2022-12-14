import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlombDetailsComponent } from './plomb-details.component';

describe('PlombDetailsComponent', () => {
  let component: PlombDetailsComponent;
  let fixture: ComponentFixture<PlombDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlombDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlombDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
