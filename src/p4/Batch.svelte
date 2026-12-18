<script>
 import Glyph from './Glyph.svelte';
 import {onDestroy,tick} from 'svelte';
 let archive,auto=false;
 import targets from './targets.js';
 import Packager from '../packager/web/export.js';
 import loadProject from '../packager/load-project.js';
 import {getJSZip} from '../packager/packager.js';
 import deepClone from './deep-clone.js';
 export let direct=false;
 export let initial=[];
 export let options=Packager.DEFAULT_OPTIONS();
 export let debug=false;
 export let standardStart=false;
 export let busy=false;
 let jobs=[],seq=0,drag=false,target=direct?'html':'current',url='',status='',notice='',cancel=false,reader,active,picker,replaceId=0,destroyed=false;
 let online=false;
 let completed=0,total=0,phase='',revision=0;
 const size=n=>n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1)+' MB';
 const refresh=()=>jobs=jobs.slice();
 $: format=target==='current'?options.target:target;
 $: invalidate(format,options,debug,standardStart,online);
 $: ok=jobs.filter(x=>x.link).length;
 $: failed=jobs.filter(x=>x.error).length;
 $: waiting=jobs.length-ok-failed;
 $: bytes=jobs.reduce((n,x)=>n+x.file.size,0);

 function release(x){if(x.link)URL.revokeObjectURL(x.link);x.link='';x.blob=null;x.error='';x.step='';x.scan=null}
 function clearZip(){auto=false;if(url)URL.revokeObjectURL(url);url='';status=''}
 function invalidate(){
   revision++;
   if(busy)return;
   clearZip();jobs.forEach(release);refresh();
 }
 function add(files){
   if(busy)return;
   const list=Array.from(files),good=list.filter(f=>/\.sb[23]?$/i.test(f.name));
   notice=good.length===list.length?'':'対象外のファイルを '+(list.length-good.length)+' 件除外しました。';
   if(!good.length)return;
   if(replaceId){
     const x=jobs.find(j=>j.id===replaceId);
     if(x){release(x);x.file=good.shift()}
   }
   clearZip();
   jobs=[...jobs,...good.map(file=>({id:++seq,file,link:'',error:'',step:''}))];
 }
 export function append(files){replaceId=0;add(files)}
 add(initial);
 function choose(id=0){replaceId=id;picker.multiple=!id;picker.value='';picker.click()}
 function remove(id){
   if(busy)return;
   const dropping=jobs.filter(x=>!id||x.id===id);
   if(!id&&dropping.length>1&&!confirm('一覧を空にしますか？ 元のファイルは削除されません。'))return;
   dropping.forEach(release);
   jobs=jobs.filter(x=>!dropping.includes(x));clearZip();notice='';
 }
 function stop(){cancel=true;if(active)active.abort();if(reader)reader.terminate()}
 onDestroy(()=>{destroyed=true;stop();jobs.forEach(release);clearZip()});
 const filename=x=>String(x.id).padStart(3,'0')+'-'+x.file.name.replace(/\.sb[23]?$/i,'').replace(/[\\/:*?"<>|]/g,'_')+(x.format==='exe-compat'?'.exe':x.format.startsWith('html')?'.html':'.zip');
 async function bundle(){
   const zip=new (await getJSZip())();
   const report=jobs.map(x=>{
     if(x.link)zip.file(filename(x),x.blob);
     return {file:x.file.name,output:x.link?filename(x):undefined,target:x.format,inspection:x.scan,error:x.error||undefined,status:x.link?'success':x.error?'failed':'pending'};
   });
   zip.file('report.json',JSON.stringify(report,null,2));
   phase='ZIP を作成中…';
   const blob=await zip.generateAsync({type:'blob',compression:'STORE'});
   if(!destroyed)url=URL.createObjectURL(blob);
 }
 async function run(kind){
   if(busy)return;
   const todo=jobs.filter(x=>kind==='failed'?x.error:kind==='waiting'?!x.link&&!x.error:false);
   clearZip();cancel=false;busy=true;completed=0;total=todo.length;phase='';
   const rev=revision,defaults=deepClone(options),out=format,dev=debug,standard=standardStart;
   try{
     for(const x of todo){
       if(cancel)break;
       release(x);x.format=out;x.step='読込中';refresh();
       phase=(completed+1)+' / '+total+'　'+x.file.name;
       try{
         reader=await loadProject.fromFile(x.file,()=>{});
         if(cancel)reader.terminate();
         const project=await reader.promise;reader=null;
         if(cancel)break;
         const opts=deepClone(defaults);
         opts.target=out;
         if(direct)opts.cloudVariables.mode=online?"ws":"local";
         opts.app.windowTitle=Packager.getWindowTitleFromFileName(x.file.name);
         opts.app.packageName=Packager.getDefaultPackageNameFromFileName(x.file.name);
         opts.projectId='p4-@'+x.file.name;
         x.scan=project.analysis.inspection;x.step='変換中';refresh();
         active=new Packager();active.project=project;active.options=opts;active.nsDebug=dev;active.standardStart=standard;
         active.addEventListener('zip-progress',({detail})=>{if(!cancel){x.step=Math.round(detail.progress*100)+'%';refresh()}});
         const result=await active.package();
         if(cancel)break;
         x.blob=new Blob([result.data],{type:result.type});x.link=URL.createObjectURL(x.blob);
       }catch(e){if(!cancel)x.error=String(e.message||e)}
       finally{reader=null;active=null;x.step='';refresh()}
       if(!cancel)completed++;
     }
     if(destroyed)return;
     if(!cancel&&jobs.some(x=>x.link))await bundle();
     status=cancel?'中止しました。完了した作品は個別に保存できます。':jobs.some(x=>x.error)?'失敗した作品を差し替えてください。':'処理が終わりました。';
     if(direct&&!cancel&&url&&rev===revision&&jobs.every(x=>x.link)){
       busy=false;
       await tick();
       if(!destroyed&&url&&archive&&rev===revision){
         archive.click();
         auto=true;
         status='ダウンロードが始まらない場合は、下のボタンで保存できます。';
       }
     }
   }catch(e){status='ZIP 作成エラー。成功した作品は個別に保存できます。'+String(e)}
   finally{busy=false;phase='';if(rev!==revision&&!destroyed){invalidate();notice='設定が変わりました。新しい設定で再変換してください。'}}
 }
</script>
<section class="queue" aria-label="一括変換">
 <input class="multiFiles" hidden type="file" multiple bind:this={picker} accept=".sb,.sb2,.sb3" on:change={e=>add(e.currentTarget.files)}>
 <div class="queueDrop" class:over={drag} on:dragover|preventDefault|stopPropagation={()=>drag=true} on:dragleave={()=>drag=false} on:drop|preventDefault|stopPropagation={e=>{drag=false;append(e.dataTransfer.files)}}>
  <button class="plain" disabled={busy} on:click={()=>choose()}><Glyph name="upload"/>作品を追加</button>
  <span>SB3・SB2・SB をまとめてドロップ</span>
 </div>
 {#if notice}<p role="status">{notice}</p>{/if}
 {#if jobs.length}
 <div class="queueMeta"><b>{jobs.length} 作品　{size(bytes)}</b><button disabled={busy} on:click={()=>remove(0)}>一覧をクリア</button></div>
 <ol>
  {#each jobs as x (x.id)}
  <li class:bad={!!x.error}>
   <span class="queueFile"><Glyph name="file"/></span>
   <div class="qtext"><b>{x.file.name}</b><small>{size(x.file.size)}{x.scan&&x.scan.count?'　NS 対応':''}</small></div>
   <span class="state" class:good={!!x.link}>{x.step||(x.link?'完了':x.error?'失敗':'待機中')}</span>
   {#if x.link}<a class="individual" href={x.link} download={filename(x)} aria-label={x.file.name+' を保存'} title="個別に保存"><Glyph name="download"/></a>{/if}
   {#if x.error}<button disabled={busy} on:click={()=>choose(x.id)}>差替</button>{/if}
   <button class="remove" aria-label={x.file.name+' を一覧から外す'} title="一覧から外す" disabled={busy} on:click={()=>remove(x.id)}>×</button>
   {#if x.error}<small class="reason">{(/parse project|not a zip|invalid zip/i.test(x.error))?'ファイルを読み込めません。Scratch で保存し直して差し替えてください。':x.error}</small>{/if}
  </li>
  {/each}
 </ol>
 {/if}
 <label class="qformat">出力形式<select bind:value={target} aria-label="一括変換の出力形式" disabled={busy}>{#if !direct}<option value="current">上の出力形式と同じ</option>{/if}{#each targets as t}<option value={t[0]}>{t[1]}</option>{/each}</select></label>
 {#if direct}
 <details class="gameControls">
  <summary>ゲーム画面の操作ボタン（{Object.values(options.controls).filter(item=>item.enabled).length}/4）</summary>
  <div class="qopts">
   {#each [['greenFlag','緑の旗'],['stopAll','停止'],['pause','一時停止'],['fullscreen','フルスクリーン']] as item}
    <label><input type="checkbox" disabled={busy} bind:checked={options.controls[item[0]].enabled}> {item[1]}</label>
   {/each}
  </div>
 </details>
 {/if}
 {#if direct}<div class="qopts"><label><input type="checkbox" disabled={busy} bind:checked={debug}> 開発用ツール</label><label><input type="checkbox" disabled={busy} bind:checked={options.autoplay}> 直接起動</label><label><input type="checkbox" disabled={busy} bind:checked={online}> クラウド変数をオンライン共有</label></div>
 <p>許可済みの Joy-Con は自動接続。初回の許可・解除は Alt＋L（左）／Alt＋R（右）。開発用ツールをオンにすると操作バーが付きます。</p>{#if online}<p>ゲーム実行時に TurboWarp のサーバーに接続し、クラウド変数を共有します。個人情報を入れないでください。</p>{/if}{/if}
 {#if format==='exe-compat'||format==='html-compat'}<p>{targets.find(t=>t[0]===format)[2]}</p>{:else if !['html','zip','zip-one-asset'].includes(format)}<p>アプリは1作品で数百 MB になる場合があります。少数ずつの変換をおすすめします。</p>{/if}
 {#if busy}<progress max={total||1} value={completed}></progress>{/if}
 <div class="qstatus" role="status">{phase||status}{#if ok||failed}　成功 {ok} 件　失敗 {failed} 件{/if}</div>
 <div class="qactions">
 {#if busy}<button class="plain" disabled={cancel||phase==='ZIP を作成中…'} on:click={stop}>中止</button>
 {:else}
  {#if waiting}<button class="primary convert" on:click={()=>run('waiting')}><Glyph name="stack"/>{waiting} 件を変換{direct&&!failed?'してZIP保存':''}</button>{/if}
  {#if failed}<button class="plain retry" on:click={()=>run('failed')}>失敗した {failed} 件を再試行</button>{/if}
  {#if url}<a bind:this={archive} class="primary archive" href={url} download="Game-Projects.zip"><Glyph name="download"/>{auto?'ZIPを再保存':failed?'成功分をZIP保存':'まとめて保存（ZIP）'}</a>
  {:else if ok&&!waiting}<button class="plain" on:click={()=>run('bundle')}>ZIP を作成</button>{/if}
 {/if}
 </div>
</section>

