import {Component, Inject, Input, OnInit} from '@angular/core';
import {PlombFormService} from "./plomb-form.service";
import {Smgs2Service} from "../../smgs2-form/smgs2.service";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {CimSmgsCarlist} from "../../../../../../model/docs/cimsmgs-carlist.model";
import {
  YesNoDialogComponent
} from "../../../../../../commons/components/components/dialogs/yesno-dialog/yes-no-dialog.component";
import {CimSmgsPlomb} from "../../../../../../model/docs/cimsmgs-plomb.model";

@Component({
  selector: 'app-plombs-form',
  templateUrl: './plombs-form.component.html',
  styleUrls: ['./plombs-form.component.css']
})
export class PlombsFormComponent implements OnInit {
  isCont = true;
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='plombs-form.'

  constructor(
    public plombService: PlombFormService,
    private smgsService: Smgs2Service,
    private dialogRef: MatDialogRef<PlombsFormComponent>,
    @Inject(MAT_DIALOG_DATA) public carlists: CimSmgsCarlist[],
    private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    this.carlists = this.smgsService.transformCtVgGr(this.carlists);
    this.isCont = this.smgsService.isContOtpr();
    this.plombService.carlists = this.carlists;
    this.plombService.isCont = this.isCont;

    this.plombService.initData();
    // this.smgsService.getSmgs()
    //   .subscribe(
    //     (smgs) => {
    //       this.carlists = this.smgsService.transformCtVgGr(smgs.doc.cimSmgsCarLists);
    //       this.plombService.carlists=this.carlists;
    //       this.plombService.isCont=this.isCont;
    //
    //       this.plombService.initData();
    //       // if (this.isCont) {
    //       //   let conts: CimsgsKonlist[] = [];
    //       //   for (let i = 0; i < this.carlists.length; i++) {
    //       //     conts.push(...this.carlists[i].cimSmgsKonLists)
    //       //   }
    //       //   this.plombService.plombDataSubject.next(conts);
    //       // }else {
    //       //   this.plombService.plombDataSubject.next(this.carlists);
    //       // }
    //
    //     }
    //   )
    // let json = '[{"hid":72263,"dattr":"2022-10-25","locked":null,"unLock":null,"trans":null,"un":null,"arch":null,"num":null,"nvag":null,"nhmNames":null,"nhmCodes":null,"rid":null,"plombs":null,"massSend":null,"massCalc":null,"price":null,"priceAdd":null,"priceAll":null,"notes":null,"g131":null,"g132":null,"g132r":null,"g133":null,"g134":null,"g135":null,"g136":null,"g136r":null,"g137":null,"g137r":null,"g138":null,"g139":null,"g139r":null,"g1310":null,"g1311":null,"g1311r":null,"g1312":null,"g1313":null,"g1314":null,"g1314r":null,"g1315":null,"g1316":null,"g1317":null,"g1317r":null,"massGross":null,"taraVagPr":null,"cimSmgsKonLists":[{"hid":58040,"dattr":null,"locked":null,"unLock":null,"trans":null,"un":null,"arch":null,"num":null,"nvag":null,"nhmNames":null,"nhmCodes":null,"rid":null,"plombs":null,"massSend":null,"massCalc":null,"price":null,"priceAdd":null,"priceAll":null,"utiN":"123","utiType":null,"docSend":null,"notes":null,"g141":null,"g142":null,"g142r":null,"g146":null,"g149":null,"g149r":null,"g1410":null,"cimSmgsGruzs":[{"hid":69452,"upak":null,"kypk":null,"len":null,"kgvn":"99212000","nzgr":"Вагоны железнодорожные, как транспортное средство перевозки грузов, 2-осные, порожние, пересылаемые в ремонт или из ремонта без повышения их таможенной стоимости","nzgrEu":"Wagony kolejowe jako środek transportu, dwuosiowe, próżne, z/do naprawy (bez zwiększenia wartości celnej)","ekgvn":"421034","enzgr":"Вагоны железнодорожные, перевозимые на своих осях, не поименованные в алфавите","massa":null,"places":null,"placest":null,"dattr":null,"locked":null,"unLock":null,"lang":null,"seq":null,"sort":0,"nzgrRid":null,"nzgrRidEu":null,"ohr":false,"upakForeign":null,"cimSmgsDanGruzs":{"0":{"hid":92,"carDName":"БОЕПРИПАСЫ ЗАЖИГАТЕЛЬНЫЕ, снаряженные или не снаряженные разрывным, вышибным или метательным зарядом","carDNameDe":"MUNITION, BRAND, mit oder ohne Zerleger, Ausstoß- oder Treibladung","codDanger":"1.2G","numOon":"0009","dangSign":null,"groupPack":null,"emergenC":null,"stampDName":"Взрывоопасно","dopInfo":null,"clazz":"1","dattr":null,"sort":0}}}],"cimSmgsDocses9":[{"hid":296579,"code":"6","text":"Спецификации","dattr":null,"locked":null,"unLock":null,"text2":"Spezifikation","fieldNum":"9","sort":0,"ncas":"04022","ndoc":"23","dat":"07.10.22","ncopy":23,"text3":null,"text4":null,"road_s_name_r":null}],"cimSmgsPlombs":[{"hid":142102,"kpl":12,"znak":"12","sort":0,"type":null}],"sort":0,"sizeMm":null,"sizeFoot":null,"kodSob":null,"otmKSob":null,"taraKont":null,"vid":null,"kat":null,"ownerKod":null,"specKon":null,"pogrKon":null,"vvoz":null,"pogruzka":null,"zajavNo":null,"count":null,"privat":null,"g25":null,"netto":null,"nettoSuf":null,"nettoPref":null,"tara":null,"taraPref":null,"taraSuf":null,"brutto":null,"bruttoPref":null,"bruttoSuf":null,"prim":null,"grpod":null,"konDuplicates":false}],"sort":0,"vedPorNom":null,"kodSob":null,"otmKSob":null,"grPod":null,"taraVag":null,"kolOs":null,"rod":null,"speed":null,"prim":null,"count":null,"cicternType":null,"scep":null,"refSecNo":null,"refSecKol":null,"vagOtm":null,"nameSob":null,"klientName":null,"klientCode":null,"carDuplicates":false,"klientName2":null},{"hid":72265,"dattr":"2022-10-25","locked":null,"unLock":null,"trans":null,"un":null,"arch":null,"num":null,"nvag":"22","nhmNames":null,"nhmCodes":null,"rid":null,"plombs":null,"massSend":null,"massCalc":null,"price":null,"priceAdd":null,"priceAll":null,"notes":null,"g131":null,"g132":null,"g132r":null,"g133":null,"g134":null,"g135":null,"g136":null,"g136r":null,"g137":null,"g137r":null,"g138":null,"g139":null,"g139r":null,"g1310":null,"g1311":null,"g1311r":null,"g1312":null,"g1313":null,"g1314":null,"g1314r":null,"g1315":null,"g1316":null,"g1317":null,"g1317r":null,"massGross":null,"taraVagPr":null,"cimSmgsKonLists":[{"hid":58041,"dattr":null,"locked":null,"unLock":null,"trans":null,"un":null,"arch":null,"num":null,"nvag":null,"nhmNames":null,"nhmCodes":null,"rid":null,"plombs":null,"massSend":null,"massCalc":null,"price":null,"priceAdd":null,"priceAll":null,"utiN":"123","utiType":"2","docSend":null,"notes":null,"g141":null,"g142":null,"g142r":null,"g146":null,"g149":null,"g149r":null,"g1410":null,"cimSmgsGruzs":[{"hid":69453,"upak":null,"kypk":null,"len":null,"kgvn":"3123123","nzgr":"Вина виноградные натуральные, включая крепленые, произведенные в Европейском Союзе (кроме игристых вин и вин с избыточным давлением, обусловленным диоксидом углерода в напитке, не менее 1 бар, но менее 3 бар при температуре 20С), сусло виноградное, брожение которого было предотвращено или приостановлено путем добавления спирта, в сосудах емкостью более 10 л","nzgrEu":null,"ekgvn":"014003","enzgr":"ЯЧМЕНЬ","massa":null,"places":null,"placest":null,"dattr":null,"locked":null,"unLock":null,"lang":null,"seq":null,"sort":0,"nzgrRid":null,"nzgrRidEu":null,"ohr":false,"upakForeign":null,"cimSmgsDanGruzs":{}}],"cimSmgsDocses9":[{"hid":296580,"code":"271","text":"Упаков. лист","dattr":null,"locked":null,"unLock":null,"text2":"Packungliste","fieldNum":"9","sort":1,"ncas":"04022","ndoc":"23","dat":"21.10.22","ncopy":23,"text3":null,"text4":null,"road_s_name_r":null}],"cimSmgsPlombs":[],"sort":0,"sizeMm":null,"sizeFoot":23,"kodSob":null,"otmKSob":null,"taraKont":2,"vid":null,"kat":null,"ownerKod":null,"specKon":null,"pogrKon":null,"vvoz":null,"pogruzka":null,"zajavNo":null,"count":null,"privat":null,"g25":null,"netto":null,"nettoSuf":null,"nettoPref":null,"tara":null,"taraPref":null,"taraSuf":null,"brutto":null,"bruttoPref":null,"bruttoSuf":null,"prim":null,"grpod":null,"konDuplicates":false}],"sort":1,"vedPorNom":null,"kodSob":null,"otmKSob":null,"grPod":null,"taraVag":null,"kolOs":null,"rod":null,"speed":null,"prim":null,"count":null,"cicternType":null,"scep":null,"refSecNo":null,"refSecKol":null,"vagOtm":null,"nameSob":null,"klientName":null,"klientCode":null,"carDuplicates":false,"klientName2":null}]'
    // this.carlists = Object.assign(new Array<CimsmgsCarlist>(),JSON.parse(json));
  }

  addPlomb() {
    this.plombService.addPlomb();
  }

  deletePlomb() {
    this.plombService.deletePlomb();
  }

  /**
   * Возвращаем вагоны с пломбами в основной документ
   */
  save() {
    const res: string[] = [];
    // проверяем есть ли в именах пломб разделительные знаки , и ;
    for (const carlist of this.carlists) {
      for (const konlist of carlist.cimSmgsKonLists) {
        for (const plomb of konlist.cimSmgsPlombs) {
          if (this.checkplomb(plomb)) {
            res.push(plomb.znak);
          }
        }
      }

      for (const plomb of carlist.cimSmgsPlombs) {
        if (this.checkplomb(plomb)) {
          res.push(plomb.znak);
        }
      }
    }
    // если среди пломб есть больше одной пломбы которую можно разделить предлагаем пользователю
    if (res.length > 0) {
      const sepDialog = this.dialog.open(YesNoDialogComponent, {
        width: '600px',
        data: {
          title: '!Внимание',
          text: '!Данные записи содержат разделители: , ;<br/>' +
            '!Разделить на отдельные записи:' + res.join(', ')
        }
      });
      sepDialog.afterClosed().subscribe((result: string) => {
        if (result && result.toLowerCase() === 'ok') {
          // разделяем пломбы
          this.separatePlombs();
        }
      })

    } else {
      this.dialogRef.close(this.plombService.carlists);
    }
  }


  private checkplomb(plomb: CimSmgsPlomb): boolean {
    return !!(plomb.znak && ((plomb.znak.split(',').length > 1) || plomb.znak.split(';').length > 1));
  }

  private findSeparator(plomb: CimSmgsPlomb) {
    if (plomb.znak.split(',').length > plomb.znak.split(';').length)
      return ','
    return ';'
  }

  /**
   * Разделяет пломбы с , или ; на отдельные пломбы
   * @private
   */
  private separatePlombs() {
    for (const carlist of this.carlists) {
      for (const konlist of carlist.cimSmgsKonLists) {
        const newPlombs = [];
        for (const plomb of konlist.cimSmgsPlombs) {
          if (this.checkplomb(plomb)) {
            const separator = this.findSeparator(plomb);
            const znakArray = plomb.znak.split(separator);
            newPlombs.push(...this.createPlombsFromStringArray(znakArray, plomb.kpl));

          } else {
            newPlombs.push(plomb);
          }
        }
        konlist.cimSmgsPlombs = newPlombs;
      }
      const newPlombs = [];
      for (const plomb of carlist.cimSmgsPlombs) {
        if (this.checkplomb(plomb)) {
          const separator = this.findSeparator(plomb);
          const znakArray = plomb.znak.split(separator);
          newPlombs.push(...this.createPlombsFromStringArray(znakArray, plomb.kpl));

        } else {
          newPlombs.push(plomb);
        }
      }
      carlist.cimSmgsPlombs = newPlombs;
    }
    this.plombService.refreshTree();
    this.plombService.clearSelection();
  }

  createPlombsFromStringArray(znakArray: string[], kpl: number): CimSmgsPlomb[] {
    const newPlombs: CimSmgsPlomb[] = [];
    for (const znak of znakArray) {
      const newPlomb = new CimSmgsPlomb();
      newPlomb.kpl = kpl;
      newPlomb.znak = znak;
      newPlombs.push(newPlomb);
    }

    return newPlombs;
  }
}

export function openPlombsForm(dialog: MatDialog, data: CimSmgsCarlist[]) {
  let dialogRef = dialog.open(PlombsFormComponent, {
    width: '800px',
    height: '80%',
    disableClose: true,
    panelClass:'modal-panel',
    data: data
  });
  return dialogRef.afterClosed()
}
