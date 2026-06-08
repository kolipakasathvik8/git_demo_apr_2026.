import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../service/userservice';
import { IUser } from '../../interface/IUser';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h4>Register</h4>
            </div>
            <div class="card-body">
              <div *ngIf="errorMessage" class="alert alert-danger">
                {{ errorMessage }}
              </div>
              <div *ngIf="successMessage" class="alert alert-success">
                {{ successMessage }}
              </div>
              <form (ngSubmit)="onRegister()">
                <div class="form-group">
                  <label>User ID:</label>
                  <input type="text" class="form-control" [(ngModel)]="user.userId" name="userId" required>
                </div>
                <div class="form-group">
                  <label>First Name:</label>
                  <input type="text" class="form-control" [(ngModel)]="user.firstName" name="firstName" required>
                </div>
                <div class="form-group">
                  <label>Last Name:</label>
                  <input type="text" class="form-control" [(ngModel)]="user.lastName" name="lastName" required>
                </div>
                <div class="form-group">
                  <label>Email:</label>
                  <input type="email" class="form-control" [(ngModel)]="user.emailId" name="emailId" required>
                </div>
                <div class="form-group">
                  <label>Address:</label>
                  <input type="text" class="form-control" [(ngModel)]="user.address" name="address" required>
                </div>
                <div class="form-group">
                  <label>Phone:</label>
                  <input type="tel" class="form-control" [(ngModel)]="user.phone" name="phone" required>
                </div>
                <div class="form-group">
                  <label>Password:</label>
                  <input type="password" class="form-control" [(ngModel)]="user.password" name="password" required>
                </div>
                <button type="submit" class="btn btn-primary w-100">Register</button>
              </form>
              <hr>
              <p class="text-center">Already have an account? <a href="/login">Login here</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class RegisterComponent {
  user: IUser = {
    userId: '',
    firstName: '',
    lastName: '',
    emailId: '',
    address: '',
    phone: '',
    password: '',
    userType: 1
  };
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private userService: UserService, private router: Router) { }

  onRegister() {
    if (!this.validateForm()) {
      return;
    }

    this.userService.register(this.user).subscribe({
      next: (response) => {
        this.successMessage = 'Registration successful! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.errorMessage = 'Registration failed. Please try again.';
      }
    });
  }

  validateForm(): boolean {
    if (!this.user.userId || !this.user.firstName || !this.user.lastName ||
      !this.user.emailId || !this.user.address || !this.user.phone || !this.user.password) {
      this.errorMessage = 'Please fill all fields';
      return false;
    }
    return true;
  }
}
