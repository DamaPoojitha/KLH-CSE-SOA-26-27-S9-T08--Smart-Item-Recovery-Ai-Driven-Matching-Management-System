document.addEventListener('DOMContentLoaded', async () => {
  let items = [];
  try {
    const response = await authFetch("http://localhost:8080/items/all");
    if (response.ok) {
      items = await response.json();
    }
  } catch (e) {
    console.warn("Could not load items from API Gateway, using localStorage:", e);
  }

  if (!items || items.length === 0) {
    items = JSON.parse(localStorage.getItem('lostFoundItems')) || [];
  }

  document.getElementById('totalItems').innerText = 'Total: ' + items.length;

  const floorCount = {};
  const keywordCount = {};

  items.forEach(it => {
    const floor = it.floor || (it.location && it.location.match(/Floor\s*(-?\d+)/i) ? it.location.match(/Floor\s*(-?\d+)/i)[1] : '-');
    floorCount[floor] = (floorCount[floor] || 0) + 1;

    const text = ((it.title || it.itemName || '') + ' ' + (it.description || '')).toLowerCase();
    text.split(/\s+/).forEach(w => {
      if (w.length > 2) {
        keywordCount[w] = (keywordCount[w] || 0) + 1;
      }
    });
  });

  const topFloor = Object.entries(floorCount).sort((a, b) => b[1] - a[1])[0];
  document.getElementById('topFloor').innerText = topFloor ? 'Top Floor: ' + topFloor[0] : 'Top Floor: -';

  const common = Object.entries(keywordCount).sort((a, b) => b[1] - a[1])[0];
  document.getElementById('commonKeyword').innerText = common ? 'Common: ' + common[0] : 'Common: -';
});