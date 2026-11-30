import type { Metadata } from 'next';
import Link from 'next/link';

const APP_ADMINS: Record<string, { name: string; liveUrl: string; adminEmbedUrl?: string; icon: string }> = {
  'dot-seller': {
    name: 'Dot Seller',
    liveUrl: 'https://dot-seller.vercel.app',
    adminEmbedUrl: 'https://dot-seller.vercel.app/admin',
    icon: 'https://dot-seller.vercel.app/favicon.svg',
  },
  'dot-notes': {
    name: 'Dot Notes',
    liveUrl: 'https://dot-notes-ten.vercel.app',
    icon: 'https://dot-notes-ten.vercel.app/favicon.svg',
  },
  dobal: {
    name: 'Dobal AI',
    liveUrl: 'https://dobal.vercel.app',
    icon: '/assets/dobal-catalogue.svg',
  },
  gather: {
    name: 'Gather',
    liveUrl: 'https://golangi.web.app',
    icon: '/assets/gather.svg',
  },
  drivepool: {
    name: 'Drivepool',
    liveUrl: 'https://drivepool-3s9r.onrender.com',
    icon: '/assets/drivepool-website-icon.png',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ app: string }>;
}): Promise<Metadata> {
  const { app } = await params;
  const info = APP_ADMINS[app.toLowerCase()];
  return {
    title: info ? `${info.name} Admin — Dot Workspace` : 'App Admin — Dot Workspace',
    robots: { index: false, follow: false },
  };
}

export default async function UnifiedAppAdminPage({
  params,
}: {
  params: Promise<{ app: string }>;
}) {
  const { app } = await params;
  const key = app.toLowerCase();
  const info = APP_ADMINS[key];

  if (info?.adminEmbedUrl) {
    return (
      <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden', background: '#111214' }}>
        <iframe
          src={info.adminEmbedUrl}
          title={`${info.name} Admin Dashboard`}
          style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
          allow="autoplay"
        />
      </div>
    );
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#090d16',
      color: '#f1f5f9',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      display: 'grid',
      placeItems: 'center',
      padding: 24,
    }}>
      <section style={{
        width: 'min(520px, 100%)',
        background: '#0f1624',
        border: '1px solid #1e293b',
        borderRadius: 20,
        padding: 28,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <img src="/assets/dot-workspace-icon.svg" alt="" width={36} height={18} />
          <strong>Dot Workspace Unified Admin</strong>
        </div>

        <h1 style={{ margin: '0 0 8px', fontSize: 22 }}>
          {info ? `${info.name} Admin` : `Unknown app: ${app}`}
        </h1>
        <p style={{ margin: '0 0 20px', fontSize: 14, color: '#94a3b8', lineHeight: 1.5 }}>
          {info
            ? `${info.name} ka dedicated Live View admin dashboard abhi connect hona baaki hai. Neeche se active app dashboards khol sakte hain:`
            : 'Choose a Dot Workspace app admin dashboard below:'}
        </p>

        <div style={{ display: 'grid', gap: 8 }}>
          {Object.entries(APP_ADMINS).map(([slug, item]) => (
            <Link
              key={slug}
              href={`/${slug}/admin`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 12,
                background: '#141d2e',
                border: '1px solid #1e293b',
                color: '#f8fafc',
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <img src={item.icon} alt="" width={22} height={22} />
                {item.name}
              </span>
              <span style={{ fontSize: 12, color: item.adminEmbedUrl ? '#4ade80' : '#94a3b8' }}>
                {item.adminEmbedUrl ? '● Live Admin' : 'Coming soon'}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
