import { Component } from '@angular/core';
import * as texts from '../../../constants/EN/teamEnTexts.json'
import { ActivatedRoute } from '@angular/router';
import { TeamService } from '../../../services/team.service';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [],
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss'
})
export class TeamComponent {
  texts = texts;
  team: any = {};

  constructor(
    private route: ActivatedRoute,
    private teamService: TeamService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';

    this.teamService.getTeamById(id).subscribe(data => {
      this.team = data;
    });
  }
}
