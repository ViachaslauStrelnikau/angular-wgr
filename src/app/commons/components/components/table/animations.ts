import {animate, keyframes, query, stagger, style, transition, trigger} from "@angular/animations";

export const drawRowTrigger =
  trigger('drawRow', [
    transition('*=>*', [
      query(':enter', [
        style({
          transform: 'translateX(-100%)',
          opacity: 0,
          offset: 0
        }),
        stagger(50,
          animate('300ms ease-out', keyframes([
            style({
              transform: 'translateX(15%)',
              opacity: 1,
              offset: 0.3
            }),
            style({
              transform: 'translateX(0%)',
              opacity: 1,
              offset: 1
            })
          ]))
        )
      ], {optional: true})
    ])
  ])
