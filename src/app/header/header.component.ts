import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';

@Component({
  selector: 'app-header',
  imports: [
    MatButtonModule,
    RouterModule,
    MatToolbarModule,
    MatMenuModule,
    MatIconModule,
    CommonModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected role: string | null = sessionStorage.getItem("Role");

  public constructor(private userService: UserService, private router: Router) { }

  /**
   * Sets the session id cookie to be expired
   */
  private deleteSessionIdCookie(): void {
    document.cookie = 'sessionId=; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }

  /**
   * Goes through all the steps required to properly log out a user
   */
  public async logOut(): Promise<void> {
    try {
      await this.userService.logOut()
    } catch { }
    this.deleteSessionIdCookie();
    sessionStorage.removeItem('Role');
    this.router.navigate(["/login"])
  }
}
