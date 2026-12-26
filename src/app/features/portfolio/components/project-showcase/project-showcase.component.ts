import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { PortfolioProject } from '../../models/project.model';
import { ProjectLinksComponent } from '../project-links/project-links.component';

/** Anything narrower, shorter or set to reduced motion gets a plain vertical list. */
const SIDEWAYS_QUERY = '(min-width: 1024px) and (min-height: 600px)';
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

export interface ProjectOpenEvent {
  project: PortfolioProject;
  thumb: HTMLElement;
}

/** Large project panels that travel sideways while the page is scrolled. */
@Component({
  selector: 'app-project-showcase',
  imports: [ProjectLinksComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-showcase.component.html',
  styleUrl: './project-showcase.component.css',
})
export class ProjectShowcaseComponent {
  readonly projects = input.required<PortfolioProject[]>();
  readonly opened = output<ProjectOpenEvent>();

  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly progress = viewChild.required<ElementRef<HTMLElement>>('progress');

  /** Scrolls the page to the point where the given panel is in view. */
  private scrollToPanel?: (index: number) => void;
  private stop?: () => void;
  private destroyed = false;

  constructor() {
    afterNextRender(() => void this.animate());
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.stop?.();
    });
  }

  /** The browser cannot bring a sideways panel into view by itself when a link in it gets focus. */
  onFocus(event: FocusEvent, index: number): void {
    if ((event.target as HTMLElement).matches(':focus-visible')) this.scrollToPanel?.(index);
  }

  /** GSAP is loaded on demand, so it never delays the first paint. */
  private async animate(): Promise<void> {
    if (typeof window.matchMedia !== 'function') return;
    // Set when the page was opened on a section link and is still on its way there.
    const linkedSection = window.scrollY === 0 ? window.location.hash.slice(1) : '';

    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    if (this.destroyed) return;
    gsap.registerPlugin(ScrollTrigger);

    const stage = this.stage().nativeElement;
    const track = this.track().nativeElement;
    const panels = gsap.utils.toArray<HTMLElement>('.panel', track);
    const media = gsap.matchMedia();

    media.add(`${SIDEWAYS_QUERY} and ${MOTION_QUERY}`, () => {
      stage.classList.add('is-sideways');
      const distance = () => track.scrollWidth - stage.clientWidth;

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      const trigger = slide.scrollTrigger!;

      gsap.fromTo(
        this.progress().nativeElement,
        { scaleX: 1 / this.projects().length },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );

      panels.forEach((panel, i) => {
        const crossing = {
          trigger: panel,
          containerAnimation: slide,
          start: 'left right',
          end: 'right left',
          scrub: true,
        };

        // The screenshot drifts inside its frame while the panel crosses the screen.
        gsap.to(panel.querySelector('.shot img'), {
          xPercent: -10.7,
          ease: 'none',
          scrollTrigger: { ...crossing },
        });

        // The frame swings in like a door, faces the reader, then swings away.
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { ...crossing } })
          .fromTo(
            panel.querySelector('.shot'),
            { rotationY: -38, scale: 0.8, transformPerspective: 1100 },
            { rotationY: 0, scale: 1, duration: 0.47 },
          )
          .to(panel.querySelector('.shot'), { rotationY: 30, scale: 0.84, duration: 0.4 }, 0.6);

        // The first panel is already in place when the sideways travel starts.
        const arrival =
          i === 0
            ? { trigger: stage, start: 'top 45%' }
            : { trigger: panel, containerAnimation: slide, start: 'left 48%' };
        gsap.from(panel.querySelectorAll('.info > *'), {
          x: 90,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { ...arrival, toggleActions: 'play none none reverse' },
        });
      });

      this.scrollToPanel = (index) => {
        const share = index / Math.max(1, this.projects().length - 1);
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * share });
      };

      return () => {
        this.scrollToPanel = undefined;
        stage.classList.remove('is-sideways');
      };
    });

    media.add(`not all and ${SIDEWAYS_QUERY}`, () => {
      if (!window.matchMedia(MOTION_QUERY).matches) return;
      for (const panel of panels) {
        gsap
          .timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: panel, start: 'top 78%' },
          })
          .from(panel.querySelector('.shot'), {
            rotationX: 24,
            scale: 0.88,
            opacity: 0,
            transformPerspective: 900,
            duration: 0.8,
          })
          .from(
            panel.querySelectorAll('.info > *'),
            { y: 28, opacity: 0, duration: 0.5, stagger: 0.07 },
            0.25,
          );
      }
    });

    this.stop = () => media.revert();

    // Pinning makes the page longer and cuts that first scroll short, so finish it here.
    if (linkedSection) {
      ScrollTrigger.refresh();
      document.getElementById(linkedSection)?.scrollIntoView({ behavior: 'instant' });
    }
  }
}
