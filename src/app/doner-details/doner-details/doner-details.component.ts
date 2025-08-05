import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";
@Component({
  selector: 'app-doner-details',
  templateUrl: './doner-details.component.html',
  styleUrls: ['./doner-details.component.css']
})
export class DonerDetailsComponent implements OnInit {

 
  btnValue: boolean = true;
  donerDetailsForm: FormGroup | any;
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
  donerList: any = [];
  donerlst: any;
  donerId: any;
  saveBtn: any;
  name: any;
  description: any;
  profilePicTouch: number = 0;
  emailId: any;
  mobileNo: any;
  amount: any;
  role: any;


  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.imgUrl = constants_url.imageUrl;
    this.donerDetailsForm = this.fb.group({
      name: ['', Validators.required],
      emailId: ['', Validators.required],
      mobileNo: ['', Validators.required],
      amount: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.role =  localStorage.getItem('role');
    this.getDonerDetails();
  }
  getDonerDetails() {
    this.httpService.getDonerDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.donerList = res.result;
       

      }
    })
  }
 


  onClick(): any {
	  if (this.donerDetailsForm.valid) {
	  const formdata = new FormData();
	    formdata.append("name", this.donerDetailsForm.value.name);
      formdata.append("emailId", this.donerDetailsForm.value.emailId);
      formdata.append("mobileNo", this.donerDetailsForm.value.mobileNo);
      formdata.append("amount", this.donerDetailsForm.value.amount);
      formdata.append("description", this.donerDetailsForm.value.description);
	  this.httpService.addDonerDetails(formdata).subscribe((res) => {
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
    this.donerId = data._id;
    this.name = data.name;
    this.amount = data.amount;
    this.emailId = data.emailId;
    this.mobileNo = data.mobileNo;
    this.description = data.description;
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if ( this.donerDetailsForm.value.name != ''&& this.donerDetailsForm.value.emailId != ''&& this.donerDetailsForm.value.mobileNo != ''
      && this.donerDetailsForm.value.description != ''&& this.donerDetailsForm.value.amount != ''
      ) {
      this.profilePicTouch = 1;
    }
    formData.append('donerId', this.donerId);
    formData.append('name', this.donerDetailsForm.value.name);
    formData.append('emailId', this.donerDetailsForm.value.emailId);
    formData.append('mobileNo', this.donerDetailsForm.value.mobileNo);
    formData.append('amount', this.donerDetailsForm.value.amount);
    formData.append('description', this.donerDetailsForm.value.description);
    if (this.donerDetailsForm.valid) {
      this.httpService.editDonerDetails(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getDonerDetails();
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

