import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './AppRoutes';
import { PropertiesProvider } from './context/PropertiesContext';

export default function App() {
  return (
    <PropertiesProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PropertiesProvider>
  );
}
