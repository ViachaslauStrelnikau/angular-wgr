export class Icons {
  public static readonly FOLDER = 'FOLDER'
  public static readonly FOLDER_OPENED = 'FOLDER_OPENED'
  public static readonly DETAILS = 'DETAILS'
  public static readonly DOWNLOAD = 'DOWNLOAD'
  public static readonly EXIT = 'exit'
  public static readonly EXPORT = 'EXPORT'
  public static readonly IMPORT = 'IMPORT'
  public static readonly PREVIEW = 'PREVIEW'
  public static readonly IMAGE_FILE = 'IMAGE_FILE'
  public static readonly PLUS = 'PLUS'
  public static readonly SEARCH = 'SEARCH'
  public static readonly SETTINGS = 'SETTINGS'
  public static readonly TEMPLATE = 'ADD'
  public static readonly UPLOAD = 'UPLOAD'
  public static readonly DOCUMENT = 'DOCUMENT'
  public static readonly PDF = 'PDF'
  public static readonly ADD = 'add'
  public static readonly DELETE = 'delete'
  public static readonly SAVE = 'save'
  public static readonly SAVE_PDF = 'SAVE_PDF'
  public static readonly SELECT = 'select'
  public static readonly ERASE = 'erase'
  public static readonly EXCEL = 'excel'
  public static readonly DESCRIPTION='description'

  public static readonly CimSmgsDanGruz = 'CimSmgsDanGruz'
  public static readonly CimSmgsGruz = 'CimSmgsGruz'
  public static readonly CimSmgsKonlist = 'CimSmgsKonlist'
  public static readonly CimSmgsCarlist = 'CimSmgsCarlist'

  public static readonly DANCARGO = 'CimSmgsDanGruz'
  public static readonly CARGO = 'CimSmgsGruz'
  public static readonly CONTAINER = 'CimSmgsKonlist'
  public static readonly WAGON = 'CimSmgsCarlist'

  public static hasIcon(name:string):boolean{
    if(!name)
      return false;

    return name.toUpperCase() in Icons
  }
}
