import copy
import csv
import json
from pathlib import Path
import re
import unittest
from unittest.mock import patch
from urllib.parse import unquote

import analyze


class AuditTests(unittest.TestCase):
    def test_segmentation_preserves_abbreviations(self):
        self.assertEqual(analyze.sentences('Он объясняет т.к. знает ответ. Затем уходит.'), ['Он объясняет т.к. знает ответ.', 'Затем уходит.'])
        self.assertEqual(analyze.sentences('Это т. е. пояснение. Продолжение без точки'), ['Это т. е. пояснение.', 'Продолжение без точки'])

    def test_segmentation_preserves_decimal_and_closing_quote(self):
        self.assertEqual(analyze.sentences('Версия 2.1 работает. Он сказал: «Пора.» Потом ушёл.'), ['Версия 2.1 работает.', 'Он сказал: «Пора.»', 'Потом ушёл.'])

    def test_extraction_and_complete_manual_coverage(self):
        frozen, corpus, _, reviews, labels = analyze.validate()
        self.assertEqual(len(frozen['sources']), 16)
        self.assertEqual(len(reviews), 16)
        self.assertEqual(len(labels), 654)
        for source in frozen['sources']:
            core = [u for u in corpus['units'] if u['kind'] == 'function_manifest' and u['id'].startswith(source['code'] + '-')]
            self.assertEqual({u['function'] for u in core}, set(range(1, 9)))

    def test_frozen_source_hash_negative_control(self):
        original = analyze.load
        broken = copy.deepcopy(original('sources.json'))
        broken['sources'][0]['text'] += '\nИзменённый исходник.\n'
        with patch.object(analyze, 'load', side_effect=lambda name: broken if name == 'sources.json' else original(name)):
            with self.assertRaisesRegex(AssertionError, 'frozen hash mismatch'):
                analyze.validate()

    def test_wrong_function_owner_negative_control(self):
        original = analyze.load
        broken = copy.deepcopy(original('corpus.json'))
        unit = next(u for u in broken['units'] if u['kind'] == 'function_manifest')
        unit['function'] = 8
        with patch.object(analyze, 'load', side_effect=lambda name: broken if name == 'corpus.json' else original(name)):
            with self.assertRaisesRegex(AssertionError, 'extraction drift'):
                analyze.validate()

    def test_wrong_aspect_with_consistent_hash_negative_control(self):
        original = analyze.load
        broken = copy.deepcopy(original('sources.json'))
        source = broken['sources'][0]
        self.assertIn('интуиция возможностей (ЧИ)', source['text'])
        source['text'] = source['text'].replace('интуиция возможностей (ЧИ)', 'интуиция возможностей (БИ)', 1)
        source['sha256'] = analyze.digest(source['text'].encode('utf-8'))
        with patch.object(analyze, 'load', side_effect=lambda name: broken if name == 'sources.json' else original(name)):
            with self.assertRaisesRegex(AssertionError, 'aspect/model mismatch'):
                analyze.validate()

    def test_missing_manual_label_negative_control(self):
        original = analyze.reviews
        broken = copy.deepcopy(original())
        broken['ИЛЭ']['labels'][0] = broken['ИЛЭ']['labels'][0][1:]
        with patch.object(analyze, 'reviews', return_value=broken):
            with self.assertRaises(AssertionError):
                analyze.validate()

    def test_duplicate_situation_negative_control(self):
        original = analyze.reviews
        broken = copy.deepcopy(original())
        broken['ИЛЭ']['situations'].append(broken['ИЛЭ']['situations'][0])
        with patch.object(analyze, 'reviews', return_value=broken):
            with self.assertRaisesRegex(AssertionError, 'episode coverage'):
                analyze.validate()

    def test_source_copies_are_byte_exact(self):
        for source in analyze.load('sources.json')['sources']:
            path = analyze.HERE / 'sources' / Path(source['path']).name
            self.assertEqual(analyze.digest(path.read_bytes()), source['sha256'])

    def test_csv_rows_and_core_labels(self):
        corpus = analyze.load('corpus.json')
        with (analyze.HERE / 'sentences.csv').open(encoding='utf-8-sig', newline='') as stream:
            rows = list(csv.DictReader(stream))
        self.assertEqual(len(rows), len(corpus['units']))
        self.assertEqual(len({r['id'] for r in rows}), len(rows))
        self.assertEqual(sum(bool(r['abstraction']) for r in rows), 654)
        for row, unit in zip(rows, corpus['units']):
            self.assertEqual(row['id'], unit['id'])
            self.assertEqual(row['text'], unit['text'])

    def test_index_coverage_and_local_links(self):
        text = (analyze.HERE / 'INDEX.md').read_text(encoding='utf-8')
        anchors = re.findall(r'<a id="type-([^"]+)"></a>', text)
        expected = [s['code'] for s in analyze.load('sources.json')['sources']]
        self.assertEqual(anchors, expected)
        self.assertEqual(len(re.findall(r'^\| [1-8] \| [БЧ][ЛЭИС] \|', text, re.M)), 128)
        for target in re.findall(r'\[[^]]+\]\(([^)]+)\)', text):
            if target.startswith('#type-'):
                self.assertIn(target[6:], anchors)
            else:
                self.assertTrue((analyze.HERE / unquote(target)).is_file(), target)

    def test_metrics_arithmetic_and_scope(self):
        metric = analyze.load('metrics.json')
        self.assertEqual(len(metric['types']), 16)
        self.assertEqual(sum(t['core_segments'] for t in metric['types']), metric['core_segments'])
        for row in metric['types']:
            self.assertEqual(sum(row['layers'].values()), row['all_segments'])
            self.assertEqual(sum(row['concreteness'].values()), row['core_segments'])
            self.assertEqual(row['concreteness_percent']['C'], round(100 * row['concreteness']['C'] / row['core_segments'], 1))
        ili = next(t for t in metric['types'] if t['code'] == 'ИЛИ')
        self.assertGreater(ili['layers']['appendix_function'], ili['core_segments'])
        eie = next(t for t in metric['types'] if t['code'] == 'ЭИЭ')
        self.assertGreater(eie['layers']['relations'], 0)


if __name__ == '__main__':
    unittest.main()
