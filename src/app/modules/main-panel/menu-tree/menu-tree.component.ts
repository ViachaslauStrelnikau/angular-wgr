import {FlatTreeControl} from '@angular/cdk/tree';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {MatTreeFlatDataSource, MatTreeFlattener} from "@angular/material/tree";
import {MatIconRegistry} from "@angular/material/icon";
import {DomSanitizer} from "@angular/platform-browser";
import {MenuTreeService} from "./menu-tree.service";
import {MenuNode} from "../../../model/menu/menu-node";
import {FlatNode} from "../../../model/menu/flat-node";
import {Subscription} from "rxjs";
import {AuthService} from "../../../service/auth/auth.service";

@Component({
  selector: 'app-menu-tree',
  templateUrl: './menu-tree.component.html',
  styleUrls: ['./menu-tree.component.css']
})
export class MenuTreeComponent implements OnInit, OnDestroy {
  seletedDoc: FlatNode|undefined;
  selectDocSubscription: Subscription|undefined;

  private _transformer = (node: MenuNode, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.text,
      level: level,
      id: node.id,
      iconCls: node.iconCls
    };
  };

  treeControl = new FlatTreeControl<FlatNode>(
    node => node.level,
    node => node.expandable,
  );

  treeFlattener = new MatTreeFlattener(
    this._transformer,
    node => node.level,
    node => node.expandable,
    node => node.children,
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  constructor(private menuTreeService: MenuTreeService, private iconRegistry: MatIconRegistry, private domSanitizer: DomSanitizer,private authService:AuthService) {
    iconRegistry.addSvgIcon('folderNew', domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/folderNew.svg'))
    iconRegistry.addSvgIcon('document', domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/document.svg'))
    // this.dataSource.data = TREE_DATA;
  }

  ngOnInit(): void {
    this.selectDocSubscription = this.menuTreeService.selectedNodeSubscription.subscribe(
      value => {
        this.seletedDoc = value
      }
    );
    this.menuTreeService.getMenuTree()
      .subscribe((result: MenuNode[]) => {
        result.push(new MenuNode('Exit',[],true,'document','exit'))
        this.dataSource.data = result;
      });
  }

  onTreeClick(node: FlatNode) {
    console.log(node)
    if(node.id==='exit')
      this.authService.logout();
    else
      this.menuTreeService.selectNode(node);
  }

  hasChild = (_: number, node: FlatNode) => node.expandable;

  ngOnDestroy(): void {
    if(this.selectDocSubscription)
      this.selectDocSubscription.unsubscribe();
  }
}

class MenuTreeComponentImpl extends MenuTreeComponent {
}
