/** Flat node with expandable and level information */
export class FlatNode{
  expandable: boolean;
  name: string;
  level: number;
  iconCls: string;
  id: string;

  constructor(expandable: boolean, name: string, level: number, iconCls: string, id: string) {
    this.expandable = expandable;
    this.name = name;
    this.level = level;
    this.iconCls = iconCls;
    this.id = id;
  }
}
