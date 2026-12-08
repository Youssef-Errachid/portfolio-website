import { useEffect, useRef } from 'react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const weekday = (date) => new Date(`${date}T00:00:00Z`).getUTCDay();
const monthOf = (date) => new Date(`${date}T00:00:00Z`).getUTCMonth();

/** GitHub-style contribution heatmap. */
export default function ContributionGraph({ calendar }) {
  const scrollRef = useRef(null);

  // On small screens, start scrolled to the most recent weeks
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [calendar]);

  if (!calendar?.weeks?.length) return null;

  const max = Math.max(1, ...calendar.weeks.flat().map((d) => d.count));
  const level = (count) => (count === 0 ? 0 : Math.min(4, Math.ceil((count / max) * 4)));

  // Month label above the first week of each month
  const monthLabels = calendar.weeks.map((week, i) => {
    const m = monthOf(week[0].date);
    const prev = i > 0 ? monthOf(calendar.weeks[i - 1][0].date) : null;
    return m !== prev ? MONTHS[m] : '';
  });

  return (
    <div className="gh-cal-wrap">
      <p className="gh-subtitle gh-cal-title">
        <strong>{calendar.total}</strong> contributions {calendar.label}
      </p>

      <div className="gh-cal-scroll" ref={scrollRef}>
        <div className="gh-cal-months" style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, var(--cell))` }}>
          {monthLabels.map((label, i) => (
            <span key={i}>{label}</span>
          ))}
        </div>

        <div className="gh-cal" style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, var(--cell))` }}>
          {calendar.weeks.map((week, w) =>
            week.map((day) => (
              <span
                key={day.date}
                className={`gh-cell lvl-${level(day.count)}`}
                style={{ gridColumn: w + 1, gridRow: weekday(day.date) + 1 }}
                title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
              ></span>
            ))
          )}
        </div>
      </div>

      <div className="gh-cal-legend">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`gh-cell lvl-${l}`}></span>
        ))}
        More
      </div>
    </div>
  );
}
