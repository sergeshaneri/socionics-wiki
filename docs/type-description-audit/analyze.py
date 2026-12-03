"""Read-only editorial audit of the sixteen primary descriptions (stdlib only)."""
from pathlib import Path
from collections import Counter, defaultdict
from datetime import datetime
import argparse
import csv
import hashlib
import html
import json
import re
import subprocess

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BLOCKS = ['ЭГО', 'СУПЕРЭГО', 'СУПЕРИД', 'ИД']
LAYER_NAMES = {'guide': 'введение', 'profile': 'профиль', 'block_role': 'общие роли блоков', 'block_manifest': 'проявления блоков', 'function_role': 'общие роли функций', 'function_manifest': 'ядро функций', 'traits': 'признаки и группы', 'relations': 'отношения', 'appendix_function': 'функциональные приложения', 'appendix_relations': 'структура отношений в приложении', 'source_note': 'примечания об источнике', 'intro': 'прочее введение'}
WORD = re.compile(r"[А-Яа-яЁёA-Za-z0-9]+(?:[-’'][А-Яа-яЁёA-Za-z0-9]+)*")


def load(name):
    return json.loads((HERE / name).read_text(encoding='utf-8'))


def save(name, value):
    (HERE / name).write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def freeze():
    target = HERE / 'sources.json'
    if target.exists():
        raise SystemExit('Frozen sources already exist; do not overwrite this audit edition.')
    hub = (ROOT / 'src/components/TypesHub.astro').read_text(encoding='utf-8')
    entries = re.findall(r"code:\s*'([^']+)'\s*,\s*name:\s*'([^']+)'[\s\S]*?primary:\s*\{[^}]*slug:\s*'([^']+)'", hub)
    assert len(entries) == 16 and len({x[0] for x in entries}) == 16
    files = list((ROOT / 'src/content/docs/types').glob('*.md')) + list((ROOT / 'src/content/docs/types').glob('*.mdx'))
    rows = []
    for code, name, slug in entries:
        candidates = [p for p in files if 'types/' + re.sub(r'[^\w-]', '', re.sub(r'[\s_]', '-', p.stem.lower())) == slug]
        assert len(candidates) == 1, (code, candidates)
        path = candidates[0]
        raw = path.read_bytes()
        rows.append({'code': code, 'name': name, 'path': path.relative_to(ROOT).as_posix(), 'route': '/socionics-wiki/' + slug + '/', 'sha256': digest(raw), 'text': raw.decode('utf-8')})
    save('sources.json', {'created': datetime.now().astimezone().isoformat(), 'git_head': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip(), 'git_branch': subprocess.check_output(['git', 'branch', '--show-current'], cwd=ROOT, text=True).strip(), 'scope': '16 primary descriptions from TypesHub; current uncommitted text, not deployed-site state', 'sources': rows})
    print('Frozen:', len(rows), 'descriptions')


def plain(value):
    value = re.sub(r'<[^>]+>', '', value)
    value = re.sub(r'!\[[^]]*\]\([^)]*\)', '', value)
    value = re.sub(r'\[([^]]+)\]\([^)]*\)', r'\1', value)
    value = re.sub(r'\[\[([^]]+)\]\]', r'\1', value)
    return re.sub(r'\s+', ' ', html.unescape(value.replace('**', '').replace('\\-', '-'))).strip()


def sentences(value):
    """Operational sentence segments, not a syntactic or psychometric measure."""
    value = plain(value)
    for pattern in [r'\bт\.\s*к\.', r'\bт\.\s*е\.', r'\bт\.\s*д\.', r'\bт\.\s*п\.', r'\bт\.\s*н\.', r'\b(?:см|напр|рис|др)\.']:
        value = re.sub(pattern, lambda m: m.group().replace('.', '\ue000'), value, flags=re.I)
    value = re.sub(r'(?<=\d)\.(?=\d)', '\ue000', value)
    chunks = re.findall(r'.+?(?:[.!?…]+[»”’"\)]*(?=\s|$)|$)', value)
    # A closing quotation mark belongs to the sentence, not the following segment.
    chunks = [v.replace('\ue000', '.').strip() for v in chunks if v.strip()]
    return chunks


def extract_source(source):
    text = source['text'].replace('\r\n', '\n')
    lines = text.splitlines()
    fm_end = next(i for i, line in enumerate(lines[1:], 1) if line == '---')
    stage = 'intro'
    details = []
    f = 0
    group = None
    block = None
    paragraphs = []
    pending = []
    start = None

    def flush():
        nonlocal pending, start
        if pending:
            assert start is not None
            body = plain(' '.join(pending))
            if body:
                paragraphs.append({'kind': details[-1] if details else stage, 'function': f if stage.startswith('function') else None, 'block': block, 'group': group, 'line_start': start, 'line_end': start + len(pending) - 1, 'text': body})
        pending = []
        start = None

    for number, line in enumerate(lines[fm_end + 1:], fm_end + 2):
        stripped = line.strip()
        if not stripped:
            flush()
            continue
        if stripped == '<details>':
            flush()
            details.append('pending_detail')
            continue
        if stripped.startswith('<summary'):
            flush()
            label = plain(stripped)
            if 'Как читать' in label:
                details[-1] = 'guide'
            elif 'Сведения об исходном' in label:
                details[-1] = 'source_note'
            elif 'Развёрнутое описание' in label:
                details[-1] = 'appendix_function'
            else:
                assert 'Структура отношений' in label, label
                details[-1] = 'appendix_relations'
            continue
        if stripped == '</details>':
            flush()
            details.pop()
            continue
        match = re.match(r'^(#{1,6}) (.+)$', stripped)
        if match:
            flush()
            level, title = len(match[1]), match[2]
            if level == 2:
                if title == 'Краткий профиль': stage = 'profile'
                elif title.startswith('Блок '):
                    block = title.removeprefix('Блок ')
                    assert block in BLOCKS
                    stage = 'block_meta'
                elif title.startswith('Признаки и группы'): stage = 'traits'
                elif title.startswith('Отношения '): stage = 'relations'
                else: stage = 'intro'
            elif level == 3:
                if title == 'Роль блока': stage = 'block_role'
                elif title.startswith('Проявление блока у '): stage = 'block_manifest'
                elif 'функция (' in title:
                    f += 1
                    stage = 'function_meta'
                elif stage in ['traits', 'relations']: group = title
            elif level == 4:
                if title == 'Роль функции': stage = 'function_role'
                elif title.startswith('Проявление у '): stage = 'function_manifest'
            continue
        if stripped.startswith('**Аспект:') or stripped.startswith('**Основные темы:'):
            flush()
            continue
        # Numbered guide items and profile labels are markup, not additional sentences.
        stripped = re.sub(r'^\d+\.\s+', '', stripped)
        stripped = re.sub(r'^-\s+\*\*[^*]+:\*\*\s*', '', stripped)
        if start is None: start = number
        pending.append(stripped)
    flush()
    assert f == 8 and not details, (source['code'], f, details)
    units = []
    counters = Counter()
    for paragraph in paragraphs:
        kind = paragraph['kind']
        prefix = ('F' + str(paragraph['function'])) if kind == 'function_manifest' else kind + (str(paragraph['function']) if paragraph['function'] else '')
        split = sentences(paragraph['text'])
        assert ' '.join(split) == paragraph['text'], ('sentence text loss', source['code'], paragraph)
        for sentence in split:
            counters[prefix] += 1
            units.append({**paragraph, 'id': source['code'] + '-' + prefix + '-' + f'{counters[prefix]:02d}', 'text': sentence, 'words': len(WORD.findall(sentence)), 'terminal': bool(re.search(r'[.!?…][»”’\)]*$', sentence))})
    return units


def extract():
    frozen = load('sources.json')
    all_units = []
    packet = ['# Материал для последовательного чтения', '', 'Основные проявления восьми функций; общие роли, профиль и приложения вынесены в отдельные слои.', '']
    counts = []
    for source in frozen['sources']:
        assert digest(source['text'].encode('utf-8')) == source['sha256']
        units = extract_source(source)
        all_units += units
        core = [u for u in units if u['kind'] == 'function_manifest']
        packet += ['## ' + source['code'] + ' — ' + source['name'], '', source['path'], '']
        for f in range(1, 9):
            body = [u for u in core if u['function'] == f]
            assert body, (source['code'], f)
            packet += ['### Функция ' + str(f) + ' (' + str(len(body)) + ' сегментов)', '']
            packet += [u['id'] + ' | L' + str(u['line_start']) + ' | ' + u['text'] for u in body]
            packet += ['']
        counts.append({'code': source['code'], 'all': len(units), 'function_manifest': len(core), 'layers': dict(Counter(u['kind'] for u in units))})
    save('corpus.json', {'sources': counts, 'units': all_units})
    (HERE / 'reading-packet.md').write_text('\n'.join(packet) + '\n', encoding='utf-8')
    print(json.dumps(counts, ensure_ascii=False))


def reviews():
    result = [record for path in sorted(HERE.glob('review-*.json')) for record in json.loads(path.read_text(encoding='utf-8'))]
    assert len(result) == len({r['code'] for r in result}) == 16
    return {r['code']: r for r in result}


def validate():
    frozen, corpus, reference = load('sources.json'), load('corpus.json'), load('model-reference.json')
    review = reviews()
    assert len(frozen['sources']) == len(reference['models']) == 16
    units = corpus['units']
    assert len({u['id'] for u in units}) == len(units)
    assert digest(reference['text'].encode('utf-8')) == reference['sha256']
    derived_models = {}
    for line in reference['text'].splitlines():
        cells = [v.strip().replace('\\', '').replace('*', '') for v in line.strip().strip('|').split('|')]
        if len(cells) == 9 and re.fullmatch('[А-ЯЁ]{3}', cells[0]) and all(re.fullmatch('[БЧ][ЛЭИС]', v) for v in cells[1:]):
            derived_models[cells[0]] = cells[1:]
    assert reference['models'] == derived_models, 'reference transcription mismatch'
    labels = {}
    for source in frozen['sources']:
        code = source['code']
        assert digest(source['text'].encode('utf-8')) == source['sha256'], (code, 'frozen hash mismatch')
        own = [u for u in units if u['id'].startswith(code + '-')]
        assert own == extract_source(source), (code, 'extraction drift')
        aspects = re.findall(r'^\*\*Аспект:.*?\(([БЧ][ИЛЭС])\)', source['text'], re.M)
        assert aspects == reference['models'][code], (code, 'aspect/model mismatch')
        rec = review[code]
        for key in ['labels', 'function_scores', 'aspect_scores', 'function_notes']:
            assert len(rec[key]) == 8, (code, key)
        for key in ['function_scores', 'aspect_scores']:
            assert all(type(v) is int and 0 <= v <= 3 for v in rec[key])
        for f, pattern in enumerate(rec['labels'], 1):
            body = [u for u in own if u['kind'] == 'function_manifest' and u['function'] == f]
            assert body and len(body) == len(pattern), (code, f, len(body), pattern)
            assert set(pattern) <= {'A', 'B', 'C'}
            labels.update({u['id']: value for u, value in zip(body, pattern)})
        situational = [key for key, value in labels.items() if key.startswith(code + '-') and value == 'C']
        episodes = [key for episode in rec['situations'] for key in episode]
        assert len(episodes) == len(set(episodes)) and set(episodes) == set(situational), (code, 'episode coverage')
        assert all(key in {u['id'] for u in own} for key in rec['evidence'])
    assert len(labels) == sum(u['kind'] == 'function_manifest' for u in units)
    return frozen, corpus, reference, review, labels


def check_live():
    frozen, _, reference, _, _ = validate()
    for source in frozen['sources'] + [reference]:
        path = ROOT / source['path']
        assert path.is_file() and digest(path.read_bytes()) == source['sha256'], ('live source changed', source['path'])
    print('All 16 live descriptions and the model reference match the frozen input; source articles unchanged.')


def repeated_sentences(units, models):
    # Exact repetitions only, after replacing a narrowly listed set of nickname forms.
    aliases = r'\b(?:Дон(?:а|у|ом|ы|ов)?(?: Кихот(?:а|у|ом|ы|ов)?)?|Дюм(?:а|ы|у|ом|ам|ов)?|Гюго|Робеспьер(?:а|у|ом|ы|ов)?|Гамлет(?:а|у|ом|ы|ов)?|Макс(?:им(?:а|у|ом|ы|ов)?|а|у|ы|ов)?|Жуков(?:а|у|ом|ы|ых)?|Жук(?:а|у|и|ов)?|Есенин(?:а|у|ом|ы|ов)?|Джек(?:а|у|ом|и|ов)?(?: Лондон(?:а|у|ом)?)?|Драйзер(?:а|у|ом|ы|ов)?|Драй|Драя|Драи|Драю|Наполеон(?:а|у|ом|ы|ов)?|Нап(?:а|ы|у|ов)?|Бальзак(?:а|у|ом|и|ов)?|Гек(?:сли|а|у|ом|и|ов)?|Габ(?:ен(?:а|у|ом|ы|ов)?|а|ы|у|ов)?|Штир(?:лиц(?:а|у|ем|ы|ев)?|а|ы|у|ов)?|Достоевск(?:ий|ого|ому|им|ие|их))\b'
    groups = defaultdict(list)
    for unit in units:
        if unit['kind'] != 'function_manifest':
            continue
        normalized = re.sub(aliases, '<тип>', unit['text'], flags=re.I).casefold()
        normalized = re.sub(r'\s+', ' ', normalized)
        groups[normalized].append(unit)
    result = []
    for normalized, group in groups.items():
        if len(group) < 2:
            continue
        pairs = sorted({(u['function'], models[u['id'].split('-')[0]][u['function'] - 1]) for u in group})
        result.append({'text': normalized, 'ids': [u['id'] for u in group], 'position_aspect_pairs': pairs, 'same_pair': len(pairs) == 1})
    return sorted(result, key=lambda x: (-len(x['ids']), x['text']))


def build():
    frozen, corpus, reference, review, labels = validate()
    all_units = corpus['units']
    metric_rows = []
    sources_dir = HERE / 'sources'
    sources_dir.mkdir(exist_ok=True)
    for source in frozen['sources']:
        code = source['code']
        own = [u for u in all_units if u['id'].startswith(code + '-')]
        core = [u for u in own if u['kind'] == 'function_manifest']
        rec = review[code]
        distribution = Counter(labels[u['id']] for u in core)
        layer_counts = Counter(u['kind'] for u in own)
        path = sources_dir / Path(source['path']).name
        path.write_bytes(source['text'].encode('utf-8'))
        assert digest(path.read_bytes()) == source['sha256']
        metric_rows.append({
            'code': code, 'name': source['name'], 'source': source['path'], 'sha256': source['sha256'],
            'all_segments': len(own), 'all_words': sum(u['words'] for u in own),
            'short_fragments_up_to_3_words': sum(u['words'] <= 3 for u in own),
            'segments_without_terminal_punctuation': sum(not u['terminal'] for u in own),
            'layers': dict(layer_counts), 'core_segments': len(core), 'core_words': sum(u['words'] for u in core),
            'core_mean_words': round(sum(u['words'] for u in core) / len(core), 1),
            'core_long_segments_over_30_words': sum(u['words'] > 30 for u in core),
            'concreteness': {key: distribution[key] for key in ['A', 'B', 'C']},
            'concreteness_percent': {key: round(100 * distribution[key] / len(core), 1) for key in ['A', 'B', 'C']},
            'situations': len(rec['situations']), 'functions_with_situation': sum('C' in s for s in rec['labels']),
            'function_scores': rec['function_scores'], 'aspect_scores': rec['aspect_scores'],
            'function_coverage_at_least_2': sum(v >= 2 for v in rec['function_scores']),
            'aspect_coverage_at_least_2': sum(v >= 2 for v in rec['aspect_scores']), 'model_labels_match': True,
        })
    repeats = repeated_sentences(all_units, reference['models'])
    eii = next(r for r in metric_rows if r['code'] == 'ЭИИ')
    iei = next(r for r in metric_rows if r['code'] == 'ИЭИ')
    lii = next(r for r in metric_rows if r['code'] == 'ЛИИ')
    metrics = {'scope': frozen['scope'], 'created': frozen['created'], 'core_segments': len(labels), 'types': metric_rows,
               'exact_repeats': repeats, 'sensitivity': {'EII_C_percent_with_one_C_relabelled_B': round(100 * (eii['concreteness']['C'] - 1) / eii['core_segments'], 1), 'IEI_C_percent': iei['concreteness_percent']['C']}}
    save('metrics.json', metrics)
    with (HERE / 'sentences.csv').open('w', encoding='utf-8-sig', newline='') as stream:
        fields = ['id', 'type', 'source', 'source_sha256', 'layer', 'function', 'line_start', 'line_end', 'words', 'terminal', 'abstraction', 'text']
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        for unit in all_units:
            source = next(s for s in frozen['sources'] if unit['id'].startswith(s['code'] + '-'))
            writer.writerow({'id': unit['id'], 'type': source['code'], 'source': source['path'], 'source_sha256': source['sha256'], 'layer': unit['kind'], 'function': unit['function'], 'line_start': unit['line_start'], 'line_end': unit['line_end'], 'words': unit['words'], 'terminal': unit['terminal'], 'abstraction': labels.get(unit['id'], ''), 'text': unit['text']})
    out = ['# Индекс анализа описаний типов', '', f"Снимок: **{frozen['created'][:10]}**, ветка `{frozen['git_branch']}`. Анализ выполнен последовательно одним ассистентом, без сабагентов.", '',
           '## Есть ли у Достоевского больше практических примеров', '',
           f"В принятой редакционной разметке — **да для сопоставимого ядра восьми функций**. У ЭИИ {eii['concreteness']['C']} ситуационных сегментов из {eii['core_segments']} ({eii['concreteness_percent']['C']}%), они образуют {eii['situations']} коротких ситуаций и охватывают {eii['functions_with_situation']} из 8 функций. У ИЭИ — {iei['concreteness']['C']}/{iei['core_segments']} ({iei['concreteness_percent']['C']}%), у ЛИИ — {lii['concreteness']['C']}/{lii['core_segments']} ({lii['concreteness_percent']['C']}%). Это первое место внутри данной разметки, с небольшим отрывом, а не устойчивый объективный рейтинг.", '',
           f"Большего общего объёма это не означает: ядро ЭИИ содержит {eii['core_segments']} сегментов; более длинные ядра есть у ИЛЭ и ЛИИ. Отличие — более равномерное распределение предметных действий и пояснение их смысла. У ЭИИ только {eii['concreteness']['A']} сегмента A, но {eii['concreteness']['B']} B: основная часть практичности состоит в операциональных обобщениях, а не в полноценных кейсах.", '',
           f"Чувствительность результата: перевод всего одного C у ЭИИ в B даёт {metrics['sensitivity']['EII_C_percent_with_one_C_relabelled_B']}%, то есть ниже нынешних {iei['concreteness_percent']['C']}% ИЭИ. Поэтому содержательный вывод — в группе наиболее операционально изложенных описаний; абсолютное лидерство по доле примеров зависит от границы разметки. Полный Бальзак значительно богаче краткого ядра и требует отдельного сравнения приложений.", '',
           '### Что проверять в первую очередь', '',
           '- **ЛИЭ, четвёртая функция:** адаптивная риторика и первое знакомство повторяют третью функцию; сенсорные усвоенные нормы почти не раскрыты.',
           '- **ИЭИ, пятая функция:** ценимые волевые темы и собственная агрессия не заменяют описания ожидаемой внешней ресурсной помощи.',
           '- **СЭЭ, седьмая функция:** переход от времени и меняющихся ценностей к комфорту требует пояснения смыслового носителя.',
           '- **Весь корпус:** конкретность, функциональная семантика и эмпирическая специфичность являются разными критериями. Увеличение числа примеров не исправляет автоматически два остальных.', '',
           '## Сводное сравнение', '',
           'Полный объём включает все слои. A/B/C, ситуации и семантические оценки относятся только к основным проявлениям восьми функций. F≥2 и Асп≥2 — число функциональных разделов с оценкой не ниже 2, а не показатель истинности.', '',
           '| Тип | Все сегменты | Ядро | A / B / C | C, % | Ситуации | Функций с C | F≥2 | Асп≥2 |',
           '|---|---:|---:|---|---:|---:|---:|---:|---:|']
    for row in metric_rows:
        dist = row['concreteness']
        out.append(f"| [{row['code']} — {row['name']}](#type-{row['code']}) | {row['all_segments']} | {row['core_segments']} | {dist['A']} / {dist['B']} / {dist['C']} | {row['concreteness_percent']['C']} | {row['situations']} | {row['functions_with_situation']}/8 | {row['function_coverage_at_least_2']}/8 | {row['aspect_coverage_at_least_2']}/8 |")
    out += ['', (HERE / 'METHODOLOGY.md').read_text(encoding='utf-8').replace('# Методика редакционного анализа', '## Методика редакционного анализа', 1).replace('\n## ', '\n### '), '', '## Карточки всех 16 описаний', '']
    from urllib.parse import quote
    unit_map = {u['id']: u for u in all_units}
    for source, row in zip(frozen['sources'], metric_rows):
        code = source['code'];rec = review[code]
        snapshot = 'sources/' + quote(Path(source['path']).name)
        out += [f'<a id="type-{code}"></a>', '', f"### {code} — {source['name']}", '', f"[Зафиксированный исходник]({snapshot}) · `{source['path']}`", '',
                f"**Объём:** {row['all_segments']} сегментов / {row['all_words']} слов во всех слоях; в ядре {row['core_segments']} / {row['core_words']}. Средняя длина сегмента ядра — {row['core_mean_words']} слова; длиннее 30 слов — {row['core_long_segments_over_30_words']}. Во всём файле {row['short_fragments_up_to_3_words']} коротких фрагментов до 3 слов и {row['segments_without_terminal_punctuation']} без конечной пунктуации.", '',
                '**Слои, сегменты:** ' + '; '.join(f'{LAYER_NAMES[key]}: {value}' for key, value in row['layers'].items()) + '.', '',
                f"**Конкретность ядра:** A {row['concreteness_percent']['A']}%; B {row['concreteness_percent']['B']}%; C {row['concreteness_percent']['C']}%. Коротких ситуаций — {row['situations']}; покрытие — {row['functions_with_situation']}/8 функций. Подписи аспектов: 8/8 совпадают с замороженной локальной таблицей.", '',
                rec['overview'], '', '| № | Аспект | Сегментов | A/B/C | F | Асп | Основание и пробел |', '|---:|---|---:|---|---:|---:|---|']
        for f in range(1, 9):
            dist = Counter(rec['labels'][f - 1]);aspect = reference['models'][code][f - 1]
            out.append(f"| {f} | {aspect} | {len(rec['labels'][f - 1])} | {dist['A']}/{dist['B']}/{dist['C']} | {rec['function_scores'][f - 1]} | {rec['aspect_scores'][f - 1]} | {rec['function_notes'][f - 1]} |")
        out += ['', '**Показательные фрагменты** — не все они относятся к C:', '']
        for key in rec['evidence']:
            unit = unit_map[key]
            out += [f"- `{key}`, L{unit['line_start']}–{unit['line_end']}, **{labels[key]}**: «{unit['text']}»"]
        out += ['', '**Риски интерпретации.** ' + rec['risks'], '', '**Следующий редакционный шаг:**']
        out += [f'{i}. {item}' for i, item in enumerate(rec['priorities'], 1)]
        out += ['', '<details>', '<summary>Все учтённые ситуационные иллюстрации и их источники</summary>', '']
        for n, episode in enumerate(rec['situations'], 1):
            out.append(f"{n}. " + ' '.join(f"`{key}`: «{unit_map[key]['text']}»" for key in episode))
        out += ['', '</details>', '', f"**SHA-256 исходника:** `{source['sha256']}`.", '']
    out += ['## Воспроизведение и файлы', '',
            '- [Методика](METHODOLOGY.md), [метрики и повторы](metrics.json), [построчный реестр предложений](sentences.csv).',
            '- [Замороженные исходные тексты и Git-контекст](sources.json), [таблица моделей](model-reference.json).',
            '- Ручная оценка: [часть 1](review-01.json), [часть 2](review-02.json), [часть 3](review-03.json), [часть 4](review-04.json).',
            '- [Программа](analyze.py), [тесты](test_analyze.py), [пакет чтения ядра](reading-packet.md).', '',
            'Из каталога этого аудита, Python 3.10+:', '', '```text', 'python analyze.py extract', 'python analyze.py build', 'python -m unittest -v test_analyze.py', '```', '',
            'Команда `python analyze.py check-live` дополнительно сравнивает текущие статьи в исходном репозитории с замороженным снимком. В самостоятельном архиве выполняются первые три команды; исходный репозиторий для них не требуется. Команда `freeze` предназначена только для создания новой редакции аудита в отдельном каталоге и отказывается перезаписывать имеющийся снимок.', '',
            'Автоматический повтор воспроизводит подсчёты и применяет сохранённые ручные оценки. Он не производит независимой повторной смысловой экспертизы. Ссылки и компоненты внутри точных копий статей сохраняют исходный контекст wiki; автономный пакет не является офлайн-сборкой сайта.', '']
    (HERE / 'INDEX.md').write_text('\n'.join(out), encoding='utf-8', newline='\n')
    print(json.dumps({'types': len(metric_rows), 'core_sentences_annotated': len(labels), 'all_segments': len(all_units), 'functions_reviewed': len(metric_rows) * 8, 'repeat_clusters': len(repeats)}, ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('command', choices=['freeze', 'extract', 'build', 'check-live'])
    args = parser.parse_args()
    globals()[args.command.replace('-', '_')]()
