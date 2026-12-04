"""Render both profile calendars from the same anonymous GitHub contribution data."""
from datetime import date, datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
import argparse
import calendar
import json
import os
import re
import urllib.request
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "https://github.com/users/pbmediallc/contributions"
DAY = timedelta(days=1)
# Display the week containing the end of April; the exact project-start day is unknown.
APRIL_END = date(2026, 4, 30)
PROJECT_WEEK = APRIL_END - APRIL_END.weekday() * DAY
# Earliest nonzero square in the verified GitHub snapshot. Earlier API evidence wins.
FIRST_CONFIRMED = date(2026, 6, 22)
MONTHS = ("Jan", "Feb", "Mär", "Apr", "Mai", "Juni", "Juli", "Aug", "Sep", "Okt", "Nov", "Dez")
# GitHub embeds SVGs as images. Their media query inherits the page's active color scheme.
STYLE = """<style>
text{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif}
.value{fill:#1f2328;font-weight:600;letter-spacing:-2px}
.label{fill:#1f2328}.muted{fill:#57606a}
.phase-outline{stroke:#7b9999;stroke-opacity:.6}.hatch{stroke:#658a8a;stroke-opacity:.45}
rect{stroke:#1f2328;stroke-opacity:.065;stroke-width:1}
.l0{fill:#e9edf1}.l1{fill:#b5e8df}.l2{fill:#6ac7b9}.l3{fill:#278f83}.l4{fill:#09655e}
@media(prefers-color-scheme:dark){
.value,.label{fill:#f0f6fc}.muted{fill:#a0aab5}
.phase-outline{stroke:#678c8c;stroke-opacity:.7}.hatch{stroke:#719393;stroke-opacity:.42}
rect{stroke:#f0f6fc;stroke-opacity:.07}
.l0{fill:#1c232c}.l1{fill:#15595d}.l2{fill:#178480}.l3{fill:#40b9aa}.l4{fill:#a1f1d4}
}
</style>"""


class CalendarParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cells = {}
        self.counts = {}
        self.tooltip = None
        self.parts = []

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == "td" and "data-date" in attr:
            self.cells[attr["id"]] = (date.fromisoformat(attr["data-date"]), int(attr["data-level"]))
        if tag == "tool-tip" and attr.get("for") in self.cells:
            self.tooltip = attr["for"]
            self.parts = []

    def handle_data(self, data):
        if self.tooltip is not None:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "tool-tip" and self.tooltip is not None:
            label = "".join(self.parts).strip()
            match = re.match(r"^(No|[0-9][0-9,]*) contributions? on ", label)
            if not match:
                raise ValueError("GitHub returned an unrecognized contribution tooltip")
            count = match[1]
            self.counts[self.tooltip] = 0 if count == "No" else int(count.replace(",", ""))
            self.tooltip = None

    def days(self):
        if not self.cells or self.cells.keys() != self.counts.keys():
            raise ValueError("Incomplete public GitHub contribution calendar")
        result = {}
        for key, (day, level) in self.cells.items():
            count = self.counts[key]
            if day in result or not 0 <= level < 5 or (count == 0) != (level == 0):
                raise ValueError("Inconsistent public GitHub day")
            result[day] = (count, level)
        return result


def fetch_days(year=None):
    # The public profile is the source of truth. Never pass account credentials.
    request = urllib.request.Request(SOURCE if year is None else f"{SOURCE}?to={year}-12-31", headers={"Accept-Language": "en-US", "User-Agent": "pbmediallc-profile-calendar"})
    with urllib.request.urlopen(request, timeout=30) as response:
        parser = CalendarParser()
        parser.feed(response.read().decode("utf-8"))
        parser.close()
        return parser.days()


def window(end):
    previous_day = min(end.day, calendar.monthrange(end.year - 1, end.month)[1])
    first = end.replace(year=end.year - 1, day=previous_day) + DAY
    return [first + i * DAY for i in range((end - first).days + 1)]


def number(value):
    return f"{value:,}".replace(",", ".")


def short_date(day):
    return f"{day.day}. {MONTHS[day.month - 1]} {day.year}"


def label(x, y, value, size, kind="muted", **attrs):
    style = " ".join(f'{key.replace("_", "-")}="{value}"' for key, value in attrs.items())
    return f'<text x="{x}" y="{y}" font-size="{size}" class="{kind}" {style}>{value}</text>'


def grid(days, data, y, width, row_pitch, tracking_start):
    origin = days[0] - days[0].weekday() * DAY
    x = 30
    columns = (days[-1] - origin).days // 7 + 1
    pitch = (width - x) / columns
    cell_width, cell_height = pitch - 3, row_pitch - 3
    rows = []
    # A single hatched span represents the project phase, not a tally for individual days.
    phase_days = [day for day in days if day < tracking_start]
    if phase_days:
        span = (phase_days[-1] - origin).days + 1
        full_weeks, extra_days = divmod(span, 7)
        for offset, weeks, weekdays in [(0, full_weeks, 7), (full_weeks, 1, extra_days)]:
            if weeks and weekdays:
                rows.append(f'<rect x="{x+offset*pitch:.2f}" y="{y}" width="{weeks*pitch-3:.2f}" '
                            f'height="{weekdays*row_pitch-3}" rx="3" fill="url(#phase)" class="phase-outline">'
                            '<title>Projektphase vor dem ersten GitHub-Beitrag · ohne Tageszählung</title></rect>')
    previous_label_x = -100
    for day in days:
        column = (day - origin).days // 7
        cx, cy = x + column * pitch, y + day.weekday() * row_pitch
        if day.day == 1 or (day == days[0] and day.day <= 18):
            label_x = min(cx, width - 12)
            if label_x - previous_label_x >= 30:
                align = "end" if label_x > width - 35 else "start"
                rows.append(label(round(label_x, 2), y - 8, MONTHS[day.month - 1], 13, text_anchor=align))
                previous_label_x = label_x
        if day < tracking_start:
            continue
        count, level = data[day]
        attributes = f'data-day="{day.isoformat()}" data-level="{level}"'
        detail = f"Aktivitätsstufe {level} von 4"
        if count is not None:
            attributes += f' data-count="{count}"'
            detail = f"{count} " + ("Beitrag" if count == 1 else "Beiträge")
        rows.append(f'<rect {attributes} x="{cx:.2f}" y="{cy}" width="{cell_width:.2f}" height="{cell_height}" rx="2" class="l{level}">'
                    f'<title>{short_date(day)} · {detail}</title></rect>')
    for offset, name in [(0, "Mo"), (3, "Do"), (6, "So")]:
        rows.append(label(x - 7, y + offset * row_pitch + cell_height - 1, name, 11, text_anchor="end"))
    return rows


def render(days, data, mobile=False, snapshot_total=None):
    active_days = [day for day in days if data[day][1] > 0]
    active = len(active_days)
    if snapshot_total is None:
        total = sum(data[day][0] for day in days)
        best_day = max(days, key=lambda day: data[day][0])
        peak = data[best_day][0]
        third_metric = (peak, "Spitzentag")
        detail = f"Höchster Tageswert: {peak}."
    else:
        total = snapshot_total
        weeks = len({day - day.weekday() * DAY for day in active_days})
        third_metric = (weeks, "Aktive Wochen")
        detail = f"{weeks} aktive Wochen. Tagesfarben aus dem GitHub-Profil."
    tracking_start = min([FIRST_CONFIRMED] + active_days)
    visible_start = min(PROJECT_WEEK, tracking_start)
    visible = [day for day in days if day >= visible_start]
    if not visible:
        visible = days
    phase_visible = visible[0] < tracking_start
    width = 420 if mobile else 1040
    row_pitch = 14 if mobile else 17
    origin = visible[0] - visible[0].weekday() * DAY
    weeks_shown = (visible[-1] - origin).days // 7 + 1
    bands = [visible]
    if mobile and weeks_shown > 36:
        split = origin + timedelta(weeks=(weeks_shown + 1) // 2)
        bands = [[d for d in visible if d < split], [d for d in visible if d >= split]]
    chart_y = (115 if mobile else 128) if phase_visible else (89 if mobile else 94)
    band_height = 7 * row_pitch + 25
    height = chart_y + (len(bands) - 1) * band_height + 7 * row_pitch + 23
    metric_x = [2, 145, 285] if mobile else [1, 248, 465]
    dates = f"{short_date(days[0])} – {short_date(days[-1])}"
    source = "snapshot" if snapshot_total is not None else "daily"
    context = "Projektstart Ende April 2026. Die Schraffur zeigt die Phase ohne Tageszählung. " if phase_visible else ""
    parts = [
        f'<svg data-source="{source}" data-total="{total}" xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">',
        '<title id="title">GitHub-Aktivität von Patrick Bresnigg</title>',
        f'<desc id="desc">{context}GitHub-Zählzeitraum {dates}. {number(total)} Beiträge, {active} aktive Tage. {detail}</desc>',
        STYLE,
        '<defs><pattern id="phase" width="9" height="9" patternUnits="userSpaceOnUse">'
        '<path d="M-2 2L2 -2M0 9L9 0M7 11L11 7" class="hatch" fill="none" stroke-width="1"/></pattern></defs>',
        "<g>",
    ]
    metric_y = 38 if mobile else 48
    for x, (value, name) in zip(metric_x, [(total, "GitHub-Beiträge"), (active, "Aktive Tage"), third_metric]):
        parts.append(label(x, metric_y, number(value), 43 if mobile else 53, "value"))
        parts.append(label(x, metric_y + 20, name, 15, "label"))
    if phase_visible:
        caption_y = 84 if mobile else 95
        parts.append(f'<rect x="2" y="{caption_y-11}" width="18" height="11" rx="2" fill="url(#phase)" class="phase-outline"/>')
        parts.append(label(28, caption_y, "Projektstart Ende April 2026 · ohne Tageszählung", 14))
    for index, band in enumerate(bands):
        parts.extend(grid(band, data, chart_y + index * band_height, width, row_pitch, tracking_start))
    footer_y = height - 4
    footnote = f"Stand {short_date(days[-1])}"
    if snapshot_total is None and peak:
        footnote = f"Spitzentag am {short_date(best_day)}"
    parts.append(label(1, footer_y, footnote, 12))
    legend_x = width - 158
    parts.append(label(legend_x, footer_y, "Weniger", 12))
    for i in range(5):
        parts.append(f'<rect x="{legend_x+49+i*14}" y="{footer_y-10}" width="10" height="10" rx="2" class="l{i}"/>')
    parts.append(label(legend_x+123, footer_y, "Mehr", 12))
    parts.extend(["</g>", "</svg>"])
    return "\n".join(parts) + "\n"


def load_snapshot():
    raw = json.loads((ROOT / "scripts/activity-snapshot.json").read_text())
    levels = {date.fromisoformat(k): (None, v) for k, v in raw["levels"].items()}
    days = window(date.fromisoformat(raw["end"]))
    if any(day not in levels for day in days) or any(level not in range(5) for _, level in levels.values()):
        raise ValueError("Unvollständiger Profilstand")
    if any(level for day, (_, level) in levels.items() if day not in days):
        raise ValueError("Die Profilgesamtsumme enthält Beiträge außerhalb des Zeitraums")
    return days, levels, raw["total"]


class RestrictedVisibility(Exception):
    """GitHub returned valid public data that excludes previously confirmed activity."""


def validate_visibility(days, data, previous):
    root = ElementTree.parse(previous).getroot()
    if root.get("data-source") == "snapshot":
        snapshot_days, levels, minimum = load_snapshot()
        active = [d for d in snapshot_days if levels[d][1]]
        reference_data = dict(data)
        for year in sorted({d.year for d in active if d not in data}):
            reference_data.update(fetch_days(year))
        observed = sum(reference_data[d][0] for d in active)
        if observed < minimum:
            raise RestrictedVisibility(f"GitHub liefert auf den bestätigten aktiven Tagen nur {observed} von "
                             f"mindestens {minimum} Beiträgen. Private contributions im Profil prüfen. "
                             "Der datierte Profilstand bleibt erhalten.")
        return
    # Compare the same finished days. A rolling-year total naturally falls as days age out.
    old = {
        date.fromisoformat(cell.attrib["data-day"]): int(cell.attrib["data-count"])
        for cell in root.iterfind(".//*[@data-count]")
    }
    if not old:
        raise ValueError("Grafik enthält keine bestätigten Tagesreferenzen. Vollständigen Kalender zuerst lokal prüfen.")
    overlap = [d for d in days[:-1] if d in old and old[d] > 0]
    if not overlap:
        return
    # Several references tolerate individual corrections to GitHub's historical counts.
    reference = sorted(overlap, key=lambda d: (old[d], d), reverse=True)[:3]
    if all(data[d][0] < old[d] for d in reference):
        raise RestrictedVisibility("Der anonyme GitHub-Kalender unterschreitet alle Tagesreferenzen. "
                         "Private contributions im GitHub-Profil prüfen. Vorhandene Grafiken bleiben erhalten.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--snapshot", action="store_true", help="Render the dated initial profile snapshot")
    args = parser.parse_args()
    snapshot_total = None
    if args.snapshot:
        days, data, snapshot_total = load_snapshot()
    else:
        days = window(datetime.now(timezone.utc).date())
        data = fetch_days()
        if any(day not in data for day in days):
            raise ValueError("GitHub has not yet returned the full date range; keeping existing charts")
        previous = ROOT / "assets/usage.svg"
        try:
            validate_visibility(days, data, previous)
        except RestrictedVisibility as error:
            latest = max(cell.attrib["data-day"] for cell in ElementTree.parse(previous).iterfind(".//*[@data-day]"))
            message = f"{error} Gezeigter Stand: {short_date(date.fromisoformat(latest))}."
            print(f"::warning title=Eingeschränkte Beitragsansicht::{message}")
            summary = os.environ.get("GITHUB_STEP_SUMMARY")
            if summary:
                with open(summary, "a", encoding="utf-8") as output:
                    output.write(f"### Bestehender Beitragskalender beibehalten\n\n{message}\n")
            return
    for name, mobile in [("usage.svg", False), ("usage-mobile.svg", True)]:
        (ROOT / "assets" / name).write_text(render(days, data, mobile, snapshot_total), encoding="utf-8")


if __name__ == "__main__":
    main()
