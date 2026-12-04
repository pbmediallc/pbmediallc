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
MONTHS = ("Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez")
COLORS = ("#1b3339", "#15595d", "#178480", "#40b9aa", "#a1f1d4")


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
            if day in result or not 0 <= level < len(COLORS) or (count == 0) != (level == 0):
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


def label(x, y, value, size, fill="#edf6ef", **attrs):
    style = " ".join(f'{key.replace("_", "-")}="{value}"' for key, value in attrs.items())
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" {style}>{value}</text>'


def grid(days, data, x, y, pitch, side):
    first, last = days[0], days[-1]
    origin = first - first.weekday() * DAY
    rows = []
    previous_label_x = -100
    for day in days:
        column = (day - origin).days // 7
        cx, cy = x + column * pitch, y + day.weekday() * pitch
        if (day.day == 1 or (day == first and day.day <= 18)) and cx - previous_label_x >= 31:
            rows.append(label(cx, y - 9, MONTHS[day.month - 1], 11, "#adccca"))
            previous_label_x = cx
        count, level = data[day]
        attributes = f'data-day="{day.isoformat()}" data-level="{level}"'
        detail = f"Aktivitätsstufe {level} von 4"
        if count is not None:
            attributes += f' data-count="{count}"'
            detail = f"{count} " + ("Beitrag" if count == 1 else "Beiträge")
        rows.append(f'<rect {attributes} x="{cx}" y="{cy}" width="{side}" height="{side}" rx="2" fill="{COLORS[level]}">'
                    f'<title>{short_date(day)} · {detail}</title></rect>')
    for offset, name in [(0, "Mo"), (3, "Do"), (6, "So")]:
        rows.append(label(x - 8, y + offset * pitch + side - 1, name, 10, "#a5bfbe", text_anchor="end"))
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
    width, height = (430, 443) if mobile else (1040, 342)
    edge = 18 if mobile else 28
    metric_x = [edge, 152, 275] if mobile else [edge, 288, 524]
    dates = f"{short_date(days[0])} – {short_date(days[-1])}"
    source = "snapshot" if snapshot_total is not None else "daily"
    parts = [
        f'<svg data-source="{source}" data-total="{total}" xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">',
        '<title id="title">GitHub-Aktivität von Patrick Bresnigg</title>',
        f'<desc id="desc">{dates}. {number(total)} Beiträge, {active} aktive Tage. {detail}</desc>',
        '<defs><linearGradient id="surface" x2="1" y2="0.45" gradientUnits="objectBoundingBox"><stop stop-color="#0b1d23"/><stop offset="1" stop-color="#0b2629"/></linearGradient></defs>',
        f'<rect width="{width}" height="{height}" rx="15" fill="url(#surface)"/>',
        f'<g font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif">',
        label(edge, 31 if mobile else 34, "GITHUB-AKTIVITÄT", 13, "#93e4d5", font_weight="700", letter_spacing="1.8"),
        label(edge if mobile else width-edge, 55 if mobile else 34, dates, 13, "#bdd3d0", text_anchor="start" if mobile else "end"),
    ]
    metric_y = 109
    for i, (value, name) in enumerate([(total, "Beiträge"), (active, "Aktive Tage"), third_metric]):
        parts.append(label(metric_x[i], metric_y, number(value), 47 if mobile else 65, "#98efcf" if i == 0 else "#f0f6ef", font_weight="600", letter_spacing="-2"))
        parts.append(label(metric_x[i], metric_y + 23, name, 15, "#d3e4e0"))
    if snapshot_total is None and peak:
        if mobile:
            parts.append(label(metric_x[2], 151, short_date(best_day), 11, "#a7c4c0"))
        else:
            parts.append(label(metric_x[2] + 81, metric_y + 23, short_date(best_day), 13, "#a7c4c0"))
    rule_y = 166 if mobile else 155
    parts.append(f'<path d="M{edge} {rule_y}H{width-edge}" stroke="#305055"/>')
    if mobile:
        first_monday = days[0] - days[0].weekday() * DAY
        split = first_monday + timedelta(weeks=27)
        parts.extend(grid([day for day in days if day < split], data, 43, 194, 14, 11))
        parts.extend(grid([day for day in days if day >= split], data, 43, 316, 14, 11))
    else:
        parts.extend(grid(days, data, 62, 193, 17, 14))
    legend_y = height - 17
    if snapshot_total is not None:
        parts.append(label(edge, legend_y, f"Profilstand · {short_date(days[-1])}", 11, "#b7cfca"))
    legend_x = width - edge - 160
    parts.append(label(legend_x, legend_y, "Weniger", 11, "#b7cfca"))
    for i, color in enumerate(COLORS):
        parts.append(f'<rect x="{legend_x+47+i*14}" y="{legend_y-10}" width="10" height="10" rx="2" fill="{color}"/>')
    parts.append(label(legend_x+121, legend_y, "Mehr", 11, "#b7cfca"))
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
        previous = ROOT / "assets/activity.svg"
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
    for name, mobile in [("activity.svg", False), ("activity-mobile.svg", True)]:
        (ROOT / "assets" / name).write_text(render(days, data, mobile, snapshot_total), encoding="utf-8")


if __name__ == "__main__":
    main()
