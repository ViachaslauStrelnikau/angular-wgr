import {Icons} from "../app/commons/icons";

export const environment = {
  production: true,

  baseUrl: '/wgr2',
  locales: ['ru', 'pl', 'de', 'en'],
  defaultLocale: 'ru',

  // панель инструментов SMGS2List
  smgsListTopPanel: [
    {text: 'search', iconCls: Icons.SEARCH},
    {text: 'preview', iconCls: Icons.PREVIEW},
    {text: 'pdf', iconCls: Icons.PDF},
    {
      text: 'create', iconCls: Icons.PLUS, menu: [
        {text: 'create_vagon', iconCls: Icons.WAGON, handlerName: 'createVag'},
        {text: 'create_cont', iconCls: Icons.CONTAINER, handlerName: 'createCont'}
      ]
    }
  ]
};
