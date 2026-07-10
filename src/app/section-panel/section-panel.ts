import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-section-panel',
  standalone: false,
  templateUrl: './section-panel.html',
  styleUrl: './section-panel.css',
})
export class SectionPanel {
  @Input() section: any;
  @Output() select = new EventEmitter();
  @Output() drop = new EventEmitter();
  @Output() edit = new EventEmitter();
  @Output() openProperty = new EventEmitter();

  openPropertySetting() {
    this.openProperty.emit(this.section);
  }

  onDrop(event: any) {
    this.drop.emit({event,section:this.section})
    console.log('Drop working', event);
  }
}
