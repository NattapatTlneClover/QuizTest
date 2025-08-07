import { Routes } from '@angular/router';
import { QuizOneComponent } from './features/quiz-one/quiz-one.component';
import { QuizTwoComponent } from './features/quiz-two/quiz-two.component';
import { QuizThreeComponent } from './features/quiz-three/quiz-three.component';
import { QuizFourComponent } from './features/quiz-four/quiz-four.component';

export const routes: Routes = [
  { path: 'quiz-one', component: QuizOneComponent },
  { path: 'quiz-two', component: QuizTwoComponent },
  { path: 'quiz-three', component: QuizThreeComponent },
  { path: 'quiz-four', component: QuizFourComponent },
  { path: '', redirectTo: '/quiz-one', pathMatch: 'full' },
  { path: '**', redirectTo: '/quiz-one' },
];
