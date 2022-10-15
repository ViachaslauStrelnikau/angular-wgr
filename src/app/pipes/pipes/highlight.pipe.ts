import {Pipe, PipeTransform, SecurityContext} from '@angular/core';
import {DomSanitizer} from "@angular/platform-browser";

@Pipe({
  name: 'highlight',
})
export class HighlightPipe implements PipeTransform {

  constructor(private sanitizer: DomSanitizer) { }

  transform(text: string, search: string): string {
    // console.log(text)
    if (!search) {
      return text;
    }
    // let val=this.sanitizer.sanitize(SecurityContext.HTML, search);
    let vl=this.sanitizer.sanitize(SecurityContext.HTML, search);
    if(!vl)
      return text

    let val=search;
    if(val) {
      const regex = new RegExp(val, 'gi');
      const match = text.match(regex);

      if (!match) {
        return text;
      }

      // console.log(text.replace(regex, `<span class='highlight'>${match[0]}</span>`))
      return text.replace(regex, `<mark>${match[0]}</mark>`);
    }
    return text;
  }
}
