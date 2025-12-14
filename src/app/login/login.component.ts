import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;
  showPassword: boolean = false;

  constructor(private formBuilder: FormBuilder, private router: Router, private http: HttpClient) {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.loginForm.controls).forEach((key) => {
        this.loginForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const { username, password } = this.loginForm.value;

    // Call your API
    this.http
      .post('https://dev-api-gateway.api.ns1.imztech.io/users/login', {
        username,
        password,
      })
      .subscribe({
        next: (response: any) => {
          console.log('Login successful:', response);

          if (response.success && response.data) {
            // Store the complete user data
            localStorage.setItem('userData', JSON.stringify(response.data));

            // Store tokens
            if (response.data.accessToken) {
              localStorage.setItem('accessToken', response.data.accessToken);
            }
            if (response.data.refreshToken) {
              localStorage.setItem('refreshToken', response.data.refreshToken);
            }

            // Navigate to dashboard
            this.router.navigate(['/dashboard']);
          } else {
            this.errorMessage = 'Login failed. Please try again.';
          }

          this.isLoading = false;
        },
        error: (error) => {
          console.error('Login error:', error);
          this.errorMessage =
            error.error?.message || 'Invalid username or password. Please try again.';
          this.isLoading = false;
        },
      });
  }
}
