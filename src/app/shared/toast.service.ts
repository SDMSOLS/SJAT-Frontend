import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export enum ToasterPosition {
  topRight = 'toast-top-right',
  topLeft = 'toast-top-left',
  bottomRight = 'toast-bottom-right',
  bottomLeft= 'toast-bottom-left',
  toastTopCenter ='toast-top-center',
  centerCenter = 'toast-center-center',
  topFullWidth = 'toast-top-full-width',
  bottomFullWidth = 'toast-bottom-full-width'
  // Other positions you would like
}

export enum DisplayDuration {
  verShortDuration = 100,
  shortDuration = 2000,
  mediumDuration = 3500,
  longDuration = 5000,
}

export class ProgressBar {
  show: boolean = true
  hide: boolean = true

}

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private toastr: ToastrService) { }

  public success(title: string, message: string, positionClass: ToasterPosition, timeOut: DisplayDuration) {
    this.toastr.success(message, title, { positionClass });
  }

  public error(title: string, message: string, positionClass: ToasterPosition, timeOut: DisplayDuration) {
    this.toastr.error(message, title, { positionClass, timeOut});
  }

  public warning(title: string, message: string, positionClass: ToasterPosition, timeOut: DisplayDuration) {
    this.toastr.warning(message, title, { positionClass });
  }

  public info(title: string, message: string, positionClass: ToasterPosition, timeOut: DisplayDuration) {
    this.toastr.info(message, title, { positionClass });
  }
}
