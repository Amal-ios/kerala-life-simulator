import 'phaser';
import BootScene from './scenes/BootScene';
import PreloadScene from './scenes/PreloadScene';
import GameScene from './scenes/GameScene';
import UIScene from './scenes/UIScene';

const config = {
    type: Phaser.AUTO,
    parent: 'game-canvas',
    backgroundColor: '#71c5cf',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 800,
        height: 600
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        BootScene,
        PreloadScene,
        GameScene,
        UIScene
    ]
};

// Create game instance
const game = new Phaser.Game(config);

// Global game state
window.gameState = {
    player: {
        money: 1000,
        happiness: 100,
        skills: 0,
        fame: 0,
        currentJob: null,
        inventory: [],
        position: { x: 400, y: 300 },
        lastPlayed: Date.now()
    },
    gameTime: {
        day: 1,
        hour: 8,
        minute: 0,
        lastUpdate: Date.now()
    },
    buildings: {},
    jobs: {},
    currentFestival: null
};

export default game;
