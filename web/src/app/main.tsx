import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GatewaysProvider } from '../shared/di';
import App from './App';
import { gateways } from './gateways';
import '../shared/ds/tokens.css';
import './kit.css';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Élément #root absent de index.html');

createRoot(root).render(
  <StrictMode>
    <GatewaysProvider gateways={gateways}>
      <App />
    </GatewaysProvider>
  </StrictMode>,
);
