import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8')
const s = read('LocaleQA.html')
const core = s.slice(s.indexOf('let data='),s.indexOf('function render()'))
const report = s.slice(s.indexOf('const names='),s.indexOf('window.onbeforeunload'))
const generate = new Function('input','download',core+
  '\n;[data,terms]=parse(input);check();const button={};const $=()=>button;'+report+';button.onclick()')
generate(read('examples.csv'),(name,html)=>{
  for (const label of ['4 strings checked','Inclusive vs strict threshold','Turn timing reversal','Placeholder mismatch']) assert(html.includes(label))
  writeFileSync(new URL('../sample-report.html',import.meta.url),html)
})
