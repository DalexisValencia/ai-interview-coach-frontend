import { Component, input, output } from '@angular/core';
import { Interview } from '../../../../models/interviews.models';

@Component({
  imports: [],
  selector: 'app-interview-card',
  styleUrl: './interview-card.scss',
  templateUrl: './interview-card.html',
})
export class InterviewCard {
  interview = input.required<Interview>();

  selected = output<Interview>();

  selectInterview() {
    this.selected.emit(this.interview());
  }
}
