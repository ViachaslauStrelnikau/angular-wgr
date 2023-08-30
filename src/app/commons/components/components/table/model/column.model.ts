/**
 * Table column
 */
import {PipeTransform} from "@angular/core";

export interface Column {
  name?: string,
  dataIndex: string,
  width: number,
  flex?:number,
  dateFormat?: string,
  dataType?: string,
  columnCls?:string,
  pipe?:PipeTransform
  hidden?:boolean
}
