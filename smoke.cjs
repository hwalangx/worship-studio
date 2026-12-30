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
