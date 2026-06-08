import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../service/userservice';
import { IUser } from '../../interface/IUser';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h4>Update Profile</h4>
            </div>
            <div class="card-body">
              <form (ngSubmit)="onUpdate()">
                <div class="row">
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>First Name:</label>
                      <input type="text" class="form-control" [(ngModel)]="user.firstName" name="firstName" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="form-group">
                      <label>Last Name:</label>
                      <input type="text" class="form-control" [(ngModel)]="user.lastName" name="lastName" required>
                    </div>
                  </div>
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
                <button type="submit" class="btn btn-primary">Update Profile</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ProfileComponent {
  user: IUser = {
    userId: '',
    firstName: '',
    lastName: '',
    emailId: '',
    address: '',
    userType: 1
  };

  constructor(private userService: UserService) {
    const currentUser = this.userService.getCurrentUser();
    if (currentUser) {
      this.user = currentUser;
    }
  }

  onUpdate() {
    this.userService.updateUser(this.user).subscribe({
      next: (response) => {
        alert('Profile updated successfully!');
        this.userService.setCurrentUser(response);
      },
      error: (err) => {
        alert('Error updating profile');
      }
    });
  }
}
