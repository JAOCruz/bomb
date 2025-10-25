import { Scene, GameObjects } from 'phaser';

export class Button extends GameObjects.Container {
    private background: GameObjects.Rectangle;
    private text: GameObjects.Text;
    private hoverTint: number = 0xff8800;
    private normalTint: number = 0x000000;
    private callback: Function;

    constructor(scene: Scene, x: number, y: number, text: string, callback: Function, width: number = 200, height: number = 50) {
        super(scene, x, y);

        this.callback = callback;
        
        // Detect if we're on mobile (smaller button)
        const isMobile = scene.scale.width < 768;

        // Create button background with glow effect
        this.background = scene.add.rectangle(0, 0, width, height, this.normalTint, 0.7)
            .setStrokeStyle(isMobile ? 2 : 3, 0xff8800);
            
        // Add pulsing animation to the stroke in idle state
        scene.tweens.add({
            targets: this.background,
            strokeAlpha: 0.5,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        // Create button text with consistent font, smaller on mobile
        const fontSize = isMobile ? '12px' : '16px';
        
        this.text = scene.add.text(0, 0, text, {
            fontFamily: '"Press Start 2P"',
            fontSize: fontSize,
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);
        
        // Ensure text fits within button
        if (this.text.width > width - 20) {
            const scale = (width - 20) / this.text.width;
            this.text.setScale(scale);
        }

        // Add elements to container
        this.add([this.background, this.text]);

        // Make interactive
        this.setSize(width, height);
        this.setInteractive({ useHandCursor: true })
            .on('pointerover', this.onPointerOver, this)
            .on('pointerout', this.onPointerOut, this)
            .on('pointerdown', this.onPointerDown, this);

        // Add to scene
        scene.add.existing(this);
    }

    private onPointerOver(): void {
        // Change background color
        this.background.setFillStyle(this.hoverTint);
        
        // Stop any existing tweens
        this.scene.tweens.killTweensOf(this);
        this.scene.tweens.killTweensOf(this.background);
        this.scene.tweens.killTweensOf(this.text);
        
        // Scale up button
        this.scene.tweens.add({
            targets: this,
            scaleX: 1.1,
            scaleY: 1.1,
            duration: 150,
            ease: 'Back.easeOut'
        });
        
        // Glow effect on stroke
        this.scene.tweens.add({
            targets: this.background,
            strokeThickness: 5,
            duration: 150,
            ease: 'Sine.easeOut'
        });
        
        // Brighten text
        this.scene.tweens.add({
            targets: this.text,
            y: -3,
            duration: 150,
            ease: 'Sine.easeOut'
        });
    }

    private onPointerOut(): void {
        // Restore background color
        this.background.setFillStyle(this.normalTint);
        
        // Stop any existing tweens
        this.scene.tweens.killTweensOf(this);
        this.scene.tweens.killTweensOf(this.background);
        this.scene.tweens.killTweensOf(this.text);
        
        // Scale back to normal
        this.scene.tweens.add({
            targets: this,
            scaleX: 1,
            scaleY: 1,
            duration: 200,
            ease: 'Back.easeOut'
        });
        
        // Restore stroke thickness
        this.scene.tweens.add({
            targets: this.background,
            strokeThickness: 3,
            duration: 200,
            ease: 'Sine.easeOut'
        });
        
        // Restore text position
        this.scene.tweens.add({
            targets: this.text,
            y: 0,
            duration: 200,
            ease: 'Sine.easeOut'
        });
    }

    private onPointerDown(): void {
        // Stop any existing tweens
        this.scene.tweens.killTweensOf(this);
        this.scene.tweens.killTweensOf(this.background);
        this.scene.tweens.killTweensOf(this.text);
        
        // Quick press animation
        this.scene.tweens.add({
            targets: this,
            scaleX: 0.9,
            scaleY: 0.9,
            duration: 80,
            ease: 'Bounce.easeInOut',
            yoyo: true,
            onComplete: () => {
                if (this.callback) this.callback();
            }
        });
        
        // Flash effect
        this.scene.tweens.add({
            targets: this.background,
            fillAlpha: 1,
            duration: 50,
            yoyo: true
        });
        
        // Text bounce
        this.scene.tweens.add({
            targets: this.text,
            y: 2,
            duration: 80,
            yoyo: true
        });
    }
}
