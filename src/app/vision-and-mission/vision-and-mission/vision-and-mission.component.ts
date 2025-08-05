import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import * as constants_url from "../../apiUrls/const";
import { NgoService } from 'src/app/ngo.service';
@Component({
  selector: 'app-vision-and-mission',
  templateUrl: './vision-and-mission.component.html',
  styleUrls: ['./vision-and-mission.component.css']
})
export class VisionAndMissionComponent implements OnInit {
  btnValue: boolean = true;
  visionMissionForm: FormGroup | any;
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
  visionMissList: any = [];
  visionMisionList: any;
  visionMissionId: any;
  saveBtn: any;
  title: any;
  description: any;
  profilePicTouch: number = 0;
  visionMissionList: any = [];
  type: any;

  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.imgUrl = constants_url.imageUrl;
    this.visionMissionForm = this.fb.group({
      title: ['', Validators.required],
      type: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.getVisionMission();
    this.visionMissionList = [
      {
        id: 'Vision',
        text: 'Vision'
      },
      {
        id: 'Mission',
        text: 'Mission'
      },
    ];
  }
  getVisionMission() {
    this.httpService.getVisionMission().subscribe((res) => {
      if (res.responseCode === 200) {
        this.visionMisionList = res.result;
       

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
	  if (this.visionMissionForm.valid) {
	  const formdata = new FormData();
	    formdata.append("title", this.visionMissionForm.value.title);
      formdata.append("type", this.visionMissionForm.value.type);
      formdata.append("description", this.visionMissionForm.value.description);
      formdata.append('profilePicture', this.profileImgaes);
	  this.httpService.addVisionMission(formdata).subscribe((res) => {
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
    this.visionMissionId = data._id;
    this.title = data.title;
    this.type = data.type;
    this.description = data.description;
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
    if (this.profilePictures == undefined && this.visionMissionForm.value.title != ''
      && this.visionMissionForm.value.description != '' && this.visionMissionForm.value.type != ''
      ) {
      this.profilePicTouch = 1;
    }
    formData.append('visionMissionId', this.visionMissionId);
    formData.append('profilePicture', this.profileImgaes);
    formData.append("title", this.visionMissionForm.value.title);
      formData.append("type", this.visionMissionForm.value.type);
    formData.append('description', this.visionMissionForm.value.description);
    if (this.visionMissionForm.valid) {
      this.httpService.editVisionMission(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getVisionMission();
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

