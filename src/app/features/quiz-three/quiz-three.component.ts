import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-quiz-three',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz-three.component.html',
  styleUrl: './quiz-three.component.css',
})
export class QuizThreeComponent {
 array1 = [
    { dataA: 101, dataB: 'AAA' },
    { dataA: 102, dataB: 'BBB' },
    { dataA: 103, dataB: 'CCC' }
  ];

  array2 = [
    { dataA: 103, dataC: 'Singapore' },
    { dataA: 102, dataC: 'Tokyo' },
    { dataA: 101, dataC: 'Bangkok' }
  ];

  get mergedOutput() {
    const mapC = new Map<number, string>();
    this.array2.forEach(item => {
      mapC.set(item.dataA, item.dataC);
    });

    return this.array1.map(item1 => ({
      dataA: item1.dataA,
      dataB: item1.dataB,
      dataC: mapC.get(item1.dataA) ?? ''
    }));
  }
}
