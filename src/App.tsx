// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { HomePage } from './Pages/Home.page';
import { theme } from './theme';

export default function App() {
  return <MantineProvider theme={theme}>
    <ModalsProvider><HomePage/></ModalsProvider>
  </MantineProvider>;
}