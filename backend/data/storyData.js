const story = {
  start: {
    text: "You wake up alone on a deserted street at night. A dim light flickers ahead. Do you move forward?",
    yes: "street_walk",
    no: "stay_back"
  },

  stay_back: {
    text: "You stay still, but the silence becomes terrifying. You hear footsteps behind you. Turn around?",
    yes: "shadow_figure",
    no: "run_forward"
  },

  street_walk: {
    text: "You walk slowly. The street feels endless. A narrow alley appears on your left. Enter it?",
    yes: "alley",
    no: "main_road"
  },

  alley: {
    text: "The alley is dark. You see a glowing box. Open it?",
    yes: "box_open",
    no: "ignore_box"
  },

  box_open: {
    text: "Inside the box is a strange device. It starts glowing. Use it?",
    yes: "portal",
    no: "leave_box"
  },

  ignore_box: {
    text: "You ignore it and keep walking. Suddenly, something grabs your leg.",
    yes: "fight",
    no: "end_trap"
  },

  main_road: {
    text: "You stay on the main road. A car approaches slowly with headlights off. Stop it?",
    yes: "car_stop",
    no: "run_forward"
  },

  car_stop: {
    text: "The car stops. A voice asks: 'Do you want to escape?'",
    yes: "escape_route",
    no: "end_dark"
  },

  run_forward: {
    text: "You start running. The street bends into a forest. Enter the forest?",
    yes: "forest",
    no: "end_exhausted"
  },

  forest: {
    text: "The forest is silent. You see a cabin with lights. Knock?",
    yes: "cabin",
    no: "deep_forest"
  },

  cabin: {
    text: "An old man opens the door. He offers help. Trust him?",
    yes: "safe_end",
    no: "trap_room"
  },

  deep_forest: {
    text: "You go deeper. The ground collapses under you.",
    yes: "end_fall",
    no: "end_fall"
  },

  shadow_figure: {
    text: "A shadow figure appears. It whispers your name. Follow it?",
    yes: "portal",
    no: "end_caught"
  },

  portal: {
    text: "A portal opens. It shows another world. Enter?",
    yes: "new_world",
    no: "end_lost"
  },

  new_world: {
    text: "You enter a futuristic city. Robots surround you. Do you run?",
    yes: "escape_route",
    no: "end_capture"
  },

  escape_route: {
    text: "You find a hidden tunnel. Enter it?",
    yes: "final_escape",
    no: "end_lost"
  },

  fight: {
    text: "You fight back and break free. You see light ahead. Move toward it?",
    yes: "final_escape",
    no: "end_trap"
  },

  leave_box: {
    text: "You walk away, but the ground disappears beneath you.",
    yes: "end_fall",
    no: "end_fall"
  },

  trap_room: {
    text: "The old man locks you inside. It was a trap.",
    yes: "end_trap",
    no: "end_trap"
  },

  final_escape: {
    text: "You finally reach the exit. Freedom is near. Run outside?",
    yes: "win",
    no: "end_lost"
  },

  /* ✅ ENDINGS (FIXED) */

  win: { text: "You escaped the nightmare. You WIN 🎉", end: "win" },
  safe_end: { text: "You survive peacefully 🏡", end: "win" },

  end_trap: { text: "You got trapped forever 💀", end: "lose" },
  end_dark: { text: "Darkness surrounds you 🌑", end: "lose" },
  end_lost: { text: "You wander endlessly 😢", end: "lose" },
  end_fall: { text: "You fall into darkness 💀", end: "lose" },
  end_capture: { text: "Robots capture you 🤖", end: "lose" },
  end_exhausted: { text: "You collapse 😴", end: "lose" },
  end_caught: { text: "The shadow catches you 👻", end: "lose" }
};

module.exports = story;