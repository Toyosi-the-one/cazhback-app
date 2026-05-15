import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-sign-in-form',
  templateUrl: './sign-in-form.html',
  imports: [CommonModule, ReactiveFormsModule],
})
export class SignInForm {
  isTermsClicked = false;
  passwordMismatch = false;
  fullNameEmpty = false;
  emailEmpty = false;
  passwordEmpty = false;
  signUpDetails = new FormGroup({
    fullname: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required),
    confirmPassword: new FormControl('', Validators.required),
    terms: new FormControl(false, Validators.requiredTrue),
  });

  submitSignUp() {
    // reset flags first
    this.passwordMismatch = false;
    this.fullNameEmpty = false;
    this.emailEmpty = false;
    this.passwordEmpty = false;
    this.isTermsClicked = false;

    this.signUpDetails.markAllAsTouched();

    const verify = this.signUpDetails.value;

    // Angular validation gate
    if (this.signUpDetails.invalid) {
      // set UI flags based on what is missing
      if (this.signUpDetails.get('fullname')?.hasError('required')) {
        this.fullNameEmpty = true;
      }

      if (this.signUpDetails.get('email')?.hasError('required')) {
        this.emailEmpty = true;
      }

      if (this.signUpDetails.get('password')?.hasError('required')) {
        this.passwordEmpty = true;
      }

      if (this.signUpDetails.get('terms')?.hasError('requiredTrue')) {
        this.isTermsClicked = true;
      }

      return;
    }

    // manual password check
    if (verify.password !== verify.confirmPassword) {
      this.passwordMismatch = true;
      return;
    }

    alert(JSON.stringify(ve, null, 2));
  }
}
