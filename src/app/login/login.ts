import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async onSubmit() {
    this.errorMessage = '';

    if (!this.loginForm.valid) {
      this.errorMessage = 'Please fill in the form correctly.';
      return;
    }

    const { email, password } = this.loginForm.value;
    const result: any = this.authService.login(email, password);

    if (result && typeof result.subscribe === 'function') {
      result.subscribe(
        (success: boolean) => {
          if (success) {
            this.router.navigate(['/menu']);
          } else {
            this.errorMessage = 'Invalid credentials. Please try again.';
          }
        },
        () => {
          this.errorMessage = 'Login failed. Please try again later.';
        }
      );
      return;
    }

    if (result && typeof result.then === 'function') {
      try {
        const success = await result;
        if (success) {
          this.router.navigate(['/menu']);
        } else {
          this.errorMessage = 'Invalid credentials. Please try again.';
        }
      } catch {
        this.errorMessage = 'Login failed. Please try again later.';
      }
      return;
    }

    if (typeof result === 'boolean') {
      if (result) {
        this.router.navigate(['/menu']);
      } else {
        this.errorMessage = 'Invalid credentials. Please try again.';
      }
      return;
    }

    this.errorMessage = 'Unexpected response from authentication service.';
  }

  goBack() {
    this.router.navigate(['/']);
  }
}