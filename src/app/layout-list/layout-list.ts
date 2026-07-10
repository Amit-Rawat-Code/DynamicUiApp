import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout-list',
  standalone: false,
  templateUrl: './layout-list.html',
  styleUrl: './layout-list.css',
})
export class LayoutList {
    layouts: any[] = [];
    filteredLayouts: any[] = [];
    pagedLayouts: any[] = [];

    searchText: string = '';

    currentPage = 1;
    pageSize = 5;

    startIndex = 0;
    endIndex = 0;

    constructor(private http: HttpClient,
                private router: Router) {}

    ngOnInit() {
      this.loadLayouts();
    }

    loadLayouts() {
      this.http.get<any[]>('http://localhost:5207/api/layout')
        .subscribe(res => {
          this.layouts = res;
          this.filteredLayouts = res;
          this.setPage(1);
        });
    }

    applyFilter() {
      const text = this.searchText.toLowerCase();

      this.filteredLayouts = this.layouts.filter(x =>
        x.layoutName.toLowerCase().includes(text)
      );

      this.setPage(1);
    }

    setPage(page: number) {
      this.currentPage = page;

      this.startIndex = (page - 1) * this.pageSize;
      this.endIndex = this.startIndex + this.pageSize;

      this.pagedLayouts =
        this.filteredLayouts.slice(this.startIndex, this.endIndex);
    }

    nextPage() {
      this.setPage(this.currentPage + 1);
    }

    prevPage() {
      this.setPage(this.currentPage - 1);
    }

    createNew() {
      this.router.navigate(['/ui-builder']);
    }

    editLayout(id: number) {
      this.router.navigate(['/edit', id]);
    }

    deleteLayout(layout:any,id: number) {
      if (!confirm('Delete this layout?')) return;

      this.http.put(`http://localhost:5207/api/layout/delete/${id}`,layout)
        .subscribe(() => {
          this.loadLayouts();
        });
    }

    duplicateLayout(layout: any) {
      const payload = {
        layoutName: layout.layoutName + ' Copy',
        layoutJson: layout.layoutJson,
        isActive: false
      };

      this.http.post(`http://localhost:5207/api/layout/save`, payload)
        .subscribe(() => {
          this.loadLayouts();
        });
    }
}
