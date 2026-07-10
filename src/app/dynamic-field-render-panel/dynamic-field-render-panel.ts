import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dynamic-field-render-panel',
  standalone: false,
  templateUrl: './dynamic-field-render-panel.html',
  styleUrl: './dynamic-field-render-panel.css',
})
export class DynamicFieldRenderPanel {
  @Input() field: any;
  @Input() formData: any;

  ngOnInit(){
    console.log(this.field);
  }

  // checkbox list handler
  onCheckboxChange(value: any, event: any) {
    if (!this.formData[this.field.id]) {
      this.formData[this.field.id] = [];
    }

    if (event.target.checked) {
      this.formData[this.field.id].push(value);
    } else {
      this.formData[this.field.id] = this.formData[this.field.id].filter((x: any) => x !== value);
    }
  }

  // file upload
  onFileChange(event: any) {
    this.formData[this.field.id] = event.target.files[0];
  }
}
