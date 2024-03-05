import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {MatTreeFlatDataSource, MatTreeFlattener} from '@angular/material/tree';
import {FlatTreeControl} from '@angular/cdk/tree';
import {PlombFormService} from "../plomb-form.service";
import {Subscription} from "rxjs";
import {SelectionModel} from "@angular/cdk/collections";
import {CimSmgsCarlist} from "../../../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsKonlist} from "../../../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsPlomb} from "../../../../../../../model/docs/cimsmgs-plomb.model";
import {Icons} from "../../../../../../../commons/icons";

/**
 * Flattened tree node that has been created from a FileNode through the flattener. Flattened
 * nodes include level index and whether they can be expanded or not.
 */
export interface PlombFlatTreeNode {
  name: string | undefined;
  type: string;
  level: number;
  expandable: boolean;
  select?: boolean
  dataCar: CimSmgsCarlist | undefined
  dataKont: CimSmgsKonlist | undefined
  dataPlomb: CimSmgsPlomb | undefined
}

@Component({
  selector: 'app-plombs-tree',
  templateUrl: './plombs-tree.component.html',
  styleUrls: ['./plombs-tree.component.css']
})
export class PlombsTreeComponent implements OnDestroy, OnInit {
  @Input()
  translatePrefix:string='plombs-form.'

  /** Map from nested node to flattened node. This helps us to keep the same object for selection */
  nestedNodeMap = new Map<CimSmgsCarlist | CimSmgsKonlist | CimSmgsPlomb, PlombFlatTreeNode>();

  /** The TreeControl controls the expand/collapse state of tree nodes.  */
  treeControl: FlatTreeControl<PlombFlatTreeNode>;

  /** The TreeFlattener is used to generate the flat list of items from hierarchical data. */
  treeFlattener: MatTreeFlattener<CimSmgsCarlist | CimSmgsKonlist | CimSmgsPlomb, PlombFlatTreeNode>;

  /** The MatTreeFlatDataSource connects the control and flattener to provide data. */
  dataSource: MatTreeFlatDataSource<CimSmgsCarlist | CimSmgsKonlist | CimSmgsPlomb, PlombFlatTreeNode>;

  selectionModel = new SelectionModel<PlombFlatTreeNode>(false /* multiple */);

  plombDataSubject: Subscription | undefined;

  constructor(public treeService: PlombFormService) {

    // @ts-ignore
    this.treeFlattener = new MatTreeFlattener(this.transformer, this.getLevel, this.isExpandable, this.getChildren);
    this.treeControl = new FlatTreeControl<PlombFlatTreeNode>(this.getLevel, this.isExpandable);
    this.dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

    this.treeService.tree = this;

    this.plombDataSubject = this.treeService.plombDataSubject.subscribe(value => {
        this.dataSource.data = value;
      }
    )
  }

  /** Transform the data to something the tree can read. */
  transformer(node: CimSmgsCarlist | CimSmgsKonlist | CimSmgsPlomb, level: number): PlombFlatTreeNode {
    // console.log('node', node)

    /** Map from nested node to flattened node. This helps us to keep the same object for selection */
    if (!this.nestedNodeMap)
      this.nestedNodeMap = new Map<CimSmgsCarlist | CimSmgsKonlist | CimSmgsPlomb, PlombFlatTreeNode>();

    const existingNode = this.nestedNodeMap.get(node);


    let
      nodeName = (node instanceof CimSmgsKonlist) ? node.utiN : (node instanceof CimSmgsCarlist ? node.nvag : node.znak),
      expandable = (node instanceof CimSmgsKonlist || node instanceof CimSmgsCarlist) && node.cimSmgsPlombs.length > 0,
      type=''
    type = node instanceof CimSmgsCarlist ? 'CimSmgsCarlist' : type;
    type = node instanceof CimSmgsKonlist ? 'CimSmgsKonlist' : type;
    type = node instanceof CimSmgsPlomb ? 'CimSmgsPlomb' : type;
    let flatNode =
      existingNode ? existingNode :
        {
          name: nodeName,
          type: type,
          level,
          expandable: expandable,
          dataCar: node instanceof CimSmgsCarlist ? (<CimSmgsCarlist>node) : undefined,
          dataKont: node instanceof CimSmgsKonlist ? (<CimSmgsKonlist>node) : undefined,
          dataPlomb: node instanceof CimSmgsPlomb ? (<CimSmgsPlomb>node) : undefined
        };

    flatNode.name = nodeName;
    flatNode.expandable = expandable;

    // если объект данных содерджит значение
    if (node.select) {
      flatNode.select = true;
    }

    // console.log('flatNode', flatNode)
    // this.flatNodeMap.set(flatNode, node);

    this.nestedNodeMap.set(node, flatNode);
    return flatNode;
  }

  ngOnInit(): void {
    for (const node of this.treeControl.dataNodes) {
      // console.log('ngOnInit',node)
      if (node.select === true) {
        this.selectionModel.select(node);
        this.treeService.selectedItem.next(node);
        delete node.select;
        let parent = this.getParent(node);
        while (parent && this.getParent(parent)) {
          parent = this.getParent(parent);
        }
        if (parent)
          this.treeControl.expandDescendants(parent);
      }
    }
  }

  /** Get the level of the node */
  getLevel(node: PlombFlatTreeNode): number {
    return node.level;
  }

  /** Get whether the node is expanded or not. */
  isExpandable(node: PlombFlatTreeNode): boolean {
    return node.expandable;
  }

  /** Get whether the node has children or not. */
  hasChild(index: number, node: PlombFlatTreeNode): boolean {
    return node.expandable;
  }

  /** Get the children for the node. */
  getChildren(node: CimSmgsCarlist | CimSmgsKonlist | CimSmgsPlomb): CimSmgsPlomb[] {
    return (node instanceof CimSmgsKonlist || node instanceof CimSmgsCarlist) ? node.cimSmgsPlombs : [];
  }

  onTreeClick(node: PlombFlatTreeNode, event:MouseEvent) {
    // prevent node expanding/collapsing
    event.stopPropagation();
    this.treeService.selectedItem.next(node);
    this.selectionModel.select(node);
    // console.log('onTreeClick', node);
    // this.treeService.selectedItem.next(node);
    // this.selectionModel.select(node);
    // if(node.dataPlomb) {
    //   this.treeService.selectedItem.next(node);
    // }
    // if(this.treeControl.isExpanded(node))
    //   this.treeControl.collapse(node);
    // else this.treeControl.expand(node);
  }

  getParent(node: PlombFlatTreeNode) {
    const {treeControl} = this;
    const currentLevel = treeControl.getLevel(node);

    if (currentLevel < 1) {
      return null;
    }

    const index = treeControl.dataNodes.indexOf(node) - 1;

    for (let i = index; i >= 0; i--) {
      const currentNode = treeControl.dataNodes[i];

      if (treeControl.getLevel(currentNode) < currentLevel) {
        return currentNode;
      }
    }

    return null;
  }

  getNodeIcon(node: PlombFlatTreeNode) {
    if (!node.expandable)
      return ''

    return this.treeControl.isExpanded(node) ? 'expand_more' : 'chevron_right'
  }

  ngOnDestroy(): void {
    if (this.plombDataSubject)
      this.plombDataSubject.unsubscribe();
  }

  protected readonly Icons = Icons;
}
