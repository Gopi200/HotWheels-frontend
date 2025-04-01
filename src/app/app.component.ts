import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'hot-wheels';

  constructor(private router: Router) {
    this.checkForRole();
  }

  protected isLoginPage(): boolean {
    return this.router.url === "/login"
  }

  private checkForRole() {
    if (!sessionStorage.getItem("Role")) {
      this.router.navigate(['/login']);
    }
  }
}