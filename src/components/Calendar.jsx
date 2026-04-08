import React, { useState, useEffect, useMemo } from 'react';
import './Calendar.css';

// Nature images from assets (All 4K/2K high resolution)
import m1 from '../assets/month-01.png';
import m2 from '../assets/month-02.jpg';
import m3 from '../assets/month-03.jpg';
import m4 from '../assets/month-04.jpg';
import m5 from '../assets/month-05.jpg';
import m6 from '../assets/month-06.jpg';
import m7 from '../assets/month-07.jpg';
import m8 from '../assets/month-08.jpg';
import m9 from '../assets/month-09.jpg';
import m10 from '../assets/month-10.jpg';
import m11 from '../assets/month-11.jpg';
import m12 from '../assets/month-12.jpg';

const HOLIDAYS = {
  "0-1": "New Year's Day",
  "0-15": "Martin Luther King Jr. Day",
  "1-14": "Valentine's Day",
  "1-19": "Presidents' Day",
  "2-17": "St. Patrick's Day",
  "4-27": "Memorial Day",
  "6-4": "Independence Day",
  "8-2": "Labor Day",
  "9-31": "Halloween",
  "10-11": "Veterans Day",
  "10-28": "Thanksgiving",
  "11-25": "Christmas Day"
};

const MONTH_IMAGES = [
  m1,  // Jan: Snowy Peak
  m2,  // Feb: Frosted Forest
  m3,  // Mar: Spring Buds
  m4,  // Apr: Cherry Blossoms
  m5,  // May: Brilliant Sun
  m6,  // Jun: Tropical Beach
  m7,  // Jul: Summer Coast
  m8,  // Aug: Sunset Sea
  m9,  // Sep: Misty Forest
  m10, // Oct: Vibrant Fall
  m11, // Nov: Foggy Pine
  m12  // Dec: Winter Night
];

const MONTH_THEMES = [
  "#3182ce", // Jan
  "#63b3ed", // Feb
  "#48bb78", // Mar
  "#f687b3", // Apr
  "#f6ad55", // May
  "#38b2ac", // Jun
  "#4299e1", // Jul
  "#ed8936", // Aug
  "#2c7a7b", // Sep
  "#dd6b20", // Oct
  "#4a5568", // Nov
  "#667eea"  // Dec
];

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selection, setSelection] = useState({ start: null, end: null });
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('calendar-notes-v3');
    return saved || '';
  });

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState('next');
  const [prevDate, setPrevDate] = useState(new Date());

  // Auto-save notes
  useEffect(() => {
    localStorage.setItem('calendar-notes-text', JSON.stringify(notes));
  }, [notes]);

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const daysInMonth = useMemo(() => new Date(year, month + 1, 0).getDate(), [month, year]);
  // Adjust to start with Monday (Monday is 0, Sunday is 6)
  const firstDayOfMonth = useMemo(() => {
    const day = new Date(year, month, 1).getDay();
    return (day + 6) % 7;
  }, [month, year]);

  // Unique image per month
  const getHeroImage = (d = currentDate) => MONTH_IMAGES[d.getMonth()];
  const getYear = (d = currentDate) => d.getFullYear();
  const getMonthName = (d = currentDate) => d.toLocaleString('default', { month: 'long' });
  const getMonthAccent = (d = currentDate) => MONTH_THEMES[d.getMonth()];

  const handleDateClick = (day) => {
    const clickedDate = new Date(year, month, day);

    if (!selection.start || (selection.start && selection.end)) {
      setSelection({ start: clickedDate, end: null });
    }
    else if (clickedDate < selection.start) {
      setSelection({ start: clickedDate, end: selection.start });
    }
    else {
      setSelection({ ...selection, end: clickedDate });
    }
  };

  // Auto-append selected range to notes
  useEffect(() => {
    if (selection.start && selection.end) {
      const rangeStr = `- Selected: ${selection.start.toLocaleDateString()} to ${selection.end.toLocaleDateString()}\n`;
      // Prevent immediate double-adding
      if (!notes.endsWith(rangeStr)) {
        setNotes(prev => prev + rangeStr);
      }
    }
  }, [selection, notes]);

  const isSelected = (d, day) => {
    const checkDate = new Date(d.getFullYear(), d.getMonth(), day);
    const t = checkDate.getTime();
    const st = selection.start?.getTime();
    const et = selection.end?.getTime();

    if (st === t) return 'start';
    if (et === t) return 'end';
    if (st && et && t > st && t < et) return 'range';
    return null;
  };

  const getHoliday = (d, day) => {
    return HOLIDAYS[`${d.getMonth()}-${day}`];
  };

  const renderDays = (d = currentDate) => {
    const dMonth = d.getMonth();
    const dYear = d.getFullYear();
    const dDaysInMonth = new Date(dYear, dMonth + 1, 0).getDate();
    const dFirstDayOfMonth = (new Date(dYear, dMonth, 1).getDay() + 6) % 7;

    const prevMonth = new Date(dYear, dMonth, 0);
    const prevMonthLastDay = prevMonth.getDate();

    const days = [];

    // Fill previous month gaps with actual dates
    for (let i = dFirstDayOfMonth - 1; i >= 0; i--) {
      const dayNum = prevMonthLastDay - i;
      days.push(
        <div key={`prev-${dayNum}`} className="calendar-day other-month">
          <span className="day-number">{dayNum}</span>
        </div>
      );
    }

    // Fill current month days
    const now = new Date();
    const isTodayLocal = (day) => day === now.getDate() && dMonth === now.getMonth() && dYear === now.getFullYear();

    for (let day = 1; day <= dDaysInMonth; day++) {
      const status = isSelected(d, day);
      const holiday = getHoliday(d, day);
      const today = isTodayLocal(day);

      const dayOfWeekIdx = (dFirstDayOfMonth + day - 1) % 7;
      const isWeekend = dayOfWeekIdx === 5 || dayOfWeekIdx === 6;

      days.push(
        <div
          key={day}
          className={`calendar-day ${status || ''} ${holiday ? 'holiday' : ''} ${today ? 'today-circle' : ''} ${isWeekend ? 'weekend' : ''}`}
          onClick={() => handleDateClick(day)}
          title={holiday || ''}
        >
          <span className="day-number">{day}</span>
          {holiday && <span className="holiday-dot"></span>}
        </div>
      );
    }

    // Fill next month dates to complete the 42-cell grid (6 rows)
    const totalCells = 42;
    const remainingCells = totalCells - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      days.push(
        <div key={`next-${i}`} className="calendar-day other-month">
          <span className="day-number">{i}</span>
        </div>
      );
    }

    return days;
  };

  const navigateMonth = (offset) => {
    if (isTransitioning) return;

    const targetDate = new Date(year, month + offset, 1);
    setDirection(offset > 0 ? 'next' : 'prev');
    setPrevDate(new Date(currentDate));
    setIsTransitioning(true);

    // For "Next", we want the target month in the background immediately
    // For "Prev", we keep the old month in background during the fall
    if (offset > 0) {
      setCurrentDate(targetDate);
    } else {
      // Delay the background update for "Prev" until the falling leaf is nearly landed
      setTimeout(() => setCurrentDate(targetDate), 1400);
    }

    setTimeout(() => {
      setIsTransitioning(false);
    }, 1500);
  };

  const clearAction = () => {
    // This clears both the calendar highlights and provides a fresh start for notes if desired
    setSelection({ start: null, end: null });
  };

  const goToToday = () => {
    const now = new Date();
    if (now.getMonth() === month && now.getFullYear() === year) return;

    const isNext = now > currentDate;
    setDirection(isNext ? 'next' : 'prev');
    setPrevDate(new Date(currentDate));
    setIsTransitioning(true);

    if (isNext) {
      setCurrentDate(now);
    } else {
      setTimeout(() => setCurrentDate(now), 1400);
    }

    setTimeout(() => {
      setIsTransitioning(false);
    }, 1500);
  };

  return (
    <div className="calendar-outer-wrapper">
      {/* Wall Hook Visual */}
      <div className="wall-hook"></div>

      <div className="calendar-wall">
        <div className="calendar-rings">
          {[...Array(12)].map((_, i) => <div key={i} className="ring"></div>)}
        </div>

        <div
          className="calendar-card"
          style={{ '--month-accent': getMonthAccent() }}
        >
          {/* Static Background Month */}
          <div className="calendar-hero">
            <img src={getHeroImage()} alt="Seasonal Hero" />
            <div className="calendar-month-overlay">
              <h1 className="hero-month-name">{monthNames[month]}</h1>
              <h2 className="hero-year">{year}</h2>
            </div>
          </div>

          <div className="calendar-content">
            <div className="calendar-main">
              <div className="calendar-weekdays">
                {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(dw => (
                  <div key={dw} className={`weekday ${dw === 'SAT' || dw === 'SUN' ? 'weekend-label' : ''}`}>{dw}</div>
                ))}
              </div>
              <div className="calendar-grid">
                {renderDays()}
              </div>
            </div>

            <div className="calendar-sidebar">
              <div className="side-header">
                <button onClick={() => navigateMonth(-1)} className="side-nav-btn" title="Previous Month">&lt;</button>
                <div className="side-month-info">
                  <div className="side-month-name" style={{ color: getMonthAccent() }}>{monthNames[month]}</div>
                  <div className="side-today-label">Today: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                </div>
                <button onClick={() => navigateMonth(1)} className="side-nav-btn" title="Next Month">&gt;</button>
              </div>
              <div className="notes-section">
                <div className="notes-header-row">
                  <h3 style={{ color: getMonthAccent() }}>Notes</h3>
                </div>
                <p className="selection-info" style={{ color: getMonthAccent(), textAlign: 'center' }}>
                  Monthly Reminders
                </p>
                <div className="notes-paper">
                  <textarea
                    className="notes-textarea"
                    placeholder="Type your notes here..."
                    spellCheck="false"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* The Flipping Leaf - Only visible during transition */}
          {isTransitioning && (
            <div
              className={`flipping-leaf leaf-${direction}`}
              style={{ '--month-accent': getMonthAccent(direction === 'next' ? prevDate : currentDate) }}
            >
              {/* Front of flipping leaf (showing old month for NEXT, or target month for PREV) */}
              <div className="leaf-front">
                <div className="calendar-hero">
                  <img src={getHeroImage(direction === 'next' ? prevDate : currentDate)} alt="Hero" />
                  <div className="calendar-month-overlay">
                    <h2>{getYear(direction === 'next' ? prevDate : currentDate)}</h2>
                    <h1>{getMonthName(direction === 'next' ? prevDate : currentDate).toUpperCase()}</h1>
                  </div>
                </div>
                <div className="calendar-content">
                  <div className="calendar-main">
                    <div className="calendar-weekdays">
                      {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(dw => (
                        <div key={dw} className={`weekday ${dw === 'SAT' || dw === 'SUN' ? 'weekend-label' : ''}`}>{dw}</div>
                      ))}
                    </div>
                    <div className="calendar-grid">
                      {renderDays(direction === 'next' ? prevDate : currentDate)}
                    </div>
                  </div>
                </div>
              </div>
              {/* Back of flipping leaf (usually blank paper) */}
              <div className="leaf-back"></div>
            </div>
          )}

          <div className="calendar-footer">
            <div className="nav-buttons">
              <button onClick={() => navigateMonth(-1)} className="nav-btn">Prev</button>
              <button onClick={goToToday} className="nav-btn today">Today</button>
              <button onClick={() => navigateMonth(1)} className="nav-btn">Next</button>
            </div>
            <button
              onClick={() => setSelection({ start: null, end: null })}
              className={`clear-btn ${selection.start ? 'active-selection' : ''}`}
            >
              Clear Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
