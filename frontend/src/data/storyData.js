export const story = {
  start: {
    text: "You wake up in a dark forest. A strange sound comes from ahead...",
    yes: "path1",
    no: "path2"
  },

  path1: {
    text: "You move forward and see a glowing cave.",
    yes: "end1",
    no: "end2"
  },

  path2: {
    text: "You run away and find a broken bridge.",
    yes: "end2",
    no: "end3"
  },

  end1: {
    text: "You found a hidden treasure. You win 🎉"
  },

  end2: {
    text: "You fall into a trap. Game Over 💀"
  },

  end3: {
    text: "You escape safely. Survived 😎"
  }
};