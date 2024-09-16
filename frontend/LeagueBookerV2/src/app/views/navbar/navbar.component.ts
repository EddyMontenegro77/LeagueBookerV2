import { Component } from '@angular/core';
import * as texts from '../../constants/EN/navbarEnTexts.json';
import { LogoutService } from '../../services/logout.service';
import { RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, NgIf],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  texts = texts;
  isLoggedIn = false

  constructor(private logOutService:LogoutService) { }

  logOut(){
    this.logOutService.logOut()
  }
}
