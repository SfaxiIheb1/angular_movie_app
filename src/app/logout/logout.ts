import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.html',
  styleUrls: ['./logout.css']
})
export class LogoutComponent implements OnInit {
  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    // Automatically logout when this component is loaded
    setTimeout(() => {
      this.authService.logout();
    }, 2000);
  }

  goToIndex() {
    this.router.navigate(['/']);
  }
}