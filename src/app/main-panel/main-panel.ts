import { Component } from '@angular/core';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { LayoutResponse } from '../Models/layout-response';
import { LayoutService } from '../services/layout-service';
import { LayoutStateService } from '../services/layout-state-service';

@Component({
  selector: 'app-main-panel',
  standalone: false,
  templateUrl: './main-panel.html',
  styleUrl: './main-panel.css',
})
export class MainPanel {
  layout: any[] = [];
  previewMode = false;
  isLeftOpen = true;
  isRightOpen = true;
  showFieldPalette = false;
  selectComponent(data: any) {}
  selectedField: any = null;
  formData: any = {};

  layoutId: any = null;

  /**
   *
   */
  constructor(
    private layoutService: LayoutService,
    private layoutState: LayoutStateService,
  ) {}

  ngOnInit() {
    this.layoutState.layout$.subscribe((data) => {
      this.layout = data;
    });

    this.layoutState.setLayout([]);
    this.layoutState.saveState();
  }

  components = [
    { id: 1, name: 'Personal Details' },
    { id: 2, name: 'Address' },
    { id: 3, name: 'Education' },
  ];

  fieldPalette = [
    { type: 'text', label: 'Text Field', icon: '📝' },
    { type: 'number', label: 'Number', icon: '🔢' },
    { type: 'date', label: 'Date', icon: '📅' },
    { type: 'textarea', label: 'Textarea', icon: '📄' },
    { type: 'dropdown', label: 'Dropdown', icon: '⬇️' },
    { type: 'checkbox', label: 'Checkbox', icon: '☑️' },
    { type: 'checkboxList', label: 'Checkbox List', icon: '📋' },
    { type: 'radio', label: 'Radio', icon: '🔘' },
    { type: 'image', label: 'Image Upload', icon: '🖼️' },
  ];

  selectedComponent: any = null;

  fieldTypes = [
    'text',
    'date',
    'number',
    'textarea',
    'dropdown',
    'checkbox',
    'checkboxList',
    'radio',
    'image',
  ];

  onOpenProperty(section: any) {
    this.selectedComponent = section;
    this.isRightOpen = true; // open panel automatically
    this.showFieldPalette = true;
    this.selectedField = null;
  }

  generateId() {
    return Date.now() + Math.random();
  }

  onLayoutDrop(event: CdkDragDrop<any[]>) {
    if (event.previousContainer !== event.container) {
      const item = event.previousContainer.data[event.previousIndex];

      this.layout.splice(event.currentIndex, 0, {
        id: this.generateId(),
        name: item.name,
        columns: 2,
        fields: [],
      });
    } else {
      moveItemInArray(this.layout, event.previousIndex, event.currentIndex);
    }
    this.layoutState.setLayout(this.layout);
    this.layoutState.saveState();
  }

  lastUsedColSize: number = 6;

  onFieldDrop(data: any) {
    const { event, section } = data;

    if (event.previousContainer !== event.container) {
      const item = event.previousContainer.data[event.previousIndex];

      section.fields.splice(event.currentIndex, 0, {
        id: Date.now(),
        label: item.label,
        type: item.type,
        colSize: this.lastUsedColSize,
      });
    } else {
      moveItemInArray(section.fields, event.previousIndex, event.currentIndex);
    }
    this.layoutState.setLayout(this.layout);
    this.layoutState.saveState();
  }

  onEdit(event: any) {
    this.selectedField = event;
    this.showFieldPalette = false;
  }

  oncloseSetting() {
    this.selectedField = null;
  }

  onAddOption(event: any) {
    if (!event.options) event.options = [];
    if (event.newOption && event.newOption.trim() !== '') {
      event.options.push(event.newOption.trim());
      event.newOption = '';
      //this.saveState();
    }
  }

  togglePreview() {
    this.previewMode = !this.previewMode;
  }

  layoutModel: LayoutResponse = {
    id: 0,
    layoutName: '',
    layoutJson: '',
    createdDate: '',
    IsActive: true,
  };

  saveLayout() {
    const layoutJson = JSON.stringify(this.layout);

    this.layoutModel.layoutName = 'My Dynamic Form';
    this.layoutModel.layoutJson = layoutJson;

    if (!this.layoutId) {
      this.layoutService.postLayout(this.layoutModel).subscribe({
        next: (data) => {
          if (data.success) alert(data.message);
        },
      });
    } else {
      this.layoutService.updateLayout(this.layoutModel, this.layoutId).subscribe({
        next: (data) => {
          if (data.success) alert(data.message);
        },
      });
    }
  }

  hasValidLayout(): boolean {
    return this.layout.some(
      (section) => section.fields && section.fields.some((field: any) => field.label && field.type),
    );
  }

  updateField(event: any) {
    const { field, property, value } = event;

    this.layoutState.saveState();

    // create new field object
    const updatedField = {
      ...field,
      [property]: value,
    };

    // replace inside layout
    this.layout = this.layout.map((section) => ({
      ...section,
      fields: section.fields.map((f: any) => (f.id === updatedField.id ? updatedField : f)),
    }));

    // reconnect selected field
    this.selectedField = updatedField;

    // notify state
    this.layoutState.setLayout(this.layout);
  }

  undo() {
    const selectedFieldId = this.selectedField?.id;
    this.layoutState.undo();
    if (selectedFieldId) {
      const updatedField = this.findFieldById(selectedFieldId);

      this.selectedField = updatedField;
    }
  }

  redo() {
    const selectedFieldId = this.selectedField?.id;

    this.layoutState.redo();

    if (selectedFieldId) {
      const updatedField = this.findFieldById(selectedFieldId);

      this.selectedField = updatedField;
    }
  }

  findFieldById(fieldId: any) {
    for (const section of this.layout) {
      const field = section.fields.find((f: any) => f.id === fieldId);

      if (field) {
        return field;
      }
    }
    return null;
  }
}
