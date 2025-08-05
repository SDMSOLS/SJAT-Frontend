import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service'
@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class ContactusComponent implements OnInit  {
  contactUsForm: FormGroup | any;
  firstName: any;
  lastName: any;
  subject: any;
  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }

  ngOnInit(): void {
    this.contactUsForm = this.fb.group({
      firstName: ['', ([Validators.required, Validators.minLength(2)])],
      lastName: ['', ([Validators.required, Validators.minLength(2)])],
      emailId: ['',Validators.required],
      mobileNumber: ['', Validators.required],
      description: ['', Validators.required],

    });

  }
  onClickContact(): any {
    if (this.contactUsForm.value.firstName !='' && this.contactUsForm.value.mobileNumber !='' && this.contactUsForm.value.emailId !=''
    && this.contactUsForm.value.description !='') {
      const formdata = new FormData();
      formdata.append("firstName", this.contactUsForm.value.firstName);
      formdata.append("lastName", this.contactUsForm.value.lastName);
      formdata.append("emailId", this.contactUsForm.value.emailId);
      formdata.append("mobileNumber", this.contactUsForm.value.mobileNumber);
      formdata.append("subject", this.subject);
      formdata.append("description", this.contactUsForm.value.description);
      this.httpService.userContactUs(formdata).subscribe((res) => {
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
