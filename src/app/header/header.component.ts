import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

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
  protected role:string | null = sessionStorage.getItem("role");

  private deleteSessionidCookie(): void {
    document.cookie = 'sessionid=; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }

  private getSessionid():string {
    const sessionidLocation = document.cookie.indexOf('sessionid=');
    let sessionidCookie = document.cookie.substring(sessionidLocation).split(";")[0];
    return sessionidCookie.split("=")[1]
  }

  protected async logOut():Promise<void> {

    // fetch("http://localhost:3002/session", {
    //   method: "DELETE"
    // })
    this.deleteSessionidCookie();
    sessionStorage.removeItem('role');
  }
}
