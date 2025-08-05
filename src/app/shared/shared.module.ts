
// import { QuillModule } from 'ngx-quill';

import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { HomeComponent } from "../home/home.component";
import { SigninComponent } from "../signin/signin.component";
import { LoginComponent } from "../login/login.component";
import { userResetPasswordComponent } from "../userResetPassword/userResetPassword.component";
import { userOtpVerificationComponent } from "../userOtpVerification/userOtpVerification.component";
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { AdminHeaderComponent } from "../admin-header/admin-header.component";
import { ContactusComponent } from "./static/contactus/contactus.component";
import { PrivacypolicyComponent } from "./static/privacypolicy/privacypolicy.component";
import { TermsAndConditionComponent } from "./static/terms-and-condition/terms-and-condition.component";
import { AboutComponent } from "./static/about/about.component";
import { NewsAllStoriesComponent } from "../admin/news-all-stories/news-all-stories.component";
import { EditprofileComponent } from "../admin/editprofile/editprofile.component";
import { ChangepasswordComponent } from "../admin/changepassword/changepassword.component";
import { PrivacyComponent } from "../admin/privacy/privacy.component";
import { TermsComponent } from "../admin/terms/terms.component";
import { AboutUsComponent } from "../admin/about-us/about-us.component";
import { MyNewsEditComponent } from "../admin/my-news-edit/my-news-edit.component";
import { NewsDashboardComponent } from "../admin/news-dashboard/news-dashboard.component";
import { LeftAsideComponent } from "../left-aside/left-aside.component";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { MaterialModule } from "./material.module";
import { ToastrModule } from "ngx-toastr";
import { QuillModule } from 'ngx-quill';
import { NgOtpInputModule } from 'ng-otp-input';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { contactUsListComponent } from "../contactUsList/contactUsList.component";
import { GalleryComponent } from "../gallery/gallery.component";
import { OurWorkComponent } from "../our-work/our-work/our-work.component";
import { YtubeVideoComponent } from "../ytube-video/ytube-video/ytube-video.component";
import { EmployeeDetailsComponent } from "../employee-details/employee-details/employee-details.component";
import { MemberDetailsComponent } from "../member-details/member-details/member-details.component";
import { DonerDetailsComponent } from "../doner-details/doner-details/doner-details.component";
import { VideoIntegrationDetailsComponent } from "./static/video-Integration-details/video-Integration-details.component";
import { GalleryDetailsComponent } from "../gallery-details/gallery-details.component";
import { NgxPaginationModule } from 'ngx-pagination';
import { OurWorkDetailsComponent } from "../our-work-details/our-work-details.component";
import { VisionAndMissionComponent } from "../vision-and-mission/vision-and-mission/vision-and-mission.component";
import { DonationComponent } from "../donation/donation.component";
import { MemberListComponent } from "../member-list/member-list/member-list.component";
import { CommentComponent } from "../comment/comment/comment.component";
import { FAQComponent } from "../faq/faq/faq.component";
import { FAQsComponent } from "../FAQs/FAQs.component";
import { VolunteerComponent } from "../volunteer/volunteer.component";


@NgModule({
  declarations: [
    // HomepageComponent,
    HomeComponent,
    SigninComponent,
    LoginComponent,
    userResetPasswordComponent,
    userOtpVerificationComponent,
    HeaderComponent,
    FooterComponent,
    AdminHeaderComponent,
    ContactusComponent,
    PrivacypolicyComponent,
    TermsAndConditionComponent,
    AboutComponent,
    DonationComponent,
    OurWorkDetailsComponent,
    NewsAllStoriesComponent,
    EditprofileComponent,
    ChangepasswordComponent,
    PrivacyComponent,
    TermsComponent,
    AboutUsComponent,
    MyNewsEditComponent,
    NewsDashboardComponent,
    LeftAsideComponent,
    contactUsListComponent,
    GalleryComponent,
    OurWorkComponent,
    YtubeVideoComponent,
    EmployeeDetailsComponent,
    MemberDetailsComponent,
    DonerDetailsComponent,
    VideoIntegrationDetailsComponent,
    GalleryDetailsComponent,
    VisionAndMissionComponent,
    MemberListComponent,
    CommentComponent,
    FAQsComponent,
    FAQComponent,
    VolunteerComponent
    // OrderComponent

  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgOtpInputModule,
    RouterModule,
    MaterialModule,
    Ng2SearchPipeModule,
    NgxPaginationModule,
    QuillModule.forRoot(),
    ToastrModule.forRoot(),
    // QuillModule.forRoot(),
    
  
   
    // OrderModule
    // ToastrModule.forRoot(), // ToastrModule added
    // BrowserAnimationsModule,
  
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],
})
export class SharedModule {

  constructor() {
   
  }
}
