// Applies the saved theme before first paint (avoids a light→dark flash). Light is the default.
try {
  if (localStorage.getItem('nd-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
  var l = localStorage.getItem('nd-lang');
  if (l === 'fr' || l === 'en') document.documentElement.lang = l;
} catch (e) { /* storage blocked: keep defaults */ }
