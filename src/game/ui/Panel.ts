import { Scene, GameObjects } from 'phaser';

export class Panel extends GameObjects.Container {
    private background: GameObjects.Rectangle;
    private title: GameObjects.Text;
    private content: GameObjects.Text;
    private width: number;
    private height: number;
    private padding: number = 20;

    constructor(scene: Scene, x: number, y: number, title: string, content: string, width: number = 400, height: number = 300) {
        super(scene, x, y);
        
        this.width = width;
        this.height = height;

        // Create panel background with border
        this.background = scene.add.rectangle(0, 0, width, height, 0x000000, 0.9)
            .setStrokeStyle(3, 0x00b3ff);
        
        // Create panel title
        this.title = scene.add.text(0, -height/2 + this.padding, title, {
            fontFamily: '"Press Start 2P"',
            fontSize: '18px',
            color: '#ffcc00',
            align: 'center'
        }).setOrigin(0.5, 0);
        
        // Create panel content
        this.content = scene.add.text(
            -width/2 + this.padding, 
            -height/2 + this.padding*2 + 30, 
            content, 
            {
                fontFamily: 'VT323',
                fontSize: '24px',
                color: '#ffffff',
                align: 'left',
                lineSpacing: 6,
                wordWrap: { width: width - this.padding*2 }
            }
        );

        // Add elements to container
        this.add([this.background, this.title, this.content]);

        // Add to scene
        scene.add.existing(this);
    }

    public updateContent(content: string): void {
        this.content.setText(content);
    }

    public setVisible(value: boolean): this {
        super.setVisible(value);
        return this;
    }
}
