import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VgctgrTreeComponent } from './vgctgr-tree.component';

describe('VgctgrTreeComponent', () => {
  let component: VgctgrTreeComponent;
  let fixture: ComponentFixture<VgctgrTreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VgctgrTreeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VgctgrTreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
