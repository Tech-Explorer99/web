// List of cat facts
const catFacts = [
  "Cats sleep for about 70% of their lives.",
  "A group of cats is called a clowder.",
  "The oldest known pet cat existed 9,500 years ago.",
  "Cats can rotate their ears 180 degrees.",
  "A cat has been mayor of a town in Alaska for 20 years."
];

// Select all buttons
const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
  button.addEventListener('click', function() {
    // Pick a random fact
    const randomFact = catFacts[Math.floor(Math.random() * catFacts.length)];
    alert(randomFact); // show in popup
  });
});

// Optional: make images clickable too
const catPhotos = document.querySelectorAll('.image');
catPhotos.forEach((photo) => {
  photo.addEventListener('click', () => {
    console.log("Meow! 🐱");
  });
});
