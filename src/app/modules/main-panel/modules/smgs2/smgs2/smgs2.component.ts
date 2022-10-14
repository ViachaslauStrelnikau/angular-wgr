import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Params} from "@angular/router";
import {Column} from "../../../../../commons/components/components/table/table-datasource";
import {Button} from "../../../../../model/Button.model";
import {Icons} from "../../../../../commons/icons";

@Component({
  selector: 'app-smgs2',
  templateUrl: './smgs2.component.html',
  styleUrls: ['./smgs2.component.css']
})
export class Smgs2Component implements OnInit {
  params:{"search.routeId": number,"search.type": number,"task": string,"tableName": string,"search.docViewType": string}
  columns:Column[]=[
    {name: 'hid', dataIndex: 'hid', width: 10,dataType:'number'},
    {name: 'un', dataIndex: 'un', width: 30},
    {name: 'vags', dataIndex: 'vags', width: 20},
    {name: 'konts', dataIndex: 'konts', width: 20},
    {name: 'dattr', dataIndex: 'dattr', width: 30}
  ];
  icons= new Icons();
  buttons:Button[]=[
    {text:'search',iconCls:this.icons.SEARCH},
    {text:'preview',iconCls:this.icons.PREVIEW},
    {text:'pdf',iconCls:this.icons.PDF},
    {text:'create',iconCls:this.icons.PLUS,menu:[
        {text:'create_vagon',iconCls:this.icons.DOCUMENT},
        {text:'create_cont',iconCls:this.icons.DOCUMENT}
      ]
    }
  ];

  constructor(private activatedRoute:ActivatedRoute) {
    this.params={"search.routeId": -1,"search.type": 12,"task": "list","tableName": "CIM_SMGS","search.docViewType": "ProjectRoute"};
  }

  ngOnInit(): void {

    this.activatedRoute.params.subscribe(
      (value:Params )=> {
        this.params['search.routeId']=value['route'];
      }
    )
  }

}
