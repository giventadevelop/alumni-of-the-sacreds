import { PUBLIC_RIBBON_IMAGE } from '@/lib/publicRibbonImage';

type PageBannerProps = {
  title: string;
  subtitle?: string;
};

/**
 * Banner shown at the top of every inner page (About, Contact, Events,
 * Gallery, Privacy, Terms). The image comes from PUBLIC_RIBBON_IMAGE so all
 * pages share one ribbon.
 */
export default function PageBanner({ title, subtitle }: PageBannerProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gray-900" aria-label={title}>
      <img
        src={PUBLIC_RIBBON_IMAGE}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/45 to-black/20" />
      <div className="mx-auto flex min-h-[220px] max-w-7xl flex-col justify-center px-4 py-12 sm:min-h-[260px] sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white drop-shadow sm:text-5xl">{title}</h1>
        <div className="mt-4 h-1 w-24 bg-orange-500" />
        {subtitle ? <p className="mt-4 max-w-2xl text-lg text-white/90">{subtitle}</p> : null}
      </div>
    </section>
  );
}
