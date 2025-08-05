import { Component, OnInit } from '@angular/core';
import { NgoService } from 'src/app/ngo.service';


@Component({
  selector: 'app-privacypolicy',
  templateUrl: './privacypolicy.component.html',
  styleUrls: ['./privacypolicy.component.scss']
})
export class PrivacypolicyComponent implements OnInit {
  privacy: any;
  privacyId: any;
  subAdminToken: any;
  constructor(private SubadminBoard: NgoService,) { }

  ngOnInit(): void {
    this.getAdminPrivacy();
  }
  getAdminPrivacy() {
    this.SubadminBoard.getAdminPrivacy(this.subAdminToken).subscribe((res) => {
      if (res.responseCode === 200) {
        this.privacy = res.result.body;
        this.privacyId = res.result._id;
      }
    })
  }
 

}
