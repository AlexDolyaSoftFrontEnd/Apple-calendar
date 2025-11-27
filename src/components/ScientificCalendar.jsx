"use client";

import clsx from "clsx";
import { useMemo, useState } from "react";

import {
    faChevronLeft,
    faChevronRight,
    faCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ScientificCalendar() {
  // ====== МЕСЯЦЫ ======
  const months = [
    { name: "Ноябрь", days: 30, month: 11, year: 2025 },
    { name: "Декабрь", days: 31, month: 12, year: 2025 },
    { name: "Январь", days: 31, month: 1, year: 2026 },
  ];

  const [monthIndex, setMonthIndex] = useState(0);
  const currentMonth = months[monthIndex];

  // ====== ВЫБРАННЫЙ ДЕНЬ / СЛАЙД ======
  const [selectedDay, setSelectedDay] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  // ====== ХЕЛПЕР ДЛЯ КАРТИНОК ПО TITLE (Unsplash-like) ======
  const getImageByTitle = (title) => {
    return `https://source.unsplash.com/1200x800/?${encodeURIComponent(
      title
    )}`;
  };

  // ====== СОБЫТИЯ (картинки по URL) ======
  const events = useMemo(
    () => [
      {
        date: "26.11.2025",
        title: "Конгресс молодых ученых",
        img: "https://picsum.photos/seed/congress/1200/800",
        type: "red",
      },
      {
        date: "20-23.11.2025",
        title: "Форум инноваций",
        img: "https://picsum.photos/seed/innovation/1200/800",
        type: "blue",
      },
      {
        date: "18.11.2025",
        title: "Научная конференция",
        img: "https://picsum.photos/seed/conference/1200/800",
        type: "purple",
      },
      {
        date: "14.12.2025",
        title: "Зимний научный форум",
        img: "https://picsum.photos/seed/winter-forum/1200/800",
        type: "blue",
      },
      {
        date: "7.01.2026",
        title: "Наука и будущее",
        img: "https://picsum.photos/seed/future-science/1200/800",
        type: "red",
      },
    ],
    []
  );

  // ====== ПОДСВЕТКА ДНЕЙ (как Apple Calendar) ======
  const highlightMap = useMemo(() => {
    const map = {};

    events.forEach((e) => {
      const [day, m, y] = e.date.split(".").map(Number);

      if (m === currentMonth.month && y === currentMonth.year) {
        if (e.date.includes("-")) {
          const [range] = e.date.split(".");
          const [from, to] = range.split("-").map(Number);
          for (let d = from; d <= to; d++) map[d] = e.type;
        } else {
          map[day] = e.type;
        }
      }
    });

    return map;
  }, [events, currentMonth]);

  // ====== ДНИ МЕСЯЦА ======
  const days = Array.from({ length: currentMonth.days }, (_, i) => i + 1);

  // ====== ПОПАДАНИЕ В ДАТУ ======
  function dateMatches(day, eventDate) {
    const [d, m, y] = eventDate.split(".").map(Number);

    if (m !== currentMonth.month || y !== currentMonth.year) return false;

    if (eventDate.includes("-")) {
      const [range] = eventDate.split(".");
      const [from, to] = range.split("-").map(Number);
      return day >= from && day <= to;
    }

    return d === day;
  }

  // ====== ФИЛЬТРАЦИЯ СОБЫТИЙ ======
  const filteredEvents = selectedDay
    ? events.filter((ev) => dateMatches(selectedDay, ev.date))
    : events.filter((ev) => {
        const [, m, y] = ev.date.split(".").map(Number);
        return m === currentMonth.month && y === currentMonth.year;
      });

  // ====== СМЕНА ДНЯ ======
  const handleDaySelect = (d) => {
    setSelectedDay(d);
    setSlideIndex(0);
  };

  // ====== ПЕРЕКЛЮЧЕНИЕ МЕСЯЦЕВ ======
  const changeMonth = (dir) => {
    const newIndex = monthIndex + dir;
    if (newIndex < 0 || newIndex >= months.length) return;

    setMonthIndex(newIndex);
    setSelectedDay(null);
    setSlideIndex(0);
  };

  // ====== ПЕРЕКЛЮЧЕНИЕ СОБЫТИЙ (ручной слайдер) ======
  const nextSlide = () => {
    if (slideIndex < filteredEvents.length - 1) {
      setSlideIndex(slideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (slideIndex > 0) {
      setSlideIndex(slideIndex - 1);
    }
  };

  const currentEvent = filteredEvents[slideIndex];

  return (
    <div className="calendar-container-ios">
      {/* LEFT — APPLE CALENDAR GRID */}
      <div className="calendar-left-ios">
        <div className="ios-calendar-header">
          <button className="ios-nav-btn" onClick={() => changeMonth(-1)}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>

          <div className="ios-month-title">
            {currentMonth.name} {currentMonth.year}
          </div>

          <button className="ios-nav-btn" onClick={() => changeMonth(1)}>
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>

        {/* DAYS ROW LABEL */}
        <div className="ios-week-row">
          <span>Пн</span>
          <span>Вт</span>
          <span>Ср</span>
          <span>Чт</span>
          <span>Пт</span>
          <span>Сб</span>
          <span>Вс</span>
        </div>

        <div className="ios-days-grid">
          {days.map((d) => {
            const eventType = highlightMap[d];
            const isSelected = d === selectedDay;

            return (
              <div
                key={d}
                onClick={() => handleDaySelect(d)}
                className={clsx("ios-day", isSelected && "ios-day-selected")}
              >
                <span>{d}</span>

                {/* DOT (Apple-style event marker) */}
                {eventType && (
                  <FontAwesomeIcon
                    className={clsx("ios-event-dot", `ios-dot-${eventType}`)}
                    icon={faCircle}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT — EVENT VIEW */}
      <div className="calendar-right-ios fade-slide">
        {filteredEvents.length === 0 ? (
          <div className="ios-no-events">Нет событий</div>
        ) : (
          <div className="ios-event-card">
            <h2 className="ios-event-title">{currentEvent.title}</h2>
            <div className="ios-event-date">{currentEvent.date}</div>

            <div className="ios-event-img-wrap">
              <img
                src={currentEvent.img || getImageByTitle(currentEvent.title)}
                alt={currentEvent.title}
                onError={(e) => {
                  e.currentTarget.src = getImageByTitle(currentEvent.title);
                }}
              />
            </div>

            {filteredEvents.length > 1 && (
              <div className="ios-slide-controls">
                <button onClick={prevSlide} disabled={slideIndex === 0}>
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <span>
                  {slideIndex + 1} / {filteredEvents.length}
                </span>

                <button
                  onClick={nextSlide}
                  disabled={slideIndex === filteredEvents.length - 1}
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

