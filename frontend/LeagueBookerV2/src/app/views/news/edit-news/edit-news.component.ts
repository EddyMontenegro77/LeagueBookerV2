import { Component } from '@angular/core';
import * as texts from '../../../constants/EN/editNewsEnTexts.json'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-news',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-news.component.html',
  styleUrl: './edit-news.component.scss'
})
export class EditNewsComponent {
  texts = texts;
  news = { title: '', description: '', image: '' };

  onSubmit() {
    console.log('News updated:', this.news);
  }
}
