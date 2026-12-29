import { Component, input } from '@angular/core';
import { Interview } from '../../../../models/interviews.models';
import { AnswerEvaluation } from '../answer-evaluation/answer-evaluation';

@Component({
  imports: [AnswerEvaluation],
  selector: 'app-interview-details',
  styleUrl: './interview-details.scss',
  templateUrl: './interview-details.html',
})
export class InterviewDetails {
  interview = input.required<Interview>();
}
