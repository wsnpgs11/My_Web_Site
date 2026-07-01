// Change the text below to your own name
document.getElementById('name').textContent = 'Your Name';

// Show the current year automatically in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// A simple click counter to prove the JS is working
let clicks = 0;
const btn = document.getElementById('counter-btn');
btn.addEventListener('click', () => {
  clicks++;
  btn.textContent = `Clicked ${clicks} time${clicks === 1 ? '' : 's'}`;
});
