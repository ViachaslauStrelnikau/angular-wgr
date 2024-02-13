import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Params, Router} from "@angular/router";
import {Button} from "../../../../../model/Button.model";
import {Icons} from "../../../../../commons/icons";
import {Column} from "../../../../../commons/components/components/table/model/column.model";

@Component({
  selector: 'app-smgs2-list',
  templateUrl: './smgs2-list.component.html',
  styleUrls: ['./smgs2-list.component.css']
})
export class Smgs2List implements OnInit {
  params:{"search.routeId": number,"search.type": number,"task": string,"tableName": string,"search.docViewType": string}
  columns:Column[]=[
    {name: 'hid', dataIndex: 'hid', width: 100,dataType:'number'},
    {name: 'un', dataIndex: 'un', width: 100},
    {name: 'numClaim', dataIndex: 'numClaim', width: 100},
    {name: 'vagsCount', dataIndex: 'vagsCount', width: 100},
    {name: 'vags', dataIndex: 'vags', width: 200},
    {name: 'contsCount', dataIndex: 'contsCount', width: 100},
    {name: 'konts', dataIndex: 'konts', width: 100},
    {name: 'npoezd', dataIndex: 'npoezd', width: 100},
    {name: 'messCount', dataIndex: 'messCount', width: 100},
    {name: 'gng', dataIndex: 'gng', width: 200},
    {name: 'dattr', dataIndex: 'dattr', width: 200}
  ];
  buttons:Button[]=[
    {text:'search',iconCls:Icons.SEARCH},
    {text:'preview',iconCls:Icons.PREVIEW},
    {text:'pdf',iconCls:Icons.PDF},
    {text:'create',iconCls:Icons.PLUS,menu:[
        {text:'create_vagon',iconCls:Icons.WAGON,handler:this.createVag.bind(this)},
        {text:'create_cont',iconCls:Icons.CONTAINER,handler:this.createCont.bind(this)}
      ]
    }
  ];

  constructor(private route:ActivatedRoute,private router:Router) {
    this.params={"search.routeId": -1,"search.type": 12,"task": "list","tableName": "CIM_SMGS","search.docViewType": "ProjectRoute"};
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(
      (value:Params )=> {
        console.log('this.route.params.subscrib',value);
        this.params={...this.params,'search.routeId':value['route']}
        // this.params['search.routeId']=value['route'];
      }
    )
    // this.route.params.subscribe(
    //   (value:Params )=> {
    //     console.log('this.route.params.subscrib',value);
    //     this.params={...this.params,'search.routeId':value['route']}
    //     // this.params['search.routeId']=value['route'];
    //   }
    // )
  }
  smgs2DblClick(rec:{packId:number,hid:number}){
    // console.log('smgs2DblClick',rec);
    this.router.navigate(['doc',rec.packId,rec.hid], {relativeTo: this.route})
  }

  createVag(){
    this.router.navigate(['doc','newVag'], {relativeTo: this.route})
  }

  createCont(){
    this.router.navigate(['doc','newCont',], {relativeTo: this.route})
  }

}
