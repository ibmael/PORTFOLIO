import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsSectionComponent } from './projects-section.component';
import { appConfig } from '../../../../app.config';
import { portfolioProjects } from '../../data/projects.data';

describe('ProjectsSectionComponent', () => {
  let component: ProjectsSectionComponent;
  let fixture: ComponentFixture<ProjectsSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsSectionComponent],
      providers: [appConfig.providers],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows only featured projects before "Show more"', () => {
    const titles = component.visibleProjects().map((p) => p.title);
    const featured = portfolioProjects.filter((p) => p.tier === 'featured').map((p) => p.title);
    expect(titles).toEqual(featured);
  });

  it('shows every project after "Show more"', () => {
    component.toggleShowAll();
    expect(component.visibleProjects().length).toBe(portfolioProjects.length);
  });

  it('shows every match for each tech filter, even when none is featured', () => {
    for (const filter of component.filters.filter((f) => f !== 'All')) {
      component.setFilter(filter);
      const expected = portfolioProjects.filter((p) => p.tech.includes(filter)).length;
      expect(expected).toBeGreaterThan(0);
      expect(component.visibleProjects().length).toBe(expected);
    }
  });

  it('shows the Flutter project as soon as the Flutter filter is picked', () => {
    component.setFilter('Flutter');
    fixture.detectChanges();
    const cards = fixture.nativeElement.querySelectorAll('article h3');
    expect([...cards].map((h: Element) => h.textContent?.trim())).toEqual(['Conner']);
  });
});
