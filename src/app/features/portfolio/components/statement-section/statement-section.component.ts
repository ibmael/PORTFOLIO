import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ScrollRevealComponent } from '../../../../shared/components/scroll-reveal/scroll-reveal.component';

@Component({
  selector: 'app-statement-section',
  standalone: true,
  imports: [ScrollRevealComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './statement-section.component.html',
  styleUrl: './statement-section.component.css',
})
export class StatementSectionComponent {}
