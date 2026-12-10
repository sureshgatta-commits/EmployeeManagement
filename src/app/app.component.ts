
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HighlightDirective } from './highlight.directive';
import {HttpClient} from '@angular/common/http';
import { EmployeedetailsComponent } from './employeedetails/employeedetails.component';
import { UserService } from './services/user.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HighlightDirective, EmployeedetailsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  users = [];

  constructor(private userService: UserService) {

  
    this.userService.getUsers().subscribe(response => {
      console.log('Response from App component)')
      console.log('Response from API:', response);
    });
  }

  }
  
  




   

