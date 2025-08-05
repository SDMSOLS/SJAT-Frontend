import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonerDetailsComponent } from './doner-details.component';

describe('DonerDetailsComponent', () => {
  let component: DonerDetailsComponent;
  let fixture: ComponentFixture<DonerDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DonerDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonerDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
