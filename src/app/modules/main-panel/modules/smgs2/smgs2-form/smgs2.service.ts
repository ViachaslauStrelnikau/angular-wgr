import {Injectable} from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import {BehaviorSubject, Observable} from "rxjs";
import {map} from "rxjs/operators";
import {CimSmgs} from "../../../../../model/docs/cimsmgs";
import {MessageService} from "../../../../../service/message/message.service";
import {SpinnerService} from "../../../../../service/spinner.service";
import {environment} from "../../../../../../environments/environment";
import {Utils} from "../../../../../utils/utils";
import {CimSmgsCarlist} from "../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsPerevoz} from "../../../../../model/docs/cimSmgsPerevoz";
import {NsiCarrier} from "../../../../../commons/components/components/nsi/model/nsi-carrier.model";
import {valuesSeparator} from "../../../../../utils/constants";
import {CimSmgsDocs} from "../../../../../model/docs/cimsmgs-docs";
import {CimSmgsKonlist} from "../../../../../model/docs/cimsgs-konlist.model";
import {CimSmgsGruz} from "../../../../../model/docs/cimsmgs-gruz.model";
import {CimSmgsDanGruz} from "../../../../../model/docs/cimsmgs-dangruz.model";
import {CimSmgsPlomb} from "../../../../../model/docs/cimsmgs-plomb.model";
import {Router} from "@angular/router";
import {MenuTreeService} from "../../../menu-tree/menu-tree.service";
import {Route} from "../../../../../model/docs/route.model";
import {openAuthDialog} from "../../../../../commons/components/components/dialogs/auth-dialog/auth-dialog.component";
import {MatDialog} from "@angular/material/dialog";


@Injectable({
  providedIn: 'root'
})
export class Smgs2Service {
  private readonly getSmgsUrl = '/Smgs_view1.do';
  private readonly saveSmgsUrl = '/Smgs_save.do';
  private readonly checkSmgsEcarriegeUrl = '/Smgs_checkSmgsEcarriege.do';
  currentDoc: BehaviorSubject<CimSmgs | undefined> = new BehaviorSubject<CimSmgs | undefined>(undefined);

  params = {"task": "edit", "smgs.hid": 51637, "smgs.packDoc.hid": 114640}

  // params = {"task": "edit", "smgs.hid": 42153, "smgs.packDoc.hid": "104607"}
  constructor(private http: HttpClient,
              protected  dialog:MatDialog,
              private messageService: MessageService,
              private spinner: SpinnerService,
              private router:Router,
              private menuService:MenuTreeService) {
  }

  /**
   * Создает новую СМГС2 накладную
   * @param route HID маршрута
   * @param isCont является ли перевозка контейнерной
   */
  createContVag(route:number, isCont:boolean){
    const smgs= new CimSmgs();
    smgs.initSmgs2(route, isCont);
    return smgs;
  }

  /**
   * Выполняет запрос на получение документа
   */
  getSmgs(): Observable<{ doc: CimSmgs }> {
    return this.http.post<{ doc: CimSmgs }>(environment.baseUrl + this.getSmgsUrl, {}, {params: this.params, withCredentials: true})
      .pipe(
        map(
          value => {
            // console.log(value)
            // id пачки документов
            value.doc.packDoc = {hid: +this.params["smgs.packDoc.hid"]}
            // маршрут
            value.doc.route = {hid: 3}
            //6. Погран переходы
            if (value.doc.cimSmgsDocses13) {
              // @ts-ignore
              value.doc.cimSmgsDocses13 = Object.keys(value.doc.cimSmgsDocses13).map(key => (value.doc.cimSmgsDocses13[key]));
            }

            //15. Вагон/контейнер/груз
            value.doc.cimSmgsCarLists = this.transformCtVgGr(value.doc.cimSmgsCarLists);

            //20. Погружено
            if (value.doc.g22)
              value.doc.g22 = value.doc.g22.toString();

            //22. Перевозчики
            if (value.doc.cimSmgsPerevoz) {
              // @ts-ignore
              value.doc.cimSmgsPerevoz = Object.keys(value.doc.cimSmgsPerevoz).map(key => (value.doc.cimSmgsPerevoz[key]));
              if (value.doc.cimSmgsPerevoz.length > 0)
                value.doc.perevozchik = value.doc.cimSmgsPerevoz[0].namPer
            }

            //23. Уплата пошлин
            if (value.doc.cimSmgsPlatels) {
              // @ts-ignore
              value.doc.cimSmgsPlatels = Object.keys(value.doc.cimSmgsPlatels).map(key => (value.doc.cimSmgsPlatels[key]));
            }

            this.currentDoc.next(value.doc);
            return value;
          }
        )
      );
  }

  /**
   * Проверяет на соответствие электронной перевозке
   * @param dataObj
   */
  checkSmgsEcarriege(dataObj: CimSmgs) {
    var formData = Utils.objectToFormData(dataObj, 'smgs', []);
    return this.http.post<string>(environment.baseUrl + this.checkSmgsEcarriegeUrl, formData, {withCredentials: true}).subscribe(
      {
        next: value => {
          // console.log(value);
          this.messageService.showOkMessage("!Отчет", [value.replace(/\n/g, "<br>").replace(/<b>/g, "<br><b>")]);
        },
        error: err => {
          this.messageService.showImportError("Oops! Server error");
          console.log('Error!!!', err)
        }
      }
    )
  }

  /**
   * Сохраняет СМГС
   * @param dataObj объект СМГС
   */
  saveSmgs(dataObj: any) {
    var formData = Utils.objectToFormData(dataObj, 'smgs', []);
    // console.log(formData);
    return this.http.post(environment.baseUrl + this.saveSmgsUrl, formData, {withCredentials: true})
  }

  /**
   * Сохраняет СМГС и выдает сообщение о результате
   * @param dataObj объект СМГС
   */
  saveAndDoNothing(dataObj: any) {
    this.spinner.showSpinner();
    this.saveSmgs(dataObj)
      .subscribe(
      {
        next: () => {
          this.spinner.hideSpinner();
          this.messageService.showSnackMessage("success");
        },
        error: err => {
          this.spinner.hideSpinner();
          this.processUnauthorizedIssue(err,()=>this.saveAndDoNothing(dataObj));
          // console.log('err',err)
          // this.messageService.showOkMessage('!Ошибка', [err.message]);
        }
      }
    )
  }

  processUnauthorizedIssue(errorResponse: HttpErrorResponse, unauthFn: () => void) {
    if (errorResponse?.url?.indexOf('Locale.do') !== -1) {
      console.log('Unauthorized');
      openAuthDialog(this.dialog, '').subscribe(
        {
          next:      value => {
            if (value === true)
              unauthFn();
          },
          error: errorResponse=>{
            console.log(errorResponse);
          }
        }
      )
      return true;
    }
    return false;
  }

  saveAndPreview(dataObj: any) {
    this.spinner.showSpinner();
    this.saveSmgs(dataObj).subscribe(
      {
        next: (value: any) => {
          this.spinner.hideSpinner();
          this.messageService.showSnackMessage("success");
          const docHid = value['hid']['smgs.hid'],
            routeHid = value['hid']['smgs.route.hid'],
            url = `/Pdf.do?status=17&smgs.hid=${docHid}&task=smgs2&search.type=12&doc.hid=7&route.hid=${routeHid}&isView=&templHid=&query=${docHid}&print.pageOpts=1&print.useBlanks=true&print.useZip=false`
          window.open(environment.baseUrl + url,
            '_blank', '');

        },
        error: err => {
          this.spinner.hideSpinner();
          console.log('err',err)
          this.messageService.showOkMessage('!Ошибка', [err.message]);
        }
      }
    )
  }

  exit(){
    let selectedNode = this.menuService.getSelectedNodeData();
    if(selectedNode){
      this.router.navigate(['/main', selectedNode.projectId, selectedNode.routeId, selectedNode.docName]);
    }
  }

  saveExit(dataObj: any) {
    this.spinner.showSpinner();
    this.saveSmgs(dataObj).subscribe(
      {
        next: () => {
          this.spinner.hideSpinner();
          this.messageService.showSnackMessage("success");
          this.exit();
        },
        error: err => {
          this.spinner.hideSpinner();
          console.log('err',err)
          this.messageService.showOkMessage('!Ошибка',[err.message]);
        }
      }
    )
  }

  /**
   * Транформируем объект полученный от сервера в СМГС
   * @param cimSmgsCarLists
   */
  transformCtVgGr(cimSmgsCarLists: CimSmgsCarlist[]): CimSmgsCarlist[] {
    // @ts-ignore
    cimSmgsCarLists = Object.keys(cimSmgsCarLists).map(key => (Object.assign(new CimSmgsCarlist(), cimSmgsCarLists[key])));
    // console.log('transformCtVgGr',cimSmgsCarLists);
    for (const carlist of cimSmgsCarLists) {

      if (carlist.cimSmgsKonLists)
        // @ts-ignore
        carlist.cimSmgsKonLists = Object.keys(carlist.cimSmgsKonLists).map(key => (Object.assign(new CimSmgsKonlist(), carlist.cimSmgsKonLists[key])));

      for (const konList of carlist.cimSmgsKonLists) {
        if (konList.cimSmgsGruzs)
          // @ts-ignore
          konList.cimSmgsGruzs = Object.keys(konList.cimSmgsGruzs).map(key => (Object.assign(new CimSmgsGruz(), konList.cimSmgsGruzs[key])));

        for (const gruz of konList.cimSmgsGruzs) {
          // @ts-ignore
          gruz.cimSmgsDanGruzs = Object.keys(gruz.cimSmgsDanGruzs).map(key => (Object.assign(new CimSmgsDanGruz(), gruz.cimSmgsDanGruzs[key])));
        }

        if (konList.cimSmgsPlombs)
          // @ts-ignore
          konList.cimSmgsPlombs = Object.keys(konList.cimSmgsPlombs).map(key => (Object.assign(new CimSmgsPlomb(), konList.cimSmgsPlombs[key])));

        if (konList.cimSmgsDocses9)
          // @ts-ignore
          konList.cimSmgsDocses9 = Object.keys(konList.cimSmgsDocses9).map(key => (Object.assign(new CimSmgsDocs(), konList.cimSmgsDocses9[key])));
      }

      if (carlist.cimSmgsGruzs)
        // @ts-ignore
        carlist.cimSmgsGruzs = Object.keys(carlist.cimSmgsGruzs).map(key => (Object.assign(new CimSmgsGruz(), carlist.cimSmgsGruzs[key])));
      for (const gruz of carlist.cimSmgsGruzs) {
        // @ts-ignore
        gruz.cimSmgsDanGruzs = Object.keys(gruz.cimSmgsDanGruzs).map(key => (Object.assign(new CimSmgsDanGruz(), gruz.cimSmgsDanGruzs[key])));
      }

      if (carlist.cimSmgsPlombs)
        // @ts-ignore
        carlist.cimSmgsPlombs = Object.keys(carlist.cimSmgsPlombs).map(key => (Object.assign(new CimSmgsPlomb(), carlist.cimSmgsPlombs[key])));

      if (carlist.cimSmgsDocses9)
        // @ts-ignore
        carlist.cimSmgsDocses9 = Object.keys(carlist.cimSmgsDocses9).map(key => (Object.assign(new CimSmgsDocs(), carlist.cimSmgsDocses9[key])));
    }
    return cimSmgsCarLists
  }

  /**
   * Проверяет является ли документ Контейнерной отправкой
   */
  isContOtpr(): boolean {
    let smgs = this.currentDoc.getValue();
    if (!smgs)
      return false;

    return !smgs.g25 || smgs.g25 === 2;
  }

  /**
   * Пересчитывает нетто/тара/брутто в документе
   * @param smgs
   */
  reCalculateTaraBruttoKont(smgs: CimSmgs): { g24T: number, g24B: number, g24N: number } {
    let g24T = 0, g24B = 0, g24N = 0;
    for (const cimSmgsCarList of smgs.cimSmgsCarLists) {
      for (const cimSmgsGruz of cimSmgsCarList.cimSmgsGruzs) {
        if (cimSmgsGruz.massa)
          g24N += cimSmgsGruz.massa;
        if (cimSmgsCarList.taraVag)
          g24T += cimSmgsCarList.taraVag;
      }
      if (this.isContOtpr()) {
        for (const cimSmgsKonList of cimSmgsCarList.cimSmgsKonLists) {
          for (const cimSmgsGruz of cimSmgsKonList.cimSmgsGruzs) {
            if (cimSmgsGruz.massa)
              g24N += cimSmgsGruz.massa;
          }
          if (cimSmgsKonList.taraKont)
            g24T += cimSmgsKonList.taraKont;
        }
      }
    }
    g24B = g24T + g24N;
    // console.log('reCalculateTaraBruttoKont',g24T, g24B, g24N);
    return {g24T, g24B, g24N};
  }

  /**
   * На основании граф 2,5,6 автоматически генерирует графц 22 Перевозчики
   * @param smgs
   */
  smgsPerevozAuto(smgs: CimSmgs) {
    let
      g1empty = Utils.isEmptyString(smgs.g162r) || Utils.isEmptyString(smgs.g163r) || Utils.isEmptyString(smgs.g171) || Utils.isEmptyString(smgs.g17),
      g4empty = Utils.isEmptyString(smgs.g101r) || Utils.isEmptyString(smgs.g12) || Utils.isEmptyString(smgs.g121) || Utils.isEmptyString(smgs.g102r),
      g6empty = false,
      errMsg = [],
      roads: string[] = [],
      perevozs: CimSmgsPerevoz[] = [],
      findCarrNo = function (carrriers: NsiCarrier[], codePer2find: string): NsiCarrier | null {
        for (var i = 0; i < carrriers.length; i++) {
          var carrNo = carrriers[i]['carrNo'];
          if (carrNo && carrNo.trim().toLowerCase().indexOf(codePer2find.trim().toLowerCase()) !== -1) {
            return carrriers[i];
          }
        }
        return null;
      },
      url = environment.baseUrl + '/Nsi_findCarrierByManagement_view.do';
    if (smgs.g163r)
      roads.push(smgs.g163r);
    if (smgs.g102r)
      roads.push(smgs.g102r);

    if (g1empty)
      errMsg.push('!Станция отправления не заполнена')

    if (g4empty)
      errMsg.push('!Станция назнаечния не заполнена');

    // проверка г.6
    if (smgs.cimSmgsDocses13.length === 0)
      g6empty = true;
    for (const doc of smgs.cimSmgsDocses13) {
      g6empty = Utils.isEmptyString(doc.text) || Utils.isEmptyString(doc.text2) || Utils.isEmptyString(doc.text3) || Utils.isEmptyString(doc.text4);
      if (!Utils.isEmptyString(doc.text3))
        // @ts-ignore
        roads.push(doc.text3)
    }
    if (g6empty)
      errMsg.push('!Графа 6 не заполнена');
    // если есть ошибки показываем сообщение об ошибках и выходим
    if (errMsg.length > 0) {
      this.messageService.showOkMessage('!Ошибка', errMsg);
      return;
    }

    this.spinner.showSpinner();
    // console.log(roads.join(valuesSeparator));
    let httpParams = new HttpParams()
      .append('query', roads.join(valuesSeparator));
    this.http.post<NsiCarrier[]>(url, httpParams, {withCredentials: true}).subscribe(
      {
        next: carriers => {
          this.spinner.hideSpinner();
          let lastUsed = false;
          // console.log(carriers);
          for (let i = 0; i < smgs.cimSmgsDocses13.length; i++) {
            // первый переврзчик, если нет пары
            var perehod: CimSmgsDocs | null = smgs.cimSmgsDocses13[i];
            if (i === 0 && smgs.g171 && smgs.g171.trim() !== perehod.text4) {
              let obj = smgs.g171.trim() !== '51' ? findCarrNo(carriers, smgs.g171) : null,
                perevoz: CimSmgsPerevoz = {
                  hid: undefined,
                  codePer: obj ? obj.carrNo : undefined,
                  namPer: obj ? obj.carrNameShort : undefined,
                  admStBeg: smgs.g171,
                  admStEnd: '',
                  codStBeg: smgs.g17,
                  codStEnd: '',
                  sort: perevozs.length,
                  stBeg: smgs.g162r,
                  stEnd: ''
                };
              perevozs.push(perevoz);
            }
            // первый переврзчик  если есть пара
            if (i === 0 && smgs.g171 && smgs.g171.trim() === perehod.text4) {
              let obj = smgs.g171.trim() !== '51' ? findCarrNo(carriers, smgs.g171) : null,
                perevoz: CimSmgsPerevoz = {
                  hid: undefined,
                  codePer: obj ? obj.carrNo : undefined,
                  namPer: obj ? obj.carrNameShort : undefined,
                  admStBeg: smgs.g171,
                  admStEnd: perehod.text4,
                  codStBeg: smgs.g17,
                  codStEnd: '',
                  sort: perevozs.length,
                  stBeg: smgs.g162r,
                  stEnd: perehod.text2
                };
              perevozs.push(perevoz);
            } else {
              // промежуточнные переходы
              if (i < smgs.cimSmgsDocses13.length - 1) {
                var perehod2 = smgs.cimSmgsDocses13[i + 1];
                if (i + 1 === smgs.cimSmgsDocses13.length - 1)
                  lastUsed = true;

                if (perehod.text4 && perehod2.text4 && perehod2.text4.trim() !== perehod.text4.trim()) {
                  perehod2 = perehod;
                  perehod = null;
                } else if (!lastUsed)
                  i++;

                let obj = perehod && perehod.text4 && perehod.text4.trim() !== '51' ? findCarrNo(carriers, perehod.text4) : null,
                  perevoz: CimSmgsPerevoz = {
                    hid: undefined,
                    codePer: perehod && obj ? obj['carrNo'] : undefined,
                    namPer: perehod && obj ? obj['carrNameShort'] : undefined,
                    admStBeg: perehod ? perehod.text4 : undefined,
                    admStEnd: perehod2.text4,
                    codStBeg: perehod ? perehod.text : undefined,
                    codStEnd: perehod2.text,
                    sort: perevozs.length,
                    stBeg: perehod ? perehod.text2 : undefined,
                    stEnd: perehod2.text2
                  };
                perevozs.push(perevoz);
              } else// последний перевозчик
              {
                var obj = perehod && perehod.text4 && perehod.text4.trim() !== '51' ? findCarrNo(carriers, perehod.text4) : null,
                  perevoz: CimSmgsPerevoz = {
                    hid: undefined,
                    codePer: lastUsed ? '' : perehod && obj ? obj['carrNo'] : undefined,
                    namPer: lastUsed ? '' : perehod && obj ? obj['carrNameShort'] : undefined,
                    admStBeg: lastUsed ? '' : perehod.text4,
                    admStEnd: smgs.g12,
                    codStBeg: lastUsed ? '' : perehod.text,
                    codStEnd: smgs.g121,
                    sort: perevozs.length,
                    stBeg: lastUsed ? '' : perehod.text2,
                    stEnd: smgs.g101r
                  };
                perevozs.push(perevoz);
              }
            }
          }
          smgs.cimSmgsPerevoz = perevozs;
        },
        error: err => {
          console.log(err);
          this.spinner.hideSpinner();
          this.messageService.showImportError(err);
        }
      }
    )
  }

}


