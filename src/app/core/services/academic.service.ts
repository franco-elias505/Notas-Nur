import { Injectable, computed, signal } from '@angular/core';
import { PERIODS, STUDENT } from '../data/academic.mock';

@Injectable({ providedIn: 'root' })
export class AcademicService {
  readonly student = signal(STUDENT);
  readonly periods = signal(PERIODS);
  readonly activePeriodId = signal('2026-2');
  readonly activePeriod = computed(() => this.periods().find(period => period.id === this.activePeriodId()) ?? this.periods()[0]);

  selectPeriod(id: string): void { this.activePeriodId.set(id); }
}
