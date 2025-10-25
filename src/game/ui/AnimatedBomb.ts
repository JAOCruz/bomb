import { Scene, GameObjects } from 'phaser';

export class AnimatedBomb extends GameObjects.Container {
    private bomb: GameObjects.Ellipse;
    private fuse: GameObjects.Rectangle;
    private fuseTip: GameObjects.Ellipse;
    private particles: GameObjects.Particles.ParticleEmitterManager;
    
    constructor(scene: Scene, x: number, y: number, size: number = 30) {
        super(scene, x, y);
        
        // Create bomb body
        this.bomb = scene.add.ellipse(0, 0, size, size, 0x333333, 1)
            .setStrokeStyle(2, 0xffffff);
        
        // Create fuse
        this.fuse = scene.add.rectangle(-2, -size/2 - 5, 4, 10, 0xffcc00);
        
        // Create fuse tip (glowing)
        this.fuseTip = scene.add.ellipse(-2, -size/2 - 10, 6, 6, 0xff0000);
        
        // Add simple glow effect instead of particles
        const glow = scene.add.ellipse(-2, -size/2 - 10, 8, 8, 0xffff00, 0.5);
        
        // Add all elements to the container
        this.add([this.bomb, this.fuse, this.fuseTip, glow]);
        
        // Add to scene
        scene.add.existing(this);
        
        // Add animation
        this.animate();
    }
    
    private animate(): void {
        // Animate fuse tip glow
        this.scene.tweens.add({
            targets: this.fuseTip,
            fillColor: 0xffff00,
            yoyo: true,
            duration: 300,
            repeat: -1
        });
        
        // Animate bomb pulsing
        this.scene.tweens.add({
            targets: this.bomb,
            scaleX: 1.1,
            scaleY: 1.1,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        // Animate glow (fourth element in the container)
        this.scene.tweens.add({
            targets: this.getAt(3),
            alpha: 0.2,
            scale: 1.5,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}
