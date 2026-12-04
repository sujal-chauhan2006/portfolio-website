import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Sujal Chauhan | ML Engineer & Data Scientist',
  description:
    'Portfolio of Sujal Chauhan — aspiring Machine Learning Engineer and Data Science enthusiast building predictive models for real-world problems.',
  keywords: [
    'Sujal Chauhan',
    'Machine Learning Engineer',
    'Data Scientist',
    'Python Developer',
    'ML Portfolio',
    'XGBoost',
    'Scikit-Learn',
    'Streamlit',
  ],
  authors: [{ name: 'Sujal Chauhan' }],
  openGraph: {
    title: 'Sujal Chauhan | ML Engineer & Data Scientist',
    description:
      'Aspiring Machine Learning Engineer and Data Science enthusiast building predictive models for real-world problems.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/images/favicon_image.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Inject theme before paint to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var saved = localStorage.getItem('theme');
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (saved === 'dark' || (!saved && prefersDark)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

