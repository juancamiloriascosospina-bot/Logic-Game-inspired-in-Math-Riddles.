
// Clear all possible storage keys for the game
localStorage.removeItem('mathLogicGameProgress');
localStorage.clear();
console.log('All localStorage cleared!');
console.log('Available keys:', Object.keys(localStorage));
alert('Game progress completely cleared! Refresh the page.');
