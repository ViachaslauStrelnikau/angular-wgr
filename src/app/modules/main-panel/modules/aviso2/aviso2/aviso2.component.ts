import { Component, OnInit } from '@angular/core';
import {Button} from "../../../../../model/Button.model";
import {ActivatedRoute, Params} from "@angular/router";
import {Column} from "../../../../../commons/components/components/table/model/column.model";

@Component({
  selector: 'app-aviso2',
  templateUrl: './aviso2.component.html',
  styleUrls: ['./aviso2.component.css']
})
export class Aviso2Component implements OnInit {
  params:{"search.routeId": number,"search.type": number,"task": string,"tableName": string,"search.docViewType": string}
  columns:Column[]=[
    {name: 'hid', dataIndex: 'hid', width: 10,dataType:'number'},
    {name: 'un', dataIndex: 'un', width: 30},
    {name: 'vags', dataIndex: 'vags', width: 20},
    {name: 'konts', dataIndex: 'konts', width: 20},
    {name: 'dattr', dataIndex: 'dattr', width: 30}
  ];
  buttons:Button[]=[
    {text:'Button1',id:'asd'},
    {text:'Button2',id:'asd2',width:300},
    {text:'Button3',id:'asd3'},
    {text:'Button4',menu:[
        {text:'Button2',id:'asd2',width:300},
        {text:'Button3',id:'asd3'}
      ]
    },
    {text:'Button4'},
    {text:'Button4'},
    {text:'Button4'},
    {text:'Button4'}
  ];

  constructor(private activatedRoute:ActivatedRoute) {
    this.params={"search.routeId": -1,"search.type": 11,"task": "list","tableName": "CIM_SMGS","search.docViewType": "ProjectRoute"};
  }

  ngOnInit(): void {

    this.activatedRoute.params.subscribe(
      (value:Params )=> {
        this.params['search.routeId']=value['route'];
      }
    )
  }

}
