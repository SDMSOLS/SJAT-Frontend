import { Component, OnInit, TemplateRef } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder } from "@angular/forms";
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
// import { ToastrService } from 'ngx-toastr';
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
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.css']
})
export class PrivacyComponent implements OnInit {
  
  form: FormGroup | any;
  privacy: any;
  privacyId: any;
  subAdminToken: any;
  public quillConfiguration = quillConfiguration;
  public quillPlaceHolder = 'Write your story';

  constructor(
    private SubadminBoard: NgoService,private toastr: ToastrService,
  ) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      privacyData: new FormControl('', [
        Validators.required
      ])
    });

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

  public onSave() {
    if (this.form.valid) {
      let reqOb = {
        "contentId": this.privacyId,
        "privacy": this.form.value.privacyData
      }
      this.SubadminBoard.updateAdminPrivacy(reqOb).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
        { timeOut: 5000, progressBar: true })
          this.getAdminPrivacy();
        } else {
          console.log("res==", res.responseMessage);
        }
      }, (err) => {
     
        this.toastr.error('', err.error.responseMessage,
        { timeOut: 5000, progressBar: true })
      })
    }
  }

}
