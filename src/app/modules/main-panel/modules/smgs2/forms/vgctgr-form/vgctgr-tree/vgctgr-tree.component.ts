import {Component, OnDestroy, OnInit} from '@angular/core';
import {SelectionModel} from "@angular/cdk/collections";
import {FlatTreeControl} from "@angular/cdk/tree";
import {MatTreeFlatDataSource, MatTreeFlattener} from "@angular/material/tree";
import {VgctgrService} from "../vgctgr.service";
import {Subscription} from "rxjs";
import {CimSmgsCarlist} from "../../../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsKonlist} from "../../../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsGruz} from "../../../../../../../model/docs/cimsmgs-gruz.model";
import {CimSmgsDanGruz} from "../../../../../../../model/docs/cimsmgs-dangruz.model";
import {CimSmgsDocs} from "../../../../../../../model/docs/cimsmgs-docs";
import {
  AbstractBaseComponent
} from "../../../../../../../commons/components/components/abstract-base-component/abstract-base-component";
import {FlatNode} from "../../../../../../../model/menu/flat-node";

/**
 * Flattened tree node that has been created from a FileNode through the flattener. Flattened
 * nodes include level index and whether they can be expanded or not.
 */
export interface VgCtGrFlatTreeNode {
  name: string | undefined
  type: string
  level: number
  expandable: boolean
  select?: boolean
  dataCar: CimSmgsCarlist | undefined
  dataKont: CimSmgsKonlist | undefined
  dataGruz: CimSmgsGruz | undefined
  dataDanGruz: CimSmgsDanGruz | undefined
}

@Component({
  selector: 'app-vgctgr-tree',
  templateUrl: './vgctgr-tree.component.html',
  styleUrls: ['./vgctgr-tree.component.css']
})
export class VgctgrTreeComponent extends AbstractBaseComponent implements OnDestroy, OnInit {

  /** Map from nested node to flattened node. This helps us to keep the same object for selection */
  nestedNodeMap = new Map<VgCtGrModels, VgCtGrFlatTreeNode>();

  /** The TreeControl controls the expand/collapse state of tree nodes.  */
  treeControl: FlatTreeControl<VgCtGrFlatTreeNode>;

  /** The TreeFlattener is used to generate the flat list of items from hierarchical data. */
  treeFlattener: MatTreeFlattener<VgCtGrModels, VgCtGrFlatTreeNode>;

  /** The MatTreeFlatDataSource connects the control and flattener to provide data. */
  dataSource: MatTreeFlatDataSource<VgCtGrModels, VgCtGrFlatTreeNode>;

  selectionModel = new SelectionModel<VgCtGrFlatTreeNode>(false /* multiple */);

  dataSubject: Subscription | undefined;
  selectItemSubject: Subscription | undefined;
  expandTreeSubject:Subscription|undefined;

  constructor(public treeService: VgctgrService) {

    super();
    this.treeFlattener = new MatTreeFlattener(this.transformer, this.getLevel, this.isExpandable, this.getChildren);
    this.treeControl = new FlatTreeControl<VgCtGrFlatTreeNode>(this.getLevel, this.isExpandable);
    this.dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

    this.treeService.tree = this;

    this.dataSubject = this.treeService.dataSubject.subscribe(value => {
        this.dataSource.data = value;
      }
    )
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

  /** Transform the data to something the tree can read. */
  transformer(node: VgCtGrModels, level: number): VgCtGrFlatTreeNode {

    let nodeName = '',
      isExpandable = false;

    // Определяем имя узла дерева и  может ли он быть раскрыт
    if (node instanceof CimSmgsKonlist) {
      if (node.utiN)
        nodeName = node.utiN;
      isExpandable = node.cimSmgsGruzs.length > 0;
    }

    if (node instanceof CimSmgsCarlist) {
      if (node.nvag)
        nodeName = node.nvag;
      isExpandable = (node.cimSmgsKonLists.length > 0 || node.cimSmgsGruzs.length > 0);
    }

    if (node instanceof CimSmgsGruz) {
      if (node.kgvn)
        nodeName = node.kgvn;
      isExpandable = node.cimSmgsDanGruzs.length > 0;
    }

    if (node instanceof CimSmgsDanGruz && node.numOon) {
      nodeName = node.numOon;
    }

    // console.log('transformer node', node, isExpandable);

    /** Map from nested node to flattened node. This helps us to keep the same object for selection */
    if (!this.nestedNodeMap)
      this.nestedNodeMap = new Map<VgCtGrModels, VgCtGrFlatTreeNode>();

    const existingNode = this.nestedNodeMap.get(node);
    let type = ''
    type = node instanceof CimSmgsCarlist ? 'CimSmgsCarlist' : type;
    type = node instanceof CimSmgsKonlist ? 'CimSmgsKonlist' : type;
    type = node instanceof CimSmgsGruz ? 'CimSmgsGruz' : type;
    type = node instanceof CimSmgsDanGruz ? 'CimSmgsDanGruz' : type;

    // create node
    let
      flatNode =
        existingNode ? existingNode :
          {
            name: nodeName,
            type: type,
            level,
            expandable: isExpandable,
            dataCar: node instanceof CimSmgsCarlist ? (<CimSmgsCarlist>node) : undefined,
            dataKont: node instanceof CimSmgsKonlist ? (<CimSmgsKonlist>node) : undefined,
            dataGruz: node instanceof CimSmgsGruz ? (<CimSmgsGruz>node) : undefined,
            dataDanGruz: node instanceof CimSmgsDanGruz ? (<CimSmgsDanGruz>node) : undefined
          };

    flatNode.name = nodeName;
    flatNode.expandable = isExpandable;

    // если объект данных содерджит значение
    if (node.select) {
      flatNode.select = true;
    }

    // this.flatNodeMap.set(flatNode, node);

    this.nestedNodeMap.set(node, flatNode);
    // console.log('transformer',flatNode);
    return flatNode;
  }

  /** Get the level of the node */
  getLevel(node: VgCtGrFlatTreeNode): number {
    return node.level;
  }

  /** Get whether the node is expanded or not. */
  isExpandable(node: VgCtGrFlatTreeNode): boolean {
    // console.log('isExpandable',node)
    return node.expandable;
  }

  /** Get whether the node has children or not. */
  hasChild(index: number, node: VgCtGrFlatTreeNode): boolean {
    return node.expandable;
  }

  /** Get the children for the node. */
  getChildren(node: VgCtGrModels): VgCtGrModels[] {
    if (node instanceof CimSmgsCarlist)
      if (node.cimSmgsKonLists.length > 0)
        return node.cimSmgsKonLists;
      else
        return node.cimSmgsGruzs;

    if (node instanceof CimSmgsKonlist)
      return node.cimSmgsGruzs;

    if (node instanceof CimSmgsGruz)
      return node.cimSmgsDanGruzs;

    return [];
  }

  onTreeClick(node: VgCtGrFlatTreeNode,event:MouseEvent) {
    // prevent node expanding/collapsing
    event.stopPropagation();

    this.treeService.selectedItem.next(node);
    this.selectionModel.select(node);
    // if(node.dataPlomb) {
    //   this.treeService.selectedPlomb.next(node.dataPlomb);
    // }
    //
    // if (this.treeControl.isExpanded(node))
    //   this.treeControl.collapse(node);
    // else this.treeControl.expand(node);
  }

  getNodeIcon(node: VgCtGrFlatTreeNode) {
    if (!node.expandable)
      return ''

    return this.treeControl.isExpanded(node) ? 'expand_more' : 'chevron_right'
  }

  getParent(node: VgCtGrFlatTreeNode) {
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

  ngOnDestroy(): void {
    if (this.dataSubject)
      this.dataSubject.unsubscribe();
    if (this.selectItemSubject)
      this.selectItemSubject.unsubscribe();

    if(this.expandTreeSubject)
      this.expandTreeSubject.unsubscribe();
  }
}

export type VgCtGrModels = CimSmgsCarlist | CimSmgsKonlist | CimSmgsGruz | CimSmgsDanGruz;
