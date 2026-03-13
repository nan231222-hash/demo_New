import Singleton from "../Base/Singleton";

interface ITile{
    func:Function // 事件触发时要执行的回调函数
    ctx:unknown // 回调函数的执行上下文（this 指向），unknown 表示任意类型
}


export default class EventManager extends Singleton {
    // 静态 getter，获取 EventManager 的唯一实例
    static get Instance() {
        return super.GetInstance<EventManager>()
    }
    private eventDic: Map<string, Array<ITile>> = new Map();
    // 私有事件字典：key=事件名(string)，value=该事件绑定的所有回调数组(ITile[])

    on(eventName: string, func: Function, ctx?:unknown) {
        if (this.eventDic.has(eventName)) {
            this.eventDic.get(eventName).push({func, ctx});
        } else {
            this.eventDic.set(eventName, [{func, ctx}])
        }
    }

    off(eventName: string, func: Function) {
        if (this.eventDic.has(eventName)) {
            const index = this.eventDic.get(eventName).findIndex(i => i.func === func)
            index > -1 && this.eventDic.get(eventName).splice(index,1)
        }
    }

    emit(eventName: string,...params:unknown[]){
        if (this.eventDic.has(eventName)){
            this.eventDic.get(eventName).forEach(({func,ctx}) =>{
                ctx?func.apply(ctx,params): func(...params)
            })
        }
    }

    clear(){
        this.eventDic.clear();
    }
}

