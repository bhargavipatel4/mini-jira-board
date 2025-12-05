import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  // we keep it super simple: inline template
  template: `<router-outlet></router-outlet>`,
  styleUrls: ['./app.css']
})
export class AppComponent {}
