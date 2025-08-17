export default class BootScene extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        // Load loading screen assets
        this.load.image('logo', 'assets/images/logo.png');
        this.load.image('loading-background', 'assets/images/loading-bg.png');
    }

    create() {
        // Initialize game settings
        this.scale.setGameSize(800, 600);
        
        // Start the preload scene
        this.scene.start('Preload');
    }
}
