import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";
@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {
  btnValue: boolean = true;
  employeeDetailsForm: FormGroup | any;
  profileImgaes: File | any;
  profilemain: boolean = true;
  public thumbnailPreview: any = null;
  selectedFiles: File[] | any;
  imagemain: any = [];
  imgUrl: any;
  previewUrl: any;
  isError = false;
  private _isDisabled!: boolean;
  profilePictures: any;
  employeeList: any = [];
  employeedetailsList: any;
  employeeId: any;
  saveBtn: any;
  name: any;
  description: any;
  profilePicTouch: number = 0;
  emailId: any;
  destination: any;
  mobileNo: any;
  volunteerId: any;
  dob: any;
  adharCardNoOrPanCard: any;
  address: any;
  getImgUrl: any;
  role: any;

  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor(private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.imgUrl = constants_url.imageUrl;
    this.employeeDetailsForm = this.fb.group({
      name: ['', Validators.required],
      employeeId: ['', Validators.required],
      mobileNo: ['', Validators.required],
      address: ['', Validators.required],
      dob: ['', Validators.required],
      adharCardNoOrPanCard: ['', Validators.required],
    });
    this.role = localStorage.getItem('role');
    this.getEmployeeDetails();
  }
  getEmployeeDetails() {
    this.httpService.getEmployeeDetails().subscribe((res) => {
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
    if (this.profileImgaes == undefined || this.profileImgaes == ''
      || this.profileImgaes == null) {
      this.toastr.error('', 'Please Upload Employee Image.',
        { timeOut: 5000, progressBar: true })
        return;
    }
    if (this.employeeDetailsForm.valid) {
      const formdata = new FormData();
      formdata.append("name", this.employeeDetailsForm.value.name);
      formdata.append("employeeId", this.employeeDetailsForm.value.employeeId);
      formdata.append("adharCardNoOrPanCard", this.employeeDetailsForm.value.adharCardNoOrPanCard);
      formdata.append("address", this.employeeDetailsForm.value.address);
      formdata.append("mobileNo", this.employeeDetailsForm.value.mobileNo);
      formdata.append("dob", this.employeeDetailsForm.value.dob);
      formdata.append('profilePicture', this.profileImgaes);
      this.httpService.addEmployeeDetails(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
          window.location.reload();
          // this.modalRef1.hide();
        } else if (res.responseCode === 201) {
          this.toastr.error('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
        }
      });
    } else {
      this.toastr.error('', 'Please Fill valid data.',
        { timeOut: 5000, progressBar: true })
    }
  }
  public onClick2(data: any) {
    this.saveBtn = 0
    this.employeeId = data.employeeId;
    this.volunteerId = data._id;

    this.name = data.name;
    this.address = data.address;
    this.adharCardNoOrPanCard = data.adharCardNoOrPanCard;
    this.mobileNo = data.mobileNo;
    // this.description = data.description;
    this.dob = data.dob;
    this.profilePictures = data.uploadImages != null ? data.uploadImages : '';
    if (this.profilePictures != null && this.profilePictures != '' && this.profilePictures != undefined) {
      this.profilemain = (this.profilePictures != null) ? false : true;
    }
    else {
      this.profilemain = true;
    }
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if (this.profilePictures == undefined && this.employeeDetailsForm.value.name != ''
      && this.employeeDetailsForm.value.emailId != '' && this.employeeDetailsForm.value.mobileNo != '' && this.employeeDetailsForm.value.description != ''
    ) {
      this.profilePicTouch = 1;
    }
    formData.append('employeeId', this.employeeId);
    formData.append('profilePicture', this.profileImgaes);
    formData.append("name", this.employeeDetailsForm.value.name);
    formData.append("adharCardNoOrPanCard", this.employeeDetailsForm.value.adharCardNoOrPanCard);
    formData.append("address", this.employeeDetailsForm.value.address);
    formData.append("mobileNo", this.employeeDetailsForm.value.mobileNo);
    formData.append("dob", this.employeeDetailsForm.value.dob);
    formData.append('volunteerId', this.volunteerId);
    if (this.employeeDetailsForm.valid) {
      this.httpService.editEmployeeDetails(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getEmployeeDetails();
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
  downloadRegistration() {
    window.open(this.imgUrl + '/admin/download-employee-record');
  }

}


