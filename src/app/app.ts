import { Component, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  /**
   *
   */
  pageTitle:string="";
  constructor(private router: Router,
            private route: ActivatedRoute) {

  this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {

        let current = this.route.root;

        while (current.firstChild) {
          current = current.firstChild;
        }

        this.pageTitle = current.snapshot.data['title'] || '';
      }
    });
  }
}
