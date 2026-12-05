import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, AlertCircle, BookOpen, MapPin, Navigation, Users } from 'lucide-react';
import { GeometricShape } from '@/components/GeometricShapes';
import PlaceReviewWidget from '@/components/PlaceReviewWidget';
import ShareVenueButton from '@/components/ShareVenueButton';
import { CAMPUS_VENUES, getCampusVenueBySlug } from '@/data/campusVenues';

type VenuePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CAMPUS_VENUES.map((venue) => ({ slug: venue.slug }));
}

export async function generateMetadata({ params }: VenuePageProps): Promise<Metadata> {
  const { slug } = await params;
  const venue = getCampusVenueBySlug(slug);
  if (!venue) {
    return { title: 'Venue Not Found' };
  }

  const pageTitle = `${venue.name} (${venue.code}) — OAU Campus Venue`;
  const pageDescription = `${venue.location}. Directions, courses (${venue.courses}), fresher tips, and student reviews for ${venue.name} at Obafemi Awolowo University.`;
  const canonicalPath = `/app/venues/${venue.slug}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${pageTitle} | OAUMods`,
      description: pageDescription,
      url: `https://oaumods.vercel.app${canonicalPath}`,
      siteName: 'OAUMods | Great Ife Freshman Companion',
      locale: 'en_NG',
      type: 'article',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${venue.name} (${venue.code}) — Obafemi Awolowo University`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | OAUMods`,
      description: pageDescription,
      images: ['/og-image.png'],
    },
  };
}

export default async function VenueDetailPage({ params }: VenuePageProps) {
  const { slug } = await params;
  const venue = getCampusVenueBySlug(slug);

  if (!venue) {
    notFound();
  }

  const relatedVenues = CAMPUS_VENUES.filter(
    (item) => item.scope === venue.scope && item.slug !== venue.slug
  ).slice(0, 3);

  const venueJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: `${venue.name} (${venue.code})`,
    description: `${venue.location}. ${venue.directions}`,
    url: `https://oaumods.vercel.app/app/venues/${venue.slug}`,
    containedInPlace: {
      '@type': 'CollegeOrUniversity',
      name: 'Obafemi Awolowo University',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ile-Ife',
        addressRegion: 'Osun State',
        addressCountry: 'NG',
      },
    },
  };

  return (
    <div className="space-y-6 text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueJsonLd) }}
      />
      {/* Back navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/app/venues"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-oau-navy transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Campus Venues</span>
        </Link>

        <ShareVenueButton venueName={venue.name} slug={venue.slug} />
      </div>

      {/* Main Venue Overview Card */}
      <section className="relative border border-slate-200 bg-white p-6 space-y-5 overflow-hidden">
        <div className="absolute top-3 right-4 pointer-events-none opacity-20 hidden sm:block">
          <GeometricShape type={venue.shape} color={venue.shapeColor} size="lg" variant="outline" />
        </div>

        <div className="space-y-2 border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-campus-blue uppercase tracking-wider">
              <GeometricShape type={venue.shape} color={venue.shapeColor} size="sm" />
              <span>{venue.code}</span>
            </span>
            <span className="text-[11px] font-bold px-2.5 py-0.5 bg-slate-100 border border-slate-300 text-slate-700">
              {venue.scopeLabel}
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-oau-navy leading-tight">
            {venue.name}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 font-semibold flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-campus-blue shrink-0" />
            <span>{venue.location}</span>
          </p>
        </div>

        {/* Structured Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 border border-slate-200 bg-slate-50 space-y-1">
            <span className="font-black text-oau-navy uppercase tracking-wide flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-campus-blue" />
              <span>Scale &amp; Capacity</span>
            </span>
            <p className="text-slate-700 leading-relaxed">{venue.capacity}</p>
          </div>

          <div className="p-4 border border-slate-200 bg-slate-50 space-y-1">
            <span className="font-black text-oau-navy uppercase tracking-wide flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-campus-blue" />
              <span>Key Courses &amp; Usage</span>
            </span>
            <p className="text-slate-700 leading-relaxed">{venue.courses}</p>
          </div>

          <div className="p-4 border border-slate-200 bg-slate-50 space-y-1">
            <span className="font-black text-oau-navy uppercase tracking-wide flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-campus-blue" />
              <span>How to Locate</span>
            </span>
            <p className="text-slate-700 leading-relaxed">{venue.directions}</p>
          </div>
        </div>

        {/* Fresher Advice Callout */}
        <div className="p-4 bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-slate-800 space-y-1">
          <span className="font-black text-amber-950 flex items-center gap-1.5 uppercase tracking-wide text-xs">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Student Practical Advice</span>
          </span>
          <p className="leading-relaxed">{venue.fresherTip}</p>
        </div>

        {/* Map CTA */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
          <span className="text-xs text-slate-500 font-semibold">
            Need turn-by-turn walking orientation on campus?
          </span>
          <Link
            href={`/app/map?landmark=${venue.landmarkId}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-oau-navy hover:bg-slate-800 text-white text-xs font-bold transition-colors shadow-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>Locate {venue.code} on Interactive Map</span>
          </Link>
        </div>
      </section>

      {/* Expanded Student Reviews Section */}
      <section className="border border-slate-200 bg-white p-6 space-y-2">
        <div>
          <h2 className="text-base font-black text-oau-navy uppercase tracking-wide">
            Student Ratings &amp; Reviews for {venue.code}
          </h2>
          <p className="text-xs text-slate-600">
            Real tips and ratings from Great Ife students. Submissions are automatically checked for respectful language.
          </p>
        </div>

        <PlaceReviewWidget
          placeId={venue.landmarkId}
          placeName={venue.name}
          placeType="location"
          maxVisibleReviews={20}
          defaultOpen={true}
        />
      </section>

      {/* Related Venues in Same Area */}
      {relatedVenues.length > 0 && (
        <section className="border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-sm font-black text-oau-navy uppercase tracking-wide border-b border-slate-200 pb-2">
            Nearby &amp; Related Venues
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedVenues.map((rel) => (
              <Link
                key={rel.slug}
                href={`/app/venues/${rel.slug}`}
                className="group p-4 border border-slate-200 bg-slate-50 hover:bg-white hover:border-oau-navy transition-colors space-y-1.5"
              >
                <span className="text-[11px] font-black text-campus-blue uppercase tracking-wider flex items-center gap-1">
                  <GeometricShape type={rel.shape} color={rel.shapeColor} size="sm" />
                  <span>{rel.code}</span>
                </span>
                <p className="text-xs font-bold text-oau-navy group-hover:underline">{rel.name}</p>
                <p className="text-[11px] text-slate-500 line-clamp-2">{rel.location}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-campus-blue pt-1">
                  <span>View details</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
