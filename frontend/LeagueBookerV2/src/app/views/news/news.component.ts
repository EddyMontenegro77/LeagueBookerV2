import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import * as texts from '../../constants/EN/newsEnTexts.json'
import { NewService } from '../../services/new.service';
import { apiEnvironment } from '../../environments/apiEnvironment';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [NgFor, NgIf, RouterModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent {


  texts = texts;

  currentPage = 1;
  itemsPerPage = 3;

 /* featuredNews = [
    { title: 'Team A Wins the Championship', description: 'Exciting final match...', imageUrl: 'assets/news1.jpg', id: 1 },
    { title: 'Player X Transfers to Team B', description: 'Big news in football...', imageUrl: 'assets/news2.jpg', id: 2 },
    { title: 'Upcoming Tournament Schedule', description: 'Prepare for the season...', imageUrl: 'assets/news3.jpg', id: 3 }
  ];

  regularNews = [
    { title: 'Match Results: Team A vs Team C', description: 'Detailed report...', imageUrl: 'assets/news4.jpg', id: 4 },
    { title: 'Top 5 Players to Watch', description: 'Analysis of the best...', imageUrl: 'assets/news5.jpg', id: 5 },
    { title: 'Team B New Kit Released', description: 'New season, new look...', imageUrl: 'assets/news6.jpg', id: 6 },
    { title: 'Football Tactics Explained', description: 'An overview of strategies...', imageUrl: 'assets/news7.jpg', id: 7 },
    { title: 'Historic Matches Revisited', description: 'Remember the classics...', imageUrl: 'assets/news8.jpg', id: 8 }
  ];
*/
featuredNews: any[] = [];
regularNews: any[] = [];
  constructor(private newService: NewService) {}

  ngOnInit(): void {
    this.newService.getFeaturedNews().subscribe(
      (response: any) => {
        console.log(response)
        // Asigna los datos a la variable 'tournaments'
        this.featuredNews = response.news;
        this.featuredNews.forEach(featuredNew => {
          featuredNew.image_url = `${apiEnvironment.apiUrl}/images/new/${featuredNew.image_url}`
        });
       
        },(error) => {
        console.error('Error fetching tournaments', error);
      }
      
    )

    this.newService.getNormalNews().subscribe(
      (response: any) => {
        console.log(response)
        // Asigna los datos a la variable 'tournaments'
        this.regularNews = response.news;
        this.regularNews.forEach(regularNew => {
          regularNew.image_url = `${apiEnvironment.apiUrl}/images/new/${regularNew.image_url}`
        });
       
        },(error) => {
        console.error('Error fetching tournaments', error);
      }
      
    )

  }

  paginatedNews() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.regularNews.slice(start, start + this.itemsPerPage);


  }

  totalPages() {
    return Array(Math.ceil(this.regularNews.length / this.itemsPerPage))
      .fill(0)
      .map((x, i) => i + 1);
  }

  changePage(page: number) {
    if (page > 0 && page <= this.totalPages().length) {
      this.currentPage = page;
    }
  }
}
