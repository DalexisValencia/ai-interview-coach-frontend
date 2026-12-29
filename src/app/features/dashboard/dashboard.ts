import { 
  Component,
  inject,
  signal
 } from '@angular/core';

 import { InterviewService  } from '../../core/services/interview';
 import { Interview } from '../../models/interviews.models';

 import { InterviewCard } from './components/interview-card/interview-card';
 import { InterviewDetails } from './components/interview-details/interview-details';

 import {
  catchError,
  finalize,
  of
 } from 'rxjs';

@Component({
  imports: [
    InterviewCard,
    InterviewDetails,
  ],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})

export class Dashboard {
  private interviewService = inject(InterviewService);

  loading = signal(true);
  error = signal<string | null>(null);
  interviews = signal<Interview[]>([]);
  selectedInterview = signal<Interview | null>(null);

  constructor() {
    this.loadInterview();
  }

  loadInterview() {
    this.loading.set(true);
    this.error.set(null)

    this.interviewService.getInterviewHistory()
    .pipe(
      finalize(() => this.loading.set(false)),
      catchError((error) => {
        console.error('Error loading interviews:', error);

        this.error.set('Failed to load interviews. Please try again later.');
        return of({ sessions: [] })
      })
    )
    .subscribe((response) => {
        this.interviews.set(response.sessions);
    });
  }

  onInterviewSelected(interview: Interview) {
    this.selectedInterview.set(interview);
  }

  /*averageScore = computed(
    () => {
      const currentInterviews = this.interviews();

      if (currentInterviews.length === 0) {
        return 0;
      }

      const total = currentInterviews.reduce(
        (sum, interviews) => sum + interviews.score, 0
      )

      return Math.round(total / currentInterviews.length);
    }
  )*/
}
