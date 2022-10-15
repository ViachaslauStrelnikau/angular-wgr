import {FlatTreeControl} from '@angular/cdk/tree';
import {Component, OnDestroy, OnInit, ViewEncapsulation} from '@angular/core';
import {MatTreeFlatDataSource, MatTreeFlattener} from "@angular/material/tree";
import {MenuTreeService} from "./menu-tree.service";
import {MenuNode} from "../../../model/menu/menu-node";
import {FlatNode} from "../../../model/menu/flat-node";
import {AuthService} from "../../../service/auth/auth.service";
import {SpinnerService} from "../../../service/spinner.service";
import {Icons} from "../../../commons/icons";
import {TranslatePipe} from "@ngx-translate/core";
import {debounce, debounceTime, Subject, Subscription} from "rxjs";

@Component({
  selector: 'app-menu-tree',
  templateUrl: './menu-tree.component.html',
  styleUrls: ['./menu-tree.component.css'],
  encapsulation: ViewEncapsulation.None,
  providers:[TranslatePipe]
})
export class MenuTreeComponent implements OnInit, OnDestroy {
  icons: Icons = new Icons();
  treeData:MenuNode[]=[];
  searchValue='';
  searchFieldSubject:Subject<string> = new Subject<string>();
  searchFieldSubscription:Subscription|undefined;
  private _transformer = (node: MenuNode, level: number) => {
    let txt=node.text;
    // to work search with translate properly we need to translate node ones
    if(!node.children&&!node.translated) {
      txt = this.translatePipe.transform('MenuTree.' + node.text);
      node.text=txt;
      node.translated=true;
    }
    return new FlatNode(
      !!node.children,
      txt,
      level,
      node.iconCls,
      node.id
    )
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

  getIcon(node: MenuNode): string {
    return node.iconCls ? node.iconCls.toUpperCase() : this.icons.DOCUMENT;
  }

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  constructor(public menuTreeService: MenuTreeService,
              private authService: AuthService,
              private spinner: SpinnerService,
              private translatePipe:TranslatePipe
              ) {
  }

  ngOnInit(): void {

    this.menuTreeService.getMenuTree()
      .subscribe((result: MenuNode[]) => {
        result.push(new MenuNode('treeExit', this.icons.EXIT, 'exit'));
        // this.translateTree(result);
        this.dataSource.data = result;
        this.treeData=result;
        this.spinner.hideSpinner();
      });

    // react on search field change after 400 ms
    this.searchFieldSubscription=this.searchFieldSubject.pipe(debounceTime(400)).subscribe(
      value => this.applyFilter(value)
    )
  }

  onTreeClick(node: FlatNode) {
    if (node.id === 'exit')
      this.authService.logout();
    else
      this.menuTreeService.selectNode(node);
  }

  hasChild = (_: number, node: FlatNode) => node.expandable;

  ngOnDestroy(): void {
    if(this.searchFieldSubscription)
      this.searchFieldSubscription.unsubscribe();
  }

  // filter recursively on a text string using property object value
  filterRecursive(filterText: string, array: any[], property: string) {
    let filteredData;

    //make a copy of the data so we don't mutate the original
    function copy(o: any) {
      return Object.assign({}, o);
    }

    // has string
    if (filterText) {
      // need the string to match the property value
      filterText = filterText.toLowerCase();
      // copy obj so we don't mutate it and filter
      filteredData = array.map(copy).filter(function x(y) {
        // console.log(y[property].toLowerCase());
        if (y[property].toLowerCase().includes(filterText)) {
          return true;
        }
        // if children match
        if (y.children) {
          return (y.children = y.children.map(copy).filter(x)).length;
        }
      });
      // no string, return whole array
    } else {
      filteredData = array;
    }

    return filteredData;
  }

  // pass mat input string to recursive function and return data
  filterTree(filterText: string) {
    // use filter input text, return filtered TREE_DATA, use the 'name' object value
    this.dataSource.data = this.filterRecursive(filterText, this.treeData, 'text');
  }

  /**
   * search field change value
   * @param event
   */
  searchValueChanged(event:any){
    let filterText=event.target.value;
    this.searchFieldSubject.next(filterText);
  }

  /**
   * applying filter to tree
   * @param filterText
   */
  applyFilter(filterText:string) {
    this.filterTree(filterText);
    // show / hide based on state of filter string
    if (filterText) {
      this.treeControl.expandAll();
    } else {
      this.treeControl.collapseAll();
    }
    this.searchValue=filterText;
  }
}


class MenuTreeComponentImpl extends MenuTreeComponent {
}
