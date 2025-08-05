import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NgoService } from 'src/app/ngo.service';

@Component({
  selector: 'app-video-Integration-details',
  templateUrl: './video-Integration-details.component.html',
  styleUrls: ['./video-Integration-details.component.scss']
})
export class VideoIntegrationDetailsComponent implements OnInit {
  title = 'Angular Search Using ng2-search-filter';
  searchText: any;
  searchData: any = '';
  recipesDetailsList: any;
  urlSafe!: SafeResourceUrl;
  finalYtubeList: any = [];
  page: any = 1;


  constructor(
    private httpService: NgoService, 
    private toastr: ToastrService,
    public sanitizer: DomSanitizer
    ) { }

  ngOnInit(): void {
    this.getVideoDetails();
  }
  getVideoDetails(){
    
    var reqOb = {
      "searchKey": this.searchData
    }
    this.httpService.getVideoDetails(/* reqOb */).subscribe((res) => {
      if (res.responseCode === 200) {
        //var iFrameYoutube = document.getElementById("iFrameYoutube") as HTMLIFrameElement
        this.recipesDetailsList = res.result;
        for(var i=0;i<this.recipesDetailsList.length;i++){
          this.urlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.recipesDetailsList[i].description);
           this.finalYtubeList.push([this.urlSafe,this.recipesDetailsList[i].name])
        }
        //this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
        //iFrameYoutube.src = this.recipesDetailsList[0].description;
      }
    })
  }
  

}
