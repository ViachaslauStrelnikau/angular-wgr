import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Params, Router} from "@angular/router";
import {Button} from "../../../../../model/Button.model";
import {Icons} from "../../../../../commons/icons";
import {Column} from "../../../../../commons/components/components/table/model/column.model";
import {CimSmgs} from "../../../../../model/docs/cimsmgs";

@Component({
  selector: 'app-smgs2',
  templateUrl: './smgs2-list.component.html',
  styleUrls: ['./smgs2-list.component.css']
})
export class Smgs2List implements OnInit {
  params:{"search.routeId": number,"search.type": number,"task": string,"tableName": string,"search.docViewType": string}
  columns:Column[]=[
    {name: 'hid', dataIndex: 'hid', width: 10,dataType:'number'},
    {name: 'un', dataIndex: 'un', width: 30},
    {name: 'vags', dataIndex: 'vags', width: 20},
    {name: 'konts', dataIndex: 'konts', width: 20},
    {name: 'dattr', dataIndex: 'dattr', width: 30}
  ];
  icons= Icons;
  buttons:Button[]=[
    {text:'search',iconCls:this.icons.SEARCH},
    {text:'preview',iconCls:this.icons.PREVIEW},
    {text:'pdf',iconCls:this.icons.PDF},
    {text:'create',iconCls:this.icons.PLUS,menu:[
        {text:'create_vagon',iconCls:this.icons.DOCUMENT,handler:this.createVag.bind(this)},
        {text:'create_cont',iconCls:this.icons.DOCUMENT}
      ]
    }
  ];

  constructor(private route:ActivatedRoute,private router:Router) {
    this.params={"search.routeId": -1,"search.type": 12,"task": "list","tableName": "CIM_SMGS","search.docViewType": "ProjectRoute"};
  }

  ngOnInit(): void {

    this.route.params.subscribe(
      (value:Params )=> {
        this.params['search.routeId']=value['route'];
      }
    )
  }
  smgs2DblClick(rec:{packId:number,hid:number}){
    console.log('smgs2DblClick',rec);
    this.router.navigate(['doc',rec.packId,rec.hid], {relativeTo: this.route})
  }

  createVag(){

  }

}
