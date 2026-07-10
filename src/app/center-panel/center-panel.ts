import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LayoutStateService } from '../services/layout-state-service';

@Component({
  selector: 'app-center-panel',
  standalone: false,
  templateUrl: './center-panel.html',
  styleUrl: './center-panel.css',
})
export class CenterPanel {
  @Input() layout: any[] = [];
  @Input() formData:any = {};
  @Input() previewMode: boolean = false;
  @Output() select = new EventEmitter<any>();
  @Output() sectionDrop = new EventEmitter<any>();
  @Output() drop = new EventEmitter<CdkDragDrop<any[]>>();
  @Output() openProperty = new EventEmitter<any>();
  @Output() edit = new EventEmitter<any>();
  @Output() previewToggle = new EventEmitter<any>();
  @Output() undo = new EventEmitter<any>();
  @Output() redo = new EventEmitter<any>();

  /**
   *
   */
  constructor(public layoutState:LayoutStateService) {  }

  dropHandler(event: CdkDragDrop<any[]>) {
    this.drop.emit(event);
  }

  onSectionDrop(data: any) {
    this.sectionDrop.emit(data);
  }  

  onOpenProperty(section: any) {
    this.openProperty.emit(section);
  }

  onEdit(event:any){
    this.edit.emit(event);
  }
  togglePreview(){
    this.previewToggle.emit();
  }

  onUndoClick(){
    this.undo.emit();
  }

  onRedoClick(){
    this.redo.emit();
  }
}
