import {animate, style, transition, trigger} from "@angular/animations";

export function fadeInOutAnimation() {
  return trigger('fadeInOut', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('500ms ease-out', style({ opacity: 1 }))
    ]),
    transition(':leave', [
      animate('500ms ease-out', style({ opacity: 0 }))
    ])
  ]);
}
