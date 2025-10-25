import { Scene, GameObjects } from 'phaser';
import { Button } from '../ui/Button';

export class MainMenu extends Scene {
    // Scene elements
    private background: GameObjects.Image;
    private mascot: GameObjects.Image;
    private title: GameObjects.Text;
    
    // Buttons
    private playButton: Button;
    private buyButton: Button;
    private xButton: Button;
    
    // Device detection
    private isMobile: boolean;

    constructor() {
        super('MainMenu');
    }
    
    // Check if device is mobile based on screen size
    private checkIfMobile(): boolean {
        return this.scale.width < 768;
    }

    create() {
        // Detect if we're on mobile
        this.isMobile = this.checkIfMobile();
        
        // Add background with bomb pattern that covers the full screen
        this.background = this.add.image(512, 384, 'game-background');
        
        // Set up background to cover the full screen
        this.adjustBackground();
        
        // Add resize listener to handle window resizing
        this.scale.on('resize', this.onResize, this);
        
        // Get the center of the screen
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;
        
        // Add mascot with appropriate scale based on device
        const mascotScale = this.isMobile ? 0.3 : 0.5;
        const mascotOffset = this.isMobile ? 100 : 150;
        this.mascot = this.add.image(centerX, centerY - mascotOffset, 'mascot').setScale(mascotScale);
        
        // Add title with pixel font - smaller on mobile
        const fontSize = this.isMobile ? '32px' : '48px';
        const strokeThickness = this.isMobile ? 5 : 8;
        
        this.title = this.add.text(centerX, centerY, 'BOMB', {
            fontFamily: '"Press Start 2P"',
            fontSize: fontSize,
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: strokeThickness,
            align: 'center'
        }).setOrigin(0.5);
        
        // Create the three buttons
        this.createButtons();
        
        // Add simple animation to title
        this.animateTitle();
    }
    
    private createButtons(): void {
        // Get the center of the screen
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;
        
        // Adjust button size and spacing for mobile
        const buttonWidth = this.isMobile ? 100 : 150;
        const buttonHeight = this.isMobile ? 40 : 60;
        const buttonSpacing = this.isMobile ? 110 : 162;
        const buttonOffset = this.isMobile ? 100 : 150;
        
        // Create the three buttons in a row, positioned lower
        this.playButton = new Button(this, centerX - buttonSpacing, centerY + buttonOffset, "PLAY", () => {
            window.open('https://play.tickerbomb.com', '_blank');
        }, buttonWidth, buttonHeight);
        
        this.buyButton = new Button(this, centerX, centerY + buttonOffset, "BUY", () => {
            window.open('https://buy.tickerbomb.com', '_blank');
        }, buttonWidth, buttonHeight);
        
        this.xButton = new Button(this, centerX + buttonSpacing, centerY + buttonOffset, "X", () => {
            window.open('https://twitter.com/tickerbomb', '_blank');
        }, buttonWidth, buttonHeight);
    }
    
    private animateTitle(): void {
        // Simple pulsing animation for the title
        this.tweens.add({
            targets: this.title,
            scale: 1.05,
            duration: 1000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
        
        // Very subtle floating animation for the mascot
        this.tweens.add({
            targets: this.mascot,
            y: this.mascot.y - 5,
            duration: 2000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }
    
    private adjustBackground(): void {
        // Position the background at the center of the screen
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;
        this.background.setPosition(centerX, centerY);
        
        // Scale the background to cover the entire screen
        const scaleX = this.cameras.main.width / this.background.width;
        const scaleY = this.cameras.main.height / this.background.height;
        const scale = Math.max(scaleX, scaleY);
        this.background.setScale(scale);
    }
    
    private onResize(gameSize: Phaser.Structs.Size): void {
        // Check if device type changed (e.g., rotation from portrait to landscape)
        const wasMobile = this.isMobile;
        this.isMobile = this.checkIfMobile();
        
        // If device type changed, recreate the scene for proper sizing
        if (wasMobile !== this.isMobile) {
            this.scene.restart();
            return;
        }
        
        // When the window is resized, adjust all elements
        this.adjustBackground();
        
        // Update positions of all elements
        const centerX = gameSize.width / 2;
        const centerY = gameSize.height / 2;
        
        // Get responsive values
        const mascotScale = this.isMobile ? 0.3 : 0.5;
        const mascotOffset = this.isMobile ? 100 : 150;
        const buttonOffset = this.isMobile ? 100 : 150;
        const buttonSpacing = this.isMobile ? 110 : 162;
        
        // Reposition mascot
        this.mascot.setPosition(centerX, centerY - mascotOffset);
        this.mascot.setScale(mascotScale);
        
        // Reposition title
        this.title.setPosition(centerX, centerY);
        
        // Update font size if needed
        if (this.isMobile) {
            this.title.setFontSize(32);
            this.title.setStroke('#000000', 5);
        } else {
            this.title.setFontSize(48);
            this.title.setStroke('#000000', 8);
        }
        
        // Reposition buttons
        if (this.playButton) {
            this.playButton.x = centerX - buttonSpacing;
            this.playButton.y = centerY + buttonOffset;
        }
        
        if (this.buyButton) {
            this.buyButton.x = centerX;
            this.buyButton.y = centerY + buttonOffset;
        }
        
        if (this.xButton) {
            this.xButton.x = centerX + buttonSpacing;
            this.xButton.y = centerY + buttonOffset;
        }
    }
}
