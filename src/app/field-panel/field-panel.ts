import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-field-panel',
  standalone: false,
  templateUrl: './field-panel.html',
  styleUrl: './field-panel.css',
})
export class FieldPanel {
  @Input() field: any;
  @Output() edit = new EventEmitter<any>();
}
