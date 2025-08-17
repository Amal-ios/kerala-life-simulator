export default class PreloadScene extends Phaser.Scene {
    constructor() {
        super('Preload');
    }

    preload() {
        // Display loading screen
        this.add.image(400, 250, 'loading-background');
        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(240, 270, 320, 50);

        const { width } = this.cameras.main;
        const { height } = this.cameras.main;
        const loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 50,
            text: 'Loading...',
            style: {
                font: '20px monospace',
                fill: '#ffffff'
            }
        });
        loadingText.setOrigin(0.5, 0.5);

        // Update progress bar
        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(250, 280, 300 * value, 30);
        });

        // Clean up when complete
        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
            this.scene.start('Game');
        });

        // Load assets
        this.loadAssets();
    }

    loadAssets() {
        // Player sprites
        this.load.spritesheet('player', 'assets/sprites/player.png', {
            frameWidth: 32,
            frameHeight: 48
        });

        // Tilesets and maps
        this.load.image('tiles', 'assets/tiles/tileset.png');
        this.load.tilemapTiledJSON('map', 'assets/maps/town.json');

        // UI elements
        this.load.image('ui-panel', 'assets/ui/panel.png');
        this.load.image('button', 'assets/ui/button.png');

        // Buildings
        this.load.image('house1', 'assets/buildings/house1.png');
        this.load.image('shop', 'assets/buildings/shop.png');
        this.load.image('office', 'assets/buildings/office.png');

        // Icons
        this.load.image('money-icon', 'assets/icons/money.png');
        this.load.image('happiness-icon', 'assets/icons/happiness.png');
        this.load.image('skills-icon', 'assets/icons/skills.png');
        this.load.image('fame-icon', 'assets/icons/fame.png');
    }

    create() {
        // Create player animations
        this.anims.create({
            key: 'player-idle-down',
            frames: [{ key: 'player', frame: 0 }],
            frameRate: 1
        });

        this.anims.create({
            key: 'player-walk-down',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'player-walk-up',
            frames: this.anims.generateFrameNumbers('player', { start: 4, end: 7 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'player-walk-left',
            frames: this.anims.generateFrameNumbers('player', { start: 8, end: 11 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'player-walk-right',
            frames: this.anims.generateFrameNumbers('player', { start: 12, end: 15 }),
            frameRate: 10,
            repeat: -1
        });
    }
}
