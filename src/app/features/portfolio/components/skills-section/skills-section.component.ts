import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ScrollRevealComponent } from '../../../../shared/components/scroll-reveal/scroll-reveal.component';
import { DecryptTextDirective } from '../../../../shared/directives/decrypt-text.directive';
import { skillGroups } from '../../data/skills.data';

@Component({
  selector: 'app-skills-section',
  standalone: true,
  imports: [ScrollRevealComponent, DecryptTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.css',
})
export class SkillsSectionComponent {
  readonly groups = skillGroups;
}
