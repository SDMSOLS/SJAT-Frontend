import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyNewsEditComponent } from './my-news-edit.component';

describe('MyNewsEditComponent', () => {
  let component: MyNewsEditComponent;
  let fixture: ComponentFixture<MyNewsEditComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyNewsEditComponent]
    });
    fixture = TestBed.createComponent(MyNewsEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
