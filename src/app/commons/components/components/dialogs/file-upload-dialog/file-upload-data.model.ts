export class FileUploadData {
  title:string= ''
  acceptedTypes: string[]=['*']
  multiFile: boolean=false
  templateUrl:string|undefined
  object:any
  selectedFiles: File[] = []
}
