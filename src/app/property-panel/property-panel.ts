import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';

@Component({
  selector: 'app-property-panel',
  standalone: false,
  templateUrl: './property-panel.html',
  styleUrl: './property-panel.css',
})
export class PropertyPanel {
  @Input() isOpen: boolean = true;
  @Input() selectedComponent: any;
  @Input() selectedField: any;
  @Input() fieldTypes: string[] = [];
  @Input() validationTypes: any[] = [];
  @Input() showFieldPalette: boolean = false;
  @Input() fieldPalette: any[] = [];
  @Input() layout: any[] = [];

  @Output() toggle = new EventEmitter<boolean>();
  @Output() close = new EventEmitter<void>();
  @Output() colSizeChange = new EventEmitter<number>();
  @Output() addOptionEvent = new EventEmitter<any>();
  @Output() removeOptionEvent = new EventEmitter<number>();
  @Output() validationChange = new EventEmitter<any>();
  @Output() ConditionFieldChange = new EventEmitter<any>();
  @Output() ConditionField = new EventEmitter<any>();
  @Output() closeSetting = new EventEmitter<any>();
  @Output() multiConditionChange = new EventEmitter<any>();
  @Output() FieldChange = new EventEmitter<any>();

  @HostBinding('class.collapsed')
  get collapsed() {
    return !this.isOpen;
  }

  togglePanel() {
    this.isOpen = !this.isOpen;
    this.toggle.emit(this.isOpen);
  }

  onColSizeChange(value: number) {
    this.colSizeChange.emit(value);
  }

  addOption(field: any) {
    this.addOptionEvent.emit(field);
  }

  onValidationChange(value: any) {
    this.validationChange.emit(value);
  }

  onConditionFieldChange(event:any){
    this.ConditionFieldChange.emit(event);
  }

  onConditionField(event:any){
    this.ConditionField.emit(event);
  }

  oncloseSetting(){
    this.closeSetting.emit();
  }

  onmultiConditionChange(event:any){
    this.multiConditionChange.emit(event);
  }

  onFieldChange(event:any){
    this.FieldChange.emit(event);
  }
}
