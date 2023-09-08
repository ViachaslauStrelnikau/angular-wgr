import { Injectable } from '@angular/core';
import {DocsFlatTreeNode, G24TreeComponent} from "./g24-tree/g24-tree.component";
import {BehaviorSubject} from "rxjs";
import {SelectionModel} from "@angular/cdk/collections";
import {CimSmgsCarlist} from "../../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsKonlist} from "../../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsDocs} from "../../../../../../model/docs/cimsmgs-docs";

@Injectable({
  providedIn: 'root'
})
export class G24FormService {

  carlists: CimSmgsCarlist[] = [];
  data: CimSmgsCarlist[] | CimSmgsKonlist[] = [];
  isCont = true;
  tree: G24TreeComponent | undefined

  docsDataSubject = new BehaviorSubject<CimSmgsCarlist[] | CimSmgsKonlist[]>([]);
  // selectedDoc = new BehaviorSubject<CimsmgsDocs>(new CimsmgsDocs());
  selectedItem = new BehaviorSubject<DocsFlatTreeNode | undefined>(undefined);

  constructor() { }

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
   * Добавляем документ к конетйнеру/вагону
   */
  addDoc() {
    var selection = this.getSelection();
    if (selection.length > 0) {
      let selectedNode = selection[0],
        newDoc = new CimSmgsDocs(),
        parent=selectedNode.dataDocs?this.tree?.getParent(selectedNode):selectedNode;
      newDoc.fieldNum = '9';

      if (parent) {
        if (parent.dataKont) {
          newDoc.sort= parent.dataKont.cimSmgsDocses9.length;
          parent.dataKont.cimSmgsDocses9.splice(0, 0, newDoc)
        }
        if (parent.dataCar) {
          newDoc.sort= parent.dataCar.cimSmgsDocses9.length;
          parent.dataCar.cimSmgsDocses9.splice(0, 0, newDoc)
        }
        this.refreshTree();
        if (this.tree) {
          let nodes = this.tree.treeControl.dataNodes.find(value => value.dataDocs === newDoc);
          this.selectItem(nodes);
          this.tree.treeControl.expand(parent);
        }
      }
    }
  }
  /**
   * Удаляет документ из конетйнера вагона
   */
  deleteDoc() {
    let selection: DocsFlatTreeNode[] = this.getSelection();
    for (let i = 0; i < selection.length; i++) {
      let node: DocsFlatTreeNode = selection[i],
        parent: DocsFlatTreeNode | null | undefined = this.tree?.getParent(node);
      if (parent) {
        let kontVag: CimSmgsCarlist | CimSmgsKonlist | undefined = parent.dataKont ? parent.dataKont : parent.dataCar;
        if (kontVag) {
          for (let idx = 0; idx < kontVag.cimSmgsPlombs.length; idx++) {
            if (kontVag.cimSmgsDocses9[idx] === selection[i].dataDocs) {
              kontVag.cimSmgsDocses9.splice(idx, 1);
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
    // console.log('refresh',this.data)
    this.docsDataSubject.next(this.data);
  }

  /**
   * Возвращает выбранные документы
   */
  getSelection(): DocsFlatTreeNode[] {
    if (this.tree) {
      return this.tree.selectionModel.selected;
    }
    return [];

  }
  /**
   * Выбирает узел дерева
   * @param node
   */
  selectItem( node:DocsFlatTreeNode|undefined){
    if (node&&this.tree) {
      this.tree.selectionModel = new SelectionModel<DocsFlatTreeNode>(false, [node]);
      this.selectedItem.next(node);
    }
  }
}

