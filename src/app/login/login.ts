import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component } from '@angular/core';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [AsyncPipe],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  isMobile$!: Observable<boolean>; //Se inicializará después (!)
  isDesktop$!: Observable<boolean>;

  constructor(private breakpointObserver: BreakpointObserver) {
    this.isMobile$ = this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.TabletPortrait])
      .pipe(map(result => result.matches));

    this.isDesktop$ = this.breakpointObserver
      .observe([Breakpoints.Web])
      .pipe(map(result => result.matches));
  }
}

