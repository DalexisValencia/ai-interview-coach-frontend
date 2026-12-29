import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InterviewHistoryResponse } from '../../models/interviews.models';

@Injectable({
    providedIn: 'root'
})
export class InterviewService {
    private http = inject(HttpClient);

    private apiUrl = 'http://127.0.0.1:8000/interviews'; // Replace with your actual API endpoint

    getInterviewHistory(): Observable<InterviewHistoryResponse> {
        return this.http.get<InterviewHistoryResponse>
        (
            `${this.apiUrl}/history`
        )
    }
}
