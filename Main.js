const turtle_trivia = ["hi","tip","bleh","A sea turtle's sex is determind by temperature. Warm = Mostly female, Cool = Mostly male"]
const bg_creature = document.getElementsByClassName("BG_turtle")[0]
const main_div = document.getElementById("MainDiv")
const fishes = ["Clownfish","Dory","moefish","ThatoneFishFromNemoThatPeopleFoundAttractiveForSomeReason","Pawikan"]
const fish_size = "100px"
function remove_object(object) {
  object.remove()
}

function set_debris_object(creature,life_span){
  setTimeout(() => {creature.remove();}, (life_span) * 1000)
}

function spaw_bg_object() {

  let creature = bg_creature.cloneNode(true);
  const chosen_creature = fishes[Math.floor(Math.random() * fishes.length)]
  creature.src = "Media/FISHES/"+ chosen_creature + ".png"
  creature.style.width = fish_size
  creature.style.height = fish_size

  if (chosen_creature == "Pawikan"){
    creature.style.width = "500px"
    creature.style.height = "500px"
  }
  const life_span = String(Math.floor(Math.random() * 15) + 10)

  if (Math.random() >= 0.5) {
    creature.style.animationName = "right_to_left_move"
    creature.style.transform = "scaleX(-1)"
  }
  creature.style.animationDuration = life_span +"s"
  creature.style.top = String(Math.floor(Math.random() * document.body.scrollHeight/1.2)) + "px"


  main_div.appendChild(creature)


  setTimeout(spaw_bg_object, (1.5) * 1000)
  set_debris_object(creature, 60)
  console.log("hi")
}

spaw_bg_object()
