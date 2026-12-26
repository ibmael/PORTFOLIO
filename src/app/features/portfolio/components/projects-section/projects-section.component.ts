import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { ScrollRevealComponent } from '../../../../shared/components/scroll-reveal/scroll-reveal.component';
import { DecryptTextDirective } from '../../../../shared/directives/decrypt-text.directive';
import { ProjectLightboxComponent } from '../project-lightbox/project-lightbox.component';
import { ProjectShowcaseComponent } from '../project-showcase/project-showcase.component';
import { PortfolioProject } from '../../models/project.model';
import { portfolioProjects } from '../../data/projects.data';

/** Priority filters — only include a tag if at least one project uses it. */
const PRIORITY_TAGS = ['Angular', 'React', 'Next.js', 'React Native', 'Flutter'];

function deriveFilters(projects: PortfolioProject[]): string[] {
  const allTags = new Set(projects.flatMap((p) => p.tech));
  return ['All', ...PRIORITY_TAGS.filter((t) => allTags.has(t))];
}

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [
    ScrollRevealComponent,
    DecryptTextDirective,
    ProjectLightboxComponent,
    ProjectShowcaseComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects-section.component.html',
})
export class ProjectsSectionComponent {
  readonly activeFilter = signal('All');

  readonly projects = portfolioProjects;
  readonly featured = portfolioProjects.filter((p) => p.tier === 'featured');
  readonly others = portfolioProjects.filter((p) => p.tier !== 'featured');
  readonly filters = deriveFilters(portfolioProjects);
  readonly tierLabels: Record<PortfolioProject['tier'], string> = {
    featured: 'Featured',
    course: 'Course project',
    side: 'Side project',
  };

  /** Without a filter the featured projects have their own showcase above the list. */
  readonly listed = computed(() => {
    const filter = this.activeFilter();
    return filter === 'All' ? this.others : this.projects.filter((p) => p.tech.includes(filter));
  });

  readonly listTitle = computed(() => {
    const filter = this.activeFilter();
    return filter === 'All' ? 'More projects' : `${filter} projects (${this.listed().length})`;
  });
}
