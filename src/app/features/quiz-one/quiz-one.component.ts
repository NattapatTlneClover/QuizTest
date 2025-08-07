import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-quiz-one',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './quiz-one.component.html',
  styleUrl: './quiz-one.component.css'
})
export class QuizOneComponent {
 numberForm: FormGroup;
  stars: string[] = [];

  constructor(private fb: FormBuilder) {
    this.numberForm = this.fb.group({
      numberInput: [''],
    });
  }

  onSubmit() {
    const value = +this.numberForm.value.numberInput;
    this.stars = [];

    if (value % 2 === 1) {
      for (let i = value; i >= 1; i--) {
        this.stars.push('*'.repeat(i));
      }
    } else {
      for (let i = 1; i <= value; i++) {
        this.stars.push('*'.repeat(i));
      }
    }
  }
}
