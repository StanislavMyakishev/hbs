import '@ant-design/v5-patch-for-react-19';

import { ConfigProvider, theme } from 'antd';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { IntlProvider } from 'react-intl';

import App from './App';
import { defaultLocale, getInitialLocale } from './i18n/config';
import enMessages from './i18n/messages/en.json' with { type: 'json' };
import 'leaflet/dist/leaflet.css';
import './index.css';

const locale = getInitialLocale();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IntlProvider defaultLocale={defaultLocale} locale={locale} messages={enMessages}>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: '#0f0f0f',
            colorBgLayout: '#070707',
            colorText: '#f4f4f2',
            colorTextSecondary: 'rgba(244,244,242,0.62)',
            borderRadius: 10,
            fontFamily:
              'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          },
        }}
      >
        <App />
      </ConfigProvider>
    </IntlProvider>
  </StrictMode>,
);
