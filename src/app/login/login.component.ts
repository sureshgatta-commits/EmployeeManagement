
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgStyle } from '../../../node_modules/@angular/common/index';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgStyle],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  login() {

    // Hardcoded credentials
    if (this.username === 'Suresh' &&
        this.password === '12345') {

      this.router.navigate(['/home']);

    }
    else {
      this.errorMessage = 'Invalid username or password!';
    }

  }
}
