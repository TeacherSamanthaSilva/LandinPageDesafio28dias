  // Build the 28-day signature tracker: 4 rows x 7 days, first ~9 "on" to suggest progress mid-cycle
  const tracker = document.getElementById('tracker');
  const totalDays = 28;
  const onCount = 9;
  for(let i = 0; i < totalDays; i++){
    const day = document.createElement('div');
    day.className = 'day' + (i < onCount ? ' on' : '');
    day.style.setProperty('--i', i);
    day.textContent = String(i+1).padStart(2,'0');
    tracker.appendChild(day);
  }
