// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import {Icons} from "../app/commons/icons";

export const environment = {
  production: false,

  baseUrl : 'http://localhost:8081/WGR',
  locales: ['ru','pl','de', 'en'],
  defaultLocale: 'ru',

  // панель инструментов SMGS2List
  smgsListTopPanel:[
    {text:'search',iconCls:Icons.SEARCH},
    {text:'preview',iconCls:Icons.PREVIEW},
    {text:'pdf',iconCls:Icons.PDF},
    {text:'create',iconCls:Icons.PLUS,menu:[
        {text:'create_vagon',iconCls:Icons.WAGON,handlerName:'createVag'},
        {text:'create_cont',iconCls:Icons.CONTAINER,handlerName:'createCont'}
      ]
    }
  ]
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
