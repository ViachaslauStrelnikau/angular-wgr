import {Router} from "@angular/router";

export class Utils {
  /**
   * Конвертирует объект в FormData
   * @param obj объект
   * @param rootName приставка в FormData
   * @param ignoreList игнорируемые свойства
   */
  public static objectToFormData(obj: any, rootName: string, ignoreList: string[]): FormData {
    let formData = new FormData();

    function appendFormData(data: any, root: string) {
      if (!ignore(root)) {
        root = root || '';
        if (data instanceof File) {
          formData.append(root, data);
        } else if (Array.isArray(data)) {
          for (let i = 0; i < data.length; i++) {
            appendFormData(data[i], root + '[' + i + ']');
          }
        } else if (typeof data === 'object' && data) {
          for (let key in data) {
            if (data.hasOwnProperty(key)) {
              if (root === '') {
                appendFormData(data[key], key);
              } else {
                appendFormData(data[key], root + '.' + key);
              }
            }
          }
        } else {
          if (data !== null && typeof data !== 'undefined') {
            formData.append(root, data);
          }
        }
      }
    }

    function ignore(root: string) {
      return Array.isArray(ignoreList)
        && ignoreList.some(function (x) {
          return x === root;
        });
    }

    appendFormData(obj, rootName);

    return formData;
  }

  /**
   * Конвертирует объект в FormData без списка игнорирования и приставки
   * @param obj объект
   */
  public static objectToFormDataSimple(obj: any): FormData {
    return Utils.objectToFormData(obj, '', []);
  }

  /**
   * Проверяет является ли строка пустой
   * @param value значение
   */
  public static isEmptyString(value: string | undefined): boolean {
    return !value || value.trim().length === 0;
  }

  // public static redirectTo(uri:any[],router: Router){
  //   router.navigateByUrl('/', {skipLocationChange: true}).then(()=>
  //     router.navigate(uri));
  // }

  // public deepDeletePropery(obj: any, propery:string){
  //   function traverseObj(data: any) {
  //     if (Array.isArray(data)) {
  //         for (var i = 0; i < data.length; i++) {
  //           traverseObj(data[i]);
  //         }
  //       } else if (typeof data === 'object' && data) {
  //       for (var key in data) {
  //         if (data.hasOwnProperty(key)&&propery===propery) {
  //           delete data['key']
  //         }
  //       }
  //     }
  //   }
  //   traverseObj(obj);
  // }
}
