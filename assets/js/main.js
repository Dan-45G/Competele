import { loadServices } from './ui.js';
import { initTheme } from './storage.js';
import { handleForm } from './form.js';

document.addEventListener("DOMContentLoaded", () => {
  loadServices();
  initTheme();
  handleForm();
});
