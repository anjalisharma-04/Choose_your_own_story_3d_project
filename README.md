# 🎮 Choose Your Own Destiny – 3D Story Game

A **3D story-based adventure game** built using React and Three.js where players make decisions that change the storyline and outcome.

---

## 🚀 Features

* 🎭 Character Selection System
* 🎮 3D Movement (WASD / Arrow Keys)
* 📖 Dynamic Story (API-based)
* 🔀 Yes / No Decision System
* 🛣 Split Roads (Visual Choice Paths)
* 🧱 Decision Pillars (Left / Right)
* 🏆 Win / Lose Ending System
* 🎧 Background Music (Mute / Unmute)
* 🎥 Smooth Camera Follow

---

## 🛠 Tech Stack

### Frontend

* React
* Three.js
* @react-three/fiber
* @react-three/drei

### Backend

* Node.js
* Express

---

## 📁 Project Structure

```
choose-your-destiny/
│
├── backend/
│   ├── node_modules/
│   ├── controllers/
│   │   └── storyController.js
│   ├── routes/
│   │   └── storyRoutes.js
│   ├── data/
│   │   └── storyData.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   ├── models/
│   │   │   ├── character1.glb
│   │   │   ├── character2.glb
│   │   │   └── ...
│   │   └── music/
│   │       └── bg-music.mp3
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   └── jungle.jpg
│   │   │
│   │   ├── components/
│   │   │   ├── Scene3D.jsx
│   │   │   ├── StoryUI.jsx
│   │   │   └── CharacterSelect.jsx
│   │   │
│   │   ├── pages/
│   │   │   └── Game.jsx
│   │   │
│   │   ├── data/
│   │   │   └── characters.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── .gitignore
├── README.md
└── package.json (optional root)
```

---

## ⚙️ Installation

### 1. Clone the Repository

```
git clone https://github.com/your-username/choose-your-destiny.git
cd choose-your-destiny
```

---

### 2. Setup Backend

```
cd backend
npm install
node server.js
```

Server runs on:
👉 http://localhost:5000

---

### 3. Setup Frontend

```
cd frontend
npm install
npm run dev
```

App runs on:
👉 http://localhost:5173

---

## 🎮 How to Play

1. Select your character
2. Click **Start Game**
3. Move using:

   * W / ↑ → Forward
   * A / ← → Left
   * D / → → Right
   * S / ↓ → Back
   * Shift → Run
4. Reach a decision point
5. Choose:

   * YES → Left Path
   * NO → Right Path
6. Continue story
7. Reach ending:

   * 🏆 Win → Trophy + Celebration
   * 💀 Lose → Game Over

---

## 🎧 Music System

* Background music auto-plays (after user interaction)
* Mute / Unmute button available (top-right)
* Music file path:

```
public/music/bg-music.mp3
```

---

## 🧠 Game Logic

* Story is fetched from backend API
* Each step contains:

  * Text
  * Yes / No next step
* Player movement triggers decision points
* Game state updates dynamically

---

## 🏁 Current Status

✅ Core Gameplay Complete
✅ 3D Movement Working
✅ Story System Working
✅ Ending System Working

📊 Overall Completion: **~85%**

---

## 🚀 Future Improvements

* 🎵 Sound Effects
* ✨ Particle Effects (Confetti, Glow)
* 💎 Collectibles (Diamonds)
* 🎯 Multiple Levels
* 🧠 Advanced AI Story Logic

---

## 🐛 Troubleshooting

### ❌ Music not playing

* Check file path: `/public/music/bg-music.mp3`
* Click once on screen (browser autoplay rule)

### ❌ Model not loading

* Ensure `.glb` files are in `/public/models`

### ❌ API not working

* Make sure backend server is running

---

## 🙌 Credits

Developed as a **3D interactive storytelling project** using modern web technologies.

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---




