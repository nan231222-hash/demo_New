import { _decorator, Component, Layers, Node, resources, SpringJoint2D, Sprite, SpriteFrame, UITransform } from 'cc';
import levels from '../../level';
const { ccclass, property } = _decorator;

export const TILE_WIDTH = 55;
export const TILE_HEIGHT = 55;

@ccclass('TileManger')
export class TileManger extends Component {
    init(spriteFrame: SpriteFrame, i: number, j: number) {
        const sprict = this.addComponent(Sprite)
        sprict.spriteFrame = spriteFrame

        const transform = this.getComponent(UITransform)
        transform.setContentSize(TILE_WIDTH, TILE_HEIGHT)
        this.node.setPosition(i * TILE_WIDTH, -j * TILE_HEIGHT)
    }
}

