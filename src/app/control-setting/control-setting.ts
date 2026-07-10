import { Component, EventEmitter, Input, Output } from '@angular/core';
import { debounceTime, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-control-setting',
  standalone: false,
  templateUrl: './control-setting.html',
  styleUrl: './control-setting.css',
})
export class ControlSetting {
  @Input() selectedField: any = null;
  @Input() fieldTypes: any[] = [];
  @Input() validationTypes: any[] = [];
  @Input() selectedComponent: any = null;
  @Output() closeSetting = new EventEmitter();
  @Output() ValidationChange = new EventEmitter();
  @Output() Option = new EventEmitter();
  @Output() ConditionFieldChange = new EventEmitter();
  @Output() ConditionField = new EventEmitter();
  @Output() multiConditionChange = new EventEmitter<any>();
  @Output() FieldChange = new EventEmitter<any>();

  fieldChange$ = new Subject<any>();
  destroy$ = new Subject<void>();

  ngOnInit(){
    this.fieldChange$.pipe(
      debounceTime(1000),
      takeUntil(this.destroy$)
    )
    .subscribe(change => {
      this.FieldChange.emit(change);      
    });
  }

  onFieldChange(property: string, value: any) {

    this.fieldChange$.next({
      field:this.selectedField,
      property,
      value
    });
  }

  closeSettingPanel() {
    this.closeSetting.emit(this.selectedField);
  }

  onValidationChange(event: any) {
    this.ValidationChange.emit(event);
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  addOption(field: any) {
    this.Option.emit(field);
  }

  onConditionFieldChange(field: any) {
    this.ConditionFieldChange.emit(field);
  }

  getConditionField(field: any) {
    // example logic
    return this.selectedComponent?.fields?.find((f: any) => f.id === field.conditionFieldId);
  }

  onMultiConditionChange(field: any, option: any, event: any) {
    const payload = {
      field,
      option,
      checked: event.target.checked,
    };

    this.multiConditionChange.emit(payload);
  }

  ngOnDetroy(){
    this.destroy$.next();
    this.destroy$.complete();
  }
}
