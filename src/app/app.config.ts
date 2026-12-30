import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import {
  lucideMail,
  lucideFileText,
  lucideSun,
  lucideMoon,
  lucideExternalLink,
  lucideArrowUp,
  lucideMenu,
  lucideX,
  lucideCopy,
  lucideCheck,
  lucidePalette,
  lucideStar,
  lucideSearch,
  lucideTerminal,
  lucidePhone,
  lucideMapPin,
  lucideBadgeCheck,
  lucideCommand,
  lucideChevronLeft,
  lucideChevronRight,
  lucideSmartphone,
} from '@ng-icons/lucide';
import { bootstrapGithub, bootstrapLinkedin, bootstrapWhatsapp } from '@ng-icons/bootstrap-icons';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      }),
    ),
    provideIcons({
      bootstrapGithub,
      bootstrapLinkedin,
      lucideMail,
      lucideFileText,
      lucideSun,
      lucideMoon,
      lucideExternalLink,
      lucideArrowUp,
      lucideMenu,
      lucideX,
      lucideCopy,
      lucideCheck,
      lucidePalette,
      lucideStar,
      lucideSearch,
      lucideTerminal,
      lucidePhone,
      bootstrapWhatsapp,
      lucideMapPin,
      lucideBadgeCheck,
      lucideCommand,
      lucideChevronLeft,
      lucideChevronRight,
      lucideSmartphone,
    }),
  ],
};

