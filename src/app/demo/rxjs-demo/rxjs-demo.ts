import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subscription, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  standalone: false,
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo {
  searchControl = new FormControl('');
  result: any;
  latestValue = '';

  sub!: Subscription;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.sub = this.searchControl.valueChanges
      .pipe(
        tap((value) => {
          console.log('User typed:', value);
          this.latestValue = value ?? '';
        }),

        debounceTime(3000), // wait 300ms after typing stops

        distinctUntilChanged(), // avoid duplicate values

        tap((value) => {
          console.log('After debounce & distinct:', value);
        }),

        switchMap((value) => {
          console.log('API CALL for:', value);
          return this.http.get(`https://jsonplaceholder.typicode.com/users?name_like=${value}`);
        }),
      )
      .subscribe((res) => {
        console.log('API RESPONSE:', res);
        this.result = res;
      });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
