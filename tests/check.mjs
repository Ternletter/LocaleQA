// Exercise the exact functions shipped in the standalone HTML, without a DOM.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const source = readFileSync(new URL('../LocaleQA.html', import.meta.url),'utf8')
const engine = source.slice(source.indexOf('let data='),source.indexOf('function render()'))
const run = new Function('input', engine + '\n;[data,terms]=parse(input); check(); return result.map(x=>x.a.map(y=>y.r))')
const cases = [
  ['Below 30% HP','生命值低於或等於 30%','門檻包含等號'],
  ['Below 30% HP','生命值低於 30%'],
  ['Not below 30%','至少 30%'],
  ['At the end of each turn','每回合開始時','回合時機待查'],
  ['At the start of your turn','你的回合結束時','回合時機待查'],
  ['At the end of each turn','每回合結束時'],
  ['Gain {n} gold','獲得金幣','參數不符'],
  ['%s %d','%d %s','參數順序'],
  ['<b>Hi</b>','<b>嗨','標籤差異'],
  ['Buy 3','購買 2','數字差異'],
  ['2 turns','2 秒','時間單位待查'],
  ['Play','', '漏譯'],
  ['Save','保存','術語待查'],
  ['Hello','你好']
]
for(const [source,target,flag] of cases) {
  const [flags] = run(JSON.stringify([{id:'t',source,target}]))
  assert.deepEqual(flags,flag?[flag]:[],source)
}
assert.deepEqual(run('id,source,target\r\na,"Hi, ""Jo""",你好'),[[]])
assert.deepEqual(run('id\tsource\ttarget\na\tHi\t嗨\na\tHey\t嘿'),[['識別碼重複'],['識別碼重複']])
assert.throws(()=>run('id,source,target\nx,Hi,"oops'),/缺少結尾引號/)
assert.deepEqual(run(readFileSync(new URL('../examples.csv',import.meta.url),'utf8')),[['門檻包含等號'],['參數不符'],['回合時機待查'],[]])
console.log(cases.length+4,'checks passed')
