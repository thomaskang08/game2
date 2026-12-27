"""Cut the Chinese fonts down to the characters the game uses.

The full fonts in fonts-src/ are 4 to 24 MB each, almost all of it characters
the game never shows. This keeps every Chinese character found in src/ and
index.html, plus Latin letters and punctuation (the fonts also draw the English
next to Chinese names), and writes small WOFF2 files to public/fonts/.

Run it again after adding Chinese text to the game:

    pip install fonttools brotli
    python3 scripts/subset_fonts.py

Chinese a player types (in the notebook, say) that the game itself never uses
falls back to the system's font.
"""

import pathlib
import re

from fontTools import subset

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = {
    'chnTypes.ttf': 'chnTypes.woff2',
    'MaShanZheng-Regular.ttf': 'MaShanZheng-Regular.woff2',
    'ZhiMangXing-Regular.ttf': 'ZhiMangXing-Regular.woff2',
    'LiuJianMaoCao-Regular.ttf': 'LiuJianMaoCao-Regular.woff2',
}
# The handwriting fonts draw only the props (the brush characters, stamps and
# the like), never the translation, so they leave out src/i18n: the Chinese
# version's text would make them three times the size.
# Latin, Latin-1, general punctuation, CJK punctuation and full-width forms.
RANGES = [(0x20, 0x7E), (0xA0, 0xFF), (0x2000, 0x206F), (0x3000, 0x303F), (0xFF00, 0xFFEF)]
CJK = re.compile(r'[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]')


HANDWRITING = {'MaShanZheng-Regular.ttf', 'ZhiMangXing-Regular.ttf', 'LiuJianMaoCao-Regular.ttf'}


def characters(with_translation=True):
    found = set()
    files = [ROOT / 'index.html', *ROOT.glob('src/**/*.js'), *ROOT.glob('src/**/*.jsx'), *ROOT.glob('src/**/*.css')]
    if not with_translation:
        files = [path for path in files if 'i18n' not in path.relative_to(ROOT).parts]
    for path in files:
        found.update(CJK.findall(path.read_text(encoding='utf-8')))
    for start, end in RANGES:
        found.update(chr(code) for code in range(start, end + 1))
    return found


def main():
    texts = {
        True: ''.join(sorted(characters())),
        False: ''.join(sorted(characters(with_translation=False))),
    }
    print(f'{len(texts[True])} characters, {len(texts[False])} without the translation')
    for source, target in FONTS.items():
        text = texts[source not in HANDWRITING]
        options = subset.Options()
        options.flavor = 'woff2'
        options.layout_features = ['*']
        options.name_IDs = ['*']
        options.notdef_outline = True
        font = subset.load_font(str(ROOT / 'fonts-src' / source), options)
        subsetter = subset.Subsetter(options)
        subsetter.populate(text=text)
        subsetter.subset(font)
        out = ROOT / 'public' / 'fonts' / target
        subset.save_font(font, str(out), options)
        print(f'{target}: {out.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
