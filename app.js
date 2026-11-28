document.getElementById('gen').addEventListener('click', () => {
  const output = document.getElementById('output');
  output.textContent = 'Generating...';
  setTimeout(() => {
    output.textContent = 'AI-generated content goes here!';
  }, 1000);
});