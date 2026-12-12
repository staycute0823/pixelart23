#!/usr/bin/env python3
"""src/base.tsx(원래 편집기) + src/wizard.html(뭉치 화면) -> index.tsx (Railway Function에 붙여 넣는 파일)

사용법: python3 build.py [이미지 주소]
Railway Function은 파일 하나 96KB까지만 허용하므로 크기를 확인한다."""
import json, sys
IMG = sys.argv[1] if len(sys.argv) > 1 else open('src/img-base.txt', encoding='utf-8').read().strip()
s = open('src/base.tsx', encoding='utf-8').read()
snip = open('src/wizard.html', encoding='utf-8').read().rstrip('\n').replace('__PP_IMG_BASE__', IMG)
assert '`' not in snip and '${' not in snip
a = '"</script></body></html>" + "\\n" +\n'
assert s.count(a) == 1
s = s.replace(a, '"</script>" + "\\n" +\n' + ''.join(json.dumps(l, ensure_ascii=False) + ' + "\\n" +\n' for l in snip.split('\n')) + '"</body></html>" + "\\n" +\n')
t = '<title>픽셀 소풍 · 나만의 색칠 도안</title>'
assert s.count(t) == 1
s = s.replace(t, '<title>픽셀아트 만들기! · 나만의 숫자 색칠 도안</title>')
c = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:;"
assert s.count(c) == 1
J = 'https://cdn.jsdelivr.net'
s = s.replace(c, f"default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' {J}; style-src 'unsafe-inline' {J}; font-src {J}; connect-src {J}; img-src data: blob: {J};")
open('index.tsx', 'w', encoding='utf-8').write(s)
n = len(s.encode())
print('index.tsx', n, 'bytes', '(한도 96KB = 98304)')
assert n < 96 * 1024, '96KB 초과'
