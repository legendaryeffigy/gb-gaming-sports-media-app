import React, { useMemo, useState } from 'react';
import gbLogo from './assets/gb-logo.png';

import {
  Search,
  SlidersHorizontal,
  Trophy,
  Star,
  CalendarDays,
  Heart,
  Cake,
  Film,
  Play,
  Music,
  Zap,
  Home,
  ShoppingBag,
  MessageCircle,
  User,
  ChevronRight,
  Upload,
  Camera,
  ClipboardList,
  Shirt,
  FileText,
  Menu,
  Bell,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

const services = [
  {
    id: 'game-day',
    title: 'Game Day Highlight Slideshow',
    subtitle: 'Relive the Glory.',
    category: 'Sports',
    price: 149,
    badge: 'Popular',
    icon: Trophy,
    heroIcon: Trophy,
    description:
      'A high-energy, personalized slideshow that captures the best moments, big plays, and team spirit from your game day.',
    features: [
      [
        Play,
        'Dynamic Highlight Sequencing',
        'We craft the perfect flow of your best plays.',
      ],
      [
        Trophy,
        'Custom Graphics & Overlays',
        'Team colors, logos, names, and more.',
      ],
      [Music, 'Music & Sound FX', 'High-impact audio to match the action.'],
      [Zap, 'Fast Turnaround', 'Delivered in 24–48 hours.'],
    ],
    includes: [
      'Up to 5 minutes',
      'Up to 50 photos/videos',
      '1 revision included',
    ],
  },
  {
    id: 'birthday',
    title: 'Birthday Celebration Slideshow',
    subtitle: 'Celebrate Their Day.',
    category: 'Birthdays',
    price: 129,
    icon: Cake,
    heroIcon: Cake,
    description:
      'A fun, heartfelt slideshow built around personality, memories, music, and milestone moments.',
    features: [
      [
        Heart,
        'Personal Story Flow',
        'Photos and clips shaped into a memorable tribute.',
      ],
      [Star, 'Polished Titles', 'Clean graphics, names, dates, and captions.'],
      [
        Music,
        'Music That Fits',
        'Match the vibe: classic, funny, emotional, or hype.',
      ],
      [Zap, 'Easy Process', 'Upload, approve, and celebrate.'],
    ],
    includes: [
      'Up to 5 minutes',
      'Up to 50 photos/videos',
      '1 revision included',
    ],
  },
  {
    id: 'tribute',
    title: 'Celebration Tribute Slideshow',
    subtitle: 'Celebrate What Matters.',
    category: 'Anniversaries',
    price: 129,
    icon: Heart,
    heroIcon: Heart,
    description:
      "A heartfelt, beautifully crafted slideshow that tells your story and celebrates life's most meaningful moments.",
    features: [
      [Play, 'Story-Driven Flow', 'We highlight the moments that matter most.'],
      [
        Film,
        'Elegant Titles & Transitions',
        'Cinematic style with a personal touch.',
      ],
      [Music, 'Music That Sets the Mood', 'Perfectly matched to your story.'],
      [Zap, 'Quick & Easy Process', 'Simple steps, stunning results.'],
    ],
    includes: [
      'Up to 5 minutes',
      'Up to 50 photos/videos',
      '1 revision included',
    ],
  },
  {
    id: 'camera-rental',
    title: 'Sports Camera Rental & Editing',
    subtitle: 'Capture the Game.',
    category: 'Sports',
    price: 199,
    icon: Camera,
    heroIcon: Camera,
    description:
      'AI sports camera rental and optional post-game editing for teams, coaches, families, and athletes.',
    features: [
      [
        Camera,
        'Camera Rental',
        'Record games with a clean coach-friendly setup.',
      ],
      [
        Film,
        'Optional Editing',
        'Turn game footage into clips, reels, or recaps.',
      ],
      [
        ClipboardList,
        'Coach Notes',
        'Add instructions for plays, players, or moments.',
      ],
      [Zap, 'Fast Delivery', 'Simple upload and delivery workflow.'],
    ],
    includes: [
      'Game recording',
      'Editing add-ons',
      'Next-day delivery options',
    ],
  },
  {
    id: 'merch',
    title: 'Custom Team Merchandise',
    subtitle: 'Wear the Moment.',
    category: 'Corporate',
    price: 49,
    icon: Shirt,
    heroIcon: Shirt,
    description:
      'Custom shirts, posters, and graphics for teams, birthdays, events, tournaments, and family celebrations.',
    features: [
      [
        Shirt,
        'Custom Apparel Concepts',
        'Team shirts, birthday shirts, and event gear.',
      ],
      [Star, 'Premium Graphics', 'Modern sports-inspired design direction.'],
      [
        Upload,
        'Use Your Photos',
        'Send logos, players, slogans, or references.',
      ],
      [
        CheckCircle2,
        'Print-Ready Files',
        'Designed for online shops and local printers.',
      ],
    ],
    includes: ['1 concept', 'Print-ready design', '1 revision included'],
  },
  {
    id: 'coaching-tools',
    title: 'Printable Coaching Tools',
    subtitle: 'Coach. Teach. Inspire.',
    category: 'Sports',
    price: 19,
    icon: FileText,
    heroIcon: FileText,
    description:
      'Digital practice planners, rotation charts, stat sheets, and youth sports tools for volunteer coaches.',
    features: [
      [
        ClipboardList,
        'Practice Planning',
        'Clean templates for simple session prep.',
      ],
      [
        Trophy,
        'Game-Day Tools',
        'Rotations, stat sheets, and quick-reference guides.',
      ],
      [
        Star,
        'Youth-Friendly Design',
        'Built for clarity and easy sideline use.',
      ],
      [Zap, 'Instant Download', 'Printable files ready after purchase.'],
    ],
    includes: [
      'PDF format',
      'Coach-friendly layout',
      'Instant digital delivery',
    ],
  },
];

const categories: [string, React.ElementType][] = [
  ['Sports', Trophy],
  ['Birthdays', Cake],
  ['Anniversaries', Heart],
  ['Corporate', CalendarDays],
];

function PhoneShell({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto h-[760px] w-[365px] overflow-hidden rounded-[2.25rem] bg-white shadow-2xl ring-1 ring-black/5">
      <div className={`h-full ${dark ? 'text-white' : 'text-slate-950'}`}>
        {children}
      </div>
    </div>
  );
}

function GoldButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F5B82E] px-5 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:scale-[1.01] active:scale-[0.99]"
    >
      {children}
      <ChevronRight className="h-5 w-5" />
    </button>
  );
}

function MiniIcon({
  icon: Icon,
  active = false,
}: {
  icon: React.ElementType;
  active?: boolean;
}) {
  return (
    <div
      className={`grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl ${
        active ? 'bg-[#F5B82E] text-slate-950' : 'bg-[#001A33] text-[#F5B82E]'
      }`}
    >
      <Icon className="h-5 w-5" />
    </div>
  );
}

function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <PhoneShell dark>
      <div className="relative h-full overflow-hidden bg-[#001A33] px-9 py-12">
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full border border-[#F5B82E]/20" />
        <div className="absolute -right-14 top-0 h-[640px] w-24 rotate-[27deg] bg-[#F5B82E]/10" />
        <div className="absolute bottom-0 left-0 h-64 w-full bg-gradient-to-t from-black/25 to-transparent" />

        <div className="relative z-10 flex h-full flex-col">
          <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <div className="mx-auto mb-5 flex h-32 w-64 items-center justify-center rounded-3xl bg-white/5 p-2 shadow-xl">
              <img
                src={gbLogo}
                alt="GB Gaming Sports Media"
                className="h-auto w-[115%] max-w-none object-contain"
              />
            </div>
          </div>

          <div className="mt-auto">
            <h1 className="text-4xl font-black leading-tight tracking-tight">
              Welcome to <span className="text-[#F5B82E]">GB Gaming</span>{' '}
              Sports Media
            </h1>
            <div className="mt-5 h-1 w-20 rounded-full bg-[#F5B82E]" />
            <p className="mt-6 text-lg leading-7 text-white/80">
              Custom multimedia slideshows crafted for your events, teams, and
              unforgettable moments.
            </p>
            <div className="mt-10 flex justify-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5B82E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            </div>
            <div className="mt-10">
              <GoldButton onClick={onStart}>Get Started</GoldButton>
            </div>
          </div>
        </div>
      </div>
    </PhoneShell>
  );
}

function HomeScreen({ onSelect }: { onSelect: (id: string) => void }) {
  const popular = services.slice(0, 4);
  return (
    <PhoneShell>
      <div className="flex h-full flex-col bg-[#F6F7FA]">
        <div className="px-5 pb-3 pt-7">
          <div className="mb-5 flex items-center justify-between">
            <Menu className="h-6 w-6" />
            <Bell className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-black">Hi, Game Changer</h2>
          <p className="text-sm text-slate-500">Let's create something epic.</p>
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <Search className="h-5 w-5 text-slate-400" />
            <input
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              placeholder="Search services, events, and more…"
            />
            <SlidersHorizontal className="h-5 w-5 text-slate-600" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-3">
          <div className="mb-3 mt-2 flex items-center justify-between">
            <h3 className="font-black">Featured Services</h3>
            <button className="text-sm font-bold text-[#D99812]">
              View all
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {services.slice(0, 3).map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => onSelect(service.id)}
                  className="rounded-2xl bg-[#001A33] p-4 text-center text-white shadow-lg shadow-slate-900/10 transition hover:scale-[1.02]"
                >
                  <Icon className="mx-auto mb-3 h-8 w-8 text-[#F5B82E]" />
                  <div className="text-xs font-bold leading-tight">
                    {service.title.replace(' Slideshow', '')}
                  </div>
                </button>
              );
            })}
          </div>

          <h3 className="mb-3 mt-6 font-black">Browse by Category</h3>
          <div className="grid grid-cols-4 gap-2">
            {categories.map(([name, Icon]) => (
              <button
                key={name}
                className="rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm transition hover:border-[#F5B82E]"
              >
                <Icon className="mx-auto mb-2 h-5 w-5" />
                <div className="text-xs font-bold">{name}</div>
              </button>
            ))}
          </div>

          <h3 className="mb-3 mt-6 font-black">Popular Offerings</h3>
          <div className="space-y-3">
            {popular.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => onSelect(service.id)}
                  className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:shadow-md"
                >
                  <MiniIcon icon={Icon} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-black">
                      {service.title}
                    </div>
                    <div className="truncate text-xs text-slate-500">
                      {service.subtitle}
                    </div>
                  </div>
                  {service.badge && (
                    <span className="rounded-full bg-[#F5B82E]/25 px-2 py-1 text-[10px] font-black text-[#8A5E00]">
                      {service.badge}
                    </span>
                  )}
                  <ChevronRight className="h-5 w-5 text-slate-500" />
                </button>
              );
            })}
          </div>
        </div>
        <BottomNav />
      </div>
    </PhoneShell>
  );
}

function BottomNav() {
  const items: [React.ElementType, string, boolean][] = [
    [Home, 'Home', true],
    [ShoppingBag, 'Orders', false],
    [Heart, 'Favorites', false],
    [MessageCircle, 'Messages', false],
    [User, 'Profile', false],
  ];
  return (
    <div className="grid grid-cols-5 border-t border-slate-200 bg-white px-3 py-3">
      {items.map(([Icon, label, active]) => (
        <button
          key={label}
          className={`grid place-items-center gap-1 text-[11px] font-bold ${
            active ? 'text-[#D99812]' : 'text-slate-500'
          }`}
        >
          <Icon className="h-5 w-5" />
          {label}
        </button>
      ))}
    </div>
  );
}

type Service = (typeof services)[number];

function ServiceDetail({
  service,
  onBack,
  onBook,
}: {
  service: Service;
  onBack: () => void;
  onBook: () => void;
}) {
  const HeroIcon = service.heroIcon;
  return (
    <PhoneShell>
      <div className="flex h-full flex-col bg-white">
        <div className="relative bg-[#001A33] px-5 pb-9 pt-7 text-white">
          <div className="absolute inset-x-0 bottom-0 h-10 translate-y-1/2 rounded-b-[50%] bg-white" />
          <div className="relative z-10 mb-7 flex items-center justify-between">
            <button onClick={onBack}>
              <ArrowLeft className="h-6 w-6" />
            </button>
            <Heart className="h-6 w-6" />
          </div>
          <div className="relative z-10 text-center">
            <h1 className="text-2xl font-black leading-tight tracking-tight">
              {service.title}
            </h1>
            <p className="mt-2 font-bold text-[#F5B82E]">{service.subtitle}</p>
          </div>
          <div className="relative z-10 mt-6 overflow-hidden rounded-3xl border border-white/10 bg-[#031F3F] p-7 shadow-2xl">
            <div className="absolute -left-10 top-0 h-28 w-28 rounded-full bg-[#F5B82E]/10" />
            <div className="absolute right-6 top-6 h-16 w-24 rotate-[-18deg] border-t-4 border-[#F5B82E]" />
            <div className="grid place-items-center">
              <HeroIcon className="h-20 w-20 text-[#F5B82E]" />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-3 pt-8">
          <p className="text-sm leading-6 text-slate-600">
            {service.description}
          </p>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="space-y-3">
              {service.features.map(([Icon, title, copy]) => (
                <div key={title as string} className="flex gap-3">
                  <MiniIcon icon={Icon as React.ElementType} />
                  <div>
                    <div className="text-sm font-black">{title as string}</div>
                    <div className="text-xs leading-5 text-slate-500">
                      {copy as string}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="grid grid-cols-[1fr_1.4fr] gap-4">
              <div className="border-r border-slate-200 pr-4">
                <div className="text-xs text-slate-500">Starting at</div>
                <div className="text-3xl font-black text-[#001A33]">
                  ${service.price}
                </div>
              </div>
              <div className="space-y-2">
                {service.includes.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-semibold"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#D99812]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 pt-2">
          <GoldButton onClick={onBook}>Get Started</GoldButton>
        </div>
      </div>
    </PhoneShell>
  );
}

function BookingScreen({
  service,
  onBack,
}: {
  service: Service;
  onBack: () => void;
}) {
  const [step, setStep] = useState(1);
  const total = 3;
  return (
    <PhoneShell>
      <div className="flex h-full flex-col bg-[#F6F7FA]">
        <div className="bg-[#001A33] px-5 pb-7 pt-7 text-white">
          <button onClick={onBack} className="mb-6">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-2xl font-black">Start Your Project</h1>
          <p className="mt-1 text-sm text-white/70">{service.title}</p>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#F5B82E] transition-all duration-500"
              style={{ width: `${(step / total) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-black">Project Details</h2>
              <p className="mt-1 text-sm text-slate-500">
                Tell us what you're creating.
              </p>
              <div className="mt-5 space-y-3">
                {[
                  'Sport or event type',
                  'Project deadline',
                  'Preferred style',
                  'Music vibe',
                ].map((label) => (
                  <label
                    key={label}
                    className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="text-xs font-black uppercase tracking-wide text-slate-400">
                      {label}
                    </div>
                    <input
                      className="mt-2 w-full bg-transparent text-sm outline-none"
                      placeholder={`Enter ${label.toLowerCase()}`}
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-black">Upload Media</h2>
              <p className="mt-1 text-sm text-slate-500">
                Add photos, video clips, logos, and notes.
              </p>
              <div className="mt-5 grid place-items-center rounded-3xl border-2 border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
                <Upload className="mb-4 h-12 w-12 text-[#D99812]" />
                <div className="font-black">Upload Photos & Videos</div>
                <div className="mt-2 text-sm text-slate-500">
                  Drag files here or connect a folder link.
                </div>
              </div>
              <label className="mt-4 block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-black uppercase tracking-wide text-slate-400">
                  Special notes
                </div>
                <textarea
                  className="mt-2 h-28 w-full resize-none bg-transparent text-sm outline-none"
                  placeholder="Player names, key moments, music ideas, captions, anything important…"
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-black">Review Package</h2>
              <p className="mt-1 text-sm text-slate-500">
                Confirm the starting package and submit.
              </p>
              <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <MiniIcon icon={service.icon} />
                  <div>
                    <div className="font-black">{service.title}</div>
                    <div className="text-sm text-slate-500">
                      Starting at ${service.price}
                    </div>
                  </div>
                </div>
                <div className="my-5 h-px bg-slate-200" />
                <div className="space-y-2">
                  {service.includes.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm font-semibold"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#D99812]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-[#001A33] p-4 text-sm leading-6 text-white">
                Next step: connect this screen to Stripe, PayPal, Venmo, or a
                quote request form.
              </div>
            </div>
          )}
        </div>

        <div className="bg-white p-5">
          <button
            onClick={() =>
              step < total ? setStep(step + 1) : alert('Project submitted!')
            }
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F5B82E] px-5 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:scale-[1.01] active:scale-[0.99]"
          >
            {step < total ? 'Continue' : 'Submit Project'}
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </PhoneShell>
  );
}

function DesktopPreview() {
  const [screen, setScreen] = useState('welcome');
  const [selectedId, setSelectedId] = useState('game-day');
  const selected = useMemo(
    () => services.find((s) => s.id === selectedId) || services[0],
    [selectedId]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 px-6 py-8 text-slate-950">
      <div className="mx-auto mb-8 max-w-6xl">
        <div className="rounded-[2rem] bg-[#001A33] p-6 text-white shadow-2xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-black uppercase tracking-[0.3em] text-[#F5B82E]">
                GB Gaming Sports Media
              </div>
              <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                App Prototype
              </h1>
              <p className="mt-2 max-w-2xl text-white/70">
                Browse the mobile app flow: welcome, home, service pages, and
                project booking.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['welcome', 'Welcome'],
                  ['home', 'Home'],
                  ['detail', 'Service'],
                  ['book', 'Booking'],
                ] as [string, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setScreen(id)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    screen === id
                      ? 'bg-[#F5B82E] text-slate-950'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[420px_1fr]">
        <div>
          {screen === 'welcome' && (
            <WelcomeScreen onStart={() => setScreen('home')} />
          )}
          {screen === 'home' && (
            <HomeScreen
              onSelect={(id) => {
                setSelectedId(id);
                setScreen('detail');
              }}
            />
          )}
          {screen === 'detail' && (
            <ServiceDetail
              service={selected}
              onBack={() => setScreen('home')}
              onBook={() => setScreen('book')}
            />
          )}
          {screen === 'book' && (
            <BookingScreen
              service={selected}
              onBack={() => setScreen('detail')}
            />
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="text-2xl font-black">Build Plan</h2>
            <p className="mt-2 text-slate-600">
              This prototype is ready to become a real no-code app, Canva
              website flow, or custom React/React Native app.
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {(
                [
                  [
                    'MVP Goal',
                    'Let customers choose a service, submit details, upload media, and start an order.',
                  ],
                  [
                    'Best First Build',
                    'Canva website + Jotform/Typeform + Stripe/PayPal + Google Drive/Dropbox upload.',
                  ],
                  [
                    'No-Code App',
                    'Glide, Softr, Bubble, or FlutterFlow once the service flow is validated.',
                  ],
                  [
                    'Future Custom App',
                    'React Native, Supabase/Firebase, Stripe, storage, messaging, and admin dashboard.',
                  ],
                ] as [string, string][]
              ).map(([title, copy]) => (
                <div key={title} className="rounded-2xl bg-slate-50 p-4">
                  <div className="font-black">{title}</div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">
                    {copy}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="text-2xl font-black">Services Included</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    onClick={() => {
                      setSelectedId(service.id);
                      setScreen('detail');
                    }}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3 text-left transition hover:border-[#F5B82E] hover:shadow-md"
                  >
                    <MiniIcon icon={Icon} />
                    <div>
                      <div className="text-sm font-black">{service.title}</div>
                      <div className="text-xs text-slate-500">
                        Starting at ${service.price}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return <DesktopPreview />;
}
