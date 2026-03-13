import { ITile } from "../level";
import Singleton from "../Base/Singleton";


export default class DateManger extends Singleton {
  static get Instance() {
    return super.GetInstance<DateManger>()
  }

  mapInfo: Array<Array<ITile>>;
  mapRowCount: number  = 0
  mapColumnCount: number = 0
  levelIndex:number = 1

  reset(){
    this.mapInfo = []
    this.mapRowCount = 0
    this.mapColumnCount = 0
  }

}

