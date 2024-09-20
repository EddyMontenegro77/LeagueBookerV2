import { Component } from '@angular/core';
import * as texts from '../../../constants/EN/teamEnTexts.json'
import { ActivatedRoute } from '@angular/router';
import { TeamService } from '../../../services/team.service';
import { CommonModule } from '@angular/common';
import { apiEnvironment } from '../../../environments/apiEnvironment';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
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

    this.teamService.getTeamById(id).subscribe((data:any) => {
      console.log(data)
      this.team = data.team;
      this.team.logo_url =`${apiEnvironment.apiUrl}/images/team/${data.team.logo_url}`
      console.log(this.team)

    },error=>{
      console.log(error)
    });
  }
}
