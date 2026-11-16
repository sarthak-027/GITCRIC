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

  const tierColors: Record<string, { frame: string; glow: string; textGold: string }> = {
    Legend: { frame: '#ffd700', glow: 'rgba(255, 215, 0, 0.5)', textGold: '#ffd700' },
    Gold: { frame: '#f5d076', glow: 'rgba(245, 208, 118, 0.45)', textGold: '#f5d076' },
    Silver: { frame: '#e2e8f0', glow: 'rgba(200, 215, 230, 0.45)', textGold: '#f1f5f9' },
    Bronze: { frame: '#c8956c', glow: 'rgba(200, 149, 108, 0.4)', textGold: '#f0bfa0' },
  };

  const selectedTier = tierColors[tier] || tierColors.Gold;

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
            background: `radial-gradient(circle, ${selectedTier.glow} 0%, transparent 70%)`,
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
                border: `2px solid ${selectedTier.frame}`,
              }}
            >
              <span style={{ fontSize: '50px', fontWeight: 900, color: selectedTier.frame }}>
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

        {/* Right Side: Simulated Shield Trading Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '340px',
            height: '500px',
            borderRadius: '24px',
            border: `4px solid ${selectedTier.frame}`,
            background: 'linear-gradient(180deg, #18140a 0%, #0d0a04 50%, #050401 100%)',
            padding: '24px',
            color: '#ffffff',
            position: 'relative',
            boxShadow: `0 20px 60px rgba(0,0,0,0.9), 0 0 40px ${selectedTier.glow}`,
            zIndex: 10,
          }}
        >
          {/* Top Info */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '64px', fontWeight: 900, lineHeight: 0.85, color: '#ffffff' }}>
                {ovr}
              </span>
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: 900,
                  marginTop: '8px',
                  padding: '4px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(57,211,83,0.2)',
                  border: '1px solid #39d353',
                  color: '#39d353',
                }}
              >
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
                border: `3px solid ${selectedTier.frame}`,
              }}
            />
          </div>

          {/* Nameplate */}
          <div
            style={{
              marginTop: 'auto',
              marginBottom: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'rgba(255,255,255,0.06)',
              padding: '10px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <span
              style={{
                fontSize: '24px',
                fontWeight: 900,
                textTransform: 'uppercase',
                textAlign: 'center',
                letterSpacing: '1px',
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
              backgroundColor: 'rgba(0,0,0,0.4)',
              padding: '12px',
              borderRadius: '12px',
              border: `1px solid ${selectedTier.frame}44`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '16px', fontWeight: 900 }}>
              <span>{profile?.stats.bat || 88} <span style={{ color: '#9198a1', fontSize: '13px' }}>BAT</span></span>
              <span>{profile?.stats.bwl || 82} <span style={{ color: '#9198a1', fontSize: '13px' }}>BWL</span></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '16px', fontWeight: 900 }}>
              <span>{profile?.stats.fld || 85} <span style={{ color: '#9198a1', fontSize: '13px' }}>FLD</span></span>
              <span>{profile?.stats.fit || 90} <span style={{ color: '#9198a1', fontSize: '13px' }}>FIT</span></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '16px', fontWeight: 900 }}>
              <span>{profile?.stats.spd || 89} <span style={{ color: '#9198a1', fontSize: '13px' }}>SPD</span></span>
              <span>{profile?.stats.exp || 94} <span style={{ color: '#9198a1', fontSize: '13px' }}>EXP</span></span>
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
