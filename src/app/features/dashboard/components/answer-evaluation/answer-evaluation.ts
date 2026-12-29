import { Component, input } from '@angular/core';
import { Evaluation } from '../../../../models/interviews.models';

@Component({
  imports: [],
  selector: 'app-answer-evaluation',
  styleUrl: './answer-evaluation.scss',
  templateUrl: './answer-evaluation.html',
})
export class AnswerEvaluation {
  evaluation = input.required<Evaluation>();
}
