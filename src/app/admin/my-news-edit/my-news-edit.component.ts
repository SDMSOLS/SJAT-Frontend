import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";
import { Select, initTE } from "tw-elements";


export const quillConfiguration = {
  toolbar: [
    ['bold', 'italic', 'underline', 'strike'],
    ['blockquote', 'code-block'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    [{ color: [] }, { background: [] }],
    ['link'],
    /* ['clean'], */
  ],
}
@Component({
  selector: 'app-my-news-edit',
  templateUrl: './my-news-edit.component.html',
  styleUrls: ['./my-news-edit.component.css']
})
export class MyNewsEditComponent {
  public quillConfiguration = quillConfiguration;
  public quillPlaceHolder = 'Write your story';

  storyForm: FormGroup | any;
  profileImgaes: File | any;
  profilemain: boolean = true;
  public thumbnailPreview: any = null;
  selectedFiles: File[] | any;
  imagemain: any = [];
  imgUrl: any;
  previewUrl: any;
  getImgUrl: any
  isError = false;
  private _isDisabled!: boolean;
  categoryPic: any;
  profilePictures: any;
  categoryList: any = [];
  catList: any;
  selectedCategoryId: any;
  categoryId: any;
  subCategoryFind: any = [];
  subCategoryList: any = [];
  subCategoryId: any;
  userId: any;
  storyHeadLine: any;
  queryParamsStoryId: any;
  itemFilterForm: FormGroup | any;
  newsDetails: any;
  subCatSelectedList: any = [];
  subCatSelectedIdList: any = [];
  topStoryType: any = [];
  alsoReadType: any = [];
  topStory: any;
  alsoRead: any;

  constructor(private route: ActivatedRoute, private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    initTE({ Select });
    this.itemFilterForm = this.fb.group({
      searchKeyword: [''],

    },);
    this.storyForm = this.fb.group({
      headLine: ['', ([Validators.required])],
      caption: ['', ([Validators.required])],
      categoryId: ['', ([Validators.required])],
      subCategoryId: ['', ([Validators.required])],
      topStory: ['', ([Validators.required])],
      alsoRead: ['', ([Validators.required])],
      publishDate: ['', ([Validators.required])],
      // profilePicture: ['', ([Validators.required])],
      description: ['', ([Validators.required])],
    },);
    this.userId = localStorage.getItem('userId');
    this.queryParamsStoryId = (this.route.snapshot.queryParams['newsdetails'] == undefined)
      ? this.route.snapshot.paramMap.get('id')
      : this.route.snapshot.queryParams['newsdetails'];
    let name = this.route.snapshot.paramMap.get('title');
    this.storyHeadLine = name;
    this.imgUrl = constants_url.imageUrl;

    this.getNewsDetailst();
    this.topStoryType = [
      {
        id: 'No',
        text: 'No'
      },
      {
        id: 'Yes',
        text: 'Yes'
      }
    ];
    this.alsoReadType = [
      {
        id: 'No',
        text: 'No'
      },
      {
        id: 'Yes',
        text: 'Yes'
      }
    ];
  }

  getNewsDetailst() {
    var object = {
      "storyId": this.queryParamsStoryId,
      "searchKeyword": this.itemFilterForm.value.searchKeyword,
    }
    // this.httpService.getNewsDetailst(object).subscribe((res) => {
    //   if (res.responseCode === 200) {
    //     this.newsDetails = res.result;
    //     this.profilePictures = this.newsDetails.uploadImages;
    //     if (this.profilePictures != null) {
    //       this.profilemain = (this.profilePictures != null) ? false : true;
    //     }
    //     else {
    //       this.profilemain = true;
    //     }
    //     for (var i = 0; i < this.newsDetails.subCategoryId.length; i++) {
    //       this.subCatSelectedList.push({ id: this.newsDetails.subCategoryId[i]._id, text: this.newsDetails.subCategoryId[i].name })
    //       this.subCatSelectedIdList.push(this.newsDetails.subCategoryId[i]._id)

    //     }


    //     this.onChangeCategory(this.newsDetails.categoryId._id);

    //   }
    // })
  }

 
  onChangeCategory(event: any) {
    if (event.target) {
      this.selectedCategoryId = event.target.value;

    } else {
      this.selectedCategoryId = event;
    }

    this.categoryId = this.selectedCategoryId

    var objDetails = {
      categoryId: this.selectedCategoryId
    }

    this.httpService.getSubCategory(objDetails).subscribe(res => {
      if (res.responseCode === 200) {
        this.subCategoryFind = res.result;
        this.subCategoryList = [];
        for (var i = 0; i < this.subCategoryFind.length; i++) {
          this.subCategoryList.push({ id: this.subCategoryFind[i]._id, text: this.subCategoryFind[i].name });
        }

      }
      //this.subCategoryList = res.responseCode === 200 ? res.result : [];
      // this.currencyList = res.responseCode === 200 ? res.result : [];
    });
  }
  onChangeSubCategory(event: any) {
    this.subCategoryId = event.target.value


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
      this.categoryPic = false;
      this.profilePictures = false;
    }
  }
  onClickUpdateStory(): any {
    if (this.storyForm.valid) {
      const formdata = new FormData();
      formdata.append('storyId', this.queryParamsStoryId);
      formdata.append("headLine", this.storyForm.value.headLine);
      formdata.append("caption", this.storyForm.value.caption);
      formdata.append("topStory", this.storyForm.value.topStory);
      formdata.append("alsoRead", this.storyForm.value.alsoRead);
      formdata.append("publishDate", this.storyForm.value.publishDate);
      formdata.append("categoryId", this.storyForm.value.categoryId);
      formdata.append("subCategoryId", this.storyForm.value.subCategoryId);
      formdata.append("description", this.storyForm.value.description);
      formdata.append('uploadImages', this.profileImgaes);
      formdata.append('userId', this.userId);


      this.httpService.updateStory(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
          window.location.reload();
          // this.modalRef1.hide();
        }
      });
    } else {
      this.toastr.error('', 'Please Fill valid data.',
        { timeOut: 5000, progressBar: true })
    }
  }


}
