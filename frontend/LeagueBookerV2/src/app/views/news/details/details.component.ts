import { Component } from '@angular/core';
import * as texts from '../../../constants/EN/detailsEnTexts.json'
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [NgIf],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent {
  texts = texts
  news = { id: 0, title: '', image: '', description: '' }

  goBack() {
    console.log('Go back to previous page');
  }

}
