import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { portfolioProjects } from '../../data/projects.data';

@Component({
  selector: 'app-hero-work-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-work-index.component.html',
  styleUrl: './hero-work-index.component.css',
})
export class HeroWorkIndexComponent {
  readonly projects = portfolioProjects.filter((project) => project.tier === 'featured');
  readonly active = signal(0);
}
