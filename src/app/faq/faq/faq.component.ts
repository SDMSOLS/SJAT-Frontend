import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import * as constants_url from "../../apiUrls/const";
import { NgoService } from 'src/app/ngo.service';
@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FAQComponent implements OnInit {

  btnValue: boolean = true;
  faqForm: FormGroup | any;
  profileImgaes: File | any;
  profilemain: boolean = true;
  public thumbnailPreview: any = null;
  selectedFiles: File[] | any;
  imagemain: any = [];
  imgUrl: any;
  previewUrl: any;
  isError = false;
  private _isDisabled!: boolean;
  profilePictures:any;
  faqList: any = [];
  faqlst: any;
  faqId: any;
  saveBtn: any;
  name: any;
  description: any;
  profilePicTouch: number = 0;
  question: any;
  answer: any;


  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.imgUrl = constants_url.imageUrl;
    this.faqForm = this.fb.group({
      question: ['', Validators.required],
      answer: ['', Validators.required],
    });
    this.getFaq();
  }
  getFaq() {
    this.httpService.getFaq().subscribe((res) => {
      if (res.responseCode === 200) {
        this.faqList = res.result;
    

      }
    })
  }
 


  onClick(): any {
	  if (this.faqForm.valid) {
	  const formdata = new FormData();
	    formdata.append("question", this.faqForm.value.question);
      formdata.append("answer", this.faqForm.value.answer);
	  this.httpService.addFaq(formdata).subscribe((res) => {
		if (res.responseCode === 200) {
		  this.toastr.success('', res.responseMessage,
			{ timeOut: 5000, progressBar: true })
      window.location.reload();
			// this.modalRef1.hide();
		}
	  });
	}else{
	  this.toastr.error('', 'Please Fill valid data.',
	  { timeOut: 5000, progressBar: true })
	}
  }
  public onClick2(data:any) {
    this.saveBtn = 0
    this.faqId = data._id;
    this.question = data.question;
    this.answer = data.answer;
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if ( this.faqForm.value.question != ''
      && this.faqForm.value.answer != ''
      ) {
      this.profilePicTouch = 1;
    }
    formData.append('faqId', this.faqId);
    formData.append('question', this.faqForm.value.question);
    formData.append('answer', this.faqForm.value.answer);
    if (this.faqForm.valid) {
      this.httpService.editFaq(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getFaq();
            window.location.reload();
          }
        });
    } else {
      this.toastr.error("", "Please Fill valid data.", {
        timeOut: 5000,
        progressBar: true,
        positionClass: "toast-top-center"
      });
    }
  }

}
