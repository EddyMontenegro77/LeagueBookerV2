import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as texts from '../../../constants/EN/createNewsEnTexts.json'

@Component({
  selector: 'app-create-news',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-news.component.html',
  styleUrl: './create-news.component.scss'
})
export class CreateNewsComponent {
  texts = texts;
  news = { title: '', description: '', image: '' };

  onSubmit() {
    console.log('News created:', this.news);
  }
}
