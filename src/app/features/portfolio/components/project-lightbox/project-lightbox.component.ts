import {
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { ProjectLinksComponent } from '../project-links/project-links.component';
import { PortfolioProject } from '../../models/project.model';

const TRANSITION_NAME = 'project-shot';

/** Shows a project in full; its screenshot grows out of the clicked card and shrinks back into it. */
@Component({
  selector: 'app-project-lightbox',
  standalone: true,
  imports: [NgIcon, ProjectLinksComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-lightbox.component.html',
  styleUrl: './project-lightbox.component.css',
})
export class ProjectLightboxComponent {
  private readonly appRef = inject(ApplicationRef);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  private readonly items = signal<PortfolioProject[]>([]);
  private readonly index = signal(0);
  readonly current = computed(() => this.items().at(this.index()));
  readonly hasMany = computed(() => this.items().length > 1);

  private thumb?: HTMLElement;
  private openedAt = 0;

  open(project: PortfolioProject, projects: PortfolioProject[], thumb: HTMLElement): void {
    this.thumb = thumb;
    this.openedAt = projects.indexOf(project);

    thumb.style.viewTransitionName = TRANSITION_NAME;
    this.morph(async () => {
      thumb.style.viewTransitionName = '';
      this.items.set(projects);
      this.index.set(this.openedAt);
      this.appRef.tick();
      const dialog = this.dialog().nativeElement;
      dialog.showModal();
      dialog.scrollTop = 0;
      // The browser captures the new view when this resolves, so the image must be ready.
      await dialog
        .querySelector('img')
        ?.decode()
        .catch(() => undefined);
    });
  }

  close(event?: Event): void {
    event?.preventDefault();
    const dialog = this.dialog().nativeElement;
    const thumb = this.index() === this.openedAt ? this.thumb : undefined;

    this.morph(
      () => {
        if (thumb) thumb.style.viewTransitionName = TRANSITION_NAME;
        dialog.close();
      },
      () => {
        if (thumb) thumb.style.viewTransitionName = '';
      },
    );
  }

  step(by: 1 | -1): void {
    const count = this.items().length;
    this.index.update((i) => (i + by + count) % count);
    this.dialog().nativeElement.scrollTop = 0;
  }

  /** A click on the dialog itself, not its content, is a click on the backdrop. */
  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }

  private morph(update: () => void | Promise<void>, done?: () => void): void {
    if (
      typeof document.startViewTransition !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      void update();
      done?.();
      return;
    }
    const transition = document.startViewTransition(update);
    transition.ready.catch(() => undefined);
    void transition.finished.finally(() => done?.());
  }
}
