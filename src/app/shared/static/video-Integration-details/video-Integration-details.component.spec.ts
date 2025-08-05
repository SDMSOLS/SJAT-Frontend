import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoIntegrationDetailsComponent } from './video-Integration-details.component';

describe('VideoIntegrationDetailsComponent', () => {
  let component: VideoIntegrationDetailsComponent;
  let fixture: ComponentFixture<VideoIntegrationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VideoIntegrationDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VideoIntegrationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
