import { Component, OnInit } from '@angular/core';
import { NgoService } from 'src/app/ngo.service';


@Component({
  selector: 'app-terms-and-condition',
  templateUrl: './terms-and-condition.component.html',
  styleUrls: ['./terms-and-condition.component.scss']
})
export class TermsAndConditionComponent implements OnInit {
  subAdminToken: any;
  term: any;
  termId: any;

  constructor(private SubadminBoard: NgoService,) { }

  ngOnInit(): void {
    this.getAdminTerms();
  }
  getAdminTerms() {
    this.SubadminBoard.getAdminTerm().subscribe((res) => {
      if (res.responseCode === 200) {
        console.log(res);
        this.term = res.result.body;
        this.termId = res.result._id;
      }
    })
  }

}
