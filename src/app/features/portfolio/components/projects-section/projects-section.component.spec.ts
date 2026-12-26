import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsSectionComponent } from './projects-section.component';
import { appConfig } from '../../../../app.config';
import { portfolioProjects } from '../../data/projects.data';

describe('ProjectsSectionComponent', () => {
  let component: ProjectsSectionComponent;
  let fixture: ComponentFixture<ProjectsSectionComponent>;
  const texts = (selector: string) =>
    [...fixture.nativeElement.querySelectorAll(selector)].map((e: Element) =>
      e.textContent?.trim(),
    );

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsSectionComponent],
      providers: [appConfig.providers],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('showcases the featured projects and lists all the others', () => {
    const featured = portfolioProjects.filter((p) => p.tier === 'featured').map((p) => p.title);
    expect(texts('app-project-showcase h3')).toEqual(featured);
    expect(texts('li > button').length).toBe(portfolioProjects.length - featured.length);
  });

  it('lists every match for each tech filter, featured ones included', () => {
    for (const filter of component.filters.filter((f) => f !== 'All')) {
      component.activeFilter.set(filter);
      fixture.detectChanges();
      const expected = portfolioProjects.filter((p) => p.tech.includes(filter)).length;
      expect(expected).toBeGreaterThan(0);
      expect(texts('li > button').length).toBe(expected);
      expect(texts('app-project-showcase').length).toBe(0);
    }
  });
});
