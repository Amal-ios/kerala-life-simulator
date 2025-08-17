import Phaser from 'phaser';
import Player from '../entities/Player';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('Game');
        this.cursors = null;
        this.player = null;
        this.map = null;
        this.layer = null;
        this.interactiveObjects = [];
        this.interactionZone = null;
    }

    create() {
        // Set up the game world
        this.createMap();
        this.createPlayer();
        this.setupCamera();
        this.setupInput();
        
        // Set up collision detection
        this.setupCollisions();
        
        // Start the UI scene
        this.scene.launch('UI');
    }

    createMap() {
        // Create the tilemap
        this.map = this.make.tilemap({ key: 'map' });
        const tileset = this.map.addTilesetImage('tileset', 'tiles');
        
        // Create layers
        this.layer = this.map.createLayer('Ground', tileset, 0, 0);
        const buildings = this.map.createLayer('Buildings', tileset, 0, 0);
        const decorations = this.map.createLayer('Decorations', tileset, 0, 0);
        
        // Set collision for buildings layer
        buildings.setCollisionByProperty({ collides: true });
        
        // Store buildings layer for collision detection
        this.buildingsLayer = buildings;
        
        // Set world bounds
        this.physics.world.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);
    }

    createPlayer() {
        // Create player at spawn point or default position
        const spawnPoint = this.map.findObject('Spawns', obj => obj.name === 'PlayerSpawn') || 
                          { x: 400, y: 300 };
        
        this.player = new Player(this, spawnPoint.x, spawnPoint.y, 'player');
        
        // Create interaction zone in front of player
        this.interactionZone = this.add.zone(0, 0, 32, 32);
        this.physics.add.existing(this.interactionZone);
        this.interactionZone.body.setAllowGravity(false);
        
        // Add collision between player and buildings
        this.physics.add.collider(this.player, this.buildingsLayer);
    }

    setupCamera() {
        // Make camera follow player
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);
        this.cameras.main.setZoom(1.5);
    }

    setupInput() {
        // Keyboard input
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // Interaction key
        this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        
        // Mobile controls
        this.setupMobileControls();
    }

    setupMobileControls() {
        // Virtual joystick for mobile
        if (this.game.device.os.desktop) return;
        
        const joystick = this.plugins.get('rexvirtualjoystickplugin').add(this, {
            x: 150,
            y: 450,
            radius: 50,
            base: this.add.circle(0, 0, 50, 0x888888, 0.5),
            thumb: this.add.circle(0, 0, 25, 0xcccccc, 0.8),
            dir: '4dir',
            forceMin: 16,
            enable: true
        });
        
        this.joystick = joystick;
        
        // Mobile interaction button
        const actionButton = document.getElementById('action-button');
        if (actionButton) {
            actionButton.addEventListener('touchstart', () => {
                this.tryInteract();
            });
        }
    }

    setupCollisions() {
        // Set up collision detection with interactive objects
        this.physics.add.overlap(
            this.interactionZone,
            this.physics.add.group(), // Will be filled with interactive objects
            (zone, object) => {
                if (object.interactive) {
                    object.showPrompt(true);
                }
            },
            (zone, object) => {
                if (object.interactive) {
                    object.showPrompt(false);
                }
                return false;
            },
            this
        );
    }

    update() {
        if (!this.player) return;
        
        // Handle player movement
        const speed = 150;
        let velocityX = 0;
        let velocityY = 0;
        
        // Handle keyboard input
        if (this.cursors.left.isDown || (this.joystick && this.joystick.left)) {
            velocityX = -speed;
            this.player.setDirection('left');
        } else if (this.cursors.right.isDown || (this.joystick && this.joystick.right)) {
            velocityX = speed;
            this.player.setDirection('right');
        }
        
        if (this.cursors.up.isDown || (this.joystick && this.joystick.up)) {
            velocityY = -speed;
            this.player.setDirection('up');
        } else if (this.cursors.down.isDown || (this.joystick && this.joystick.down)) {
            velocityY = speed;
            this.player.setDirection('down');
        }
        
        // Update player velocity
        this.player.setVelocity(velocityX, velocityY);
        
        // Update player animation based on movement
        if (velocityX !== 0 || velocityY !== 0) {
            this.player.playWalkAnimation();
        } else {
            this.player.playIdleAnimation();
        }
        
        // Update interaction zone position based on player's direction
        this.updateInteractionZone();
        
        // Check for interaction
        if (Phaser.Input.Keyboard.JustDown(this.interactKey)) {
            this.tryInteract();
        }
    }
    
    updateInteractionZone() {
        if (!this.player || !this.interactionZone) return;
        
        const offset = 24;
        let x = this.player.x;
        let y = this.player.y;
        
        switch (this.player.direction) {
            case 'up':
                y -= offset;
                break;
            case 'down':
                y += offset;
                break;
            case 'left':
                x -= offset;
                break;
            case 'right':
                x += offset;
                break;
        }
        
        this.interactionZone.x = x;
        this.interactionZone.y = y;
    }
    
    tryInteract() {
        // Check for nearby interactive objects
        const nearbyObjects = this.physics.overlapRect(
            this.interactionZone.x - 16,
            this.interactionZone.y - 16,
            32,
            32
        );
        
        // Find the closest interactive object
        let closest = null;
        let closestDistance = Infinity;
        
        nearbyObjects.forEach(object => {
            if (object.gameObject && object.gameObject.interactive) {
                const distance = Phaser.Math.Distance.Between(
                    this.player.x, this.player.y,
                    object.gameObject.x, object.gameObject.y
                );
                
                if (distance < closestDistance) {
                    closest = object.gameObject;
                    closestDistance = distance;
                }
            }
        });
        
        // Interact with the closest object
        if (closest && closest.interactive) {
            closest.interact(this.player);
        }
    }
    
    addInteractiveObject(object) {
        if (object.interactive) {
            this.interactiveObjects.push(object);
            this.physics.world.add(object);
        }
    }
}
