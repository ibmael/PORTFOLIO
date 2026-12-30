import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { PortfolioProject } from '../../models/project.model';

/** Live demo, Android app and source links of one project. */
@Component({
  selector: 'app-project-links',
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-wrap items-center gap-x-5 font-mono text-sm font-medium' },
  template: `
    @if (project().liveUrl) {
      <a
        [href]="project().liveUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex min-h-11 items-center gap-1.5 text-primary transition-colors hover:text-primary/80"
      >
        <ng-icon name="lucideExternalLink" size="0.875rem" />
        Live Demo
      </a>
    }
    @if (project().androidUrl; as url) {
      <a
        [href]="url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex min-h-11 items-center gap-1.5 text-primary transition-colors hover:text-primary/80"
      >
        <ng-icon name="lucideSmartphone" size="0.875rem" />
        Android app
      </a>
    }
    @if (project().githubUrl) {
      <a
        [href]="project().githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
      >
        <ng-icon name="bootstrapGithub" size="0.875rem" />
        {{ project().mobileGithubUrl ? 'Web code' : 'GitHub' }}
      </a>
    }
    @if (project().mobileGithubUrl; as url) {
      <a
        [href]="url"
        target="_blank"
        rel="noopener noreferrer"
        class="flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
      >
        <ng-icon name="bootstrapGithub" size="0.875rem" />
        Mobile code
      </a>
    }
  `,
})
export class ProjectLinksComponent {
  readonly project = input.required<PortfolioProject>();
}
