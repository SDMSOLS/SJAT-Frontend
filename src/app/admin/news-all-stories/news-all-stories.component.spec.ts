import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsAllStoriesComponent } from './news-all-stories.component';

describe('NewsAllStoriesComponent', () => {
  let component: NewsAllStoriesComponent;
  let fixture: ComponentFixture<NewsAllStoriesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewsAllStoriesComponent]
    });
    fixture = TestBed.createComponent(NewsAllStoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
