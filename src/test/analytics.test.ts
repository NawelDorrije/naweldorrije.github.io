import { afterEach, describe, expect, it, vi } from 'vitest';
import { site } from '../config/site';

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
  delete window.goatcounter;
});

describe('analytics', () => {
  it('is configured for the naweldorrije GoatCounter site', () => {
    expect(site.goatcounterCode).toBe('naweldorrije');
  });

  it('injects the official GoatCounter script exactly once', async () => {
    const append = vi.spyOn(document.head, 'appendChild').mockImplementation((n) => n);
    const { initAnalytics } = await import('../lib/analytics');
    initAnalytics();
    initAnalytics();
    expect(append).toHaveBeenCalledTimes(1);
    const s = append.mock.calls[0]![0] as HTMLScriptElement;
    expect(s.src).toBe('https://gc.zgo.at/count.js');
    expect(s.async).toBe(true);
    expect(s.dataset.goatcounter).toBe('https://naweldorrije.goatcounter.com/count');
  });

  it('sends events by name only and never throws', async () => {
    const { track } = await import('../lib/analytics');
    expect(() => track('cv-download')).not.toThrow();
    const count = vi.fn();
    window.goatcounter = { count };
    track('cv-download');
    expect(count).toHaveBeenCalledWith({ path: 'cv-download', title: 'cv-download', event: true });
  });
});
