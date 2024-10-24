import { Component } from '@angular/core';
import * as texts from '../../constants/EN/matchEnTexts.json'
import { ActivatedRoute, Router } from '@angular/router';
import { MatchsService } from '../../services/matchs.service';

@Component({
  selector: 'app-match',
  standalone: true,
  imports: [],
  templateUrl: './match.component.html',
  styleUrl: './match.component.scss'
})
export class MatchComponent {
  texts = texts;
  match: any = {};

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchsService,
    private router:Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.matchService.getMatchById(id).subscribe((data:any) => {
      console.log(data)
      this.match = data.friendlyMatch;
    });
  }

  startStream(){
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.router.navigateByUrl(`/broadcast/${id}`)
  }

  viewStream(){
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.router.navigateByUrl(`/stream/${id}`)
  }
}
