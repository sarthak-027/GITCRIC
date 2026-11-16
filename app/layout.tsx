import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GitCric — Cricket-Themed GitHub Profile Card Generator',
  description:
    'Turn your GitHub stats, commits, stars, and contributions into an ICC-style cricket player card rated out of 99.',
  keywords: ['github', 'cricket', 'profile card', 'developer rating', 'icc t20', 'gitfut'],
  authors: [{ name: 'GitCric Team' }],
  metadataBase: new URL('https://gitcric.com'),
  openGraph: {
    title: 'GitCric — Cricket-Themed GitHub Profile Card Generator',
    description: 'Get picked! Turn your GitHub stats into an authentic cricket trading card rated out of 99.',
    url: 'https://gitcric.com',
    siteName: 'GitCric',
    images: [
      {
        url: '/cards/legend.svg',
        width: 1200,
        height: 630,
        alt: 'GitCric Cricket Profile Cards',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GitCric — Cricket-Themed GitHub Profile Card Generator',
    description: 'Get picked! Turn your GitHub stats into an authentic cricket trading card rated out of 99.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'GitCric',
        url: 'https://gitcric.com',
        description: 'Cricket-Themed GitHub Profile Rating App',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://gitcric.com/{search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebApplication',
        name: 'GitCric',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Oswald:wght@500;600;700&family=Saira+Condensed:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative bg-[#02001e] text-[#e6edf3] min-h-screen antialiased selection:bg-[#39d353]/30 selection:text-white">
        {/* Background glow layers */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          {/* Top center green glow */}
          <div
            className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full blur-[140px] opacity-70"
            style={{ background: 'radial-gradient(circle, rgba(57,211,83,0.18) 0%, rgba(57,211,83,0) 70%)' }}
          />

          {/* Left subtle green glow */}
          <div
            className="absolute top-[25%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[160px] opacity-50"
            style={{ background: 'radial-gradient(circle, rgba(38,166,65,0.14) 0%, transparent 70%)' }}
          />

          {/* Right subtle gold glow */}
          <div
            className="absolute top-[20%] -right-[10%] w-[650px] h-[650px] rounded-full blur-[170px] opacity-45"
            style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)' }}
          />

          {/* Noise texture */}
          <div className="absolute inset-0 noise-overlay opacity-40 mix-blend-overlay" />

          {/* Bottom Contribution Grid Simulation with Mask */}
          <div className="absolute bottom-0 left-0 right-0 h-44 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,rgba(0,0,0,0.85))]">
            <div className="flex flex-wrap gap-1.5 justify-center items-center opacity-30 transform scale-110">
              {Array.from({ length: 420 }).map((_, i) => {
                const isGreen = i % 5 === 0 || i % 11 === 0 || i % 7 === 0;
                const isDeep = i % 3 === 0;
                return (
                  <div
                    key={i}
                    className={`w-3.5 h-3.5 rounded-[2px] transition-all duration-700 ${
                      isGreen
                        ? isDeep
                          ? 'bg-[#39d353] shadow-[0_0_8px_rgba(57,211,83,0.5)] animate-grid-cell'
                          : 'bg-[#26a641]'
                        : i % 2 === 0
                        ? 'bg-[#161b22]'
                        : 'bg-[#0e1217]'
                    }`}
                    style={{
                      animationDelay: `${(i % 17) * 0.2}s`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Main interactive application content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
