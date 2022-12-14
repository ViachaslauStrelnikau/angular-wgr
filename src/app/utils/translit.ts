export const arrru = ['Кс', 'кс', 'Кю', 'кю', 'Я', 'я', 'Ю', 'ю', 'Ц', 'ц', 'Ч', 'ч', 'Ш', 'ш', 'Щ', 'щ', 'Ж', 'ж', 'А', 'а', 'Б', 'б', 'В', 'в', 'Г', 'г', 'Д', 'д', 'Е', 'е', 'Ё', 'ё', 'З', 'з', 'И', 'и', 'Й', 'й', 'К', 'к', 'Л', 'л', 'М', 'м', 'Н', 'н', 'О', 'о', 'П', 'п', 'Р', 'р', 'С', 'с', 'Т', 'т', 'У', 'у', 'Ф', 'ф', 'Х', 'х', 'K', 'k', 'и', 'и', 'ь', 'ь', 'ъ', 'ъ', 'Э', 'э']
export const arren = ['X', 'x', 'Q', 'q', 'Ya', 'ya', 'Yu', 'yu', 'С', 'c', 'Ch', 'ch', 'Sh', 'sh', 'Sh', 'sh', 'Zh', 'zh', 'A', 'a', 'B', 'b', 'V', 'v', 'G', 'g', 'D', 'd', 'E', 'e', 'E', 'e', 'Z', 'z', 'I', 'i', 'J', 'j', 'K', 'k', 'L', 'l', 'M', 'm', 'N', 'n', 'O', 'o', 'P', 'p', 'R', 'r', 'S', 's', 'T', 't', 'U', 'u', 'F', 'f', 'H', 'h', 'C', 'c', 'Y', 'y', '`', '`', '\'', '\'', 'E', 'e']
export const arrenExtra = ['Sch', 'sch']
export const arrru_enExtra = ['Ш', 'ш']
export const arrde = ['Ä', 'ä', 'Ö', 'ö', 'ẞ', 'ß', 'Ü', 'ü', 'W', 'w']
export const arrde_en = ['Ae', 'ae', 'Oe', 'oe', 'Ss', 'ss', 'Ue', 'ue', 'V', 'v']
export const arrpl = ['Ą', 'ą', 'Ć', 'ć', 'Ę', 'ę', 'Ł', 'ł', 'Ń', 'ń', 'Ó', 'ó', 'Ś', 'ś', 'Ź', 'ź', 'Ż', 'ż']
export const arrpl_en = ['A', 'a', 'C', 'c', 'E', 'e', 'L', 'l', 'N', 'n', 'O', 'o', 'S', 's', 'Z', 'z', 'Z', 'z']

export function translitString2ru(text: string): string {
  if (text) {
    text = translit(text, arrde, arrde_en);
    text = translit(text, arrpl, arrpl_en);
    text = translit(text, arrenExtra, arrru_enExtra);
    return translit(text, arren, arrru);
  }
  return text;
}

export function translit(text: string, arrayFrom: string[], arrayTo: string[]) {
  for (var i = 0; i < arrayFrom.length; i++) {
    var reg = new RegExp(arrayFrom[i], "g");
    text = text.replace(reg, arrayTo[i]);
  }
  return text;
}
