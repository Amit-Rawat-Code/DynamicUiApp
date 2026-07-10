import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { isParameter } from 'typescript';

@Component({
  selector: 'app-left-panel',
  standalone: false,
  templateUrl: './left-panel.html',
  styleUrl: './left-panel.css',
})
export class LeftPanel {
  @Input() isOpen:boolean=true;
  @Input() components:any[]=[];

  @Output() toggle = new EventEmitter<boolean>();
  @HostBinding('class.collapsed')

  get collapsed(){
    return !this.isOpen;
  }

  togglePanel(){
    this.isOpen = !this.isOpen;
    this.toggle.emit(this.isOpen);
  }
}
