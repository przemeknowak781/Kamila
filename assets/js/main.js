import './nav.js';
import { initReveal } from './reveal.js';
import { initForm } from './form.js';

// Wait for DOM + GSAP globals
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

function bootstrap() {
  initReveal();
  initForm();
}
