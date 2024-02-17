export class Button{
  text:string
  id?:string
  handler? = (event: MouseEvent) => {
  }
  handlerName?:string
  width?:number
  menu?:Button[]
  iconCls?:string
  class?: string

  constructor(text: string, id: string,func?:any) {
    this.text = text;
    this.id = id;
    if(func)
      this.handler=func;
  }
}
