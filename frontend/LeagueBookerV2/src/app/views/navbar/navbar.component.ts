import { Component } from '@angular/core';
import * as texts from '../../constants/EN/navbarEnTexts.json';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  texts = texts;
}
