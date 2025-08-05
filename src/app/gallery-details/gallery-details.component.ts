import { Component } from '@angular/core';
import { NgoService } from '../ngo.service';
import { Router } from '@angular/router';
import * as constants_url from "../apiUrls/const";

@Component({
  selector: 'app-gallery-details',
  templateUrl: './gallery-details.component.html',
  styleUrls: ['./gallery-details.component.css']
})
export class GalleryDetailsComponent {
  galleryList: any;
  imgUrl: any;
  constructor(private httpService: NgoService,
    private router: Router,

  ) {
  }

  ngOnInit(): void {
    this.imgUrl = constants_url.imageUrl;
    this.getGalleryDetails();
  }
  getGalleryDetails() {
    this.httpService.getGallery().subscribe((res) => {
      if (res.responseCode === 200) {
        this.galleryList = res.result;
       

      }
    })
  }
  // onGetNewsList(categoryList: any) {

  //   if (categoryList && categoryList._id) {
  //     let name = categoryList.name.indexOf('.') > -1 ? categoryList.name.slice(0, (categoryList.name.length - 1)) :
  //       categoryList.name;
  //     this.router.navigate(['/category', name.replace(/\s+/g, '-').replace(/\//g, '-'), categoryList._id]);
  //     setInterval( () => {
  //       window.location.reload();
  //    }, 2000);
  //   }

  // }
}

