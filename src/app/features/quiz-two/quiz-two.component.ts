import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-quiz-two',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './quiz-two.component.html',
  styleUrl: './quiz-two.component.css',
})
export class QuizTwoComponent {
  form: FormGroup;
  headers = [100, 7, 107, 3, 104];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      col1: [''],
      col2: [''],
      col3: [''],
      col4: [''],
      col5: [''],
    });

  }
  onSubmit() {
    const values = this.form.getRawValue();
    const keys = Object.keys(values);

    const filledEntries = keys.filter(
      (key) => values[key] !== null && values[key] !== '' && !isNaN(values[key])
    );

    if (filledEntries.length !== 1) {
      alert('Please choose only one field');
      return;
    }

    const filledKey = filledEntries[0];
    const inputValue = parseFloat(values[filledKey]);
    const index = keys.indexOf(filledKey);
    const base = this.headers[index];

    if (!base) return;

    keys.forEach((key, i) => {
      if (key === filledKey) {
        this.form.get(key)?.setValue(inputValue, { emitEvent: false });
        this.form.get(key)?.enable({ emitEvent: false });
      } else {
        const newValue = (inputValue / base) * this.headers[i];
        this.form.get(key)?.setValue(newValue, { emitEvent: false });
        this.form.get(key)?.disable({ emitEvent: false });
      }
    });
  }

  clearForm() {
    Object.keys(this.form.controls).forEach((key) => {
      this.form.get(key)?.reset();
      this.form.get(key)?.enable();
    });
  }
}
