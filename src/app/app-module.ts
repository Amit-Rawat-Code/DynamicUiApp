import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { DynamicUiPanel } from './dynamic-ui-panel/dynamic-ui-panel';
import { LayoutList } from './layout-list/layout-list';
import { LoaderComponent } from './shared/loader-component/loader-component';
import { loaderInterceptor } from './shared/loader-interceptor';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { LeftPanel } from './left-panel/left-panel';
import { SectionPanel } from './section-panel/section-panel';
import { FieldPanel } from './field-panel/field-panel';
import { DynamicFieldRenderPanel } from './dynamic-field-render-panel/dynamic-field-render-panel';
import { PreviewPanel } from './preview-panel/preview-panel';
import { CenterPanel } from './center-panel/center-panel';
import { MainPanel } from './main-panel/main-panel';
import { PropertyPanel } from './property-panel/property-panel';
import { ControlPanel } from './control-panel/control-panel';
import { ControlSetting } from './control-setting/control-setting';
import { RxjsDemo } from './demo/rxjs-demo/rxjs-demo';

@NgModule({
  declarations: [
    App,
    DynamicUiPanel,
    LayoutList,
    LoaderComponent,
    AdminLayout,
    LeftPanel,
    SectionPanel,
    FieldPanel,
    PreviewPanel,
    DynamicFieldRenderPanel,
    CenterPanel,
    MainPanel,
    PropertyPanel,
    ControlPanel,
    ControlSetting,
    RxjsDemo
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DragDropModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([loaderInterceptor]))  
  ],
  bootstrap: [App]
})
export class AppModule { }
