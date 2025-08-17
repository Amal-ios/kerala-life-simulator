export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture) {
        super(scene, x, y, texture);
        
        // Add to scene and enable physics
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        // Player properties
        this.setCollideWorldBounds(true);
        this.setSize(16, 16);
        this.setOffset(8, 32);
        
        // Player state
        this.direction = 'down';
        this.isMoving = false;
        this.speed = 150;
        this.inventory = [];
        this.stats = {
            money: 1000,
            happiness: 100,
            skills: 0,
            fame: 0
        };
        
        // Current job and home
        this.currentJob = null;
        this.home = null;
        
        // Interaction range
        this.interactionRange = 40;
        
        // Set up animations if not already created
        this.createAnimations();
        
        // Play idle animation by default
        this.play('player-idle-down');
    }
    
    createAnimations() {
        // Idle animations
        if (!this.scene.anims.exists('player-idle-down')) {
            this.scene.anims.create({
                key: 'player-idle-down',
                frames: [{ key: 'player', frame: 0 }],
                frameRate: 1
            });
            
            this.scene.anims.create({
                key: 'player-idle-up',
                frames: [{ key: 'player', frame: 4 }],
                frameRate: 1
            });
            
            this.scene.anims.create({
                key: 'player-idle-left',
                frames: [{ key: 'player', frame: 8 }],
                frameRate: 1
            });
            
            this.scene.anims.create({
                key: 'player-idle-right',
                frames: [{ key: 'player', frame: 12 }],
                frameRate: 1
            });
        }
    }
    
    setDirection(direction) {
        if (['up', 'down', 'left', 'right'].includes(direction)) {
            this.direction = direction;
        }
    }
    
    playWalkAnimation() {
        if (!this.isMoving) {
            this.isMoving = true;
            this.play(`player-walk-${this.direction}`, true);
        }
    }
    
    playIdleAnimation() {
        if (this.isMoving) {
            this.isMoving = false;
            this.play(`player-idle-${this.direction}`, true);
            this.setVelocity(0, 0);
        }
    }
    
    update() {
        // Update player state
        this.updateStats();
    }
    
    updateStats() {
        // Update stats over time (called every frame)
        // This is where you'd implement passive stat changes
    }
    
    addMoney(amount) {
        this.stats.money += amount;
        this.updateUI();
        return this.stats.money;
    }
    
    spendMoney(amount) {
        if (this.stats.money >= amount) {
            this.stats.money -= amount;
            this.updateUI();
            return true;
        }
        return false;
    }
    
    updateHappiness(amount) {
        this.stats.happiness = Phaser.Math.Clamp(this.stats.happiness + amount, 0, 100);
        this.updateUI();
        return this.stats.happiness;
    }
    
    updateSkills(amount) {
        this.stats.skills = Math.max(0, this.stats.skills + amount);
        this.updateUI();
        return this.stats.skills;
    }
    
    updateFame(amount) {
        this.stats.fame = Math.max(0, this.stats.fame + amount);
        this.updateUI();
        return this.stats.fame;
    }
    
    updateUI() {
        // Update the UI with current stats
        const moneyElement = document.getElementById('money');
        const happinessElement = document.getElementById('happiness');
        const skillsElement = document.getElementById('skills');
        const fameElement = document.getElementById('fame');
        
        if (moneyElement) moneyElement.textContent = this.stats.money;
        if (happinessElement) happinessElement.textContent = this.stats.happiness;
        if (skillsElement) skillsElement.textContent = this.stats.skills;
        if (fameElement) fameElement.textContent = this.stats.fame;
    }
    
    startJob(job) {
        if (this.currentJob) {
            this.leaveJob();
        }
        
        this.currentJob = job;
        // Additional job setup can go here
        
        return true;
    }
    
    leaveJob() {
        if (!this.currentJob) return false;
        
        // Clean up job-related resources
        const oldJob = this.currentJob;
        this.currentJob = null;
        
        return true;
    }
    
    interactWith(object) {
        if (!object) return false;
        
        // Handle interaction with different types of objects
        switch (object.type) {
            case 'building':
                return this.enterBuilding(object);
            case 'npc':
                return this.talkToNPC(object);
            case 'item':
                return this.pickUpItem(object);
            default:
                console.log(`Interacted with ${object.name || 'unknown object'}`);
                return true;
        }
    }
    
    enterBuilding(building) {
        console.log(`Entering ${building.name}`);
        // Transition to building interior or show building menu
        return true;
    }
    
    talkToNPC(npc) {
        console.log(`Talking to ${npc.name}`);
        // Start dialogue with NPC
        return true;
    }
    
    pickUpItem(item) {
        console.log(`Picked up ${item.name}`);
        // Add item to inventory
        this.inventory.push(item);
        item.destroy();
        return true;
    }
    
    save() {
        return {
            position: { x: this.x, y: this.y },
            direction: this.direction,
            stats: { ...this.stats },
            inventory: [...this.inventory],
            currentJob: this.currentJob ? this.currentJob.id : null,
            home: this.home ? this.home.id : null
        };
    }
    
    load(data) {
        if (!data) return;
        
        this.setPosition(data.position.x, data.position.y);
        this.direction = data.direction || 'down';
        this.stats = { ...data.stats };
        this.inventory = [...data.inventory];
        // Note: currentJob and home would need to be set up with their respective managers
        
        this.updateUI();
    }
}
