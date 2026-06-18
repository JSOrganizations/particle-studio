# Particle Heart Studio 🌌

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=flat&logo=javascript&logoColor=F7DF1E)
![Three.js](https://img.shields.io/badge/Three.js-black?style=flat&logo=three.js&logoColor=white)

An interactive, high-performance 3D WebGL particle simulation built with [Three.js](https://threejs.org/). **Particle Heart Studio** allows users to explore stunning morphing shapes and dynamic fluid-like interactions directly in their browser.

---

## 🌟 Features

*   **Dynamic Morphing:** Seamlessly transition between multiple mathematically generated 3D particle shapes:
    *   ❤️ Heart
    *   🌐 Sphere
    *   🧬 DNA
    *   🌌 Galaxy
    *   🌊 Wave
    *   🧊 Cube
*   **Text Rendering:** Type any name, word, or short phrase and watch the particles dynamically assemble the text in 3D space.
*   **Interactive Physics:**
    *   Move your mouse to interact with the fluid particle field.
    *   Toggle between **Attract** and **Repel** modes to change the interaction dynamics.
*   **Color Customization:** Switch between curated, vibrant color palettes (Rose, Ocean, Aurora, Fire, Galaxy, Snow).
*   **Real-time Controls:** Adjust animation speed and particle size on the fly for customized rendering.
*   **Export:** Capture a beautiful snapshot of your current scene with a single click.
*   **Cinematic Mode:** Toggle automatic rotation to enjoy a hands-free, cinematic view of the particle formations.

---

## 📂 Project Structure

The project has been professionally structured for easy maintenance, scalability, and contribution:

```text
Particle/
│
├── css/
│   └── style.css       # All styles, UI layouts, and animations
│
├── js/
│   └── main.js         # Core Three.js logic, particle math, and interactions
│
├── index.html          # Main application entry point
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

No build tools or servers are required! This project runs entirely on client-side technologies (HTML/CSS/JS).

### Installation & Usage

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/JSOrganizations/particle-studio.git
    cd particle-studio
    ```

2.  **Run the application:**
    *   Simply double-click on `index.html` to open it in your default web browser.
    *   *Alternatively*, for the best development experience, serve it via a local development server (like VS Code's Live Server or Python's `http.server`).

---

## 🎮 Controls & Shortcuts

*   **Mouse / Touch:**
    *   *Hover/Touch*: Interact with particles (attract/repel).
    *   *Drag*: Rotate the camera around the 3D scene.
    *   *Scroll*: Zoom in and out.
*   **Keyboard Shortcuts:**
    *   `H` - Morph back to Heart shape.
    *   `R` - Toggle Auto Rotate.
    *   `ESC` - Clear input text and reset the scene.

---

## 🛠️ Built With

*   **[Three.js (r128)](https://threejs.org/)** - The 3D WebGL library used for rendering the particle system.
*   **Vanilla JavaScript** - For state management, math operations, and DOM manipulation.
*   **HTML5 & CSS3** - For the UI overlay and responsive design.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/JSOrganizations/particle-studio/issues) if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
