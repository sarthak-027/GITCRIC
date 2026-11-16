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
        {/* Ambient Glows */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '30%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(57,211,83,0.2) 0%, transparent 70%)',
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
            background: 'radial-gradient(circle, rgba(218, 185, 110, 0.4) 0%, transparent 70%)',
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
                border: '2px solid #D8C28A',
              }}
            >
              <span style={{ fontSize: '50px', fontWeight: 900, color: '#D8C28A' }}>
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

        {/* Right Side: Exact White/Gold Plaque Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '340px',
            height: '530px',
            borderRadius: '24px',
            border: '6px solid #8e7743',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F5 45%, #F1EDE4 100%)',
            padding: '24px 20px',
            color: '#5A481E',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.85)',
            zIndex: 10,
          }}
        >
          {/* Top Info */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '56px', fontWeight: 900, lineHeight: 0.85, color: '#5A481E' }}>
                {ovr}
              </span>
              <span style={{ fontSize: '22px', fontWeight: 900, color: '#5A481E', marginTop: '4px' }}>
                {position}
              </span>
            </div>
            <img
              src={avatarUrl}
              alt={handle}
              style={{
                width: '130px',
                height: '130px',
                borderRadius: '65px',
                border: '3px solid #8e7743',
              }}
            />
          </div>

          {/* Name & Divider */}
          <div
            style={{
              marginTop: 'auto',
              marginBottom: '12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: '28px',
                fontWeight: 900,
                textTransform: 'uppercase',
                textAlign: 'center',
                letterSpacing: '1px',
                color: '#56441b',
              }}
            >
              {handle}
            </span>
            <div
              style={{
                width: '100%',
                height: '2px',
                backgroundColor: 'rgba(90, 72, 30, 0.25)',
                marginTop: '8px',
              }}
            />
          </div>

          {/* 6 Stats Grid */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '6px 12px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900, color: '#56441b' }}>
              <span>{profile?.stats.bat || 88} <span style={{ color: '#8e7743', fontSize: '14px' }}>BAT</span></span>
              <span>{profile?.stats.bwl || 82} <span style={{ color: '#8e7743', fontSize: '14px' }}>BWL</span></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900, color: '#56441b' }}>
              <span>{profile?.stats.fld || 85} <span style={{ color: '#8e7743', fontSize: '14px' }}>FLD</span></span>
              <span>{profile?.stats.fit || 90} <span style={{ color: '#8e7743', fontSize: '14px' }}>FIT</span></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900, color: '#56441b' }}>
              <span>{profile?.stats.spd || 89} <span style={{ color: '#8e7743', fontSize: '14px' }}>SPD</span></span>
              <span>{profile?.stats.exp || 94} <span style={{ color: '#8e7743', fontSize: '14px' }}>EXP</span></span>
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
