import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurWorkDetailsComponent } from './our-work-details.component';

describe('OurWorkDetailsComponent', () => {
  let component: OurWorkDetailsComponent;
  let fixture: ComponentFixture<OurWorkDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OurWorkDetailsComponent]
    });
    fixture = TestBed.createComponent(OurWorkDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
