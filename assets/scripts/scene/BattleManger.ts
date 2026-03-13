import { _decorator, Component, Node } from 'cc';
import { TileMapManger } from '../Tile/TileMapManger';
import { createUINode } from '../../Utils';
import levels, { ILevel } from '../../level';
import DateManger from '../../Runtime/DateManger';
import { TILE_HEIGHT, TILE_WIDTH } from '../Tile/TileManger copy';
import EventManager from '../../Runtime/EventManager';
import { EVENT_ENUM } from '../../Enums';
import { PlayerManager } from '../player/playerManager';
const { ccclass, property } = _decorator;

@ccclass('BattleManger')
export class BattleManger extends Component {
    level:ILevel
    stage:Node

    protected onLoad(): void {
        EventManager.Instance.on(EVENT_ENUM.NEXT_LEVEL,this.nextLevel,this)
    }

    protected onDestroy(): void {
        EventManager.Instance.off(EVENT_ENUM.NEXT_LEVEL,this.nextLevel)
    }

    start() {
        this.generateStage();
        this.initLevel();
    }


    initLevel() {
        const level = levels[`level${DateManger.Instance.levelIndex}`]

        if(level){
            this.clearLevel()

            this.level = level

            DateManger.Instance.mapInfo = this.level.mapInfo;
            DateManger.Instance.mapRowCount = this.level.mapInfo.length || 0;
            DateManger.Instance.mapColumnCount = this.level.mapInfo[0].length || 0;


            this.generateTileMap();
            this.generatePlayer();
        }
    }


    nextLevel(){
        DateManger.Instance.levelIndex++
        this.initLevel()
    }

    clearLevel(){
        this.stage.destroyAllChildren()
        DateManger.Instance.reset()
    }

    generateStage(){
        this.stage = createUINode();
        this.stage.setParent(this.node);
    }

    generateTileMap() {
        const tillMap = createUINode();
        tillMap.setParent(this.stage)
        const tileMapManger = tillMap.addComponent(TileMapManger);
        tileMapManger.init();

        this.adaptPos();
    }

    generatePlayer(){
        const player = createUINode();
        player.setParent(this.stage)
        const playerManager = player.addComponent(PlayerManager);
        playerManager.init();
    }

    adaptPos() {
        const{mapRowCount,mapColumnCount} = DateManger.Instance;
        const disX = TILE_WIDTH * mapRowCount / 2;
        const disY = TILE_HEIGHT * mapColumnCount /2 +160
        this.stage.setPosition(-disX, disY)
    }
}


