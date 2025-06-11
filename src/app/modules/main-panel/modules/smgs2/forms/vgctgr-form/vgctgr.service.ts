import {Injectable} from '@angular/core';
import {VgCtGrFlatTreeNode, VgctgrTreeComponent} from "./vgctgr-tree/vgctgr-tree.component";
import {BehaviorSubject} from "rxjs";
import {SelectionModel} from "@angular/cdk/collections";
import {MatDialog} from "@angular/material/dialog";
import { HttpClient } from "@angular/common/http";
import {CimSmgsCarlist} from "../../../../../../model/docs/cimsmgs-carlist.model";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {MessageService} from "../../../../../../service/message/message.service";
import {CimSmgsKonlist} from "../../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsGruz} from "../../../../../../model/docs/cimsmgs-gruz.model";
import {CimSmgsDanGruz} from "../../../../../../model/docs/cimsmgs-dangruz.model";
import {
  openFileUploadDialog
} from "../../../../../../commons/components/components/dialogs/file-upload-dialog/file-upload-dialog.component";
import {
  FileUploadData
} from "../../../../../../commons/components/components/dialogs/file-upload-dialog/file-upload-data.model";
import {MimeTypes} from "../../../../../../utils/mime-types";
import {Utils} from "../../../../../../utils/utils";
import {ContSmgs2} from "../../../../../../model/docs/dto/cont-smgs2.model";
import {environment} from "../../../../../../../environments/environment";
import {VagSmgs2} from "../../../../../../model/docs/dto/vag-smgs2.model";
import {CimSmgsPlomb} from "../../../../../../model/docs/cimsmgs-plomb.model";


@Injectable({
  providedIn: 'root'
})
export class VgctgrService {

  // carlists: CimsmgsCarlist[] = [];
  data: CimSmgsCarlist[] = [];
  isCont = true;
  tree: VgctgrTreeComponent | undefined
  dataSubject = new BehaviorSubject<CimSmgsCarlist[]>([]);
  selectedItem = new BehaviorSubject<VgCtGrFlatTreeNode | undefined>(undefined);

  constructor(
    private dialog: MatDialog,
    private http: HttpClient,
    private spinner: SpinnerService,
    private messageService: MessageService
  ) {
  }

  /**
   * Инициализирует объекты, которые могут содержать пломбы согласно виду отправки
   */
  initData() {
    // if (this.isCont) {
    //   let conts: CimsgsKonlist[] = [];
    //   for (let i = 0; i < this.carlists.length; i++) {
    //     for (let j = 0; j < this.carlists[i].cimSmgsKonLists.length; j++) {
    //       conts.push(this.carlists[i].cimSmgsKonLists[j]);
    //     }
    //   }
    //   this.data = conts;
    // } else {
    // this.data = this.carlists;
    // this.refreshTree();
  }

  addVag() {
    let newVag = new CimSmgsCarlist();
    newVag.sort=this.data.length;
    this.data = [...this.data, newVag];
    this.refreshTree();
    if (this.tree) {
      let nodes = this.tree.treeControl.dataNodes.find(value => value.dataCar === newVag);
      this.selectItem(nodes);
    }
  }

  addKont() {
    let selection = this.getSelection();
    if (selection.length > 0) {
      let selectedNode = selection[0],
        newKont = new CimSmgsKonlist(),
        parent = selectedNode.dataCar ? selectedNode : this.tree?.getParent(selectedNode);
      // // ищем вагон
      // while (parent) {
      //   if (parent.dataCar)
      //     break;
      //   parent = this.tree?.getParent(parent);
      // }
      // добавляем конетейнер
      if (parent && parent.dataCar && this.tree) {
        newKont.sort=parent.dataCar.cimSmgsKonLists.length;
        this.tree.treeControl.expand(parent);
        parent.dataCar.cimSmgsKonLists.push(newKont);
        this.refreshTree();
        let nodes = this.tree.treeControl.dataNodes.find(value => value.dataKont === newKont);
        this.selectItem(nodes);
      }
    }
  }

  addGruz() {
    var selection = this.getSelection();
    if (selection.length > 0) {
      let selectedNode = selection[0],
        newGruz = new CimSmgsGruz(),
        parent = selectedNode.dataCar || selectedNode.dataKont ? selectedNode : this.tree?.getParent(selectedNode);
      // ищем вагон
      while (parent) {
        if (parent.dataCar || parent.dataKont)
          break;
        parent = this.tree?.getParent(parent);
      }
      // добавляем конетейнер
      if (parent && (parent.dataCar || parent.dataKont) && this.tree) {
        this.tree.treeControl.expand(parent);

        if (parent.dataCar) {
          newGruz.sort=parent.dataCar.cimSmgsGruzs.length;
          parent.dataCar.cimSmgsGruzs = [...parent.dataCar.cimSmgsGruzs, newGruz];
        }
        else if (parent.dataKont) {
          newGruz.sort=parent.dataKont.cimSmgsGruzs.length;
          parent.dataKont.cimSmgsGruzs = [...parent.dataKont.cimSmgsGruzs, newGruz];
        }

        this.refreshTree();
        let nodes = this.tree.treeControl.dataNodes.find(value => value.dataGruz === newGruz);
        this.selectItem(nodes);
      }
    }
  }

  addDanGruz() {
    var selection = this.getSelection();
    if (selection.length > 0) {
      let selectedNode = selection[0],
        newDanGruz = new CimSmgsDanGruz(),
        parent = selectedNode.dataGruz ? selectedNode : this.tree?.getParent(selectedNode);
      // ищем груз
      while (parent) {
        if (parent.dataGruz)
          break;
        parent = this.tree?.getParent(parent);
      }
      // добавляем опасный груз
      if (parent && parent.dataGruz && this.tree) {
        this.tree.treeControl.expand(parent);
        newDanGruz.sort=parent.dataGruz.cimSmgsDanGruzs.length;
        parent.dataGruz.cimSmgsDanGruzs = [...parent.dataGruz.cimSmgsDanGruzs, newDanGruz];
        this.refreshTree();
        let nodes = this.tree.treeControl.dataNodes.find(value => value.dataDanGruz === newDanGruz);
        this.selectItem(nodes);
      }
    }
  }

  /**
   * Ообновляет дерево пломб
   */
  refreshTree() {
    this.dataSubject.next(this.data);
  }

  /**
   * Отменяет выделение в дереве
   */
  clearSelection() {
    this.tree?.selectionModel.clear();
  }

  /**
   * Удаляет контейнер/вагон/груз
   */
  delete() {
    let selection: VgCtGrFlatTreeNode[] = this.getSelection();
    for (let i = 0; i < selection.length; i++) {
      let node: VgCtGrFlatTreeNode = selection[i];

      // если выдеден вагон удаляем его
      if (node.dataCar) {
        for (let carIdx = 0; carIdx < this.data.length; carIdx++) {
          if (node.dataCar === this.data[carIdx]) {
            this.data.splice(carIdx, 1);
          }
        }
      } else {
        //  если не вагон, ищем родительский узел
        let parent: VgCtGrFlatTreeNode | null | undefined = this.tree?.getParent(node);
        if (parent) {
          // если выделенный узел конетйнер
          if (node.dataKont && parent.dataCar) {
            for (let idx = 0; idx < parent.dataCar?.cimSmgsKonLists.length; idx++) {
              if (parent.dataCar?.cimSmgsKonLists[idx] === node.dataKont) {
                parent.dataCar?.cimSmgsKonLists.splice(idx, 1);
                break;
              }
            }
          }
          // если выделенный узел груз и контейнерная отправка
          if (node.dataGruz && this.isCont && parent.dataKont) {
            for (let idx = 0; idx < parent.dataKont?.cimSmgsGruzs.length; idx++) {
              if (parent.dataKont?.cimSmgsGruzs[idx] === node.dataGruz) {
                parent.dataKont?.cimSmgsGruzs.splice(idx, 1);
                break;
              }
            }
          }
          // если выделенный узел груз и вагонная отправка
          if (node.dataGruz && !this.isCont && parent.dataCar) {
            for (let idx = 0; idx < parent.dataCar?.cimSmgsGruzs.length; idx++) {
              if (parent.dataCar?.cimSmgsGruzs[idx] === node.dataGruz) {
                parent.dataCar?.cimSmgsGruzs.splice(idx, 1);
                break;
              }
            }
          }

          // если выделенный узел опасный груз
          if (node.dataDanGruz && parent.dataGruz) {
            for (let idx = 0; idx < parent.dataGruz?.cimSmgsDanGruzs.length; idx++) {
              if (parent.dataGruz?.cimSmgsDanGruzs[idx] === node.dataDanGruz) {
                parent.dataGruz?.cimSmgsDanGruzs.splice(idx, 1);
                break;
              }
            }
          }
        }
      }
    }
    this.refreshTree();
    this.tree?.selectionModel.clear();
  }

  /**
   * Выбирает узел дерева
   * @param node
   */
  selectItem(node: VgCtGrFlatTreeNode | undefined) {
    if (node && this.tree) {
      this.tree.selectionModel = new SelectionModel<VgCtGrFlatTreeNode>(false, [node]);
      this.selectedItem.next(node);
    }
  }

  /**
   * Возвращает выбранные пломбы
   */
  getSelection(): VgCtGrFlatTreeNode[] {
    if (this.tree) {
      return this.tree.selectionModel.selected;
    }
    return [];
  }

  /**
   * Испорт конетйнеров/вагонов из XLS файла
   */
  onImportContsXls() {
    const url = '/Doc2Doc_uploadXLS.do',
      data = <FileUploadData>{
        title: '!Импорт Excel файла контейнеров',
        acceptedTypes: MimeTypes.excelMimeTypes,
        multiFile: false,
        templateUrl: '/Doc2Doc_downloadExcel.do?&groupBy=13&search.docType=CONTS_TEMPLATE_CS2.xlsx'
      };
    openFileUploadDialog(this.dialog, data).subscribe(
      (data: FileUploadData) => {
        if (data && data.selectedFiles?.length > 0) {

          // console.log('onImportContsXls', data.selectedFiles);
          let filename = data.selectedFiles[0].name,
            fileData = data.selectedFiles[0],
            name;
          if (this.isCont)
            name = 'uploadContsXLS';
          else
            name = 'uploadVagsXLS';

          const formData = Utils.objectToFormDataSimple({fileData, filename, name});
          this.spinner.showSpinner();
          //контейнерная отправка
          if (name === 'uploadContsXLS') {
            this.http.post<{
              rows: ContSmgs2[],
              total: number
            }>((environment.baseUrl + url), formData, {withCredentials: true}).subscribe(
              {
                next: value => {
                  // console.log(value);
                  this.importKontsVags(value.rows);
                  this.spinner.hideSpinner();
                },
                error: err => {
                  this.spinner.hideSpinner();
                  this.messageService.showImportError(err);
                }
              }
            )
          } else { //вагонааая отпарвка
            this.http.post<{
              rows: VagSmgs2[],
              total: number
            }>((environment.baseUrl + url), formData, {withCredentials: true}).subscribe(
              {
                next: value => {
                  this.importVags(value.rows);
                  this.spinner.hideSpinner();
                },
                error: err => {
                  this.spinner.hideSpinner();
                  this.messageService.showImportError(err);
                }
              }
            )
          }
        }
      }
    )
  }

  private importKontsVags(contVags: ContSmgs2[]) {
    const rootVag = this.data.length > 0 ? this.data[0] : undefined,
      rootCont = rootVag && rootVag.cimSmgsKonLists.length > 0 ? rootVag.cimSmgsKonLists[0] : undefined,
      rootGruzData = rootCont && rootCont.cimSmgsGruzs.length > 0 ? rootCont.cimSmgsGruzs[0] : undefined;
    this.data = [];

    for (const importedVag of contVags) {
      let newVag,
        newKont;
      // ищем вагон с такими же номерором
      for (const vag of this.data) {
        if (vag.nvag && vag.nvag.length > 0 && vag.nvag.toLowerCase() === importedVag.nvag?.toLowerCase()) {
          newVag = vag;
          break;
        }
      }
      //если вагона с таким номером не существует создаем
      if (!newVag) {
        newVag = this.createVagByDTO(importedVag, rootVag);
        this.data.push(newVag);
      }
      //  Ищем конетйнер с такимже номером
      for (const kont of newVag.cimSmgsKonLists) {
        if (kont.utiN && kont.utiN.length > 0 && kont.utiN.toLowerCase() === importedVag.utiN?.toLowerCase()) {
          newKont = kont;
          break;
        }
      }
      //если контейнер с таким номером не существует создаем
      if (!newKont) {
        newKont = this.createKontByDTO(importedVag, rootCont);
        newVag.cimSmgsKonLists.push(newKont);
      }
      // если есть пломбы заменяем ткеущие
      if (importedVag.znak.length > 0) {
        newKont.cimSmgsPlombs = [];
        for (const znak of importedVag.znak) {
          const plomb = new CimSmgsPlomb();
          plomb.kpl = importedVag.znakKol ? importedVag.znakKol : 1;
          plomb.znak = znak.trim();
          newKont.cimSmgsPlombs.push(plomb);
        }
      }
      //  добавляем груз
      const gruz = this.createGruzByDTO(importedVag, rootGruzData);
      newKont.cimSmgsGruzs.push(gruz);
    }
    this.refreshTree();
    this.clearSelection();
  }

  private importVags(vags: VagSmgs2[]) {
    const rootVag = this.data.length > 0 ? this.data[0] : undefined,
      rootGruzData = rootVag && rootVag.cimSmgsGruzs.length > 0 ? rootVag.cimSmgsGruzs[0] : undefined;

    this.data = [];
    for (const importedVag of vags) {
      let newVag;
      // ищем вагон с такими же номерором
      for (const vag of this.data) {
        if (vag.nvag && vag.nvag.length > 0 && vag.nvag.toLowerCase() === importedVag.nvag?.toLowerCase()) {
          newVag = vag;
          break;
        }
      }
      //если вагона с таким номером не существует создаем
      if (!newVag) {
        newVag = this.createVagByDTO(importedVag, rootVag);
        this.data.push(newVag);
      }
      // если есть пломбы заменяем ткеущие
      if (importedVag.znak.length > 0) {
        newVag.cimSmgsPlombs = [];
        for (const znak of importedVag.znak) {
          const plomb = new CimSmgsPlomb();
          plomb.kpl = importedVag.znakKol ? importedVag.znakKol : 1;
          plomb.znak = znak.trim();
          newVag.cimSmgsPlombs.push(plomb);
        }
      }
      //  добавляем груз
      const gruz = this.createGruzByDTO(importedVag, rootGruzData);
      newVag.cimSmgsGruzs.push(gruz);
    }
    this.refreshTree();
    this.clearSelection();
  }

  private createKontByDTO(importedVag: ContSmgs2, rootCont: CimSmgsKonlist | undefined): CimSmgsKonlist {
    const newKont = new CimSmgsKonlist();
    newKont.utiN = importedVag.utiN;
    newKont.sizeFoot = importedVag.sizeFoot ? importedVag.sizeFoot : rootCont?.sizeFoot;
    newKont.taraKont = importedVag.taraKont ? importedVag.taraKont : rootCont?.taraKont;
    newKont.utiType = importedVag.utiType ? importedVag.utiType : rootCont?.utiType;
    newKont.grpod = importedVag.grPodCont ? importedVag.grPodCont : rootCont?.grpod;
    return newKont;
  }

  private createGruzByDTO(importedVag: VagSmgs2 | ContSmgs2, rootGruzData: CimSmgsGruz | undefined): CimSmgsGruz {
    const gruz = new CimSmgsGruz();
    gruz.kgvn = rootGruzData?.kgvn;
    gruz.nzgr = rootGruzData?.nzgr;
    gruz.nzgrEu = rootGruzData?.nzgrEu;
    gruz.ekgvn = rootGruzData?.ekgvn;
    gruz.enzgr = rootGruzData?.enzgr;
    gruz.massa = importedVag.netto;
    gruz.upak = rootGruzData?.upak;
    gruz.places = importedVag.places;

    return gruz;
  }

  private createVagByDTO(importedVag: VagSmgs2 | ContSmgs2, rootVag: CimSmgsCarlist | undefined): CimSmgsCarlist {
    const newVag = new CimSmgsCarlist();
    newVag.nvag = importedVag.nvag ? importedVag.nvag : 'xxxxx';
    newVag.klientName = importedVag.klientName ? importedVag.klientName : rootVag?.klientName;
    newVag.vagOtm = rootVag?.vagOtm;
    newVag.grPod = importedVag.grPod ? importedVag.grPod : rootVag?.grPod;
    newVag.kolOs = importedVag.kolOs ? importedVag.kolOs : rootVag?.kolOs;
    newVag.taraVag = importedVag.taraVag ? importedVag.taraVag : rootVag?.taraVag;
    newVag.rod = rootVag?.rod;

    return newVag;
  }
}
