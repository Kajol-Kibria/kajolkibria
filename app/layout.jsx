import './globals.css';
import ClientWrapper from './ClientWrapper';

export const metadata = {
  title: 'Kibria | Computational Drug Discovery & Bioinformatics',
  description:
    'Portfolio of a Pharmacy student in Bangladesh pioneering CADD, AI in drug discovery, CRISPR gene editing, and Bioinformatics research.',
  keywords: ['drug discovery', 'CADD', 'bioinformatics', 'CRISPR', 'computational chemistry', 'pharmacy'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                let theme = localStorage.getItem('theme-mode');
                if (!theme) {
                  theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}