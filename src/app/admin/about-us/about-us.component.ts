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
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent implements OnInit {

  form: FormGroup | any;
  aboutus: any;
  aboutId: any;
  public quillConfiguration = quillConfiguration;
  public quillPlaceHolder = 'Write your story';
  
  constructor(private httpService: NgoService,private toastr: ToastrService) { }

  ngOnInit() {
    
    this.form = new FormGroup({
      aboutData: new FormControl('', [
        Validators.required
      ])
    });
    this.getAllAboutUs();
  }

  getAllAboutUs() {
    var allReq = {
      "userType": 'aboutUs'
    }
    this.httpService.getAboutus(allReq)
      .subscribe((res) => {
        if (res.responseCode === 200) {
          this.aboutus = res.result.body;
          this.aboutId = res.result._id;
        }
      });
  }

  public onSave() {
    if (this.form.valid) {
      let reqOb = {
        "contentId": this.aboutId,
        "aboutUs": this.form.value.aboutData
      }
      this.httpService.updateaboutUs(reqOb).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success("", 'Updated', {
            timeOut: 5000,
            progressBar: true,
            positionClass: "toast-top-center"
          });
         
          this.getAllAboutUs();
        } else {
          // this.toastr.success(res.responseMessage);
          this.toastr.success("", res.responseMessage, {
            timeOut: 5000,
            progressBar: true,
            positionClass: "toast-top-center"
          });
         
        }
      }, (err) => {
        // this.toastr.error(err.error.responseMessage);
        this.toastr.error("", err.error.responseMessage, {
          timeOut: 5000,
          progressBar: true,
          positionClass: "toast-top-center"
        });
      })
    }
  }


}
