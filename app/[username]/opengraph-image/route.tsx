import { ImageResponse } from 'next/og';
import { fetchGitHubProfile } from '@/lib/github';

export const runtime = 'nodejs';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const profile = await fetchGitHubProfile(username);

  const ovr = profile?.stats.ovr || 88;
  const name = profile?.user.name || profile?.user.login || username;
  const handle = profile?.user.login || username;
  const avatarUrl = profile?.user.avatar_url || 'https://github.com/github.png';
  const tier = profile?.tier || 'Gold';
  const position = profile?.position || 'ALL';
  const topLang = profile?.topLanguage || 'TypeScript';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '48px 80px',
          backgroundColor: '#02001e',
          color: '#e6edf3',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Glow circles */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '30%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(57,211,83,0.25) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-20%',
            right: '10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(245, 208, 70, 0.45) 0%, transparent 70%)',
          }}
        />

        {/* Left Side: Branding and Info */}
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '600px', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <span style={{ fontSize: '32px' }}>🏏</span>
            <span style={{ fontSize: '36px', fontWeight: 900, letterSpacing: '2px', color: '#ffffff' }}>
              GIT<span style={{ color: '#39d353' }}>CRIC</span>
            </span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'rgba(57,211,83,0.15)',
              border: '1px solid rgba(57,211,83,0.4)',
              color: '#39d353',
              fontSize: '18px',
              fontWeight: 700,
              marginBottom: '20px',
              width: 'fit-content',
            }}
          >
            OFFICIAL TRADING CARD · 2026 EDITION
          </div>

          <h1
            style={{
              fontSize: '64px',
              fontWeight: 900,
              textTransform: 'uppercase',
              lineHeight: 1.1,
              marginBottom: '12px',
              color: '#ffffff',
            }}
          >
            {name}
          </h1>

          <p style={{ fontSize: '24px', color: '#9198a1', marginBottom: '24px' }}>
            @{handle} · {profile?.positionLabel || 'All-rounder'} · {topLang}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '10px',
                padding: '12px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: '2px solid #ffd700',
              }}
            >
              <span style={{ fontSize: '50px', fontWeight: 900, color: '#ffd700' }}>
                {ovr}
              </span>
              <span style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff' }}>
                {tier.toUpperCase()}
              </span>
            </div>
            <span style={{ fontSize: '20px', color: '#39d353', fontWeight: 700 }}>
              gitcric.com/{handle}
            </span>
          </div>
        </div>

        {/* Right Side: Exact Physical FUT Trading Plaque */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '340px',
            height: '520px',
            borderRadius: '24px',
            border: '4px solid #f6d860',
            background: 'linear-gradient(165deg, #f9df68 0%, #e8c442 45%, #c79e27 100%)',
            padding: '20px',
            color: '#1a1813',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.9)',
            zIndex: 10,
          }}
        >
          {/* Top Info */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '22px', fontWeight: 900, color: '#1a1813', letterSpacing: '1px' }}>
                {position}
              </span>
              <span style={{ fontSize: '56px', fontWeight: 900, lineHeight: 0.9, color: '#1a1813' }}>
                {ovr}
              </span>
            </div>
            <img
              src={avatarUrl}
              alt={handle}
              style={{
                width: '130px',
                height: '130px',
                borderRadius: '65px',
                border: '3px solid #1a1813',
              }}
            />
          </div>

          {/* Nameplate Shelf */}
          <div
            style={{
              marginTop: 'auto',
              marginBottom: '14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: '#ffe98a',
              padding: '8px 12px',
              borderRadius: '8px',
              borderBottom: '2px solid rgba(0,0,0,0.2)',
            }}
          >
            <span
              style={{
                fontSize: '26px',
                fontWeight: 900,
                textTransform: 'uppercase',
                textAlign: 'center',
                letterSpacing: '1px',
                color: '#1a1813',
              }}
            >
              {handle}
            </span>
          </div>

          {/* 6 Stats Grid */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '10px 14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900 }}>
              <span>{profile?.stats.bat || 88} BAT</span>
              <span>{profile?.stats.bwl || 82} BWL</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900 }}>
              <span>{profile?.stats.fld || 85} FLD</span>
              <span>{profile?.stats.fit || 90} FIT</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900 }}>
              <span>{profile?.stats.spd || 89} SPD</span>
              <span>{profile?.stats.exp || 94} EXP</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
