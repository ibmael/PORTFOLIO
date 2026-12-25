import { TestBed } from '@angular/core/testing';
import { HeroWorkIndexComponent } from './hero-work-index.component';

describe('HeroWorkIndexComponent', () => {
  it('shows the screenshot of the project that is picked', async () => {
    const fixture = TestBed.createComponent(HeroWorkIndexComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const buttons = root.querySelectorAll('button');
    const activeShot = () => root.querySelector('.shot--active')?.getAttribute('src');

    expect(buttons.length).toBe(fixture.componentInstance.projects.length);
    expect(activeShot()).toBe(fixture.componentInstance.projects[0].cover);

    buttons[2].click();
    fixture.detectChanges();
    expect(activeShot()).toBe(fixture.componentInstance.projects[2].cover);
    expect(root.querySelectorAll('[aria-pressed="true"]').length).toBe(1);
  });
});
