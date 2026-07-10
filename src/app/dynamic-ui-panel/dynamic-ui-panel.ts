import { Component } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { LayoutService } from '../services/layout-service';
import { LayoutResponse } from '../Models/layout-response';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { ViewChild, ElementRef } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-dynamic-ui-panel',
  standalone: false,
  templateUrl: './dynamic-ui-panel.html',
  styleUrls: ['./dynamic-ui-panel.css'],
})
export class DynamicUiPanel {
  constructor(
    private layoutService: LayoutService,
    private http: HttpClient,
    private router: ActivatedRoute,
  ) {}

  validationTypes = [
    { name: 'None', value: '' },

    { name: 'Email', value: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' },

    { name: 'Indian Mobile Number', value: '^[6-9]\\d{9}$' },

    {
      name: 'Password (Min 8, 1 Upper, 1 Lower, 1 Number, 1 Special)',
      value: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$',
    },

    { name: 'Only Numbers', value: '^\\d+$' },

    { name: 'Only Alphabets', value: '^[A-Za-z]+$' },

    { name: 'Alphanumeric', value: '^[a-zA-Z0-9]+$' },

    { name: 'PAN Card', value: '^[A-Z]{5}[0-9]{4}[A-Z]{1}$' },

    { name: 'Aadhar Number', value: '^\\d{12}$' },
  ];

  layoutId: any = null;
  ngOnInit() {
    this.layoutId = this.router.snapshot.paramMap.get('id');
    if (this.layoutId) {
      this.layoutService.getLayoutById(this.layoutId).subscribe({
        next: (data) => {
          if (data) {
            this.layout = JSON.parse(data.layoutJson);
            this.saveState();
            if (this.layout.length > 0) {
              this.selectedComponent = this.layout[0];
            }
          }
          console.log(data);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      this.layout = [];
      this.saveState();
    }
  }

  components = [
    { id: 1, name: 'Personal Details' },
    { id: 2, name: 'Address' },
    { id: 3, name: 'Education' },
  ];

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

  layout: any[] = [];
  selectedComponent: any = null;
  previewMode = false;

  formData: any = {};

  // ✅ UNDO / REDO
  history: any[] = [];
  redoStack: any[] = [];

  saveState() {
    const snapshot = JSON.stringify(this.layout);

    // ✅ avoid duplicate states
    if (this.history.length === 0 || this.history[this.history.length - 1] !== snapshot) {
      this.history.push(snapshot);
      this.redoStack = [];
    }
  }

  undo() {
    if (this.history.length > 1) {
      const current = this.history.pop();
      if (current) this.redoStack.push(current);

      this.layout = JSON.parse(this.history[this.history.length - 1]);
    }
  }

  redo() {
    if (this.redoStack.length > 0) {
      const next = this.redoStack.pop();
      if (next) {
        this.history.push(next);
        this.layout = JSON.parse(next);
      }
    }
  }

  generateId() {
    return Date.now() + Math.random();
  }

  // SECTION DRAG
  drop(event: CdkDragDrop<any[]>) {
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

    this.saveState();
  }

  isPropertyVisible = false;

  selectComponent(comp: any) {
    this.selectedComponent = comp;
    this.isPropertyVisible = true;
    this.isRightPanelOpen = true;
  }

  selectedField: any = null;

  selectField(field: any) {
    this.selectedField = field;

    this.isPropertyVisible = true;
    this.isRightPanelOpen = true;

    if (!this.selectedField.colSize) {
      this.selectedField.colSize = 6;
    }
    this.showFieldPalette = false;
  }

  onEditClick(field: any, event: MouseEvent) {
    event.stopPropagation();
    this.selectField(field);
  }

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

  draftField: any = null;

  addField() {
    console.log('addField button clicked');
    if (!this.selectedComponent) return;

    this.draftField = {
      id: this.generateId(),
      label: 'New Field',
      type: 'text',
      colSize: 6,
      required: false,
      minLength: null,
      maxLength: null,
      regex: '',
      options: [],
      conditionField: null,
      conditionType: 'single',
      conditionValue: null,
      conditionValues: [],
    };

    this.showFieldPalette = true;
    this.isPropertyVisible = true;
    this.selectedField = null;
  }

  showFieldPalette = false;

  // addField() {
  //   if (!this.selectedComponent) return;

  //   this.showFieldPalette = true;
  //   this.isPropertyVisible = true;
  //   this.selectedField = null;
  // }

  applyFieldChanges() {
    if (this.draftField) {
      this.selectedComponent.fields.push(this.draftField);
      this.draftField = null;
      this.saveState();
    }

    // this.isPropertyVisible = false;
    // this.selectedComponent = null;
    this.selectedField = null;
  }

  closeComponent() {
    this.isPropertyVisible = false;
    this.selectedComponent = null;
    this.draftField = null;
  }

  removeField(id: number) {
    if (!this.selectedComponent || !this.selectedComponent.fields) {
      console.error('selectedComponent is invalid', this.selectedComponent);
      return;
    }

    let index = this.selectedComponent.fields.findIndex((item: any) => item.id == id);

    if (index > -1) {
      this.selectedComponent.fields.splice(index, 1);
      this.saveState();
    }
  }

  closeSetting() {
    this.selectedField = null;
    this.isPropertyVisible = false;
  }

  // ✅ CONNECTED DROP LISTS
  getConnectedLists(currentId: any): string[] {
    return this.layout.filter((x) => x.id !== currentId).map((x) => 'fieldList_' + x.id);
  }

  // ✅ FIELD DRAG (REORDER + MOVE)
  // dropField(event: CdkDragDrop<any[]>, targetSection: any) {
  //   if (event.previousContainer === event.container) {
  //     moveItemInArray(targetSection.fields, event.previousIndex, event.currentIndex);
  //   } else {
  //     transferArrayItem(
  //       event.previousContainer.data,
  //       event.container.data,
  //       event.previousIndex,
  //       event.currentIndex,
  //     );
  //   }

  //   this.saveState();
  // }

  lastUsedColSize: number = 6;

  dropField(event: CdkDragDrop<any[]>, targetSection: any) {
    let movedField: any;

    // FROM PALETTE
    if (event.previousContainer.id === 'fieldPalette') {
      const item = event.previousContainer.data[event.previousIndex];

      movedField = {
        id: this.generateId(),
        label: item.label,
        type: item.type,
        colSize: this.lastUsedColSize,
        required: false,
        options: [],
        conditionField: null,
        conditionType: 'single',
        conditionValue: null,
        conditionValues: [],
      };

      if (['dropdown', 'radio', 'checkboxList'].includes(item.type)) {
        movedField.options = ['Option 1', 'Option 2'];
      }

      targetSection.fields.splice(event.currentIndex, 0, movedField);
    }

    // SAME CONTAINER
    else if (event.previousContainer === event.container) {
      moveItemInArray(targetSection.fields, event.previousIndex, event.currentIndex);
      movedField = targetSection.fields[event.currentIndex];
    }

    // BETWEEN SECTIONS
    else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );

      movedField = targetSection.fields[event.currentIndex];
    }

    this.saveState();
  }

  onColSizeChange(value: number) {
    this.lastUsedColSize = value;
    if (this.selectedField) {
      this.selectedField.colSize = value;
    } else if (this.draftField) {
      this.draftField.colSize = value;
    }
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  // ✅ DUPLICATE FIELD
  duplicateField(field: any, section: any) {
    const newField = {
      ...JSON.parse(JSON.stringify(field)),
      id: this.generateId(),
    };

    const index = section.fields.indexOf(field);
    section.fields.splice(index + 1, 0, newField);

    this.saveState();
  }

  addOption(field: any) {
    if (!field.options) field.options = [];
    if (field.newOption && field.newOption.trim() !== '') {
      field.options.push(field.newOption.trim());
      field.newOption = '';
      this.saveState();
    }
  }

  getConditionField(field: any) {
    return this.selectedComponent.fields.find((f: any) => f.id == field.conditionField);
  }

  onMultiConditionChange(field: any, value: any, event: any) {
    if (!field.conditionValues) field.conditionValues = [];

    if (event.target.checked) {
      field.conditionValues.push(value);
    } else {
      field.conditionValues = field.conditionValues.filter((x: any) => x !== value);
    }

    this.saveState();
  }

  onConditionFieldChange(field: any) {
    field.conditionValue = null;
    field.conditionValues = [];
  }

  // CONDITIONAL DISPLAY
  shouldShowField(field: any) {
    if (!field.conditionField) return true;

    const value = this.formData[field.conditionField];

    if (field.conditionType === 'multiple') {
      if (Array.isArray(value)) {
        return field.conditionValues?.some((v: any) => value.includes(v));
      }
      return field.conditionValues?.includes(value);
    }

    if (Array.isArray(value)) {
      return value.includes(field.conditionValue);
    }

    if (typeof value === 'boolean') {
      return value === field.conditionValue;
    }

    return value == field.conditionValue;
  }

  onCheckboxChange(fieldId: any, value: any, event: any) {
    if (!this.formData[fieldId]) this.formData[fieldId] = [];

    if (event.target.checked) {
      this.formData[fieldId].push(value);
    } else {
      this.formData[fieldId] = this.formData[fieldId].filter((x: any) => x !== value);
    }
  }

  onFileChange(event: any, fieldId: any) {
    this.formData[fieldId] = event.target.files[0];
  }

  onValidationChange(value: any) {
    if (this.selectedField) {
      this.selectedField.regex = value;
      this.saveState();
    }
  }

  validateForm() {
    for (let section of this.layout) {
      for (let field of section.fields) {
        if (!this.shouldShowField(field)) continue;

        const value = this.formData[field.id];

        // REQUIRED
        if (field.required && !value) {
          alert(field.label + ' is required');
          return false;
        }

        // ✅ TEXT VALIDATION
        if (['text', 'textarea'].includes(field.type)) {
          if (field.minLength && value?.length < field.minLength) {
            alert(field.label + ' min length ' + field.minLength);
            return false;
          }

          if (field.maxLength && value?.length > field.maxLength) {
            alert(field.label + ' max length ' + field.maxLength);
            return false;
          }
        }

        // ✅ NUMBER VALIDATION
        if (field.type === 'number') {
          if (field.min != null && value < field.min) {
            alert(field.label + ' min value ' + field.min);
            return false;
          }

          if (field.max != null && value > field.max) {
            alert(field.label + ' max value ' + field.max);
            return false;
          }
        }

        // ✅ DATE VALIDATION
        if (field.type === 'date') {
          if (field.min && value < field.min) {
            alert(field.label + ' must be after ' + field.min);
            return false;
          }

          if (field.max && value > field.max) {
            alert(field.label + ' must be before ' + field.max);
            return false;
          }
        }

        // ✅ REGEX
        if (field.regex && value) {
          const reg = new RegExp(field.regex);
          if (!reg.test(value)) {
            alert(field.label + ' invalid format');
            return false;
          }
        }
      }
    }
    return true;
  }

  onMobileInput(event: any, field: any) {
    if (field.validationName !== 'Indian Mobile Number') return;

    let value = event.target.value;

    // ✅ remove non-digits
    value = value.replace(/\D/g, '');

    // ✅ limit to 10 digits
    value = value.substring(0, 10);

    // ✅ apply mask: 5 + space + 5
    if (value.length > 5) {
      value = value.substring(0, 5) + ' ' + value.substring(5);
    }

    // ✅ update both UI + model
    event.target.value = value;
    this.formData[field.id] = value.replace(' ', ''); // store clean number
  }

  submitForm() {
    if (!this.validateForm()) return;
    console.log('FORM DATA:', this.formData);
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
    if (!this.layoutId) {
      const layoutJson = JSON.stringify(this.layout);

      this.layoutModel.layoutName = 'My Dynamic Form';
      this.layoutModel.layoutJson = layoutJson;

      this.layoutService.postLayout(this.layoutModel).subscribe({
        next: (data) => {
          if (data.success) alert(data.message);
        },
        error: (err) => {
          console.log(err);
        },
      });
    } else {
      const layoutJson = JSON.stringify(this.layout);

      this.layoutModel.layoutName = 'My Dynamic Form';
      this.layoutModel.layoutJson = layoutJson;

      this.layoutService.updateLayout(this.layoutModel, this.layoutId).subscribe({
        next: (data) => {
          if (data.success) alert(data.message);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  // INLINE EDIT

  editingField: any = null;

  startInlineEdit(field: any) {
    this.editingField = field;
  }

  stopInlineEdit() {
    this.editingField = null;
    this.saveState();
  }

  // CONTEXT MENU
  contextMenu: {
    visible: boolean;
    x: number;
    y: number;
    field: any;
    section: any;
  } = {
    visible: false,
    x: 0,
    y: 0,
    field: null,
    section: null,
  };

  openContextMenu(event: MouseEvent, field: any, section: any) {
    event.preventDefault();
    event.stopPropagation();

    this.contextMenu = {
      visible: true,
      x: event.clientX,
      y: event.clientY,
      field,
      section,
    };
  }

  onGlobalClick(event: MouseEvent) {
    const target = event.target as HTMLElement;

    if (target.closest('.context-menu')) return;

    this.closeContextMenu();
  }

  closeContextMenu() {
    this.contextMenu.visible = false;
  }

  editFromMenu() {
    this.selectField(this.contextMenu.field);
    this.closeContextMenu();
  }

  duplicateFromMenu() {
    this.duplicateField(this.contextMenu.field, this.contextMenu.section);
    this.closeContextMenu();
  }

  deleteFromMenu() {
    this.removeField(this.contextMenu.field.id);
    this.closeContextMenu();
  }

  openComponentProperties(item: any, event: MouseEvent) {
    event.stopPropagation(); // 🔥 prevent drag/select conflict
    this.selectedComponent = item;
    this.addField();
  }

  deleteComponent(item: any, event: MouseEvent) {
    event.stopPropagation();

    const index = this.layout.indexOf(item);
    if (index > -1) {
      this.layout.splice(index, 1);
      this.saveState();
    }

    // reset selection if deleted
    if (this.selectedComponent === item) {
      this.selectedComponent = null;
      this.isPropertyVisible = false;
      this.selectedField = null;
    }
  }

  isLeftPanelOpen = true;
  isRightPanelOpen = true;

  toggleLeftPanel() {
    this.isLeftPanelOpen = !this.isLeftPanelOpen;
  }

  toggleRightPanel() {
    this.isRightPanelOpen = !this.isRightPanelOpen;
  }

  @ViewChild('pdfContent') pdfContent!: ElementRef;

  downloadPDF() {
    const element = this.pdfContent.nativeElement;

    html2canvas(element, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');

      const imgWidth = 210;
      const pageHeight = 297;

      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // MULTI PAGE SUPPORT
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('DynamicForm.pdf');
    });
  }
}
