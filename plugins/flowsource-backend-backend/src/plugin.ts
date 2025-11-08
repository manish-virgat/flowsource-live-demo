// import {
//   coreServices,
//   createBackendPlugin,
// } from '@backstage/backend-plugin-api';
// import { createRouter } from './router';
// import { todoListServiceRef } from './services/TodoListService';

// /**
//  * flowsourceBackendPlugin backend plugin
//  *
//  * @public
//  */
// export const flowsourceBackendPlugin = createBackendPlugin({
//   pluginId: 'flowsource-backend',
//   register(env) {
//     env.registerInit({
//       deps: {
//         httpAuth: coreServices.httpAuth,
//         httpRouter: coreServices.httpRouter,
//         todoList: todoListServiceRef,
//       },
//       async init({ httpAuth, httpRouter, todoList }) {
//         httpRouter.use(
//           await createRouter({
//             httpAuth,
//             todoList,
//           }),
//         );
//       },
//     });
//   },
// });


import { coreServices, createBackendPlugin } from "@backstage/backend-plugin-api";
import { createRouter } from "./router";

/**
 * flowsourceBackendPlugin backend plugin
 * 
 * @public
 */

export const flowsourceBackendPlugin = createBackendPlugin({
  pluginId: 'flowsource-backend',
  register(env){
    env.registerInit({
      deps: {
        logger: coreServices.logger,
        httpRouter: coreServices.httpRouter,
        config: coreServices.rootConfig,
      },
      async init({logger, config, httpRouter}){
        httpRouter.use(
          await createRouter({
            logger,
            config,
          }),
        );
        httpRouter.addAuthPolicy({
          path: '/health',
          allow: 'unauthenticated',
        }),
        httpRouter.addAuthPolicy({
          path: '/hello-manish-virgat',
          allow: 'unauthenticated',
        }),
        httpRouter.addAuthPolicy({
          path: '/hello-world',
          allow: 'unauthenticated',
        })

      },
    });
  },
});