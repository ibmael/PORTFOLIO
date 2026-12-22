import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  OnDestroy,
  signal,
} from '@angular/core';

function formatRiyadhTime(): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Riyadh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

/**
 * Availability badge showing a pulsing dot + status + live Riyadh time.
 * Updates every 30 seconds. Cleans up interval on destroy.
 */
@Component({
  selector: 'app-availability-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="badge">
      <!-- Pulsing dot -->
      <span class="dot-wrapper" aria-hidden="true">
        <span class="dot-ping"></span>
        <span class="dot dot--online"></span>
      </span>

      <!-- Status text -->
      <span class="status status--online">Available for work</span>

      <!-- Time -->
      <span class="time" aria-label="Riyadh local time">
        · Riyadh {{ time() }}
      </span>
    </div>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      border-radius: 9999px;
      border: 1px solid var(--clr-border);
      background: hsl(var(--card) / 0.7);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      padding: 0.25rem 0.75rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.7rem;
      white-space: nowrap;
    }

    @media (max-width: 400px) {
      .badge {
        font-size: 0.625rem;
      }
    }

    .dot-wrapper {
      position: relative;
      display: flex;
      width: 0.5rem;
      height: 0.5rem;
    }

    .dot-ping {
      position: absolute;
      display: inline-flex;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: var(--clr-primary);
      opacity: 0.75;
      animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    .dot {
      position: relative;
      display: inline-flex;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 50%;
      background: var(--clr-muted-fg);
    }

    .dot--online {
      background: var(--clr-primary);
    }

    .status {
      color: var(--clr-muted-fg);
    }

    .status--online {
      color: var(--clr-primary);
    }

    .time {
      color: var(--clr-muted-fg);
    }

    @keyframes ping {
      75%, 100% {
        transform: scale(2);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .dot-ping {
        animation: none;
      }
    }
  `],
})
export class AvailabilityBadgeComponent implements OnInit, OnDestroy {
  readonly time = signal(formatRiyadhTime());

  private intervalId?: number;

  ngOnInit(): void {
    this.update();
    if (typeof window !== 'undefined') {
      this.intervalId = window.setInterval(() => this.update(), 30_000);
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId !== undefined && typeof window !== 'undefined') {
      window.clearInterval(this.intervalId);
    }
  }

  private update(): void {
    this.time.set(formatRiyadhTime());
  }
}
