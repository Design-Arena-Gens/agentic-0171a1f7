export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif', background: '#0b1020', color: '#e6e9ef', margin: 0 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px' }}>
          <header style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ width: 10, height: 10, background: '#7c3aed', borderRadius: 999 }} />
            <h1 style={{ fontSize: 18, margin: 0 }}>Agent</h1>
            <div style={{ marginLeft: 'auto', opacity: 0.7, fontSize: 12 }}>offline-friendly demo</div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
