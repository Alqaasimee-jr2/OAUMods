import type { ShapeType, ShapeColor } from '@/components/GeometricShapes';

export type VenueScope = 'central' | 'science' | 'admin-social' | 'arts' | 'tech';

export interface CampusVenue {
  slug: string;
  code: string;
  name: string;
  location: string;
  landmarkId: string;
  scope: VenueScope;
  scopeLabel: string;
  courses: string;
  capacity: string;
  directions: string;
  fresherTip: string;
  shape: ShapeType;
  shapeColor: ShapeColor;
}

export const CAMPUS_VENUES: CampusVenue[] = [
  // Central / University-Wide Venues
  {
    slug: 'oduduwa-hall',
    code: 'ODUDUWA HALL',
    name: 'Oduduwa Hall & Foyer',
    location: 'Central Campus Core (Opposite Senate Building & Hezekiah Library)',
    landmarkId: 'oduduwa-hall',
    scope: 'central',
    scopeLabel: 'Central / University-Wide Auditorium',
    courses: 'University Matriculation, Convocation ceremonies, Academic Symposiums, and Senate public lectures',
    capacity: 'Over 2,000 Tiered Seats & Acoustic Balcony',
    directions:
      'Heart of the university campus core. Easily reached from the main gate drop-off or walking across the central academic lawn from SUB.',
    fresherTip:
      'This is the grand ceremonial hall where your formal Matriculation ceremony takes place. Dress in official matriculation academic gowns and arrive very early to get inside seats.',
    shape: 'square',
    shapeColor: 'navy',
  },
  {
    slug: 'aud-theatres',
    code: 'AUD I & II',
    name: 'Amphitheatre Lecture Theatres (AUD I & AUD II)',
    location: 'Beside Oduduwa Hall & Central Afrika Amphitheatre',
    landmarkId: 'aud-theatres',
    scope: 'central',
    scopeLabel: 'Central / University-Wide Theatre',
    courses: 'Campus-wide courses (GST 111, GST 112, LIB 101), general university electives, and large multi-faculty lectures',
    capacity: 'Dual Wing Auditoriums (AUD I Left Wing, AUD II Right Wing)',
    directions:
      'Walk towards Oduduwa Hall from the main university gate or SUB. Take the covered concrete stairs down into the Amphitheatre complex.',
    fresherTip:
      'Always verify whether your lecture timetable specifies AUD I or AUD II. AUD I is on the left wing; AUD II is on the right wing across the central open breezeway.',
    shape: 'triangle',
    shapeColor: 'gold',
  },
  {
    slug: 'odlt-theatres',
    code: 'ODLT 1 & 2',
    name: 'Open Distance Learning Theatres (ODLT 1 & 2)',
    location: 'Behind Oduduwa Hall / Afrika Amphitheatre Axis',
    landmarkId: 'odlt-theatres',
    scope: 'central',
    scopeLabel: 'Central / University-Wide Theatre',
    courses: 'Multi-faculty lecture streams, campus-wide exams, evening tutorials, and academic conferences',
    capacity: 'Large Tiered Lecture Auditoriums with Independent Stages',
    directions:
      'Walk past Oduduwa Hall and the Amphitheatre towards the Directorate of Sports / Orente Grills axis.',
    fresherTip:
      'ODLT serves large classes from several faculties simultaneously. Note your assigned stream number (e.g. Stream A or Stream B) before walking in.',
    shape: 'hexagon',
    shapeColor: 'emerald',
  },

  // Faculty of Science Venues
  {
    slug: 'booc',
    code: 'BOOC',
    name: 'Babcock & Brown Ocean Complex (BOOC)',
    location: 'Faculty of Science Quadrangle (Behind Chemistry & Central Science)',
    landmarkId: 'booc',
    scope: 'science',
    scopeLabel: 'Faculty of Science Specific',
    courses: 'CHM 101, PHY 101, BIO 101 (Science, Technology, Health Sciences, Pharmacy, Agriculture)',
    capacity: 'Large Tiered Lecture Auditorium',
    directions:
      'From Motion Ground, walk straight down the central T-paving pathway towards the Faculty of Science. Walk past the White House building into the rear courtyard.',
    fresherTip:
      'Because students from Science, Tech, Medicine, and Pharmacy converge here for General Chemistry and Physics, BOOC fills up quickly. Arrive at least 20 minutes early to secure a seat with clear audio and chalkboard visibility.',
    shape: 'hexagon',
    shapeColor: 'blue',
  },
  {
    slug: 'white-house',
    code: 'WHITE HOUSE',
    name: 'White House (Faculty of Science)',
    location: 'Central Science Quadrangle',
    landmarkId: 'white-house',
    scope: 'science',
    scopeLabel: 'Faculty of Science Specific',
    courses: 'MTH 101, MTH 102, Chemistry and Physics practical laboratory sessions',
    capacity: 'Multi-Floor Complex with Multiple Lecture Halls & Labs',
    directions:
      'Located in the heart of the Science area. Easily recognized by its white painted pillars, elevated walkways, and open corridors.',
    fresherTip:
      'White House houses multiple lecture rooms (e.g., WH 01, WH 02) and ground-floor chemistry/physics laboratories. Always check the department notice board for exact room allocations.',
    shape: 'square',
    shapeColor: 'navy',
  },
  {
    slug: 'chem-lt',
    code: 'CHEM LT',
    name: 'Chemistry Lecture Theatre (Chem LT)',
    location: 'Ground Floor, Department of Chemistry (Science Complex)',
    landmarkId: 'white-house',
    scope: 'science',
    scopeLabel: 'Faculty of Science Specific',
    courses: 'Departmental Chemistry lectures and introductory laboratory briefings',
    capacity: 'Medium Tiered Lecture Hall',
    directions:
      'Enter through the main Chemistry department corridor near Central Science.',
    fresherTip:
      'Laboratory safety coats and protective goggles are strictly mandatory before entering Chemistry labs in this corridor.',
    shape: 'circle',
    shapeColor: 'emerald',
  },
  {
    slug: 'geol-lt',
    code: 'GEOL LT',
    name: 'Geology Lecture Theatre (Geol LT)',
    location: 'Earth Sciences Wing (near Natural History Museum)',
    landmarkId: 'white-house',
    scope: 'science',
    scopeLabel: 'Faculty of Science Specific',
    courses: 'Geology lectures, Earth Sciences seminars, and Science elective classes',
    capacity: 'Medium Tiered Lecture Hall',
    directions:
      'Follow the walkway past the Faculty of Agriculture towards the distinctive Natural History Museum building.',
    fresherTip:
      'Well ventilated and quieter than BOOC. A popular quiet study and revision venue for students in the evenings.',
    shape: 'hexagon',
    shapeColor: 'amber',
  },
  {
    slug: 'yellow-house',
    code: 'YELLOW HOUSE',
    name: 'Yellow House (Department of Mathematics)',
    location: 'Science Quadrangle (Adjacent to White House & Moremi Hall)',
    landmarkId: 'yellow-house',
    scope: 'science',
    scopeLabel: 'Faculty of Science Specific',
    courses: 'MTH 101, MTH 102, Calculus tutorials, and Mathematics departmental notice boards',
    capacity: 'Departmental Complex & Tutorial Rooms',
    directions:
      'Walk past Moremi Hall towards White House; easily recognized by its bright yellow exterior masonry.',
    fresherTip:
      'Myth-Buster: Yellow House is strictly the Mathematics Department—never confuse it with the Faculty of Social Sciences!',
    shape: 'square',
    shapeColor: 'gold',
  },
  {
    slug: 'ajose-lt',
    code: 'AJOSE LT',
    name: 'Oladele Ajose Lecture Theatre (Ajose LT)',
    location: 'Biological Sciences & Faculty of Agriculture Corridor',
    landmarkId: 'ajose-lt',
    scope: 'science',
    scopeLabel: 'Faculty of Science / Agric Axis',
    courses: 'BIO 101, CHM 101, Agriculture foundation courses, and large science classes',
    capacity: 'Refurbished Air-Conditioned Tiered Auditorium',
    directions:
      'Located right beside BOOC along the Biological Sciences and Faculty of Agriculture breezeway.',
    fresherTip:
      'Refurbished alongside BOOC with modern seating and air conditioning. Confirm whether your stream is assigned to BOOC or Ajose LT.',
    shape: 'circle',
    shapeColor: 'blue',
  },

  // Faculty of Administration & Social Sciences Venues
  {
    slug: '1000-seater',
    code: '1000-SEATER',
    name: '1000-Seater Lecture Theatre',
    location: 'Between Faculty of Social Sciences and Faculty of Administration',
    landmarkId: '1000-seater',
    scope: 'admin-social',
    scopeLabel: 'Social Sciences & Administration Axis',
    courses: 'ECN 101, POL 101, SOC 101, SSC 105, and campus-wide general examinations',
    capacity: '1,000 Tiered Auditorium Seats',
    directions:
      'Walk past Hezekiah Library down towards the Social Sciences quadrangle; located right at the central entrance.',
    fresherTip:
      'Due to its expansive length, hearing from the back row can be difficult during large classes. Aim for middle or front seats for clear comprehension.',
    shape: 'square',
    shapeColor: 'blue',
  },
  {
    slug: 'first-bank-lt',
    code: 'FIRST BANK LT',
    name: 'First Bank Lecture Theatre (Admin LT)',
    location: 'Faculty of Administration Quadrangle (Opposite Pit Theatre)',
    landmarkId: 'faculty-admin',
    scope: 'admin-social',
    scopeLabel: 'Faculty of Administration Specific',
    courses: 'ACC 101, BUS 101, PAD 101, and Management Sciences lectures',
    capacity: 'Medium-Large Tiered Lecture Auditorium',
    directions:
      'Walk down the flight of stairs from the Hezekiah Library walkway into the Faculty of Administration courtyard.',
    fresherTip:
      'Equipped with tiered wooden bench desks. Accounting and Public Administration students spend much of their lecture hours here.',
    shape: 'triangle',
    shapeColor: 'gold',
  },

  // Faculty of Arts Venues
  {
    slug: 'hlt-theatres',
    code: 'HLT 1 & 2',
    name: 'Humanities Lecture Theatres (HLT 1 & HLT 2)',
    location: 'Faculty of Arts Humanities Blocks',
    landmarkId: 'faculty-arts',
    scope: 'arts',
    scopeLabel: 'Faculty of Arts Specific',
    courses: 'LIT 101, ENG 101, HIS 101, PHL 101, Foreign Languages, and Humanities electives',
    capacity: 'Twin Tiered Auditoriums inside the Arts Complex',
    directions:
      'Walk through the Faculty of Arts courtyard near the Pit Theatre and Department of English.',
    fresherTip:
      'Humanities streams for English and Literature hold here. Always confirm your assigned lecture group on the departmental notice board.',
    shape: 'circle',
    shapeColor: 'gold',
  },
  {
    slug: 'pit-theatre',
    code: 'PIT THEATRE',
    name: 'Pit Theatre',
    location: 'Between Faculty of Arts and Faculty of Administration',
    landmarkId: 'pit-theatre',
    scope: 'arts',
    scopeLabel: 'Faculty of Arts (Dramatic Arts Axis)',
    courses: 'Dramatic Arts productions, stage acting rehearsals, play directorships, and cultural performances',
    capacity: 'Iconic Sunken Open-Air Amphitheatre Layout',
    directions:
      'Directly adjacent to the Department of Dramatic Arts and Humanities Block 1.',
    fresherTip:
      'Historic home of Great Ife stagecraft and cultural performances. Frequented for evening student stage plays and department drama rehearsals.',
    shape: 'triangle',
    shapeColor: 'amber',
  },

  // Faculty of Technology & EDM Venues
  {
    slug: 'spider-house',
    code: 'SPIDER HOUSE',
    name: 'Spider House (Faculty of Technology)',
    location: 'Faculty of Technology complex (Behind Hezekiah Library)',
    landmarkId: 'spider-house',
    scope: 'tech',
    scopeLabel: 'Faculty of Technology Specific',
    courses: 'TPD 101, introductory engineering classes, and departmental technical briefings',
    capacity: 'Open Covered Architectural Complex with Concrete Arches',
    directions:
      'Follow the covered pedestrian walkway past the central library towards the Technology quadrangle.',
    fresherTip:
      'Nicknamed "Spider House" by generations of Great Ife students due to its arched concrete pillars resembling spider legs. A distinctive engineering landmark.',
    shape: 'triangle',
    shapeColor: 'navy',
  },
];

export const CAMPUS_WALKING_ROUTES = [
  {
    from: 'Angola Hall (Male)',
    to: 'Faculty of Science & BOOC',
    time: '10–12 minutes walk',
    route: 'Exit Angola gate -> Walk past Motion Ground -> Cross the main paved road -> Take the T-paving pathway straight into Central Science.',
    shape: 'square' as const,
    shapeColor: 'navy' as const,
  },
  {
    from: 'Mozambique Hall (Female)',
    to: 'Faculty of Arts & Hezekiah Library',
    time: '8–10 minutes walk',
    route: 'Exit Moz gate -> Follow the paved pedestrian sidewalk towards SUB -> Cross past the Senate building lawn into Hezekiah Library and Faculty of Arts.',
    shape: 'circle' as const,
    shapeColor: 'gold' as const,
  },
  {
    from: 'Angola & Moz Halls',
    to: '1000-Seater & Social Sciences',
    time: '12–15 minutes walk',
    route: 'Take the main T-paving past Fajuyi Hall -> Walk through the central core past the Library -> Continue down towards Social Sciences.',
    shape: 'triangle' as const,
    shapeColor: 'blue' as const,
  },
];

export const CAMPUS_FOOD_SPOTS = [
  {
    name: 'Faculty Private Restaurants',
    location: 'Science (White House), Admin (Pit Theatre axis), Social Sciences',
    note: 'Save the trek to New Buka between lectures. Cooked rice, swallow, pastries, and cold drinks.',
  },
  {
    name: 'Orente Grills',
    location: 'Beside Afrika Amphitheatre & ODLT axis',
    note: 'Late afternoon and evening grilled catfish, chicken & chips, and shawarma.',
  },
  {
    name: 'SUB Cafeterias & New Buka',
    location: 'Student Union Building ground floor & Central Food Corridor',
    note: 'Large variety of traditional meals, swallows, and student groceries.',
  },
];

export function getCampusVenueBySlug(slug: string): CampusVenue | undefined {
  return CAMPUS_VENUES.find((venue) => venue.slug === slug);
}
