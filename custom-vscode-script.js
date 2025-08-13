// Aplica blur al abrir el Command Palette
const observer = new MutationObserver(() => {
  const palette = document.querySelector('.quick-input-widget');
  if (palette) {
    palette.style.backdropFilter = 'blur(16px)';
    palette.style.backgroundColor = 'rgba(30, 30, 46, 0.95)';
  }
});
observer.observe(document.body, { subtree: true, childList: true });

// Efecto hover en items del explorador
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.innerHTML = `
    .monaco-list-row:hover {
      background: rgba(108, 112, 134, 0.2) !important;
    }
  `;
  document.head.appendChild(style);
});