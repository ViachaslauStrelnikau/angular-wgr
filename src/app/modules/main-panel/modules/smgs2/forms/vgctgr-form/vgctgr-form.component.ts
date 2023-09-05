import {Component, Inject, OnInit} from '@angular/core';
import {VgctgrService} from "./vgctgr.service";
import {Smgs2Service} from "../../smgs2-form/smgs2.service";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {CimSmgsCarlist} from "../../../../../../model/docs/cimsmgs-carlist.model";
import {
  AbstractBaseComponent
} from "../../../../../../commons/components/components/abstract-base-component/abstract-base-component";

@Component({
  selector: 'app-vgctgr-form',
  templateUrl: './vgctgr-form.component.html',
  styleUrls: ['./vgctgr-form.component.css']
})
export class VgctgrFormComponent extends AbstractBaseComponent implements OnInit {

  override translatePrefix='vgctgr-form.'
  // carlists: CimsmgsCarlist[] = [];
  isCont = true;

  constructor(public vgctgrService: VgctgrService,
              private smgsService: Smgs2Service,
              private dialogRef: MatDialogRef<VgctgrFormComponent>,
              @Inject(MAT_DIALOG_DATA) public carlists: CimSmgsCarlist[]) {
    super();
  }

  ngOnInit(): void {
    this.carlists = this.smgsService.transformCtVgGr(this.carlists);
    this.isCont = this.smgsService.isContOtpr();
    this.vgctgrService.data = this.carlists;
    this.vgctgrService.refreshTree();
    this.vgctgrService.isCont = this.isCont;

    // this.vgctgrService.initData();

    // this.smgsService.getSmgs()
    //   .subscribe(
    //     (smgs) => {
    //       this.carlists = this.smgsService.transformCtVgGr(smgs.doc.cimSmgsCarLists);
    //       this.vgctgrService.carlists = this.carlists;
    //       this.vgctgrService.isCont = this.smgsService.currentDocIsCont();
    //
    //       this.vgctgrService.initData();
    //
    //
    //     }
    //   )
  }

  addVag() {
    this.vgctgrService.addVag();
  }

  addKont() {
    this.vgctgrService.addKont();
  }

  addGruz() {
    this.vgctgrService.addGruz();
  }

  addDanGruz() {
    this.vgctgrService.addDanGruz();
  }

  delete() {
    this.vgctgrService.delete();
  }

  save() {
    // console.log(this.vgctgrService.data);
    this.dialogRef.close(this.vgctgrService.data);
  }
}

export function openVgctgrFormDialog(dialog: MatDialog, data: CimSmgsCarlist[]) {
  let dialogRef = dialog.open(VgctgrFormComponent, {
    width: '1200px',
    height: '95%',
    disableClose: true,
    panelClass:'modal-panel',
    data: data
  });
  return dialogRef.afterClosed();
}
