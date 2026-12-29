// ─────────────────────────────────────────────────────────────
//  Site configuration — the only file to edit for links & services.
//  Everything here is PUBLIC (it ships in the browser bundle):
//  never put a password, API key or token in this file.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://naweldorrije.github.io',
  name: 'Nawel Dorrije',
  email: 'dorrijenawel@gmail.com',
  github: 'https://github.com/NawelDorrije',
  linkedin: 'https://www.linkedin.com/in/dorrije-nawel/',
  cv: '/cv/Nawel-Dorrije-CV.pdf',
  location: 'Tunis, Tunisia',

  /**
   * Formspree form ID (the part after https://formspree.io/f/).
   * Public by design: it only identifies the form, it is not a secret.
   * Set it to '' to switch the form off: it then says so and offers the
   * direct email link — it never pretends to send.
   */
  formspreeId: 'xaejvaar',

  /**
   * GoatCounter site code (the "xxx" in https://xxx.goatcounter.com).
   * Leave empty to disable analytics entirely.
   * Dashboard: https://naweldorrije.goatcounter.com
   */
  goatcounterCode: 'naweldorrije',
} as const;
