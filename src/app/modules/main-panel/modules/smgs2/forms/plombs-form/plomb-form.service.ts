import {Injectable} from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {PlombFlatTreeNode, PlombsTreeComponent} from "./plombs-tree/plombs-tree.component";
import {SelectionModel} from "@angular/cdk/collections";
import {CimSmgsCarlist} from "../../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsKonlist} from "../../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsPlomb} from "../../../../../../model/docs/cimsmgs-plomb.model";

@Injectable({
  providedIn: 'root'
})
export class PlombFormService {

  carlists: CimSmgsCarlist[] = [];
  data: CimSmgsCarlist[] | CimSmgsKonlist[] = [];
  isCont = true;
  tree: PlombsTreeComponent | undefined

  plombDataSubject = new BehaviorSubject<CimSmgsCarlist[] | CimSmgsKonlist[]>([]);
  // selectedPlomb = new BehaviorSubject<CimSmgsPlomb>(new CimSmgsPlomb());
  selectedItem = new BehaviorSubject<PlombFlatTreeNode | undefined>(undefined);

  constructor() {
  }

  /**
   * Инициализирует объекты, которые могут содержать пломбы согласно виду отправки
   */
  initData() {
    if (this.isCont) {
      let conts: CimSmgsKonlist[] = [];
      for (let i = 0; i < this.carlists.length; i++) {
        for (let j = 0; j < this.carlists[i].cimSmgsKonLists.length; j++) {
          conts.push(this.carlists[i].cimSmgsKonLists[j]);
        }
      }
      this.data = conts;
    } else {
      this.data = this.carlists;

    }
    this.refreshTree();
  }


  /**
   * Добавляем пломбу к конетйнеру/вагону
   */
  addPlomb() {
    var selection = this.getSelection();
    if (selection.length > 0) {
      let selectedNode = selection[0],
        newPlomb = new CimSmgsPlomb(),
        parent=selectedNode.dataPlomb?this.tree?.getParent(selectedNode):selectedNode;
      if (parent) {
        if (parent.dataKont) {
          parent.dataKont.cimSmgsPlombs.splice(0, 0, newPlomb)
        }
        if (parent.dataCar) {
          parent.dataCar.cimSmgsPlombs.splice(0, 0, newPlomb)
        }
        this.refreshTree();
        if (this.tree) {
          let nodes = this.tree.treeControl.dataNodes.find(value => value.dataPlomb === newPlomb);
          this.selectItem(nodes);
          this.tree.treeControl.expand(parent);
        }
      }
    }
  }

  /**
   * Удаляет пломбу из конетйнера вагона
   */
  deletePlomb() {
    let selection: PlombFlatTreeNode[] = this.getSelection();
    for (let i = 0; i < selection.length; i++) {
      let node: PlombFlatTreeNode = selection[i],
        parent: PlombFlatTreeNode | null | undefined = this.tree?.getParent(node);
      if (parent) {
        let kontVag: CimSmgsCarlist | CimSmgsKonlist | undefined = parent.dataKont ? parent.dataKont : parent.dataCar;
        if (kontVag) {
          for (let plombIdx = 0; plombIdx < kontVag.cimSmgsPlombs.length; plombIdx++) {
            if (kontVag.cimSmgsPlombs[plombIdx] === selection[i].dataPlomb) {
              kontVag.cimSmgsPlombs.splice(plombIdx, 1);
              break;
            }
          }
        }
      }
    }
    this.refreshTree();
    this.tree?.selectionModel.clear();
  }

  /**
   * Отменяет выделение в дереве
   */
  clearSelection(){
    this.tree?.selectionModel.clear();
  }

  /**
   * Ообновляет дерево пломб
   */
  refreshTree() {
    this.plombDataSubject.next(this.data);
  }

  /**
   * Возвращает выбранные пломбы
   */
  getSelection(): PlombFlatTreeNode[] {
    if (this.tree) {
      return this.tree.selectionModel.selected;
    }
    return [];
  }

  /**
   * Выбирает узел дерева
   * @param node
   */
  selectItem( node:PlombFlatTreeNode|undefined){
    if (node&&this.tree) {
      this.tree.selectionModel = new SelectionModel<PlombFlatTreeNode>(false, [node]);
      this.selectedItem.next(node);
    }
  }
}
