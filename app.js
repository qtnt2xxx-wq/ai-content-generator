document.getElementById('generateBtn').addEventListener('click', () => {
  const content = document.getElementById('content');
  content.textContent = 'Generating...';
  setTimeout(() => {
    content.textContent = 'AI-generated content goes here!';
  }, 1000);
});