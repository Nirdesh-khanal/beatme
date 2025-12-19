# 🎧 Audius Music Streaming App

A modern, Spotify-like **music streaming web application** built using **React.js** and the **Audius public API**. This project focuses on clean UI, smooth audio playback, and real-world API integration — all **without requiring a backend or user authentication**.

---

## 🚀 Features

* 🎵 Browse **trending tracks** from Audius
* 🔍 **Search music** by track name or artist
* 📄 View **track details** (title, artist, cover art, duration)
* ▶️ **Play full songs** using an HTML5 audio player
* ⏯ Play / Pause controls
* ⏩ Seek bar & volume control
* 📃 Song queue with auto-play next track
* ❤️ Like songs (stored locally)
* 📂 Create simple **local playlists** (no login required)

All user interactions such as likes and playlists are stored using **localStorage**.

---

## 🎨 UI / UX Design

* 🌙 **Dark mode by default** (Spotify-inspired, original design)
* ✨ Clean, minimal, and professional interface
* 📱 Fully responsive (mobile, tablet, desktop)
* 🎞 Smooth hover effects and playback animations

---

## 🛠 Tech Stack

* **Frontend:** React.js (Vite)
* **Styling:** Tailwind CSS
* **Music API:** Audius Public REST API
* **State Management:** React Context / Hooks
* **Audio Playback:** HTML5 `<audio>` element

---

## 🔗 Audius API Usage

This app uses Audius **public discovery providers**, which means:

* ❌ No API key required
* ❌ No authentication needed
* ✅ Free & legal full-track streaming

Example provider:

```
https://discoveryprovider.audius.co
```

Fallback providers are used to ensure reliability.

---

## 🧱 Project Structure (Example)

```
src/
├── components/
│   ├── AudioPlayer.jsx
│   ├── TrackCard.jsx
│   ├── PlaylistModal.jsx
│   └── Navbar.jsx
├── pages/
│   ├── Home.jsx
│   ├── Search.jsx
│   └── Library.jsx
├── context/
│   └── PlayerContext.jsx
├── utils/
│   └── audiusApi.js
├── App.jsx
└── main.jsx
```

---

## 🎯 Project Goals

* Demonstrate **frontend development skills**
* Showcase **API integration** without backend support
* Implement a real-world **audio streaming experience**
* Build a **portfolio-ready** React application

---

## ⚠️ Limitations

* No user authentication
* No cloud-saved playlists
* Likes & playlists are device-specific
* Music availability depends on Audius providers

---

## 🌟 Possible Future Enhancements

* Recently played tracks
* Skeleton loaders for better UX
* Spotify API integration for discovery (metadata only)
* User authentication (Firebase / Supabase)
* Backend support for synced playlists

---

## 📜 License & Credits

* Music streamed via **Audius**
* All rights belong to respective artists
* This project is for **educational & portfolio purposes**

---

### 👨‍💻 Author

**Nirdesh Khanal**
React.js

---

If you like this project or have suggestions, feel free to contribute or provide feedback 🙌
