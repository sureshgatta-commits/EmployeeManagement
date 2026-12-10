import { Component, EventEmitter, Output } from '@angular/core';
import {UserService} from '../services/user.service';

@Component({
  selector: 'app-employeedetails',
  standalone: true,
  
  templateUrl: './employeedetails.component.html',
  styleUrls:['./employeedetails.component.css']
})
export class EmployeedetailsComponent {



  constructor(private userService: UserService) {
   
    this.userService.getUsers().subscribe(response => {
      console.log('Response from Employee Details component)');
      console.log('Response from API:', response);
      
    });

  }
  
  

}







