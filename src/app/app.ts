import { Component, OnInit } from '@angular/core';
import { Form, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  genders = ['Male', 'Female', 'Not to Mention'];
  forbiddenUsernames = ['Chris', 'Anna'];
  signupForm!: FormGroup;

  ngOnInit(): void {
    this.signupForm = new FormGroup({
      userData: new FormGroup({
        username: new FormControl(null, [Validators.required, this.forbiddenNames.bind(this)]),
        email: new FormControl(null, [Validators.required, Validators.email]),
      }),

      gender: new FormControl('Male'),
    });
  }
  users = {
    username: '',
    email: '',
    gender: '',
  };
  submitted = false;
  onSubmit() {
    this.submitted = true;
    this.users.username = this.signupForm.value.userData.username;
    this.users.email = this.signupForm.value.userData.email;
    this.users.gender = this.signupForm.value.gender;

    this.signupForm.reset();
  }
  forbiddenNames(control: FormControl): {
    [s: string]: boolean;
  } | null {
    if (control.value && this.forbiddenUsernames.indexOf(control.value) !== -1) {
      return { nameIsForbidden: true };
    }
    return null;
  }
}