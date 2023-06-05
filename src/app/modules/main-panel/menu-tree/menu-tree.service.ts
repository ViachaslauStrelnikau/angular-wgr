import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {MenuNode} from "../../../model/menu/menu-node";
import {FlatNode} from "../../../model/menu/flat-node";
import {BehaviorSubject} from "rxjs";
import {environment} from "../../../../environments/environment";
import {NodeData} from "../../../model/menu/node-data";

@Injectable({
  providedIn: 'root'
})
export class MenuTreeService {

  constructor(private http: HttpClient) { }
  seletedNod: FlatNode|undefined;
  selectedNodeSubscription=new BehaviorSubject<FlatNode|null>(null);
  expandNodeSubscription=new BehaviorSubject<FlatNode|null>(null);

  getMenuTree(){
    return this.http.get<MenuNode[]>(environment.baseUrl+'/Project_list.do',{withCredentials:true});
  }

  selectNode(node:FlatNode){
    // console.log('selectNode',node);
    this.seletedNod=node;
    if(!node.expandable)
      this.selectedNodeSubscription.next(node);
  }

  getSelectedNodeData():NodeData|undefined{
    const selectedNode=this.selectedNodeSubscription.getValue();
    if(selectedNode)
      return selectedNode.nodeData
    return undefined;
  }
}
