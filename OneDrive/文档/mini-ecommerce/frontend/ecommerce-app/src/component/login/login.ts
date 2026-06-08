import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../service/userservice';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">

          <div class="card-header bg-primary text-white">
            <h4>Login</h4>
          </div>

          <div class="card-body">

            <div *ngIf="errorMessage" class="alert alert-danger">
              {{ errorMessage }}
            </div>

            <form (ngSubmit)="onLogin()">

              <div class="form-group">
                <label>Email:</label>
                <input type="email"
                       class="form-control"
                       [(ngModel)]="user.email"
                       name="email"
                       required>
              </div>

              <div class="form-group mt-2">
                <label>Password:</label>
                <input type="password"
                       class="form-control"
                       [(ngModel)]="user.password"
                       name="password"
                       required>
              </div>

              <button type="submit"
                      class="btn btn-primary w-100 mt-3">
                Login
              </button>

            </form>

          </div>

        </div>
      </div>
    </div>
  </div>
  `,
  styles: []
})
export class LoginComponent {

  user = {
    email: '',
    password: ''
  };

  errorMessage = '';
  userservice: any;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  onLogin() {
    this.userservice.login(this.user).subscribe({
      next: (response: any) => {
        localStorage.setItem('loggedIn', 'true');
        this.router.navigate(['/products']);
      },
      error: () => {
        this.errorMessage = 'Invalid credentials';
      }
    });
  }
}