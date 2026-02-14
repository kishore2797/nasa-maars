# 🤖 MAARS – Machine Learning Analytics for Autonomous Rover Systems

> **NASA-inspired** Drive-By Science (DBS) and Energy-Optimal AutoNav (EOA) for future Mars rovers. AI prioritizes discoveries and plans energy-efficient paths.

[![NASA](https://img.shields.io/badge/NASA-Inspired-0B3D91?style=flat-square)](https://www.nasa.gov)
[![Full Stack](https://img.shields.io/badge/Full%20Stack-React%20%2B%20Node.js-61DAFB?style=flat-square)](https://react.dev)
[![Arduino](https://img.shields.io/badge/Arduino-DBS%20Simulation-00979D?style=flat-square)](https://www.arduino.cc)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Implementation](#-implementation)
- [API Reference](#-api-reference)
- [Arduino](#-arduino)
- [Features](#-features)
- [User Stories](#-user-stories)
- [Tech Stack](#-tech-stack)
- [License](#-license)

---

## 🌟 Overview

**MAARS** (Machine Learning-based Analytics for Autonomous Rover Systems) develops two key capabilities for future Mars missions:

| Capability | Description |
|------------|-------------|
| 🚗 **Drive-By Science (DBS)** | Onboard AI ranks data by scientific impact—prioritize high-value for downlink |
| 🛤️ **Energy-Optimal AutoNav (EOA)** | Vision-based path planning that minimizes energy so rovers drive farther |

| Component | Description |
|-----------|-------------|
| 🖥️ **Web Dashboard** | DBS queue (by impact), EOA paths, energy estimates |
| ⚡ **REST API** | Add data, plan paths |
| 🤖 **Arduino** | DBS data capture simulation |

### 🎯 Core Capabilities

- 📊 **Impact Ranking** – Data sorted by scientific value for downlink
- ⚡ **Energy-Optimal Paths** – Terrain cost, slope, roughness in route
- 🔋 **Extended Range** – Drive farther per sol on limited power

---

## 📁 Project Structure

```
maars/
├── 📄 README.md
├── 📄 USER_STORY.md
├── 📄 package.json
├── 📂 backend/
│   ├── server.js
│   ├── routes/maars.js
│   └── data/maars.js         # DBS queue, EOA paths
├── 📂 frontend/
│   └── src/App.jsx          # DBS queue, path list
└── 📂 arduino/
    └── maars_rover/         # DBS capture simulation
        └── maars_rover.ino
```

---

## 🚀 Quick Start

### 📌 Prerequisites

- **Node.js** 18+

### 1️⃣ Install

```bash
cd maars
npm run install:all
```

### 2️⃣ Start Backend

```bash
npm run backend
```

✅ API at **http://localhost:3005**

### 3️⃣ Start Frontend

```bash
npm run frontend
```

✅ Dashboard at **http://localhost:5177**

### 4️⃣ Use

| Action | Result |
|--------|--------|
| ➕ **Add DBS Data** | Simulate data capture, ranked by impact |
| 🛤️ **Plan EOA Path** | Compute energy-optimal route to goal |

---

## ⚙️ Implementation

### 🔧 Backend

| File | Purpose |
|------|---------|
| `data/maars.js` | DBS queue (impact-sorted), EOA path planning |
| `routes/maars.js` | `GET /data`, `GET /paths`, `POST /data`, `POST /path` |

### 🎨 Frontend

- **DBS Queue** – Data ranked by scientific impact
- **EOA Paths** – Goal, energy %, cell count

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/maars/data` | DBS queue (impact-sorted) |
| `GET` | `/api/maars/paths` | EOA paths |
| `POST` | `/api/maars/data` | Add DBS data (body: `{ type }`) |
| `POST` | `/api/maars/path` | Plan EOA path (body: `{ goal }`) |

---

## 🤖 Arduino

DBS data capture simulation in `arduino/maars_rover/`:

| Component | Purpose |
|-----------|---------|
| LED DBS | Blinks on data capture |
| LED EOA | Path planning indicator |
| LED Power | Status |
| Button | Trigger DBS capture |

**Wiring:** D2–D4 → LEDs, D6 → Button

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Drive-By Science queue | ✅ |
| Impact-based ranking | ✅ |
| Energy-Optimal path planning | ✅ |
| Dashboard | ✅ |
| Arduino DBS mimic | ✅ |

---

## 📖 User Stories

See [USER_STORY.md](./USER_STORY.md) for DBS, EOA, and dashboard requirements.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |
| Hardware | Arduino (C++) |

---

## 📜 License

Educational project inspired by NASA's MAARS. Not affiliated with NASA.
