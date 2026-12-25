import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { AvailabilityBadgeComponent } from '../../../../shared/components/availability-badge/availability-badge.component';
import { HeroWorkIndexComponent } from '../hero-work-index/hero-work-index.component';
import { socialLinks } from '../../data/socials.data';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [AvailabilityBadgeComponent, HeroWorkIndexComponent, NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css',
})
export class HeroSectionComponent {
  /** The resume already has its own button in the hero, so it is left out here. */
  readonly socials = socialLinks.filter((s) => s.id !== 'resume');
  readonly profile = profile;

  moveSpotlight(event: PointerEvent, hero: HTMLElement): void {
    if (event.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--spot-x', `${event.clientX - box.left}px`);
    hero.style.setProperty('--spot-y', `${event.clientY - box.top}px`);
  }
}
