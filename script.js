const excuses = [
  "I was about to start the assignment, then the lecturer uploaded another PDF.",
  "Campus WiFi and my motivation both disconnected at the same time.",
  "I spent 3 hours formatting the cover page and called it productivity.",
  "My calculator died during an emotional moment.",
  "I opened the lecture slides and immediately needed a nap.",
  "The assignment deadline moved faster than my understanding of the course.",
  "I was mentally preparing to study. It took all day.",
  "My group members disappeared like free seats in the cafeteria.",
  "I got trapped in a conversation about GPA survival tactics.",
  "I tried to study but YouTube thought I deserved entertainment instead.",
  "The lecturer said 'it's easy' and that's when I knew I was finished.",
  "I was revising seriously until someone mentioned FIFA.",
  "I accidentally attended the wrong lecture and just accepted my fate.",
  "My brain entered airplane mode halfway through studying.",
  "I was fighting for my life during course registration.",
];

const button = document.getElementById("generate-btn");
const display = document.getElementById("excuse-display");

button.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * excuses.length);
  display.textContent = excuses[randomIndex];
});
