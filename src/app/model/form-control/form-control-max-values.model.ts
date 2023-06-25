export class FormControlMaxValuesModel {
  [propName: string]: number;

  constructor(data: Record<string, number>) {
    Object.assign(this, data);
  }

}
