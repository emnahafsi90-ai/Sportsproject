import { Component } from '@angular/core';
import { MatchesTableComponent } from '../matches-table/matches-table.component';
import { PlayersTableComponent } from '../players-table/players-table.component';
import { TeamsTableComponent } from '../teams-table/teams-table.component';
import { ReversePipe } from '../../reverse/reverse.pipe';
import { UpperCasePipe } from '@angular/common';
import { StadiumTableComponent } from "../stadium-table/stadium-table.component";
import { UserTableComponent } from "../user-table/user-table.component";

@Component({
  selector: 'app-admin',
  imports: [MatchesTableComponent,UserTableComponent, TeamsTableComponent, PlayersTableComponent, ReversePipe, UpperCasePipe, StadiumTableComponent, UserTableComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
title : string ='Admin Dashbord'
}
