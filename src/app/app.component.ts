
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {HttpClient} from '@angular/common/http';

import { UserService } from './services/user.service';
import { ManagerdetailsComponent } from './managerdetails/managerdetails.component';
import {RouterLink,RouterOutlet} from '@angular/router';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ManagerdetailsComponent, RouterOutlet,RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  

  
  }

  
  
  




   

