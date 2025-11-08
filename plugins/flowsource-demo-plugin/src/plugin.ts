import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const flowsourceDemoPluginPlugin = createPlugin({
  id: 'flowsource-demo-plugin',
  routes: {
    root: rootRouteRef,
  },
});

export const FlowsourceDemoPluginPage = flowsourceDemoPluginPlugin.provide(
  createRoutableExtension({
    name: 'FlowsourceDemoPluginPage',
    component: () =>
      import('./components/ExampleComponent').then(m => m.ExampleComponent),
    mountPoint: rootRouteRef,
  }),
);
