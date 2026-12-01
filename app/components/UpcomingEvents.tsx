'use client';

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Link from 'next/link';

export interface Event {
  id: number;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  contact: string;
  imageUrl: string;
  isVirtualNoEvents?: boolean;
}

export function todayIsoDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Single-day events end on `date`. A later `endDate` keeps a running event current. */
export function eventEndIso(event: Event): string {
  return event.endDate || event.date || '';
}

export function isCurrentEvent(event: Event, today = todayIsoDate()): boolean {
  const end = eventEndIso(event);
  return Boolean(end) && end >= today;
}

function nextCalendarDay(iso: string) {
  const [year, month, day] = iso.split('T')[0].split('-').map(Number);
  const date = new Date(year, (month || 1) - 1, day || 1);
  date.setDate(date.getDate() + 1);
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
}

/** All-day Google Calendar link. These listings have a date and no start time. */
export function alumniCalendarHref(event: Event): string | null {
  if (!event.date || !isCurrentEvent(event)) return null;
  const start = event.date.split('T')[0].replace(/-/g, '');
  const end = nextCalendarDay(event.endDate || event.date);
  const text = encodeURIComponent(event.title);
  const details = encodeURIComponent(event.contact || '');
  const location = encodeURIComponent(event.location || '');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
}

export const events: Event[] = [
  {
    id: 2,
    title: "S.H School Golden Jubilee celebration",
    date: "2024-01-19",
    location: "Sacred Heart English Medium HSS, Moolamattom, Kerala 685589",
    contact: "TOM MATHEW THEKKEDEM - 486 255 2001",
    imageUrl: "/img/event_small/event_carousel_jubilee_January_18_png.png",
  },
  {
    id: 3,
    title: "ALUMNI INAUGURATION",
    date: "2019-04-29",
    location: "Sacred Heart English Medium HSS, Moolamattom, Kerala 685589",
    contact: "TOM MATHEW THEKKEDEM - 486 255 2001",
    imageUrl: "/img/event_small/event_carousel_logo.png",
  },
  {
    id: 4,
    title: "Honoring & Paying Tribute to Rev Sr. Johnes",
    date: "2019-04-29",
    location: "Sacred Heart English Medium HSS, Moolamattom",
    contact: "Founder of SHEMHSS - ALL ARE INVITED!",
    imageUrl: "/img/event_small/event_carousel_Sr_Jones_Tribute.jpg",
  },
  {
    id: 5,
    title: "Alumni Annual Meet 2023",
    date: "2023-12-15",
    location: "Sacred Heart English Medium HSS, Moolamattom",
    contact: "Alumni Association Office",
    imageUrl: "/img/event_small/ph1.jpg",
  },
  // {
  //   id: 6,
  //   title: "Career Guidance Workshop",
  //   date: "2023-09-28",
  //   location: "Sacred Heart English Medium HSS, Moolamattom",
  //   contact: "Career Guidance Cell",
  //   imageUrl: "/img/event_small/ph2.jpg",
  // },
  // {
  //   id: 7,
  //   title: "Career Guidance Workshop",
  //   date: "2023-09-28",
  //   location: "Sacred Heart English Medium HSS, Moolamattom",
  //   contact: "Career Guidance Cell",
  //   imageUrl: "/img/event_small/ph2.jpg",
  // }
];

export default function UpcomingEvents() {
  const publishedEvents = events.filter((event) => event.date);
  const hasCurrentEvent = publishedEvents.some((event) => isCurrentEvent(event));
  const [initialSlide, setInitialSlide] = useState(0);
  const [isLastSlide, setIsLastSlide] = useState(false);

  useEffect(() => {
    setInitialSlide(Math.max(publishedEvents.length - 1, 0));
  }, [publishedEvents.length]);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-').map(Number);
    if (!year || !month || !day) return dateString;
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <section className="bg-gray-50 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-[#40E0D0] mb-4 text-center">
          {hasCurrentEvent ? 'Upcoming Events' : 'Alumni Events'}
        </h2>
        <div className="w-full flex justify-center">
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            spaceBetween={20}
            slidesPerView={1}
            initialSlide={initialSlide}
            className="w-full max-w-[600px] h-[220px] relative group"
            onSlideChange={(swiper) => {
              setIsLastSlide(swiper.isEnd);
            }}
          >
            {publishedEvents.map((event) => {
              const calendarHref = alumniCalendarHref(event);
              return (
              <SwiperSlide key={event.id}>
                {!isLastSlide && (
                  <div className="relative block p-2 h-full">
                    <Link href="/events" className="block h-full">
                      <div className="relative h-full rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
                        {/* Full color background image */}
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Bottom gradient overlay for text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        {/* Text content */}
                        <div className="relative h-full flex flex-col justify-end p-4">
                          <h3 className="text-sm font-bold text-white mb-1 line-clamp-2">
                            {event.title}
                          </h3>
                          <p className="text-xs text-gray-200">
                            {formatDate(event.date)}
                          </p>
                        </div>
                      </div>
                    </Link>
                    {calendarHref ? (
                      <a
                        href={calendarHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-5 right-5 z-10 rounded bg-white/95 px-2 py-1 text-xs font-semibold text-gray-900 shadow"
                        onClick={(eventClick) => eventClick.stopPropagation()}
                      >
                        Add to Calendar
                      </a>
                    ) : null}
                  </div>
                )}
                {isLastSlide && (
                  <div className="block p-2 h-full">
                    <div className="relative h-full rounded-lg overflow-hidden shadow-lg">
                      {/* Full color background image */}
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Bottom gradient overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      {/* Text content */}
                      <div className="relative h-full flex flex-col justify-end p-4">
                        <h3 className="text-sm font-bold text-white mb-1 line-clamp-2">
                          {event.title}
                        </h3>
                        <p className="text-xs text-gray-200">
                          {formatDate(event.date)}
                        </p>
                        {calendarHref ? (
                          <a
                            href={calendarHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 self-start rounded bg-white/95 px-2 py-1 text-xs font-semibold text-gray-900"
                          >
                            Add to Calendar
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
              );
            })}
            <div className="swiper-button-prev !w-8 !h-8 !bg-white !rounded-full !shadow-md after:!text-sm after:!text-gray-600"></div>
            <div className="swiper-button-next !w-8 !h-8 !bg-white !rounded-full !shadow-md after:!text-sm after:!text-gray-600"></div>
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .swiper-button-prev,
        .swiper-button-next {
          opacity: 1;
        }

        .swiper-button-disabled {
          opacity: 0.35 !important;
        }
      `}</style>
    </section>
  );
}