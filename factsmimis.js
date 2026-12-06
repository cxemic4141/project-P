  var facts=[
    "Leatherback turtles can gobble up to 440 pounds of jellyfish in a single day!",
    "PCC's volunteers were former poachers!",
    "The Philippines is home to 5 of the world's 7 sea turtle species!",
    "In one Zambales season, the Pawikan Project moved 22 nests to a hatchery, and about 80% of the eggs hatched, producing 1,513 baby Olive Ridleys!",
    "Temperature decides a turtle's sex! Warmer = more likely to be female",
    "a children's book called 'Nasaan Ka Pawi?' was ",
    "On February 23, 2026, 336 Olive Ridley hatchlings were released at Sitio Fuerte, Morong!",
    "The odds are tough: only about 1 in 1,000 baby sea turtles grows up to be an adult.",
  "The 2024 Pawikan Festival's theme has a theme on young protectors!"];

const button = document.getElementById('mimis');


function showFact() {
  var i = Math.floor(Math.random() * facts.length);
  document.getElementById("fact_text").textContent = facts[i];
}



button.addEventListener('click', () => {
  showFact()
});
