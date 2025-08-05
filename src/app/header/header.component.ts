import { Component, OnInit } from '@angular/core';
import { NgoService } from '../ngo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  categoryList: any = [];
  catList: any;
  role: any;
  constructor(private httpService: NgoService,
    private router: Router,

  ) {
  }

  ngOnInit(): void {
    this.role =  localStorage.getItem('role');

  }
 
}
