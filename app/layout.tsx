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
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Orbitron:wght@700;800;900&family=Oswald:wght@500;600;700&family=Russo+One&family=Saira+Condensed:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="relative text-[#e6edf3] min-h-screen antialiased selection:bg-[#39d353]/30 selection:text-white"
        style={{
          background: 'linear-gradient(165deg, #070d24 0%, #07162c 48%, #04191e 100%)',
        }}
      >
        {/* Night-Match Cricket Stadium & Cyber Arena Background */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          {/* Top-Left Stadium Floodlight Beam (Cool Cyan-White) */}
          <div
            className="absolute -top-[25%] -left-[10%] w-[900px] h-[760px] rounded-full blur-[130px] opacity-85"
            style={{
              background:
                'radial-gradient(ellipse at 30% 25%, rgba(56,189,248,0.22) 0%, rgba(57,211,83,0.10) 42%, transparent 72%)',
            }}
          />

          {/* Top-Center Emerald Arena Spotlight */}
          <div
            className="absolute -top-[12%] left-1/2 -translate-x-1/2 w-[1050px] h-[620px] rounded-full blur-[140px] opacity-90"
            style={{
              background:
                'radial-gradient(circle, rgba(57,211,83,0.22) 0%, rgba(38,166,65,0.08) 45%, transparent 72%)',
            }}
          />

          {/* Right-Side Golden Trophy / Card Showcase Halo */}
          <div
            className="absolute top-[15%] right-[2%] w-[740px] h-[740px] rounded-full blur-[150px] opacity-85"
            style={{
              background:
                'radial-gradient(circle, rgba(250,204,21,0.17) 0%, rgba(56,189,248,0.12) 45%, transparent 72%)',
            }}
          />

          {/* Subtle Diagonal Floodlight Rays */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                'conic-gradient(from 155deg at 15% 0%, transparent 0deg, rgba(56,189,248,0.14) 18deg, transparent 36deg), conic-gradient(from 200deg at 85% 0%, transparent 0deg, rgba(250,204,21,0.12) 16deg, transparent 34deg)',
            }}
          />

          {/* Subtle Stadium Texture & Fine Grid */}
          <div className="absolute inset-0 stadium-arena-grid opacity-35" />
          <div className="absolute inset-0 noise-overlay opacity-35 mix-blend-overlay" />

          {/* Bottom Perspective Pitch Turf Grid + 22-Yard Crease Lines + GitHub Contribution Cells */}
          <div className="absolute bottom-0 left-0 right-0 h-52 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,rgba(0,0,0,0.92))]">
            {/* Perspective cyber pitch floor */}
            <div className="absolute inset-0 stadium-perspective-floor opacity-45" />
            {/* 22-yard Crease Lines */}
            <div className="absolute inset-x-0 bottom-8 h-px bg-[#39d353]/25" />
            <div className="absolute inset-x-[18%] bottom-16 h-px bg-[#38bdf8]/20" />
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-52 h-32 border-x border-[#39d353]/20 bg-[#39d353]/[0.04]" />
            <div className="flex flex-wrap gap-1.5 justify-center items-center opacity-35 transform scale-110 pt-8">
              {Array.from({ length: 420 }).map((_, i) => {
                const isGreen = i % 5 === 0 || i % 11 === 0 || i % 7 === 0;
                const isDeep = i % 3 === 0;
                return (
                  <div
                    key={i}
                    className={`w-3.5 h-3.5 rounded-[2px] transition-all duration-700 ${isGreen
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
