export class MenuNode{
  text: string;
  children?: MenuNode[];
  expanded?: boolean;
  iconCls: string;
  id: string;


  constructor(text: string, iconCls: string, id: string, children?: MenuNode[], expanded?: boolean) {
    this.text = text;
    this.children = children;
    this.expanded = expanded;
    this.iconCls = iconCls;
    this.id = id;
  }
}
