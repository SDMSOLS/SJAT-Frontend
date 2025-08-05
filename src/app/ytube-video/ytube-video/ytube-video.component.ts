import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";
@Component({
  selector: 'app-ytube-video',
  templateUrl: './ytube-video.component.html',
  styleUrls: ['./ytube-video.component.css']
})
export class YtubeVideoComponent implements OnInit {

  btnValue: boolean = true;
  videoForm: FormGroup | any;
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
  videoList: any = [];
  videolst: any;
  videoId: any;
  saveBtn: any;
  name: any;
  description: any;
  profilePicTouch: number = 0;


  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.imgUrl = constants_url.imageUrl;
    this.videoForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.getVideo();
  }
  getVideo() {
    this.videoList = [];
    this.httpService.getVideo().subscribe((res) => {
      if (res.responseCode === 200) {
        this.videoList = res.result;

      }
    })
  }
 
  onClick(): any {
	  if (this.videoForm.valid) {
	  const formdata = new FormData();
	    formdata.append("name", this.videoForm.value.name);
      formdata.append("description", this.videoForm.value.description);
	  this.httpService.addVideo(formdata).subscribe((res) => {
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
    this.videoId = data._id;
    this.name = data.name;
    this.description = data.description;
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if ( this.videoForm.value.name != ''
      && this.videoForm.value.description != ''
      ) {
      this.profilePicTouch = 1;
    }
    formData.append('videoId', this.videoId);
    formData.append('name', this.videoForm.value.name);
    formData.append('description', this.videoForm.value.description);
    if (this.videoForm.valid) {
      this.httpService.editVideo(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getVideo();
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


