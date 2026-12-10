import { Component } from '@angular/core';

import {UserService} from '../services/user.service';

@Component({
  selector: 'app-managerdetails',
  standalone: true,
  imports: [],
  templateUrl: './managerdetails.component.html',
  styleUrl: './managerdetails.component.css'
})
export class ManagerdetailsComponent {



  constructor(private userService: UserService) {
     this.userService.getUsers().subscribe(response => {
      console.log('Response from Manager Details component)');
      console.log('Response from API:', response);
    });
  }
}

