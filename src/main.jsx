import React from 'react';
import { createRoot } from 'react-dom/client';
import { I18nProvider } from './i18n.jsx';
import App from './App.jsx';
import './tokens.css';
import './styles.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('VINCENT exhibition error', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    const shell = {
      minHeight: '100svh',
      display: 'grid',
      placeItems: 'center',
      padding: '24px',
      background: '#0E1726',
      color: '#F6F1E3',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    };
    const panel = {
      width: 'min(680px, 100%)',
      padding: 'clamp(28px, 6vw, 56px)',
      border: '1px solid rgba(246, 241, 227, 0.16)',
      background: 'rgba(14, 23, 38, 0.78)',
    };
    const display = {
      margin: 0,
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontSize: 'clamp(40px, 8vw, 76px)',
      fontWeight: 500,
      lineHeight: 0.95,
      letterSpacing: '-0.03em',
    };
    const action = {
      minHeight: 44,
      padding: '0 20px',
      border: '1px solid #E8C168',
      borderRadius: 999,
      background: '#E8C168',
      color: '#0E1726',
      fontFamily: 'inherit',
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 1,
      cursor: 'pointer',
    };

    return (
      <main role="alert" style={shell}>
        <section style={panel}>
          <p style={{ margin: 0, color: '#E8C168', fontSize: 11, letterSpacing: '0.18em' }}>
            VINCENT · DIGITAL MONOGRAPH
          </p>
          <h1 style={display}>The exhibition was interrupted.</h1>
          <p style={{ maxWidth: '52ch', margin: '20px 0 28px', color: '#C7C0B2', lineHeight: 1.8 }}>
            The page met an unexpected error. Reload the exhibition to return to the
            galleries.
          </p>
          <button type="button" style={action} onClick={() => window.location.reload()}>
            Reload Exhibition
          </button>

          <div
            dir="rtl"
            lang="fa"
            style={{
              marginTop: 36,
              paddingTop: 28,
              borderTop: '1px solid rgba(246, 241, 227, 0.16)',
              fontFamily: "'Vazirmatn', system-ui, sans-serif",
              lineHeight: 1.95,
            }}
          >
            <p style={{ margin: 0, color: '#E8C168', fontSize: 11, letterSpacing: 0 }}>
              نمایشگاه با خطا متوقف شد.
            </p>
            <p style={{ maxWidth: '52ch', margin: '12px 0 24px', color: '#C7C0B2' }}>
              صفحه با خطایی پیش‌بینی‌نشده روبه‌رو شد. نمایشگاه را دوباره بارگذاری کنید تا
              به تالارها بازگردید.
            </p>
            <button type="button" style={action} onClick={() => window.location.reload()}>
              بارگذاری دوباره نمایشگاه
            </button>
          </div>
        </section>
      </main>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
