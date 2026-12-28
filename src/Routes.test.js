import { act, render, screen } from '@testing-library/react';
import './i18n';
import App from './App';
import pl from './locales/pl/translation.json';
import en from './locales/en/translation.json';
import { projects } from './components/Main/Project/Project.data';

// The router is a module singleton, so navigate it via popstate instead of remounting it.
const renderAt = (path) => {
  const view = render(<App />);
  act(() => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  return view;
};

beforeAll(() => {
  window.scrollTo = jest.fn();
});

describe('routing', () => {
  test.each([
    ['/academy', pl.academy_title],
    ['/projects', pl.projects_title],
    ['/contact', pl.contact_motto_intro],
  ])('%s renders its heading', async (path, heading) => {
    renderAt(path);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  test('removed /software route redirects home', async () => {
    renderAt('/software');
    expect(await screen.findByRole('heading', { level: 1, name: /Bezpieczne IT/i })).toBeInTheDocument();
  });

  test('menu has no Software entry', async () => {
    renderAt('/home');
    await screen.findByRole('navigation', { name: /nawigacja główna/i });
    expect(screen.queryByRole('link', { name: /programy/i })).not.toBeInTheDocument();
  });
});

describe('projects page', () => {
  test('every project has a thumbnail, safe external link and translations', async () => {
    renderAt('/projects');
    await screen.findByRole('heading', { level: 1, name: pl.projects_title });

    expect(projects.length).toBeGreaterThan(0);
    projects.forEach((p) => {
      expect(p.image).toBeTruthy();
      expect(p.url).toMatch(/^https:\/\//);
      expect(pl[p.descriptionKey]).toBeTruthy();
      expect(en[p.descriptionKey]).toBeTruthy();
    });

    const links = screen.getAllByRole('link', { name: new RegExp(pl.project_visit) });
    links.forEach((a) => {
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.getAttribute('rel')).toMatch(/noopener/);
    });
  });
});

describe('translations', () => {
  test('PL and EN have identical keys', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(pl).sort());
  });

  test('promo "Click and..." sentences are gone', () => {
    [pl, en].forEach((l) => {
      expect(l.about_academy).not.toMatch(/kliknij|click/i);
      expect(l.about_projects).not.toMatch(/kliknij|click/i);
    });
  });
});
