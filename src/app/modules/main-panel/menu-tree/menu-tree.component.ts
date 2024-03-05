import {FlatTreeControl} from '@angular/cdk/tree';
import {Component, OnDestroy, OnInit, ViewChild, ViewEncapsulation} from '@angular/core';
import {MatTree, MatTreeFlatDataSource, MatTreeFlattener} from "@angular/material/tree";
import {MenuTreeService} from "./menu-tree.service";
import {MenuNode} from "../../../model/menu/menu-node";
import {FlatNode} from "../../../model/menu/flat-node";
import {AuthService} from "../../../service/auth/auth.service";
import {SpinnerService} from "../../../service/spinner.service";
import {Icons} from "../../../commons/icons";
import {TranslatePipe} from "@ngx-translate/core";
import {debounceTime, Subject, Subscription} from "rxjs";
import {ActivatedRoute, Params, Router, UrlTree} from "@angular/router";
import {NodeData} from "../../../model/menu/node-data";
import {animate, style, transition, trigger} from "@angular/animations";

@Component({
  selector: 'app-menu-tree',
  templateUrl: './menu-tree.component.html',
  styleUrls: ['./menu-tree.component.css'],
  encapsulation: ViewEncapsulation.None,
  providers: [TranslatePipe],
  animations: [
    trigger('simpleFade', [
        transition('*=>1', [
          style({opacity: 0}),
          animate(300)
        ])
      ]
    )]
})
export class MenuTreeComponent implements OnInit, OnDestroy {
  icons = Icons;
  treeData: MenuNode[] = [];
  searchValue = '';
  searchFieldSubject: Subject<string> = new Subject<string>();
  searchFieldSubscription: Subscription | undefined;
  preselectNodeByData?: NodeData;
  @ViewChild(MatTree)
  tree!: MatTree<MenuNode>;

  private _transformer = (node: MenuNode, level: number) => {
    let txt = node.text;

    const flatNode: FlatNode = new FlatNode(
      !!node.children,
      txt,
      level,
      node.iconCls,
      node.id
    );
    if (flatNode.expandable && node.children)
      flatNode.childrenCount = node.children.length
    // if there is pre-select node
    if (this.preselectNodeByData) {
      if (flatNode.nodeData?.routeId === this.preselectNodeByData.routeId &&
        flatNode.nodeData?.projectId === this.preselectNodeByData.projectId &&
        flatNode.nodeData?.docName === this.preselectNodeByData.docName) {
        console.log('preselectNodeByData', this.preselectNodeByData)
        delete this.preselectNodeByData;
        this.menuTreeService.selectNode(flatNode);
      }
    } else {
      if (  // if there no pre-select node, but we have default route in user profile
        flatNode.id.split('_')[2] === this.authService.user.getValue()?.defRouteHid.toString() &&
        flatNode.name === this.authService.user.getValue()?.defRouteName
      ) {
        delete this.preselectNodeByData;
        this.menuTreeService.expandNodeSubscription.next(flatNode);
      }
    }
    return flatNode;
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

  /**
   * Expand parent nodes of node
   * @param node
   */

  expandParentNodes(node: FlatNode) {
    const parent = this.getParentNode(node);
    if (parent) {
      this.treeControl.expand(parent);
      this.expandParentNodes(parent);
    }
  }

  /**
   * returns parent node of entered node
   * @param node - node which parent we are searching
   */

  getParentNode(node: FlatNode): FlatNode | null {
    const nodeIndex = this.treeControl.dataNodes.indexOf(node);
    for (let i = nodeIndex - 1; i >= 0; i--) {
      const currentNode = this.treeControl.dataNodes[i];
      if (currentNode.level < node.level) {
        return currentNode;
      }
    }
    return null;
  }

  getIcon(node: FlatNode): string {
    // @ts-ignore
    if (node.iconCls &&Icons[node.iconCls.toUpperCase()])
      return node.iconCls

    if (node.childrenCount > 0) {
      return this.treeControl.isExpanded(node) ? this.icons.FOLDER_OPENED : this.icons.FOLDER
    }

    return this.icons.DOCUMENT;
  }

  dataSource =
    new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  constructor(public menuTreeService: MenuTreeService,
              private authService: AuthService,
              private router: Router,
              private activatedRoute: ActivatedRoute,
              private spinner: SpinnerService
  ) {
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(
      (value: Params) => {
        const url: UrlTree = this.router.parseUrl(this.router.url);
        if (url.root.children['primary'].segments.length > 3) {
          const projectId = url.root.children['primary']?.segments[1].path,
            routeId = url.root.children['primary']?.segments[2].path,
            docName = url.root.children['primary']?.segments[3].path;
          this.preselectNodeByData = new NodeData('', +projectId, +routeId, docName, '');

          // prevent navigation if we have path to document
          this.menuTreeService.preselecButNotNavigate = url.root.children['primary'].segments.length > 3;

        }
      }
    )


    this.menuTreeService.getMenuTree()
      .subscribe((result: MenuNode[]) => {
        result.push(new MenuNode('treeExit', this.icons.EXIT, 'exit'));
        // this.translateTree(result);
        this.dataSource.data = result;
        this.treeData = result;
        this.spinner.hideSpinner();
        // if after receive data we have selected node expand parent nodes
        if (this.menuTreeService.selectedNodeSubscription.getValue())
          this.expandParentNodes(<FlatNode>this.menuTreeService.selectedNodeSubscription.getValue())
        // if we hove node to expand, expanding his parents and himself
        this.menuTreeService.expandNodeSubscription.subscribe(
          value => {
            if (value) {
              this.expandParentNodes(value);
              this.treeControl.expand(value);
            }
          }
        )
      });


    // react on search field change after 400 ms
    this.searchFieldSubscription = this.searchFieldSubject.pipe(debounceTime(400)).subscribe(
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
    if (this.searchFieldSubscription)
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

  getNodeIcon(node: FlatNode) {
    if (node.childrenCount === 0)
      return ''

    return this.treeControl.isExpanded(node) ? 'expand_more' : 'chevron_right'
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
  searchValueChanged(event: any) {
    let filterText = event.target.value;
    this.searchFieldSubject.next(filterText);
  }

  /**
   * applying filter to tree
   * @param filterText
   */
  applyFilter(filterText: string) {
    this.filterTree(filterText);
    // show / hide based on state of filter string
    if (filterText) {
      this.treeControl.expandAll();
    } else {
      this.treeControl.collapseAll();
    }
    this.searchValue = filterText;
  }

  getNodeName(node: FlatNode): string {
    if (node.childrenCount > 0)
      return node.name;

    return 'MenuTree.' + node.name;
  }
}
