import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  private readonly DUMMY_EMAIL = 'admin@test.com';
  private readonly DUMMY_PASSWORD = 'admin123';

  constructor(private router: Router) {}

  onSubmit() {
    if (this.email === this.DUMMY_EMAIL && this.password === this.DUMMY_PASSWORD) {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/board']);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}
