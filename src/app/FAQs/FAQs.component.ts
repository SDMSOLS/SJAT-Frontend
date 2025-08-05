import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NgoService } from '../ngo.service';

@Component({
  selector: 'app-FAQs',
  templateUrl: './FAQs.component.html',
  styleUrls: ['./FAQs.component.scss']
})
export class FAQsComponent implements OnInit {
  faqs: any = [];
  faqId: any;
  question: any;
  answer: any;
  faqUserType: any;
  constructor(private httpService: NgoService,) { }

  ngOnInit(): void {
    this.getAllFaq();
  }

  getAllFaq() {
   
    this.httpService.getFaq()
      .subscribe((res) => {
        if (res.responseCode === 200) {
          this.faqs = res.result;
        }
      });
  }

  // getFaq() {
  //   this.httpService.getFaq().subscribe((res) => {
  //     if (res.responseCode === 200) {
  //       this.faqList = res.result;
    

  //     }
  //   })
  // }

}
