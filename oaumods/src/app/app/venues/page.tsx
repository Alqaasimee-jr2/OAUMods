'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Navigation, Coffee, AlertCircle, Building2, MapPin, Map as MapIcon, ArrowRight, Search } from 'lucide-react';
import { GeometricShape, WordAccent } from '@/components/GeometricShapes';
import PlaceReviewWidget from '@/components/PlaceReviewWidget';
import {
  CAMPUS_VENUES,
  CAMPUS_WALKING_ROUTES,
  CAMPUS_FOOD_SPOTS,
  type VenueScope,
} from '@/data/campusVenues';

export default function VenuesPage() {
  const [filter, setFilter] = useState<'all' | VenueScope>('all');
  const [query, setQuery] = useState('');

  const filteredVenues = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return CAMPUS_VENUES.filter((v) => {
      const matchesScope = filter === 'all' || v.scope === filter;
      const matchesQuery =
        !normalizedQuery ||
        [v.code, v.name, v.location, v.courses, v.scopeLabel, v.directions].some((field) =>
          field.toLowerCase().includes(normalizedQuery)
        );
      return matchesScope && matchesQuery;
    });
  }, [filter, query]);

  return (
    <div className="space-y-8 text-left">
      {/* Header Banner */}
      <div className="relative border border-slate-200 bg-white p-6 space-y-2 overflow-hidden">
        <div className="absolute top-2 right-3 pointer-events-none opacity-20 hidden sm:block">
          <GeometricShape type="hexagon" color="blue" size="lg" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-100 text-blue-900 border border-blue-300 text-xs font-bold uppercase tracking-wide">
          <GeometricShape type="triangle" color="blue" size="sm" />
          <span>CAMPUS SPATIAL ORIENTATION</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-oau-navy">
          <WordAccent shape="hexagon" color="blue">Campus</WordAccent> Lecture Venues &amp; Theatres Directory
        </h1>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-2xl">
          Comprehensive spatial guide to university lecture halls — from central institutional auditoriums
          to faculty-specific lecture complexes across Great Ife.
        </p>
      </div>

      {/* Institutional Reality Callout: Venues Serve the Whole School */}
      <div className="border border-blue-200 bg-blue-50/70 p-5 space-y-2 text-xs text-slate-800">
        <div className="flex items-center gap-2 text-oau-navy font-black uppercase tracking-wide text-xs sm:text-sm">
          <Building2 className="w-4 h-4 text-campus-blue shrink-0" />
          <span>Institutional Reality: Campus Venues Serve the Entire University</span>
        </div>
        <p className="leading-relaxed">
          There is no such term as <em>&ldquo;100L venues&rdquo;</em>. All lecture theatres, auditoriums, and halls serve the entire university across all academic levels.
          Some venues are <strong>central and university-wide</strong> (such as Oduduwa Hall, AUD I &amp; II, ODLT 1 &amp; 2, and the Amphitheatre), while other venues are{' '}
          <strong>anchored within specific faculties</strong> (such as BOOC and White House in Science, First Bank LT in Administration, 1000-Seater in Social Sciences, HLT in Arts, and Spider House in Technology).
          Freshers attend campus-wide courses in central theatres and faculty core classes in their respective faculty halls.
        </p>
      </div>

      {/* Interactive Map Callout */}
      <div className="border border-emerald-300 bg-emerald-50/80 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <span className="font-bold text-xs text-emerald-950 flex items-center gap-1.5 uppercase tracking-wide">
            <MapIcon className="w-4 h-4 text-emerald-700" />
            Prefer Visual Spatial Navigation?
          </span>
          <p className="text-xs text-slate-700">
            Switch to the <strong>Interactive Campus Map</strong> to trace animated walking paths from Angola and Mozambique Halls directly to BOOC, AUD, White House, or the Health Centre.
          </p>
        </div>
        <Link
          href="/app/map"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 transition-colors shadow-xs"
        >
          <span>Open Interactive Map</span>
          <MapIcon className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Walking Routes from Hostels */}
      <div className="border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-oau-navy">
          <Navigation className="w-4 h-4 text-campus-blue" />
          <h2 className="text-base font-bold uppercase tracking-wide">
            Walking Routes from Angola &amp; Mozambique Halls
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CAMPUS_WALKING_ROUTES.map((r, i) => (
            <div key={i} className="relative p-4 border border-slate-200 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-oau-navy flex items-center gap-1.5">
                  <GeometricShape type={r.shape} color={r.shapeColor} size="sm" />
                  <span>{r.from}</span>
                </span>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.2">
                  {r.time}
                </span>
              </div>
              <p className="text-xs font-bold text-slate-800">To: {r.to}</p>
              <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-200">
                {r.route}
              </p>
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Live GPS Trail</span>
                <Link
                  href="/app/map"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-campus-blue hover:text-oau-navy hover:underline"
                >
                  <span>Trace on Map</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Directory of Lecture Theatres with Search & Scope Filter */}
      <div className="space-y-4">
        <div className="border-b border-slate-200 pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-oau-navy uppercase tracking-wide">
              Campus Lecture Theatres &amp; Auditoriums Directory
            </h2>
            <p className="text-xs text-slate-600">
              Search by venue name, course code (e.g. CHM 101, MTH 101, GST 111), or filter by faculty.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500 self-start sm:self-auto">
            Showing {filteredVenues.length} of {CAMPUS_VENUES.length} venues
          </span>
        </div>

        {/* Instant Search Input */}
        <label className="relative block">
          <span className="sr-only">Search campus venues or course codes</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a venue, location, or course code (e.g. BOOC, CHM 101, Spider House)..."
            className="w-full h-10 bg-white border border-slate-300 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-oau-navy"
          />
        </label>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
            className={`px-3 py-1.5 text-xs font-bold transition-colors ${
              filter === 'all'
                ? 'bg-oau-navy text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            All Venues ({CAMPUS_VENUES.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('central')}
            aria-pressed={filter === 'central'}
            className={`px-3 py-1.5 text-xs font-bold transition-colors ${
              filter === 'central'
                ? 'bg-oau-navy text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Central University Auditoriums (Oduduwa, AUD, ODLT)
          </button>
          <button
            type="button"
            onClick={() => setFilter('science')}
            aria-pressed={filter === 'science'}
            className={`px-3 py-1.5 text-xs font-bold transition-colors ${
              filter === 'science'
                ? 'bg-oau-navy text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Faculty of Science (BOOC, White House)
          </button>
          <button
            type="button"
            onClick={() => setFilter('admin-social')}
            aria-pressed={filter === 'admin-social'}
            className={`px-3 py-1.5 text-xs font-bold transition-colors ${
              filter === 'admin-social'
                ? 'bg-oau-navy text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Social Sciences &amp; Admin (1000-Seater, First Bank LT)
          </button>
          <button
            type="button"
            onClick={() => setFilter('arts')}
            aria-pressed={filter === 'arts'}
            className={`px-3 py-1.5 text-xs font-bold transition-colors ${
              filter === 'arts'
                ? 'bg-oau-navy text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Faculty of Arts (HLT, Pit Theatre)
          </button>
          <button
            type="button"
            onClick={() => setFilter('tech')}
            aria-pressed={filter === 'tech'}
            className={`px-3 py-1.5 text-xs font-bold transition-colors ${
              filter === 'tech'
                ? 'bg-oau-navy text-white'
                : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Faculty of Technology (Spider House)
          </button>
        </div>

        {/* Venues Grid or Empty State */}
        {filteredVenues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVenues.map((v) => (
              <div key={v.slug} className="relative border border-slate-200 bg-white p-5 space-y-3">
                <div className="border-b border-slate-100 pb-2.5 flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-campus-blue uppercase tracking-wider flex items-center gap-1.5">
                        <GeometricShape type={v.shape} color={v.shapeColor} size="sm" />
                        <span>{v.code}</span>
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 border border-slate-300 text-slate-700">
                        {v.scopeLabel}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-oau-navy leading-snug">
                      <Link href={`/app/venues/${v.slug}`} className="hover:underline">
                        {v.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{v.location}</span>
                    </p>
                  </div>
                  <div className="opacity-25 pointer-events-none hidden sm:block shrink-0">
                    <GeometricShape type={v.shape} color={v.shapeColor} size="md" variant="outline" />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-700">
                  <p>
                    <strong className="text-slate-900">Scale / Capacity: </strong>
                    {v.capacity}
                  </p>
                  <p>
                    <strong className="text-slate-900">Key Usage / Courses: </strong>
                    {v.courses}
                  </p>
                  <p>
                    <strong className="text-slate-900">How to Locate: </strong>
                    {v.directions}
                  </p>
                </div>

                <div className="p-3 bg-amber-50/70 border border-amber-200 text-xs text-slate-800 space-y-0.5">
                  <span className="font-bold text-amber-900 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                    Student Practical Advice:
                  </span>
                  <p className="leading-relaxed">{v.fresherTip}</p>
                </div>

                <PlaceReviewWidget
                  placeId={v.landmarkId}
                  placeName={v.name}
                  placeType="location"
                />

                <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                  <Link
                    href={`/app/venues/${v.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-campus-blue hover:text-oau-navy hover:underline"
                  >
                    <span>Full Guide &amp; Share</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/app/map?landmark=${v.landmarkId}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-oau-navy hover:bg-slate-800 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Locate on Map</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-slate-300 bg-white px-5 py-10 text-center space-y-2">
            <Search className="mx-auto w-6 h-6 text-slate-400" />
            <h3 className="text-sm font-bold text-oau-navy">No matching campus venues</h3>
            <p className="text-xs text-slate-500">
              Try searching a different venue name, landmark, or course code (like CHM 101 or GST 111).
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="mt-1 px-3 py-1.5 text-xs font-bold text-campus-blue border border-slate-300 bg-slate-50 hover:bg-slate-100"
            >
              Clear Search &amp; Filters
            </button>
          </div>
        )}
      </div>

      {/* Food Spots Near Venues */}
      <div className="border border-slate-200 bg-white p-6 space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-oau-navy">
          <Coffee className="w-4 h-4 text-amber-600" />
          <h2 className="text-base font-bold uppercase tracking-wide">
            Where to Eat &amp; Refresh Near Lecture Corridors
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CAMPUS_FOOD_SPOTS.map((f, i) => (
            <div key={i} className="p-4 border border-slate-200 bg-slate-50 space-y-1 text-xs">
              <h4 className="font-bold text-sm text-slate-900">{f.name}</h4>
              <p className="font-semibold text-slate-600">{f.location}</p>
              <p className="text-slate-600 pt-1 border-t border-slate-200 leading-relaxed">{f.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
