import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YtubeVideoComponent } from './ytube-video.component';

describe('YtubeVideoComponent', () => {
  let component: YtubeVideoComponent;
  let fixture: ComponentFixture<YtubeVideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ YtubeVideoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YtubeVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
