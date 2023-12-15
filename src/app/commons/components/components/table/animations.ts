import {animate, style, transition, trigger} from "@angular/animations";

export const drawRowTrigger =
  trigger('drawRow', [
    transition(':enter', [
      style({opacity: 0, transform: 'translateX(-100%)'}),
      animate('250ms ease-out', style({opacity: 1, transform: 'translateX(0)'}))
    ])
  ])
