import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService implements CanActivate {

  constructor(public router: Router) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
    
    let loggedInUser = localStorage.getItem('logout');
    if (loggedInUser === null) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url }});
      return false;
    } else if(loggedInUser === '0') {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url }});
      return false;
    } 

    return true;
  }
}
