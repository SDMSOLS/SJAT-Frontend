import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
// import { CategoryComponent } from './category/category.component';
import { SigninComponent } from './signin/signin.component';
import { LoginComponent } from './login/login.component';
import { userResetPasswordComponent } from './userResetPassword/userResetPassword.component';
import { userOtpVerificationComponent } from './userOtpVerification/userOtpVerification.component';
import { ContactusComponent } from './shared/static/contactus/contactus.component';
import { AboutComponent } from './shared/static/about/about.component';
import { PrivacypolicyComponent } from './shared/static/privacypolicy/privacypolicy.component';
import { TermsAndConditionComponent } from './shared/static/terms-and-condition/terms-and-condition.component';
import { NewsAllStoriesComponent } from './admin/news-all-stories/news-all-stories.component';
import { EditprofileComponent } from './admin/editprofile/editprofile.component';
import { ChangepasswordComponent } from './admin/changepassword/changepassword.component';
import { TermsComponent } from './admin/terms/terms.component';
import { PrivacyComponent } from './admin/privacy/privacy.component';
import { AboutUsComponent } from './admin/about-us/about-us.component';
import { NewsDashboardComponent } from './admin/news-dashboard/news-dashboard.component';
import { AuthGuardService } from './shared/auth-guard.service';
import { contactUsListComponent } from './contactUsList/contactUsList.component';
import { GalleryComponent } from './gallery/gallery.component';
import { OurWorkComponent } from './our-work/our-work/our-work.component';
import { YtubeVideoComponent } from './ytube-video/ytube-video/ytube-video.component';
import { EmployeeDetailsComponent } from './employee-details/employee-details/employee-details.component';
import { MemberDetailsComponent } from './member-details/member-details/member-details.component';
import { DonerDetailsComponent } from './doner-details/doner-details/doner-details.component';
import { GalleryDetailsComponent } from './gallery-details/gallery-details.component';
import { VideoIntegrationDetailsComponent } from './shared/static/video-Integration-details/video-Integration-details.component';
import { OurWorkDetailsComponent } from './our-work-details/our-work-details.component';
import { VisionAndMissionComponent } from './vision-and-mission/vision-and-mission/vision-and-mission.component';
import { DonationComponent } from './donation/donation.component';
import { MemberListComponent } from './member-list/member-list/member-list.component';
import { CommentComponent } from './comment/comment/comment.component';
import { FAQComponent } from './faq/faq/faq.component';
import { FAQsComponent } from './FAQs/FAQs.component';
import { VolunteerComponent } from './volunteer/volunteer.component';


const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'ourWorkdetails',
    component: OurWorkDetailsComponent
  },
  {
    path: 'VisionAndMission',
    canActivate: [AuthGuardService],
    component: VisionAndMissionComponent
  },
  {
    path: 'gallery-details',
    component: GalleryDetailsComponent
  },
  {
    path: 'donation',//new
    component: DonationComponent
  },
  {
    path: 'volunteer',//new
    component: VolunteerComponent
  },
  {
    path: 'news-all-list',//new
    canActivate: [AuthGuardService],
    component: NewsAllStoriesComponent
  },
  {
    path: 'video-Integration-details',//new
    component: VideoIntegrationDetailsComponent
  },
  {
    path: 'editProfile',
    canActivate: [AuthGuardService],
    component: EditprofileComponent
  },
  {
    path: 'changePassword',
    canActivate: [AuthGuardService],
    component: ChangepasswordComponent
  },
  {
    path: 'signin',
    component: SigninComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'userResetPassword',
    component: userResetPasswordComponent
  },
  {
    path: 'userOtpVerification',
    component: userOtpVerificationComponent
  },
  {
    path: 'contact-us',
    component: ContactusComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'privacy-policy',
    component: PrivacypolicyComponent
  },
  {
    path: 'termsAndCondition',
    component: TermsAndConditionComponent
  },
  {
    path: "terms",
    canActivate: [AuthGuardService],
    component: TermsComponent
  },
  {
    path: "about-us",
    canActivate: [AuthGuardService],
    component: AboutUsComponent
  },
  {
    path: "privacy",
    canActivate: [AuthGuardService],
    component: PrivacyComponent
  },
  {
    path: "news-dashboard",
    canActivate: [AuthGuardService],
    component: NewsDashboardComponent
  },
  {
    path: 'contactUsList',
    component: contactUsListComponent
  },
  {
    path: 'gallery',
    canActivate: [AuthGuardService],
    component: GalleryComponent
  },
  {
    path: 'ourWork',
    canActivate: [AuthGuardService],
    component: OurWorkComponent
  },
  {
    path: 'YtubeVideo',
    canActivate: [AuthGuardService],
    component: YtubeVideoComponent
  },
  {
    path: 'EmployeeDetails',
    canActivate: [AuthGuardService],
    component: EmployeeDetailsComponent
  },
  {
    path: 'MemberDetails',
    canActivate: [AuthGuardService],
    component: MemberDetailsComponent
  },
  {
    path: 'DonerDetails',
    canActivate: [AuthGuardService],
    component: DonerDetailsComponent
  },
  {
    path: 'memberList',
    component: MemberListComponent
  },
  {
    path: 'customer-comment',
    canActivate: [AuthGuardService],
    component: CommentComponent
  },
  {
    path: 'FAQ',
    canActivate: [AuthGuardService],
    component: FAQComponent
  },
  {
    path: 'FAQs',
    component: FAQsComponent
  },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    initialNavigation: 'enabledBlocking'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
