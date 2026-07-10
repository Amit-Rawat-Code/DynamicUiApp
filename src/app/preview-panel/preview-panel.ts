import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-preview-panel',
  standalone: false,
  templateUrl: './preview-panel.html',
  styleUrl: './preview-panel.css',
})
export class PreviewPanel {
  @Input() layout: any[] = [];
  @Input() formData: any;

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

  submitForm() {
    if (!this.validateForm()) return;
    console.log('FORM DATA:', this.formData);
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
}
