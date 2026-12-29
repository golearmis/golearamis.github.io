import { strings, type Lang } from '../i18n/strings'

/** Dev-only wrapper around the local CMS UI served by `node cms/server.mjs`. */
export default function CmsPage({ lang }: { lang: Lang }) {
  return (
    <div className="page section">
      <div className="container">
        <span className="eyebrow">{strings.cmsAvailable[lang]}</span>
        <h1 className="section-title">{strings.navCms[lang]}</h1>
        <p className="section-lead">
          {lang === 'fa'
            ? 'این پنل فقط در توسعهٔ محلی در دسترس است و در نسخهٔ منتشرشده وجود ندارد. تغییرات مستقیماً در فایل‌های پروژه ذخیره می‌شود؛ سپس با git diff بررسی و commit/push کنید.'
            : 'This panel is available only in local development and is excluded from production builds. Changes write directly to repository files; review with git diff before committing and pushing.'}
        </p>
        <iframe
          className="cms-frame"
          style={{
            width: '100%',
            height: 'min(80vh, 900px)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--card-radius)',
            background: '#fff',
            marginBlockStart: '24px',
          }}
          src="/cms/"
          title="Local CMS"
          loading="lazy"
        />
      </div>
    </div>
  )
}
