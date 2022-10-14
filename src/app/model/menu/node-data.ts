export class NodeData{
  id:string
  projectId:number
  routeId:number
  docName:string
  docViewType:string

  constructor(id: string, projectId: number, routeId: number, docName: string, docViewType: string) {
    this.id = id;
    this.projectId = projectId;
    this.routeId = routeId;
    this.docName = docName;
    this.docViewType = docViewType;
  }
}
