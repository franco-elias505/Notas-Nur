import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { AcademicService } from './core/services/academic.service';
import { SCHEDULE } from './core/data/academic.mock';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly academic = inject(AcademicService);
  protected readonly schedule = SCHEDULE;
  protected readonly drawerOpen = signal(false);
  protected readonly scheduleOpen = signal(false);
  protected readonly showOlderPeriods = signal(false);
  protected readonly formatValue = (value: number | null): string => value === null ? '—' : String(value);

  protected closeOverlays(): void {
    this.drawerOpen.set(false);
    this.scheduleOpen.set(false);
  }

  protected printSchedule(): void {
    globalThis.window.print();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void { this.closeOverlays(); }
}
