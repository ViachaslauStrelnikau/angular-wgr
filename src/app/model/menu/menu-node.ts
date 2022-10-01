export class MenuNode{
  text: string;
  children?: MenuNode[];
  expanded: boolean;
  iconCls: string;
  id: string;


  constructor(text: string, children: MenuNode[], expanded: boolean, iconCls: string, id: string) {
    this.text = text;
    this.children = children;
    this.expanded = expanded;
    this.iconCls = iconCls;
    this.id = id;
  }
}
