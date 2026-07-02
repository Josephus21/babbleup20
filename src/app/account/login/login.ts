import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { UserApi } from '../../_api/user';
import { Unsubscribe } from '../../_helper/unsubscribe';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit, OnDestroy {

  public submitted = false;
  public loading = false;
  public loginForm: FormGroup;
  public error = '';
  private returnUrl = '/system/dashboard'; // Default value

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private userApi: UserApi,
    private messageService: MessageService,
    private unsubscribe: Unsubscribe
  ) {
    // Redirect to home if already logged in
    if (this.userApi.isAuthenticated) {
      this.router.navigate(['/system/dashboard']);
    }

    this.loginForm = this.formBuilder.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.required]
});

  }

  // Convenience getter for easy access to form fields
 get login() { return this.loginForm.controls; }


  onSubmit() {
    this.submitted = true;
    this.error = '';

    // Stop here if form is invalid
    if (this.loginForm.invalid) {
      this.messageService.add({severity: 'error',summary: 'Error',detail: 'Please fill in all fields correctly'});
      return;
    }

    this.loading = true;

    const loginSub = this.userApi.login(this.loginForm.value).subscribe({
      next: () => {
        // Login successful, redirect to dashboard
        this.messageService.add({severity: 'success',summary: 'Success',detail: 'Login successful'});
        this.router.navigate(['/system/dashboard']);
      },
      error: (error) => {
        this.error = error?.error?.message || 'Login failed. Please check your credentials.';
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: this.error,
          life: 5000
        });
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });

    this.unsubscribe.add(loginSub);
  }

  ngOnInit(): void {
    // Get return URL from route parameters or default to '/system/dashboard'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/system/dashboard';
  }

  ngOnDestroy(): void {
    this.unsubscribe.unsubscribeAll();
  }
}
