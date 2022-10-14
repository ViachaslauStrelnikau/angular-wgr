import {Component, OnDestroy, OnInit} from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import {Observable, Subscription} from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import {MenuTreeService} from "../menu-tree/menu-tree.service";
import {FlatNode} from "../../../model/menu/flat-node";
import {Column} from "../../../commons/components/components/table/table-datasource";
import {AuthService} from "../../../service/auth/auth.service";
import {Button} from "../../../model/Button.model";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-main-panel',
  templateUrl: './main-panel.component.html',
  styleUrls: ['./main-panel.component.css']
})
export class MainPanelComponent implements OnInit, OnDestroy{
  seletedDoc: FlatNode|null|undefined;
  selectDocSubscription: Subscription|undefined;
  columns:Column[]=[];
  params={"search.routeId": 3,"search.type": 12,"task": "list","tableName": "CIM_SMGS","search.docViewType": "ProjectRoute"};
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

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(
    private breakpointObserver: BreakpointObserver,
    private menuTreeService:MenuTreeService,
    public auth:AuthService,
    private route: ActivatedRoute,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.selectDocSubscription = this.menuTreeService.selectedNodeSubscription.subscribe(
      value => {
        this.seletedDoc = value;
        if(value!=null&&value.nodeData!=null){
          this.router.navigate(['/main',value.nodeData.projectId,value.nodeData.routeId,value.nodeData.docName])
          console.log(value.nodeData);
        }
        // this.onDocSelect();
      }
    );
  }

  ngOnDestroy(): void {
    if(this.selectDocSubscription)
      this.selectDocSubscription.unsubscribe();
  }

  onDocSelect(){
    this.columns=[
      {name: 'hid', dataIndex: 'hid', width: 10,dataType:'number'},
      {name: 'un', dataIndex: 'un', width: 30},
      {name: 'vags', dataIndex: 'vags', width: 20},
      {name: 'konts', dataIndex: 'konts', width: 20},
      {name: 'dattr', dataIndex: 'dattr', width: 30}
    ];
  }

}
