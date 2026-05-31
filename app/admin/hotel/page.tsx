'use client';

import { RotateCcw, Save } from 'lucide-react';
import AdminLayout from '@/components/AdminLayout';
import {
  AdminPageHeader,
  AdminTextArea,
  AdminTextField,
} from '@/components/AdminFields';
import { defaults, useSiteContent } from '@/lib/useStoredData';

export default function AdminHotel() {
  const [content, setContent] = useSiteContent();

  return (
    <AdminLayout currentPage="/admin/hotel">
      <div className="mx-auto max-w-5xl">
        <AdminPageHeader
          title="Hotel Info"
          description="Edit the property name, hero copy, about content, and contact details used across the public site."
        />

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AdminTextField
              label="Hotel Name"
              value={content.hotelName}
              onChange={(hotelName) => setContent({ ...content, hotelName })}
            />
            <AdminTextField
              label="Hero Title"
              value={content.heroTitle}
              onChange={(heroTitle) => setContent({ ...content, heroTitle })}
            />
            <AdminTextField
              label="Hero Subtitle"
              value={content.heroSubtitle}
              onChange={(heroSubtitle) =>
                setContent({ ...content, heroSubtitle })
              }
            />
            <AdminTextField
              label="Phone"
              value={content.phone}
              onChange={(phone) => setContent({ ...content, phone })}
            />
            <AdminTextField
              label="WhatsApp"
              value={content.whatsapp}
              onChange={(whatsapp) => setContent({ ...content, whatsapp })}
            />
            <AdminTextField
              label="Email"
              value={content.email}
              onChange={(email) => setContent({ ...content, email })}
            />
            <AdminTextField
              label="Website"
              value={content.website}
              onChange={(website) => setContent({ ...content, website })}
            />
            <AdminTextField
              label="About Heading"
              value={content.aboutTitle}
              onChange={(aboutTitle) => setContent({ ...content, aboutTitle })}
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6">
            <AdminTextArea
              label="Hero Tagline"
              value={content.heroTagline}
              onChange={(heroTagline) =>
                setContent({ ...content, heroTagline })
              }
              rows={3}
            />
            <AdminTextArea
              label="About Main Content"
              value={content.aboutBody}
              onChange={(aboutBody) => setContent({ ...content, aboutBody })}
            />
            <AdminTextArea
              label="About Secondary Content"
              value={content.aboutSecondary}
              onChange={(aboutSecondary) =>
                setContent({ ...content, aboutSecondary })
              }
            />
            <AdminTextArea
              label="Address"
              value={content.address}
              onChange={(address) => setContent({ ...content, address })}
              rows={3}
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setContent(content)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              <Save size={18} /> Saved Locally
            </button>
            <button
              onClick={() => setContent(defaults.siteContent)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-200 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-300"
            >
              <RotateCcw size={18} /> Reset Defaults
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
