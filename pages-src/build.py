#!/usr/bin/env python3
"""Builds the Pip study pages.  Usage:  python3 build.py [slug ...]
Each topics/<slug>.js holds sections marked  //@@NAME  (TITLE, CSS, FINAL, H1, INTRO,
HINT, CONTENT, SCENES, SCHED, PIP, QUIZ, INIT).  Output: ../<slug>.html"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(HERE, 'template.html')).read()
NAMES = ['TITLE','CSS','FINAL','H1','INTRO','HINT','CONTENT','SCENES','SCHED','PIP','QUIZ','INIT']
slugs = sys.argv[1:] or sorted(f[:-3] for f in os.listdir(os.path.join(HERE,'topics')) if f.endswith('.js'))
for slug in slugs:
    src = open(os.path.join(HERE, 'topics', slug + '.js')).read()
    secs = {}
    for m in re.finditer(r'^//@@(\w+)[^\n]*\n(.*?)(?=^//@@|\Z)', src, re.S | re.M):
        secs[m.group(1)] = m.group(2).rstrip('\n')
    out = tpl
    for n in NAMES:
        if n not in secs: sys.exit(f'{slug}: missing section {n}')
        out = out.replace('%%' + n + '%%', secs[n].strip() if n in ('TITLE','H1','INTRO','HINT') else secs[n])
    assert '%%' not in out.replace('100%%','') , slug
    open(os.path.join(HERE, '..', slug + '.html'), 'w').write(out)
    print('built', slug + '.html', len(out)//1024, 'KB')
