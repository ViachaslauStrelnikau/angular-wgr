import {NodeData} from "./node-data";

/** Flat node with expandable and level information */
export class FlatNode{
  expandable: boolean;
  name: string;
  level: number;

  iconCls: string;
  id: string;
  childrenCount:number=0;
  nodeData?:NodeData;

  constructor(expandable: boolean, name: string, level: number, iconCls: string, id: string) {
    this.expandable = expandable;
    this.name = name;
    this.level = level;
    this.iconCls = iconCls;
    this.id = id;
    let values=id.split('_')
    if(values.length>4)
      this.nodeData=new NodeData(values[0],+values[1],+values[2],values[3],values[4]);
  }
}
