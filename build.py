#!/usr/bin/env python3
"""src/page.html(화면 전체) + src/server.ts(서버) -> index.tsx (Railway Function에 붙여 넣는 파일)

사용법: python3 build.py [이미지 주소]
Railway Function은 파일 하나 96KB까지만 허용하므로 크기를 확인한다."""
import json, sys
IMG = sys.argv[1] if len(sys.argv) > 1 else open('src/img-base.txt', encoding='utf-8').read().strip()
page = open('src/page.html', encoding='utf-8').read().replace('__PP_IMG_BASE__', IMG)
srv = open('src/server.ts', encoding='utf-8').read()
c = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:;"
assert srv.count(c) == 1
J = 'https://cdn.jsdelivr.net'
srv = srv.replace(c, f"default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' {J}; style-src 'unsafe-inline'; font-src {J}; connect-src 'self' {J}; img-src data: blob: {J};")
out = '// 픽셀아트 만들기! | 숫자 색칠 도안 (build.py가 만든 파일 - src/ 를 고친 뒤 다시 빌드)\nconst body = ' + json.dumps(page, ensure_ascii=False) + ';\n' + srv
open('index.tsx', 'w', encoding='utf-8').write(out)
n = len(out.encode())
print('index.tsx', n, 'bytes', '(한도 96KB = 98304)')
assert n < 96 * 1024, '96KB 초과'
