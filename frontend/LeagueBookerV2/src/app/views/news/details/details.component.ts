import { Component } from '@angular/core';
import * as texts from '../../../constants/EN/detailsEnTexts.json'
import { NgIf } from '@angular/common';
import { NewService } from '../../../services/new.service';
import { ActivatedRoute } from '@angular/router';
import { apiEnvironment } from '../../../environments/apiEnvironment';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [NgIf],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent {
  texts = texts
  news = { id: 0, title: '', description: '', image: '' }
  constructor(private newService: NewService, private route: ActivatedRoute){}

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.newService.getNewById(Number(id)).subscribe((res:any)=>{
      console.log(res)
      console.log(`${apiEnvironment.apiUrl}/images/news/${res.new.image_url}`)
      this.news = res.new
      this.news.image = `${apiEnvironment.apiUrl}/images/new/${res.new.image_url}`
    })
  }

  goBack() {
    window.history.back();
  }

}
