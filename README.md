# 🗓️ Interactive Wall Calendar

> [!TIP]
> **Experience the best UI:** Please view the website at **50% browser zoom** for the most beautiful, high-fidelity experience.

A premium, realistic React application that mimics the physical experience of a wall-mounted paper calendar.

## ✨ Key Features

### 🖼️ Real-World Wall Aesthetics
- **Hardware Simulation**: Custom-designed CSS metal rings and wall hook anchor the calendar to the UI.
- **Physical Depth**: Uses multi-layered box shadows and perspective to simulate a real object hanging on your screen.

### 🌬️ Realistic 3D Page Flip
- **Outward Physics**: When navigating months, the page physically lifts and swings "outward" towards the user using advanced `transform-style: preserve-3d` and `perspective` logic.
- **Synchronized Data**: The month data swaps only after the flipping leaf fully covers the scene, maintaining the illusion of physical paper.

### ✍️ Handwritten Journal Integration
- **Journal Lining**: The notes section features a notebook-style ruled background.
- **Handwriting Font**: Integrated the 'Caveat' font to simulate real human handwriting on the calendar's memo pad.
- **Center-Aligned Focus**: A minimalist, centered writing surface designed for quick "Monthly Reminders."

### 📅 Advanced Scheduling
- **Range Selection**: Select a start and end date to highlight your schedule with the month's unique accent color.
- **Auto-Persistence**: All your handwritten notes are automatically saved to `localStorage`, so your plans are there when you return.

## 🚀 Tech Stack

- **React**: Modern state management and component architecture.
- **Vite**: Ultra-fast development and build pipeline.
- **Vanilla CSS**: 100% custom styling—no UI libraries, no Tailwind. Pure professional CSS art.
- **Google Fonts**: Custom 'Caveat' and 'Inter' types for a premium editorial feel.

## 🛠️ Getting Started

1. **Clone & Install**:
   ```bash
   npm install
   ```

2. **Run Locally**:
   ```bash
   npm run dev
   ```

3. **Production Build**:
   ```bash
   npm run build
   ```

---
*Created with ❤️ by Antigravity AI*
