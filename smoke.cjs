const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');const code=html.match(/<script>([\s\S]*?)<\/script>/)[1].replace('if(isStage)initStage();else initConsole();initLanguageUI();','');new vm.Script(code);const memory=new Map();const context={URL,URLSearchParams,location:{search:'',href:'file:///studio/index.html'},window:{localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}},document:{getElementById:()=>null},BroadcastChannel:class{postMessage(){}},setTimeout,clearTimeout};vm.createContext(context);vm.runInContext(code,context);assert.equal(vm.runInContext('defaultSongs.length',context),0);assert.equal(vm.runInContext('songs.length',context),0);assert.equal(vm.runInContext('organization.playlists.length',context),0);assert.equal(vm.runInContext('Object.keys(THEMES).length',context),39);
assert.equal(vm.runInContext('Object.keys(MOTION_BACKGROUNDS).length',context),31);
assert.equal(vm.runInContext("solidColor('solid_black')",context),'#000000');
assert.equal(vm.runInContext("thumbnailBackground('solid_navy')",context),'#0c1c3b');assert.equal(vm.runInContext("makePortableSnapshot().id",context),'studio_v1');assert.ok([...memory.keys()].every(k=>k.startsWith('worship_clean_')));assert.equal(vm.runInContext("uiLanguage",context),"en");vm.runInContext("uiLanguage='en'",context);assert.equal(vm.runInContext("translateUIMessage('선택 가사 송출')",context),'Go live');assert.equal(vm.runInContext("translateUIMessage('후렴')",context),'Chorus');console.log('PASS: empty startup, isolated storage, 31 animated and 8 solid backgrounds, portable snapshot, syntax');

assert.equal(vm.runInContext("new Set(PPT_ART.map(a=>a[0])).size",context),20);
const fixture={slides:['Title','Sample','Sample','Sample','','Sample'],tags:['제목','1절','후렴','2절','간주','']};
context.fixture=fixture;
for(const [lang,expected] of [['en',['','Verse 1','Chorus','Verse 2','','']],['ko',['','1절','코러스','2절','','']],['',Array(6).fill('')]]){
 context.lang=lang;
 for(const [i,value] of expected.entries())assert.equal(vm.runInContext('pptSection(fixture,'+i+',lang)',context),value);
}
assert.match(vm.runInContext("pptSectionShape('A & B')",context),/A &amp; B/);
assert.equal(vm.runInContext("pptSectionShape('')",context),'');
console.log('PASS: 20 still backgrounds, editable section labels, title and interlude exclusions');

const run=expr=>vm.runInContext(expr,context);
assert.equal(run("logicalLines('A\\r\\nB\\nC').length"),3);
assert.equal(run("linePercent([125,75],2)"),100);
assert.equal(run("linePercent([999],0)"),100);
run("commonSizes=[120,85,75]");
assert.equal(run('sizesFor({})[1]'),85);
assert.equal(run('sizesFor({lineSizes:[100,110]})[1]'),110);
assert.equal(run("makePortableSnapshot().values[LINE_SIZE_KEY]"),'[120,85,75]');
context.document.createElement=()=>({getContext:()=>({measureText:t=>({width:t.length*100})})});
const mixed=run("pptLayout('test test test test\\nB\\nC',100,'','middle')");
assert.equal(mixed.lines.length,4);
assert.equal(mixed.lines[0].fontSize,mixed.lines[1].fontSize);
assert.ok(mixed.lines[1].fontSize>mixed.lines[2].fontSize&&mixed.lines[2].fontSize>mixed.lines[3].fontSize);
assert.equal(mixed.used,mixed.lines.reduce((v,l)=>v+l.step,0));
console.log('PASS: line sizes, defaults, song overrides, portable backup and wrapped PPTX lines');

assert.equal(run('fontFor({}).id'),'system');
assert.equal(run('fontFor({}).bold'),true);
assert.equal(run("fontFor({all:{face:'unknown',bold:1}}).latin"),'Arial');
run("sharedFont={all:{face:'georgia',bold:false,italic:true},lines:[null,{face:'batang',bold:true,italic:false}]}");
assert.equal(run("fontsFor({lyricFont:{all:{face:'dotum'}}}).all.face"),'dotum');
assert.equal(run("JSON.parse(makePortableSnapshot().values[LYRIC_FONT_KEY]).lines[1].face"),'batang');
const sample=run("pptLayout('test test test test\\nB',100,'','middle')");
assert.equal(sample.lines[0].font.latin,'Georgia');
assert.equal(sample.lines[1].font.italic,true);
assert.equal(sample.lines[1].font.bold,false);
assert.equal(sample.lines.at(-1).font.ea,'Batang');
assert.equal(sample.lines.at(-1).font.italic,false);
assert.equal(sample.lines.at(-1).font.bold,true);
console.log('PASS: font defaults, shared and local styles, backup and styled PPTX wrapping');

context.example={slides:['T','a','b','c','d','e','f','','g','h','i','j','k'],tags:['제목','1절','1절','1절','후렴','코러스','1절','1절','1절','','2절','브리지','브리지']};
const sections=run("sectionRuns(example,'ko')");
assert.equal(sections[0],undefined);
assert.equal(sections[1].text,'1절 · 시작 · 1/3');
assert.equal(sections[2].text,'1절 · 2/3');
assert.equal(sections[3].text,'1절 · 끝 · 3/3');
assert.equal(sections[4].text,'코러스 · 시작 · 1/2');
assert.equal(sections[5].range,'5–6');
assert.equal(sections[6].text,'1절 · 시작·끝 · 1/1');
assert.equal(sections[7],undefined);
assert.equal(sections[8].at,1);
assert.equal(sections[9],undefined);
assert.equal(sections[10].name,'2절');
assert.equal(run("sectionRuns(example,'en')[12].text"),'Bridge · End · 2/2');
assert.equal(run("sectionRuns(example,'').length"),0);
assert.equal(run("makePortableSnapshot().values[SECTION_KEY]"),'1');
assert.match(run("pptSectionShape('Title')"),/algn="r"/);
console.log('PASS: section boundaries, aliases, repeats, exclusions, language and output controls');

run("songs=[{...example,id:'demo'}];live={songId:'demo',slideIndex:1,text:'a'};uiLanguage='ko';syncLiveSection()");
assert.equal(run('live.sectionText'),'1절 · 시작 · 1/3');
assert.equal(run("makePortableSnapshot().values[PROGRESS_KEY]"),'1');
assert.equal(run("showProgress=false;syncLiveSection();live.sectionText"),'1절');
assert.equal(run("makePortableSnapshot().values[PROGRESS_KEY]"),'0');
assert.equal(run("sectionRuns(song()||songs[0],'ko')[1].text"),'1절 · 시작 · 1/3');
assert.equal(run("showSections=false;syncLiveSection();live.sectionText"),'');
assert.equal(run("showSections=true;syncLiveSection();live.sectionText"),'1절');
assert.equal(run("songs[0].slides[1]='edited';showProgress=true;syncLiveSection();live.sectionText"),'1절 · 시작 · 1/3');
assert.equal(run("showProgress=false;syncLiveSection();live.sectionText"),'1절');
assert.equal(run("uiLanguage='en';live.slideIndex=4;live.text='d';syncLiveSection();live.sectionText"),'Chorus');
assert.equal(run("live.text='';syncLiveSection();live.sectionText"),'');
console.log('PASS: independent progress display, saved preference and live edits');
