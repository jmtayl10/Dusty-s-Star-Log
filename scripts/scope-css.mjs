/*
 Used an AI to learn how to do a scope, this way I can set specific CSS files for specific pages. 
 Beforehand, my CSS was blending onto all pages, causing a chaos...
*/
import { readFileSync, writeFileSync } from 'node:fs';
import postcss from 'postcss';

const SCOPES = {
  'mainPageStyles.css': ['home-page'],
  'homeStyles.css': ['home-page'],
  'starLogPageStyles.css': ['star-log-page'],
  'dataPageStyles.css': ['star-log-page'],
  'moreInfoPageStyles.css': ['more-info-page'],
  'contactPageStyles.css': ['contact-page'],
  'loginsignup.css': ['login-page', 'password-page'],
};

function scopeSelector(selector, scope) {
  const s = selector.trim();
  if (/^(html|:root)\b/.test(s) || s.startsWith(`.${scope}`)) return s;
  if (/^body\b/.test(s)) return `.${scope}${s.slice(4)}`;
  return `.${scope} ${s}`;
}

for (const [file, scopes] of Object.entries(SCOPES)) {
  const path = new URL(`../src/styles/${file}`, import.meta.url);
  const root = postcss.parse(readFileSync(path, 'utf8'));
  root.walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    const already = rule.selectors.every((sel) => scopes.some((sc) => sel.trim().startsWith(`.${sc}`)));
    if (already) return;
    rule.selectors = rule.selectors.flatMap((sel) => [...new Set(scopes.map((sc) => scopeSelector(sel, sc)))]);
  });
  writeFileSync(path, root.toString());
  console.log(`scoped ${file} -> ${scopes.map((s) => '.' + s).join(', ')}`);
}
