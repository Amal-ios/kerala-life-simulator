export default class UIScene extends Phaser.Scene {
    constructor() {
        super('UI');
    }

    create() {
        // Create UI elements
        this.createStatsPanel();
        this.createActionMenu();
        this.createDialogueBox();
        this.createMobileControls();
        
        // Handle window resize
        this.scale.on('resize', this.resizeUI, this);
        
        // Hide mobile controls on desktop
        if (this.game.device.os.desktop) {
            const mobileControls = document.querySelector('.mobile-controls');
            if (mobileControls) {
                mobileControls.style.display = 'none';
            }
        }
    }

    createStatsPanel() {
        // Create stats panel container
        this.statsPanel = this.add.container(10, 10);
        
        // Add background
        const panelBg = this.add.rectangle(0, 0, 200, 120, 0x000000, 0.5)
            .setOrigin(0, 0);
        
        // Add stats text
        this.moneyText = this.add.text(10, 10, '💰 1000', { 
            fontFamily: 'Arial', 
            fontSize: '16px', 
            fill: '#ffffff' 
        }).setOrigin(0, 0);
        
        this.happinessText = this.add.text(10, 40, '😀 100', { 
            fontFamily: 'Arial', 
            fontSize: '16px', 
            fill: '#ffffff' 
        }).setOrigin(0, 0);
        
        this.skillsText = this.add.text(10, 70, '📚 0', { 
            fontFamily: 'Arial', 
            fontSize: '16px', 
            fill: '#ffffff' 
        }).setOrigin(0, 0);
        
        this.fameText = this.add.text(10, 100, '🌟 0', { 
            fontFamily: 'Arial', 
            fontSize: '16px', 
            fill: '#ffffff' 
        }).setOrigin(0, 0);
        
        // Add all elements to container
        this.statsPanel.add([panelBg, this.moneyText, this.happinessText, this.skillsText, this.fameText]);
        
        // Make sure it stays on top
        this.statsPanel.setScrollFactor(0);
    }
    
    createActionMenu() {
        // Create action menu (initially hidden)
        this.actionMenu = this.add.container(400, 450);
        this.actionMenu.visible = false;
        
        // Add background
        const menuBg = this.add.rectangle(0, 0, 300, 100, 0x333333, 0.9)
            .setOrigin(0.5, 0.5)
            .setStrokeStyle(2, 0xffffff);
            
        // Add action buttons
        this.actionButtons = [];
        const actions = ['Talk', 'Use', 'Look', 'Cancel'];
        
        actions.forEach((action, index) => {
            const button = this.add.rectangle(-100 + (index * 60), 0, 50, 30, 0x666666)
                .setInteractive({ useHandCursor: true })
                .on('pointerdown', () => this.handleAction(action));
                
            const buttonText = this.add.text(-100 + (index * 60), 0, action, { 
                fontFamily: 'Arial', 
                fontSize: '12px', 
                fill: '#ffffff' 
            }).setOrigin(0.5);
            
            this.actionMenu.add([button, buttonText]);
            this.actionButtons.push(button);
        });
        
        // Add to scene and set scroll factor
        this.actionMenu.setScrollFactor(0);
    }
    
    createDialogueBox() {
        // Create dialogue box (initially hidden)
        this.dialogueBox = this.add.container(400, 450);
        this.dialogueBox.visible = false;
        
        // Add background
        const dialogueBg = this.add.rectangle(0, 0, 700, 120, 0x000000, 0.8)
            .setOrigin(0.5, 0.5);
            
        // Add text
        this.dialogueText = this.add.text(-330, -40, '', { 
            fontFamily: 'Arial', 
            fontSize: '16px', 
            fill: '#ffffff',
            wordWrap: { width: 650 }
        }).setOrigin(0, 0);
        
        // Add continue indicator
        this.continueIndicator = this.add.text(300, 30, '▼', { 
            fontFamily: 'Arial', 
            fontSize: '24px', 
            fill: '#ffffff' 
        }).setOrigin(0.5).setAlpha(0);
        
        // Add to container
        this.dialogueBox.add([dialogueBg, this.dialogueText, this.continueIndicator]);
        this.dialogueBox.setScrollFactor(0);
        
        // Add keyboard input for dialogue
        this.input.keyboard.on('keydown-SPACE', () => {
            if (this.dialogueBox.visible && this.onDialogueContinue) {
                this.onDialogueContinue();
            }
        });
    }
    
    createMobileControls() {
        // Mobile controls are handled in the HTML/CSS
        // This is just a placeholder for any additional mobile UI setup
        if (!this.game.device.os.desktop) {
            // Add touch events for mobile
            this.input.on('pointerdown', (pointer) => {
                // Handle touch input for mobile
                // This would be expanded based on your mobile control scheme
            });
        }
    }
    
    showActionMenu(x, y, actions) {
        // Position the action menu at the given screen coordinates
        this.actionMenu.x = x;
        this.actionMenu.y = y;
        this.actionMenu.visible = true;
        
        // Update action buttons based on available actions
        this.actionButtons.forEach((button, index) => {
            const action = actions[index];
            if (action) {
                button.visible = true;
                button.listener = () => this.handleAction(action);
            } else {
                button.visible = false;
            }
        });
    }
    
    hideActionMenu() {
        this.actionMenu.visible = false;
    }
    
    showDialogue(text, onComplete) {
        this.dialogueBox.visible = true;
        this.dialogueText.setText('');
        
        // Animate text typing
        let i = 0;
        this.dialogueText.text = '';
        
        // Store the completion callback
        this.onDialogueComplete = onComplete;
        
        // Create a timed event for the typing effect
        this.timedEvent = this.time.addEvent({
            delay: 30, // milliseconds
            callback: () => {
                if (i < text.length) {
                    this.dialogueText.text += text[i];
                    i++;
                    
                    // Show continue indicator when done
                    if (i === text.length) {
                        this.continueIndicator.setAlpha(1);
                    }
                }
            },
            callbackScope: this,
            loop: true
        });
        
        // Set up the continue callback
        this.onDialogueContinue = () => {
            if (i < text.length) {
                // Skip to end if still typing
                this.timedEvent.remove();
                this.dialogueText.text = text;
                this.continueIndicator.setAlpha(1);
                i = text.length;
            } else {
                // Close dialogue if done
                this.hideDialogue();
            }
        };
    }
    
    hideDialogue() {
        this.dialogueBox.visible = false;
        this.continueIndicator.setAlpha(0);
        
        // Call the completion callback if it exists
        if (this.onDialogueComplete) {
            this.onDialogueComplete();
            this.onDialogueComplete = null;
        }
        
        // Clean up the timed event
        if (this.timedEvent) {
            this.timedEvent.remove();
            this.timedEvent = null;
        }
    }
    
    updateStats(stats) {
        if (!stats) return;
        
        if (stats.money !== undefined) {
            this.moneyText.setText(`💰 ${stats.money}`);
        }
        
        if (stats.happiness !== undefined) {
            this.happinessText.setText(`😀 ${stats.happiness}`);
        }
        
        if (stats.skills !== undefined) {
            this.skillsText.setText(`📚 ${stats.skills}`);
        }
        
        if (stats.fame !== undefined) {
            this.fameText.setText(`🌟 ${stats.fame}`);
        }
    }
    
    handleAction(action) {
        console.log(`Action: ${action}`);
        this.hideActionMenu();
        
        // Handle different actions
        switch (action) {
            case 'Talk':
                this.showDialogue('Hello there! How can I help you today?', () => {
                    console.log('Dialogue complete');
                });
                break;
            case 'Use':
                // Handle use action
                break;
            case 'Look':
                // Handle look action
                break;
            case 'Cancel':
                // Just close the menu
                break;
        }
    }
    
    resizeUI(gameSize) {
        // Handle UI resizing when the game window is resized
        const width = gameSize.width;
        const height = gameSize.height;
        
        // Reposition UI elements based on new size
        if (this.statsPanel) {
            this.statsPanel.setPosition(10, 10);
        }
        
        if (this.actionMenu) {
            this.actionMenu.setPosition(width / 2, height - 100);
        }
        
        if (this.dialogueBox) {
            this.dialogueBox.setPosition(width / 2, height - 100);
        }
    }
}
