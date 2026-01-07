/* script.js */
document.getElementById('login-btn').addEventListener('click', () => {
document.getElementById('login-section').classList.remove('active');
document.getElementById('dashboard-section').classList.add('active');
});
const reportForm = document.getElementById('reportForm');
const reportedList = document.getElementById('reportedList');

reportForm.addEventListener('submit', e => {
  e.preventDefault();

  const title = document.getElementById('itemTitle').value.trim();
  const desc = document.getElementById('itemDesc').value.trim();
  const location = document.getElementById('itemLocation').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const fileInput = document.getElementById('itemImage');
  const file = fileInput.files[0];

  // Create card
  const card = document.createElement('div');
  card.className = 'item-card';

  if (file) {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = title;
    card.appendChild(img);
  }

  const h3 = document.createElement('h3');
  h3.textContent = title;
  const p1 = document.createElement('p');
  p1.textContent = desc;
  const p2 = document.createElement('p');
  p2.textContent = `Location: ${location}`;
  const p3 = document.createElement('p');
  p3.textContent = `Contact: ${contact}`;

  card.appendChild(h3);
  card.appendChild(p1);
  card.appendChild(p2);
  card.appendChild(p3);

  reportedList.prepend(card); // newest first

  // Reset form
  reportForm.reset();
});

// Demo navigation buttons (optional future logic)
document.getElementById('btn-lost').addEventListener('click', () =>
  alert('Lost Item form active!')
);
document.getElementById('btn-found').addEventListener('click', () =>
  alert('Found Item form active!')
);
