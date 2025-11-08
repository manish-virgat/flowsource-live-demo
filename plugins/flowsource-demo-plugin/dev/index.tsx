import { createDevApp } from '@backstage/dev-utils';
import { flowsourceDemoPluginPlugin, FlowsourceDemoPluginPage } from '../src/plugin';

createDevApp()
  .registerPlugin(flowsourceDemoPluginPlugin)
  .addPage({
    element: <FlowsourceDemoPluginPage />,
    title: 'Root Page',
    path: '/flowsource-demo-plugin',
  })
  .render();
