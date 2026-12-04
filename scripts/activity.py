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
# GitHub embeds SVGs as images. Their media query inherits the page's active color scheme.
STYLE = """<style>
text{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif}
.value{fill:#1f2328;font-weight:600;letter-spacing:-2px}
.label{fill:#1f2328}.muted{fill:#57606a}
rect{stroke:#1f2328;stroke-opacity:.065;stroke-width:1}
.l0{fill:#e9edf1}.l1{fill:#b5e8df}.l2{fill:#6ac7b9}.l3{fill:#278f83}.l4{fill:#09655e}
@media(prefers-color-scheme:dark){
.value,.label{fill:#f0f6fc}.muted{fill:#a0aab5}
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


def grid(days, data, x, y, pitch, side):
    first = days[0]
    origin = first - first.weekday() * DAY
    rows = []
    previous_label_x = -100
    for day in days:
        column = (day - origin).days // 7
        cx, cy = x + column * pitch, y + day.weekday() * pitch
        if (day.day == 1 or (day == first and day.day <= 18)) and cx - previous_label_x >= 31:
            rows.append(label(cx, y - 9, MONTHS[day.month - 1], 12))
            previous_label_x = cx
        count, level = data[day]
        attributes = f'data-day="{day.isoformat()}" data-level="{level}"'
        detail = f"Aktivitätsstufe {level} von 4"
        if count is not None:
            attributes += f' data-count="{count}"'
            detail = f"{count} " + ("Beitrag" if count == 1 else "Beiträge")
        rows.append(f'<rect {attributes} x="{cx}" y="{cy}" width="{side}" height="{side}" rx="2.5" class="l{level}">'
                    f'<title>{short_date(day)} · {detail}</title></rect>')
    for offset, name in [(0, "Mo"), (3, "Do"), (6, "So")]:
        rows.append(label(x - 8, y + offset * pitch + side - 1, name, 11, text_anchor="end"))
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
    width, height = (420, 334) if mobile else (1040, 252)
    metric_x = [2, 145, 285] if mobile else [1, 248, 465]
    dates = f"{short_date(days[0])} – {short_date(days[-1])}"
    source = "snapshot" if snapshot_total is not None else "daily"
    parts = [
        f'<svg data-source="{source}" data-total="{total}" xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">',
        '<title id="title">GitHub-Aktivität von Patrick Bresnigg</title>',
        f'<desc id="desc">{dates}. {number(total)} Beiträge, {active} aktive Tage. {detail}</desc>',
        STYLE, "<g>",
    ]
    metric_y = 38 if mobile else 48
    for x, (value, name) in zip(metric_x, [(total, "GitHub-Beiträge"), (active, "Aktive Tage"), third_metric]):
        parts.append(label(x, metric_y, number(value), 43 if mobile else 53, "value"))
        parts.append(label(x, metric_y + 20, name, 15, "label"))
    if mobile:
        first_monday = days[0] - days[0].weekday() * DAY
        split = first_monday + timedelta(weeks=27)
        parts.extend(grid([day for day in days if day < split], data, 34, 89, 14, 11))
        parts.extend(grid([day for day in days if day >= split], data, 34, 210, 14, 11))
    else:
        parts.extend(grid(days, data, 30, 94, 19, 15))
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
        previous = ROOT / "assets/contributions.svg"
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
    for name, mobile in [("contributions.svg", False), ("contributions-mobile.svg", True)]:
        (ROOT / "assets" / name).write_text(render(days, data, mobile, snapshot_total), encoding="utf-8")


if __name__ == "__main__":
    main()
