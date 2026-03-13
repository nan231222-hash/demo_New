import { _decorator, Component, Layers, Node, resources, SpringJoint2D, Sprite, SpriteFrame, UITransform } from 'cc';
import { TileManger } from './TileManger copy';
import { createUINode, randomByRange } from '../../Utils';
import DateManger from '../../Runtime/DateManger';
import ResourceManager from '../../Runtime/ResourceManager';
const { ccclass, property } = _decorator;


@ccclass('TileMapManger')
export class TileMapManger extends Component {
    async init() {

        const spriteFrames = await ResourceManager.Instance.loadDir("texture/tile/tile");
        const { mapInfo } = DateManger.Instance
        for (let i = 0; i < mapInfo.length; i++) {
            const column = mapInfo[i];
            for (let j = 0; j < column.length; j++) {
                const item = column[j];
                if (item.src === null || item.type === null) {
                    continue;
                }

                let number = item.src
                if ((number === 1 || number === 5 || number === 9) && i % 2 === 0 && j % 2 === 0) {
                    number += randomByRange(0, 4)
                }


                const imgSrc = `tile (${number})`
                const node = createUINode();
                const spriteFrame = spriteFrames.find(v => v.name === imgSrc) || spriteFrames[0];
                const tileManger = node.addComponent(TileManger);
                tileManger.init(spriteFrame, i, j)

                node.setParent(this.node)
            }
        }
    }

}


