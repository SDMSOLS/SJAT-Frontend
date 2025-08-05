import { Injectable } from '@angular/core';
import * as constants_url from "./apiUrls/const";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http"
import { Observable, timer } from "rxjs";
import { debounceTime, map } from "rxjs/operators";
import { FormBuilder, FormGroup } from '@angular/forms';
@Injectable({
  providedIn: 'root'
})
export class NgoService {

  myForm: FormGroup | any;
  constructor(public http: HttpClient, private fb: FormBuilder) { }
  public extractData(res: Response) {
    let body = res;
    return body || {};
  }
  saveUserData(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/saveUserData`, data, {
        headers: new HttpHeaders({
        })
      })
  }
  userLogin(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/userLogin`, data, {
        headers: new HttpHeaders({
        })
      })
  }
  userForgotPass(forgotPassword: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/userForgotPass`, forgotPassword, {
      headers: new HttpHeaders({
      })
    })
  }
  userGetOtpTime(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/userGetOtpTime?id=` + data, {
        headers: new HttpHeaders({
        })
      })
  }
  userVerifyOtp(reqOb: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/userVerifyOtp`, reqOb, {
      headers: new HttpHeaders({
      })
    })
  }
  userResetPassword(data: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/userResetPassword`, data, {
      headers: new HttpHeaders({
      })
    })
  }
  forgotPass(forgotPassword: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/forgotPassword`, forgotPassword, {
      headers: new HttpHeaders({
      })
    })
  }

  getGalleryDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getGalleryDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addCategory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/category`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  addSubCategory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/subCategory`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getSubCategory(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/sub-category?categoryId=` + data.categoryId, {
        headers: new HttpHeaders({
        })
      })
  }
  userContactUs(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/contact_us`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  updateaboutUs(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/staticContent`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  updateAdminTerms(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/staticContent`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  updateAdminPrivacy(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/staticContent`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getAdminPrivacy(token: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/content?type=privacy`, {
        headers: new HttpHeaders({

        })
      })
  }
  getAboutus(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/content?type=aboutUs`, {
        headers: new HttpHeaders({

        })
      })
  }
  getAdminTerm(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/content?type=term`, {
        headers: new HttpHeaders({

        })
      })
  }
  addStory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/story`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  updateStory(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/story`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getVolunteer(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getVolunteer`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }

  getAllNewsStory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/getAllNewsStory`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getWorkDetailst(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getWorkDetailst`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  userUpdateProfile(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/user/userUpdateProfile`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getSubCategoryList(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/subCategory`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  changePassword(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/changePassword`, data, {
        headers: new HttpHeaders({
        })
      })
  }
  editSubCategory(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/subCategory`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  addStoryComment(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/storyComment`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));5r
  }
  editCategory(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/category`, data, {
        headers: new HttpHeaders({

        })
      })
  }


  deleteStory(data: any): Observable<any> {
    return this.http
      .delete(`${constants_url.BASE_API_URL}/admin/story/` + data.id, {
        headers: new HttpHeaders({

        })
      })
  }
  getContactUsList(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/getContactUsList`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getGallery(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/gallery`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addGallery(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/gallery`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editGallery(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/gallery`, data, {
        headers: new HttpHeaders({

        })
      })
  }

  getOurWork(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/OurWork`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addOurWork(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/OurWork`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editOurWork(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/OurWork`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getVideo(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/video`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addVideo(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/video`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editVideo(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/video`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getEmployeeDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/EmployeeDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addEmployeeDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/EmployeeDetails`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editEmployeeDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/EmployeeDetails`, data, {
        headers: new HttpHeaders({

        })
      })
  }

  getMemberDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/MemberDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addMemberDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/MemberDetails`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editMemberDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/MemberDetails`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getDonerDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/DonerDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addDonerDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/DonerDetails`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editDonerDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/DonerDetails`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getVideoDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getVideoDetails`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getVisionMission(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/VisionMission`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getAboutVisionMission(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/mission-vision`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addVisionMission(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/VisionMission`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editVisionMission(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/VisionMission`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getReview(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/Comment`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addReview(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/Comment`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
   editReview(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/Comment`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getFaq(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/FAQs`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addFaq(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/FAQs`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
   editFaq(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/FAQs`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getAllFaq(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/faq`, {
        headers: new HttpHeaders({
        }),
        params: new HttpParams().set('userType', data.userType)
      })
  }
  getUserDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/getUserDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
}
