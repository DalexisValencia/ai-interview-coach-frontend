import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  FormBuilder,
  Validators, 
  ReactiveFormsModule,
} from '@angular/forms';

import {
  finalize
} from 'rxjs';

import { InterviewService } from '../../../../core/services/interview';
import { Evaluation } from '../../../../models/interviews.models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-answer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './answer-form.html',
  styleUrl: './answer-form.scss',
})
export class AnswerForm {
  private fb = inject(FormBuilder);
  private interviewService = inject(InterviewService);

  loading = signal(false);
  error = signal<string | null>(null);
  evaluation = signal<Evaluation | null>(null);

  // it makes the controls non-nullable,
  // so, our response is question: string and answer: string
  answerForm = this.fb.nonNullable.group({
    question: ['', Validators.required],
    answer: [
      '',
      [
        Validators.required,
        Validators.minLength(20)
      ]
    ]
  });

  onSubmit() {
    if (this.answerForm.invalid) {
      this.answerForm.markAllAsTouched(); // Make all controls touched, allowing the validation messages to appear
      return;
    }

    this.loading.set(true)
    this.error.set(null);
    this.evaluation.set(null);

    // This give us our form values as an object. Instead of manually creating
    const payload = this.answerForm.getRawValue();

    this.interviewService.evaluateAnswer(payload)
    .pipe(
      takeUntilDestroyed(),
      // We use finalize to trigger actions 
      // regardless of whether the request succeeds or fails
      finalize(() => this.loading.set(false))
    )
    .subscribe({
      next: (response) => {
        this.evaluation.set(response);
        this.loading.set(false);
      },
      error: (er) => {
        console.log(er);
        this.error.set('Something went wrong. Please try again.');
        this.loading.set(false)
      },
      complete: () => {
        console.log('This always is executed?')
      }
    })

    // const formValue = this.answerForm.getRawValue();
    // console.log('Your submitted value is: ', formValue.answer)
  }
}
