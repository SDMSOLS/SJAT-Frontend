import { Component, OnInit, TemplateRef } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder, Form } from "@angular/forms";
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
  selector: 'app-terms',
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.css']
})
export class TermsComponent implements OnInit {
  // public Editor = ClassicEditor;
  form: FormGroup | any;
  subAdminToken: any;
  term: any;
  termId: any;
  public quillConfiguration = quillConfiguration;
  public quillPlaceHolder = 'Write your story';

  constructor(
    private SubadminBoard: NgoService,
    private toastr: ToastrService
    // private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.form = new FormGroup({
      termData: new FormControl('', [
        Validators.required
      ])
    });

    this.getAdminTerms();
  }

  getAdminTerms() {
    this.SubadminBoard.getAdminTerm().subscribe((res) => {
      if (res.responseCode === 200) {
        console.log(res);
        this.term = res.result.body;
        this.termId = res.result._id;
      }
    })
  }

  public onSave() {
    if (this.form.valid) {
      let reqOb = {
        "contentId": this.termId,
        "termsAndCondition": this.form.value.termData
      }
      this.SubadminBoard.updateAdminTerms(reqOb).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
          { timeOut: 5000, progressBar: true })
          this.getAdminTerms();
        } else {
          this.toastr.success('', res.responseMessage,
        { timeOut: 5000, progressBar: true })
        }
      }, (err) => {
        this.toastr.error('', err.error.responseMessage,
        { timeOut: 5000, progressBar: true })
      })
    }
  }

  // public onClick(template: TemplateRef<any>) {
  //   this.modalRef = this.modalService.show(template);
  // }

}

