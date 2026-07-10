import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DynamicUiPanel } from './dynamic-ui-panel/dynamic-ui-panel';
import { LayoutList } from './layout-list/layout-list';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { MainPanel } from './main-panel/main-panel';
import { RxjsDemo } from './demo/rxjs-demo/rxjs-demo';

const routes: Routes = [
  {
    path: '',
    component: AdminLayout, // 👈 MASTER PAGE
    children: [
      { path: '', redirectTo: 'create-layout', pathMatch: 'full' },
      // { path: '', redirectTo: 'demo', pathMatch: 'full' },

      // {path:'demo',component:RxjsDemo,data:{title:'Create Layout'}},

      {path:'create-layout',component:MainPanel,data:{title:'Create Layout'}},

      { path: 'layout-list', component: LayoutList, data: { title: 'Layout List' } },

      { path: 'ui-builder', component: DynamicUiPanel, data: { title: 'Create Layout' } },

      { path: 'edit/:id', component: DynamicUiPanel, data: { title: 'Edit Layout' } },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
