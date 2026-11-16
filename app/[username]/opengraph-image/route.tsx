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

  const tierColors: Record<string, { frame: string; bg: string }> = {
    Legend: { frame: '#F3D680', bg: 'linear-gradient(135deg, #f5d47a, #9e7016)' },
    Gold: { frame: '#F5D076', bg: 'linear-gradient(135deg, #f5d076, #c9952c)' },
    Silver: { frame: '#D6DCE6', bg: 'linear-gradient(135deg, #d6dce6, #8a929e)' },
    Bronze: { frame: '#C8956C', bg: 'linear-gradient(135deg, #c8956c, #8b6137)' },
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
            SCOUTED PLAYER CARD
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
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: `2px solid ${selectedTier.frame}`,
              }}
            >
              <span style={{ fontSize: '48px', fontWeight: 900, color: selectedTier.frame }}>
                {ovr}
              </span>
              <span style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>
                {tier.toUpperCase()}
              </span>
            </div>
            <span style={{ fontSize: '20px', color: '#39d353', fontWeight: 700 }}>
              gitcric.com/{handle}
            </span>
          </div>
        </div>

        {/* Right Side: Simulated Trading Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '320px',
            height: '480px',
            borderRadius: '24px',
            border: `4px solid ${selectedTier.frame}`,
            background: selectedTier.bg,
            padding: '24px',
            color: '#2a1e05',
            position: 'relative',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '64px', fontWeight: 900, lineHeight: 0.9 }}>
                {ovr}
              </span>
              <span style={{ fontSize: '22px', fontWeight: 800, marginTop: '4px' }}>
                {position}
              </span>
            </div>
            <img
              src={avatarUrl}
              alt={handle}
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '60px',
                border: '3px solid white',
              }}
            />
          </div>

          <div
            style={{
              marginTop: 'auto',
              marginBottom: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: '26px',
                fontWeight: 900,
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              {handle}
            </span>
            <div
              style={{
                width: '100%',
                height: '2px',
                backgroundColor: 'rgba(0,0,0,0.2)',
                marginTop: '8px',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-around',
              fontSize: '18px',
              fontWeight: 900,
            }}
          >
            <span>{profile?.stats.bat || 85} BAT</span>
            <span>{profile?.stats.bwl || 80} BWL</span>
            <span>{profile?.stats.spd || 88} SPD</span>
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
