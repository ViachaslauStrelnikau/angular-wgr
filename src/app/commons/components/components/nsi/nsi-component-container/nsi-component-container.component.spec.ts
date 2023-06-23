import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiComponentContainerComponent } from './nsi-component-container.component';

describe('NsiComponentContainerComponent', () => {
  let component: NsiComponentContainerComponent;
  let fixture: ComponentFixture<NsiComponentContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiComponentContainerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiComponentContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
