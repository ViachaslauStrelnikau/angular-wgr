export class Button{
  text:string
  id?:string
  handler?(){}
  width?:number
  menu?:Button[]
  iconCls?:string

  constructor(text: string, id: string,func?:any) {
    this.text = text;
    this.id = id;
    if(func)
      this.handler=func;
  }
}
