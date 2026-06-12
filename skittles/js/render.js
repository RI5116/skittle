function renderComponent(selector, htmlFile) {
  fetch(htmlFile)
    .then(response => {
      if (!response.ok) throw new Error(`Failed to load ${htmlFile}: ${response.status}`);
      return response.text();
    })
    .then(html => {
      document.querySelector(selector).innerHTML = html;
    })
    .catch(error => console.error('Error rendering component:', error));
}

document.addEventListener('DOMContentLoaded', function() {
  const mode = document.body.getAttribute('data-mode') || 'render';
  
  if (mode === 'render') {
    renderComponent('.render-header', 'components/header.html');
    renderComponent('.render-footer', 'components/footer.html');
  }
});
