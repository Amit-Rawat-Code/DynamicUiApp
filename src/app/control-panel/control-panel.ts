import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-control-panel',
  standalone: false,
  templateUrl: './control-panel.html',
  styleUrl: './control-panel.css',
})
export class ControlPanel {
  @Input() fieldPalette: any[] = [];
  @Input() layout: any[] = [];

  connectedLists: string[] = [];

  ngOnChanges() {
    this.connectedLists = this.layout.map((x) => 'fieldList_' + x.id);
  }
}
