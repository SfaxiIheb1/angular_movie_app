import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css']
})
export class SigninComponent {
  signinForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signinForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      name: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: AbstractControl): ValidationErrors | null {
    const pw = g.get('password')?.value;
    const cpw = g.get('confirmPassword')?.value;
    return pw === cpw ? null : { mismatch: true };
  }

  async onSubmit() {
    this.errorMessage = '';

    if (!this.signinForm.valid) {
      this.errorMessage = 'Please fill in the form correctly.';
      return;
    }

    const userData = {
      email: this.signinForm.value.email,
      password: this.signinForm.value.password,
      name: this.signinForm.value.name
    };

    const result: any = this.authService.signin(userData);

    if (result && typeof result.subscribe === 'function') {
      result.subscribe(
        (success: boolean) => {
          if (success) {
            this.router.navigate(['/menu']);
          } else {
            this.errorMessage = 'Registration failed. Please try again.';
          }
        },
        () => {
          this.errorMessage = 'Registration failed. Please try again later.';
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
          this.errorMessage = 'Registration failed. Please try again.';
        }
      } catch {
        this.errorMessage = 'Registration failed. Please try again later.';
      }
      return;
    }

    if (typeof result === 'boolean') {
      if (result) {
        this.router.navigate(['/menu']);
      } else {
        this.errorMessage = 'Registration failed. Please try again.';
      }
      return;
    }

    this.errorMessage = 'Unexpected response from authentication service.';
  }

  goBack() {
    this.router.navigate(['/']);
  }
}