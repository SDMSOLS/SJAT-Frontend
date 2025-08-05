import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";
@Component({
  selector: 'app-member-details',
  templateUrl: './member-details.component.html',
  styleUrls: ['./member-details.component.css']
})
export class MemberDetailsComponent implements OnInit {

  btnValue: boolean = true;
  memberDetailsForm: FormGroup | any;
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
  employeeList: any = [];
  employeedetailsList: any;
  memberId: any;
  saveBtn: any;
  name: any;
  destination: any
  description: any;
  profilePicTouch: number = 0;
  emailId: any;
  mobileNo: any;


  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.imgUrl = constants_url.imageUrl;
    this.memberDetailsForm = this.fb.group({
      name: ['', Validators.required],
      destination: ['', Validators.required],
      emailId: ['', Validators.required],
      mobileNo: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.getMemberDetails();
  }
  getMemberDetails() {
    this.httpService.getMemberDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.employeedetailsList = res.result;
      

      }
    })
  }
  uploadImage(event: any, index: any) {
    if (event.target.files[0].size > 0) {
      if (event.target.files[0].type == 'image/jpeg' || event.target.files[0].type == 'image/png' || event.target.files[0].type == 'image/jpg') {
        this.selectedFiles[index] = <File>event.target.files[0];
        this.imagemain[index] = false;
        this.preview(index);
      } else {
        /* $("#uploadImg" + index).val(''); */
        this.toastr.error("Only jpg, jpeg and png file format are allowed");
      }
    } else {
      /*       $("#uploadImg" + index).val(''); */
      this.toastr.error("Not allow to upload zero bytes file");
      return;
    }

  }
  profilePicture(event: any) {
    if (event.target.files[0].size > 0) {
      if (event.target.files[0].type == 'image/jpeg' || event.target.files[0].type == 'image/png' || event.target.files[0].type == 'image/jpg') {
        this.profileImgaes = <File>event.target.files[0];
        this.profilemain = false;
        this.profilePicPreivew();
        this.isError = false;
      } else {
        /*         $("#thumbnail").val(''); */
        this.toastr.error("Only JPG, JPEG and PNG file formats are allowed");
      }
    } else {
      /* $("#thumbnail").val(''); */
      this.toastr.error("Not allowed to upload zero bytes file");
    }
  }
  profilePicPreivew() {
    // Show preview 
    var mimeType = this.profileImgaes.type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }
    var reader = new FileReader();
    reader.readAsDataURL(this.profileImgaes);
    reader.onload = (_event) => {
      this.thumbnailPreview = reader.result;
    }
  }
  preview(index: any) {
    // Show preview 
    var mimeType = this.selectedFiles[index].type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }

    var reader = new FileReader();
    reader.readAsDataURL(this.selectedFiles[index]);
    reader.onload = (_event) => {
      this.previewUrl[index] = reader.result;
    }
  }
  // onRemoveOnClose(type: any, index: any) {
  //   var flag = 0;
  //   if (type == 'thumb_image') {
  //     this.profilemain = true;
  //     this.thumbnailPreview = false;
  //     this.bannerPic = false;
  //     // this.bannerForm.setErrors({ 'invalid': true });
  //   }
  // }


  onRemoveOnClose(type: any, index: any) {
    var flag = 0;
    if (type == 'images') {
      this.imagemain[index] = true;
      this.previewUrl[index] = false;
      this.selectedFiles[index] = null;
    } else if (type == 'thumb_image') {
      this.profilemain = true;
      this.thumbnailPreview = false;
      this.profilePictures = false;

    }
  }
  onClick(): any {
	  if (this.memberDetailsForm.valid) {
	  const formdata = new FormData();
	    formdata.append("name", this.memberDetailsForm.value.name);
      formdata.append("destination", this.memberDetailsForm.value.destination);
      formdata.append("emailId", this.memberDetailsForm.value.emailId);
      formdata.append("mobileNo", this.memberDetailsForm.value.mobileNo);
      formdata.append("description", this.memberDetailsForm.value.description);
      formdata.append('profilePicture', this.profileImgaes);
	  this.httpService.addMemberDetails(formdata).subscribe((res) => {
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
    this.memberId = data._id;
    this.name = data.name;
    this.emailId = data.emailId;
    this.mobileNo = data.mobileNo;
    this.description = data.description;
    this.destination = data.destination;
    // this.date = new Date(data.date);
    this.profilePictures = data.uploadImages != null ? data.uploadImages : '';
    if (this.profilePictures != null) {
      this.profilemain = (this.profilePictures != null) ? false : true;
    }
    else {
      this.profilemain = true;
    }
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if (this.profilePictures == undefined && this.memberDetailsForm.value.name != ''
      && this.memberDetailsForm.value.emailId != '' && this.memberDetailsForm.value.mobileNo != '' && this.memberDetailsForm.value.description != ''
      ) {
      this.profilePicTouch = 1;
    }
    formData.append('memberId', this.memberId);
    formData.append('profilePicture', this.profileImgaes);
    formData.append('name', this.memberDetailsForm.value.name);
    formData.append('destination', this.memberDetailsForm.value.destination);
    formData.append('emailId', this.memberDetailsForm.value.emailId);
    formData.append('mobileNo', this.memberDetailsForm.value.mobileNo);
    formData.append('description', this.memberDetailsForm.value.description);
    if (this.memberDetailsForm.valid) {
      this.httpService.editMemberDetails(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getMemberDetails();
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
