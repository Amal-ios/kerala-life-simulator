# Kerala Life Simulator

A 2D cartoonish, casual life simulator set in Kerala, India. Experience the rich culture, festivals, and daily life in a charming Kerala-inspired town.

## Features

- 🏡 Live in and upgrade your home
- 💼 Work various jobs and build your career
- 🛍️ Shop at local markets and stores
- 🎉 Participate in traditional Kerala festivals
- 🎮 Simple, intuitive controls for web and mobile
- 🕹️ Idle progression system

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/kerala-life-simulator.git
   cd kerala-life-simulator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:8000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Game Controls

### Desktop
- **WASD** or **Arrow Keys**: Move character
- **E**: Interact with objects/NPCs
- **Space**: Advance dialogue

### Mobile
- **Virtual Joystick**: Move character
- **Action Button**: Interact with objects/NPCs
- **Tap**: Advance dialogue

## Project Structure

```
src/
  ├── assets/           # Game assets (images, audio, etc.)
  ├── entities/         # Game objects and characters
  ├── scenes/           # Game scenes (menus, levels, etc.)
  ├── ui/               # UI components
  ├── utils/            # Utility functions
  ├── game.js           # Main game configuration
  └── index.html        # HTML entry point
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Phaser 3](https://phaser.io/)
- Inspired by classic life simulation games
