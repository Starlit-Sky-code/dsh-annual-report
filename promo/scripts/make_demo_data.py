"""Build a fictional demo profile for promo screenshots. No real user data is read."""
import json
import random
from collections import OrderedDict
from pathlib import Path

rng = random.Random(20261224)
OUT = Path('promo/demo')
OUT.mkdir(parents=True, exist_ok=True)

def allocate(total, weights):
    s = sum(weights)
    raw = [total * w / s for w in weights]
    vals = [int(x) for x in raw]
    rem = total - sum(vals)
    order = sorted(range(len(raw)), key=lambda i: raw[i] - vals[i], reverse=True)
    for i in order[:rem]:
        vals[i] += 1
    return vals

year = 2026
generated_at = '2026-12-24T10:20:00.000Z'
monthly_counts = [
    (3, 650, 38), (5, 1300, 76), (6, 1600, 96), (7, 2150, 132),
    (6, 1780, 108), (7, 2100, 128), (8, 2540, 152), (4, 1150, 70),
    (6, 1700, 104), (5, 1480, 88), (6, 2060, 124), (5, 2970, 168),
]
active_dates = {
    1: [5, 12, 21], 2: [3, 9, 17, 22, 27], 3: [2, 8, 15, 21, 26, 30],
    4: [4, 9, 14, 19, 23, 27, 30], 5: [3, 11, 18, 22, 26, 29],
    6: [8, 9, 10, 11, 12, 13, 14], 7: [1, 2, 3, 4, 5, 6, 7, 8],
    8: [6, 13, 20, 27], 9: [1, 7, 12, 18, 23, 28], 10: [4, 10, 16, 22, 28],
    11: [2, 7, 12, 17, 22, 27], 12: [4, 9, 15, 21, 26],
}
monthly = []
daily = []
for month, (days, messages, user_messages) in enumerate(monthly_counts, 1):
    monthly.append(OrderedDict(month=month, activeDays=days, messages=messages, userMessages=user_messages))
    # Make the active-day spread visibly varied; keep the July 1–8 and June 8–14 runs intact.
    weights = [0.65 + rng.random() * 1.2 for _ in range(days)]
    parts = allocate(messages, weights)
    for day, value in zip(active_dates[month], parts):
        daily.append({'date': f'{year}-{month:02d}-{day:02d}', 'messages': value})

total_messages = sum(d['messages'] for d in daily)
total_active = len(daily)
user_total = sum(x[2] for x in monthly_counts)

hourly = allocate(user_total, [0, 0, 5, 3, 1, 1, 4, 16, 34, 48, 56, 52, 38, 32, 38, 44, 52, 58, 64, 60, 48, 34, 18, 8])
message_hourly = allocate(total_messages, [0, 0, 8, 5, 2, 1, 6, 20, 40, 56, 68, 64, 48, 40, 48, 58, 70, 82, 92, 96, 82, 58, 32, 16])
weekday = allocate(total_messages, [0.14, 0.155, 0.165, 0.17, 0.155, 0.12, 0.095])
weekday_weights = [0.068 + rng.random() * 0.08 for _ in range(168)]
weekday_hour = allocate(total_messages, weekday_weights)
weekday_hour = [weekday_hour[i * 24:(i + 1) * 24] for i in range(7)]

longest_day = max(daily, key=lambda d: d['messages'])
# Longest consecutive streak from the active dates.
dates = sorted(d['date'] for d in daily)
from datetime import date, timedelta
streak = 1
best = (1, dates[0], dates[0])
for prev, cur in zip(dates, dates[1:]):
    a = date.fromisoformat(prev); b = date.fromisoformat(cur)
    if b - a == timedelta(days=1):
        streak += 1
    else:
        streak = 1
    if streak > best[0]:
        # walk back to the streak start
        best = (streak, (b - timedelta(days=streak - 1)).isoformat(), cur)
    # previous code may have a longer start; recompute from list
# Robustly find the longest run again.
runs = []
start = prev = dates[0]; count = 1
for cur in dates[1:]:
    a = date.fromisoformat(prev); b = date.fromisoformat(cur)
    if b - a == timedelta(days=1):
        count += 1
    else:
        runs.append((count, start, prev)); start = cur; count = 1
    prev = cur
runs.append((count, start, prev))
longest_streak = max(runs)

artifact_types = [
    {'ext': 'ts', 'count': 142}, {'ext': 'py', 'count': 86}, {'ext': 'md', 'count': 74},
    {'ext': 'json', 'count': 58}, {'ext': 'css', 'count': 44}, {'ext': 'yml', 'count': 36},
    {'ext': 'svg', 'count': 22}, {'ext': 'txt', 'count': 24},
]
tools = [
    {'name': 'bash', 'count': 7420}, {'name': 'read_image', 'count': 1960},
    {'name': 'run_code', 'count': 1340}, {'name': 'write', 'count': 980}, {'name': 'apply_patch', 'count': 740},
]
workspaces = [
    {'name': 'demo-orchard', 'sessions': 28}, {'name': 'paper-lantern', 'sessions': 22},
    {'name': 'studio-north', 'sessions': 17}, {'name': 'civic-garden', 'sessions': 12},
    {'name': 'data-observatory', 'sessions': 10}, {'name': 'night-market', 'sessions': 7},
]
models = [
    {'name': 'deepseek-flash', 'sessions': 74}, {'name': 'deepseek-reasoner', 'sessions': 16},
    {'name': 'deepseek-coder', 'sessions': 6},
]
artifacts = [
    {'path': 'src/orchard/season.ts', 'edits': 99, 'firstAt': 1760745600000, 'lastAt': 1762142400000},
    {'path': 'src/garden/weekly.tsx', 'edits': 61, 'firstAt': 1762128000000, 'lastAt': 1767076800000},
    {'path': 'README.md', 'edits': 48, 'firstAt': 1756699200000, 'lastAt': 1767259200000},
    {'path': 'styles/glass.css', 'edits': 57, 'firstAt': 1764374400000, 'lastAt': 1767924000000},
    {'path': 'data/notes.json', 'edits': 29, 'firstAt': 1759732800000, 'lastAt': 1765435200000},
]

totals = OrderedDict(
    sessions=96, messages=total_messages, userMessages=user_total, activeDays=total_active,
    toolCalls=18760, outputChars=742600, artifacts=486, tasksCompleted=212,
    tokens={'input': 38420000, 'output': 13860000, 'cache': 2640000000},
    toolKinds=34, workspaceKinds=6, modelKinds=3,
)

annual = OrderedDict(
    year=year, generatedAt=generated_at, totals=totals, monthly=monthly, hourly=hourly,
    messageHourly=message_hourly, weekday=weekday, weekdayHour=weekday_hour, daily=daily,
    artifactTypes=artifact_types, topTools=tools, topWorkspaces=workspaces, topModels=models,
    records=OrderedDict(
        longestDay=longest_day,
        latestNight={'date': '2026-11-07', 'hour': 2},
        longestSession={'sessionId': 'demo-session-0042', 'messages': 612, 'title': '把年度报告做成 8 幕小电影', 'durationMs': 15120000},
        longestConversation={'sessionId': 'demo-session-0042', 'messages': 612, 'title': '把年度报告做成 8 幕小电影', 'durationMs': 15120000},
        longestStreak={'days': longest_streak[0], 'from': longest_streak[1], 'to': longest_streak[2]},
    ),
    missing=[],
    completed=OrderedDict(
        artifacts=artifacts, artifactCount=486, sessionsWithArtifacts=61, tasksCompleted=212,
        topDay=longest_day,
        topMonth={'month': max(monthly, key=lambda m: m['messages'])['month'], 'messages': max(m['messages'] for m in monthly)},
        firstDay=min(daily, key=lambda d: d['date']), lastDay=max(daily, key=lambda d: d['date']),
    ),
    skipped=4,
    source={'sessionsIndexed': 110, 'sessionsInYear': 96},
    persona={'key': 'runner', 'title': '晨光研究员', 'comment': '把问题拆开，把答案种下。', 'source': 'rule'},
)

overview = OrderedDict(
    year=year, currentYear=2026, generated=True, generatedAt=generated_at, totals=totals,
    sessionsIndexed=110, indexUpdatedAt='2026-12-24T10:15:00.000Z', skipped=4,
)

def session(sid, title, workspace, updated, messages, user_messages, model, ti, to):
    return OrderedDict(
        sessionId=sid, title=title, workspace=workspace, workspaceName=workspace,
        createdAt=updated, updatedAt=updated, messageCount=messages, userMessageCount=user_messages,
        model=model, tokens={'input': ti, 'output': to},
    )

sessions = [
    session('demo-session-0042', '把年度报告做成 8 幕小电影', 'demo-orchard', '2026-12-18T21:40:00.000Z', 612, 48, 'deepseek-flash', 320000, 41000),
    session('demo-session-0038', '数据花园：周报生成器', 'paper-lantern', '2026-12-17T18:12:00.000Z', 418, 31, 'deepseek-flash', 184000, 24000),
    session('demo-session-0035', '夜航助手：终端配色实验', 'studio-north', '2026-12-16T23:05:00.000Z', 287, 22, 'deepseek-reasoner', 111000, 19000),
    session('demo-session-0031', '给旧档案做一次年度体检', 'civic-garden', '2026-12-15T15:28:00.000Z', 564, 44, 'deepseek-flash', 276000, 38000),
    session('demo-session-0026', '把 24 小时画成一张钟表', 'data-observatory', '2026-12-14T11:10:00.000Z', 373, 29, 'deepseek-flash', 152000, 22000),
    session('demo-session-0021', '海风市集摊位地图', 'night-market', '2026-12-13T20:35:00.000Z', 244, 18, 'deepseek-coder', 88000, 14000),
    session('demo-session-0018', '把待办清单折成纸飞机', 'demo-orchard', '2026-12-12T09:55:00.000Z', 199, 14, 'deepseek-flash', 64000, 11000),
    session('demo-session-0014', '给桌面换一套毛玻璃', 'paper-lantern', '2026-12-11T22:46:00.000Z', 512, 39, 'deepseek-flash', 238000, 31000),
]

settings = OrderedDict(
    version=1, lang='zh', theme='spatial', reducedMotion=False, aiEnabled=False,
    tokenBudget=8000, retentionDays=0, updatedAt='2026-12-24T10:20:00.000Z',
)

def save(name, payload):
    (OUT / name).write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n')

save('annual.json', annual)
save('overview.json', overview)
save('sessions.json', sessions)
save('settings.json', settings)
print('totals', totals)
print('monthly messages', sum(m['messages'] for m in monthly), 'monthly active', sum(m['activeDays'] for m in monthly))
print('daily sum', sum(d['messages'] for d in daily), 'daily entries', len(daily), 'longest streak', longest_streak)
print('hourly sums', sum(hourly), sum(message_hourly), sum(weekday), sum(sum(r) for r in weekday_hour))
print('longest day', longest_day)
