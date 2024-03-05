import {Component, Input, OnDestroy} from '@angular/core';
import {G24FormService} from "../g24-form.service";
import {FlatTreeControl} from "@angular/cdk/tree";
import {MatTreeFlatDataSource, MatTreeFlattener} from "@angular/material/tree";
import {SelectionModel} from "@angular/cdk/collections";
import {Subscription} from "rxjs";
import {CimSmgsKonlist} from "../../../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsCarlist} from "../../../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsDocs} from "../../../../../../../model/docs/cimsmgs-docs";
import {Icons} from "../../../../../../../commons/icons";

/**
 * Flattened tree node that has been created from a FileNode through the flattener. Flattened
 * nodes include level index and whether they can be expanded or not.
 */
export interface DocsFlatTreeNode {
  name: string | undefined;
  type: string;
  level: number;
  expandable: boolean;
  dataCar: CimSmgsCarlist | undefined
  dataKont: CimSmgsKonlist | undefined
  dataDocs: CimSmgsDocs | undefined
}

@Component({
  selector: 'app-g24-tree',
  templateUrl: './g24-tree.component.html',
  styleUrls: ['./g24-tree.component.css']
})
export class G24TreeComponent implements OnDestroy {
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g24form.'

  /** Map from nested node to flattened node. This helps us to keep the same object for selection */
  nestedNodeMap = new Map<CimSmgsCarlist | CimSmgsKonlist | CimSmgsDocs, DocsFlatTreeNode>();

  /** The TreeControl controls the expand/collapse state of tree nodes.  */
  treeControl: FlatTreeControl<DocsFlatTreeNode>;

  /** The TreeFlattener is used to generate the flat list of items from hierarchical data. */
  treeFlattener: MatTreeFlattener<CimSmgsCarlist | CimSmgsKonlist | CimSmgsDocs, DocsFlatTreeNode>;

  /** The MatTreeFlatDataSource connects the control and flattener to provide data. */
  dataSource: MatTreeFlatDataSource<CimSmgsCarlist | CimSmgsKonlist | CimSmgsDocs, DocsFlatTreeNode>;

  selectionModel = new SelectionModel<DocsFlatTreeNode>(false /* multiple */);

  docDataSubject: Subscription | undefined;

  constructor(public g24FormService: G24FormService) {
    // @ts-ignore
    this.treeFlattener = new MatTreeFlattener(this.transformer, this.getLevel, this.isExpandable, this.getChildren);
    this.treeControl = new FlatTreeControl<DocsFlatTreeNode>(this.getLevel, this.isExpandable);
    this.dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

    this.g24FormService.tree = this;

    this.docDataSubject = this.g24FormService.docsDataSubject.subscribe(value => {
        this.dataSource.data = value;
      }
    )
  }

  /** Transform the data to something the tree can read. */
  transformer(node: CimSmgsCarlist | CimSmgsKonlist | CimSmgsDocs, level: number): DocsFlatTreeNode {
    // console.log('node', node)

    /** Map from nested node to flattened node. This helps us to keep the same object for selection */
    if (!this.nestedNodeMap)
      this.nestedNodeMap = new Map<CimSmgsCarlist | CimSmgsKonlist | CimSmgsDocs, DocsFlatTreeNode>();

    const existingNode = this.nestedNodeMap.get(node);

    let
      nodeName = (node instanceof CimSmgsKonlist) ? node.utiN : (node instanceof CimSmgsCarlist ? node.nvag : ((node.text ? (node.text + ' ') : '') + (node.ndoc ? node.ndoc : ''))),
      expandable = (node instanceof CimSmgsKonlist || node instanceof CimSmgsCarlist) && node.cimSmgsDocses9.length > 0,
      type = ''
    type = node instanceof CimSmgsCarlist ? 'CimSmgsCarlist' : type;
    type = node instanceof CimSmgsKonlist ? 'CimSmgsKonlist' : type;
    type = node instanceof CimSmgsDocs ? 'CimSmgsDocs' : type;

    let flatNode =
      existingNode ? existingNode :
        {
          name: nodeName,
          type: type,
          level,
          expandable: expandable,
          dataCar: node instanceof CimSmgsCarlist ? (<CimSmgsCarlist>node) : undefined,
          dataKont: node instanceof CimSmgsKonlist ? (<CimSmgsKonlist>node) : undefined,
          dataDocs: node instanceof CimSmgsDocs ? (<CimSmgsDocs>node) : undefined
        };

    flatNode.name = nodeName;
    flatNode.expandable = expandable;

    // console.log('flatNode', flatNode)
    // this.flatNodeMap.set(flatNode, node);

    this.nestedNodeMap.set(node, flatNode);
    return flatNode;
  }

  ngOnInit(): void {
  }

  /** Get the level of the node */
  getLevel(node: DocsFlatTreeNode): number {
    return node.level;
  }

  /** Get whether the node is expanded or not. */
  isExpandable(node: DocsFlatTreeNode): boolean {
    return node.expandable;
  }

  /** Get whether the node has children or not. */
  hasChild(index: number, node: DocsFlatTreeNode): boolean {
    return node.expandable;
  }

  /** Get the children for the node. */
  getChildren(node: CimSmgsCarlist | CimSmgsKonlist | CimSmgsDocs): CimSmgsDocs[] {
    return (node instanceof CimSmgsKonlist || node instanceof CimSmgsCarlist) ? node.cimSmgsDocses9 : [];
  }

  onTreeClick(node: DocsFlatTreeNode,event:MouseEvent) {
    // prevent node expanding/collapsing
    event.stopPropagation();
    this.g24FormService.selectedItem.next(node);
    this.selectionModel.select(node);
    // console.log('onTreeClick', node);
    // this.treeService.selectedItem.next(node);
    // this.selectionModel.select(node);
    // if(node.dataDocs) {
    //   this.g24FormService.selectedDoc.next(node.dataDocs);
    // }
    // if(this.treeControl.isExpanded(node))
    //   this.treeControl.collapse(node);
    // else this.treeControl.expand(node);
  }

  getParent(node: DocsFlatTreeNode) {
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
    if (this.docDataSubject)
      this.docDataSubject.unsubscribe();
  }

  protected readonly Icons = Icons;

  getNodeIcon(node:DocsFlatTreeNode) {
    if (!node.expandable)
      return ''

    return this.treeControl.isExpanded(node) ? 'expand_more' : 'chevron_right'
  }
}
