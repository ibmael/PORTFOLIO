import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-linkedin-card',
  standalone: true,
  imports: [NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './linkedin-card.component.html',
})
export class LinkedinCardComponent {
  readonly profile = profile;
}
