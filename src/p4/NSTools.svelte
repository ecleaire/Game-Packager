<script>
  import Glyph from './Glyph.svelte';
  import Batch from './Batch.svelte';
  export let projectData;
  export let options;
  
  export let debug;
  export let standardStart;
  const scan=projectData.project.analysis.inspection;
  $: warnings=[...(scan && scan.issues||[]),...(scan && scan.count&&/^(webview|nwjs)/.test(options.target)?['この出力先での Joy-Con 接続は未確認です。HTML または Windows Electron を推奨します。']:[])];
  function report(){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify({file:projectData.title,target:options.target,debug,...scan,warnings},null,2)],{type:'application/json'}));
    a.download=projectData.title+'.diagnosis.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
</script>
<style>
.ns{border:1px solid #839bb877;border-radius:15px;padding:18px;margin:18px 0;text-align:left;line-height:1.6}
.line{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.ns strong{font-size:1.13em}.ns summary{cursor:pointer;font-weight:bold}.ns details{padding-top:10px}
.ns button,.ns a{cursor:pointer;background:#185da8;border:none;color:white;padding:8px 14px;border-radius:9px;font:inherit;text-decoration:none}
.ns button:disabled{opacity:.48;cursor:default}.ns p{margin:8px 0}.ns li{overflow-wrap:anywhere}.warn{border-left:4px solid #e7a21d;padding-left:9px}.ns ul{max-height:230px;overflow:auto}.ns input[type=file]{max-width:100%}
</style>
<div class="ns" id="ns-tools">
 <div class="reportTop"><strong>作品の概要</strong>
 {#if scan}<button on:click={report}><Glyph name="download"/>診断を保存</button>{/if}</div>
 {#if scan}
 <div class="metrics">
  <div><span>スプライト</span><b>{scan.sprites}</b></div>
  <div><span>ブロック</span><b>{scan.total}</b></div>
  <div><span>NS ブロック</span><b>{scan.count}</b></div>
 </div>
 <div class="health" class:attention={warnings.length>0}>
  {#if warnings.length}<b>確認が必要な項目　{warnings.length} 件</b>
  {:else}<Glyph name="check"/><b>互換性診断で警告はありません</b>{/if}
 </div>
 {#each warnings as issue}<p class="warn">{issue}</p>{/each}
 {#if scan.rows.length}
 <details class="blocks"><summary>使用中の NS ブロックと設定</summary><ul>{#each scan.rows as row}<li>{row.name}　× {row.n}</li>{/each}</ul></details>
 {/if}
 {:else}<p>ブロックの互換性診断は SB3 作品で利用できます。</p>{/if}
 {#if projectData.project.analysis.usesNS}
 <div class="nsdevice">
  <div class="padArt" aria-hidden="true"><i class="blue"></i><i class="red"></i></div>
  <div><strong>Joy-Con {scan ? scan.sides.join('・') : ''}</strong><p>許可済みの Joy-Con は自動接続。ゲーム内で Alt＋L（左）／Alt＋R（右）を押すと接続・解除できます。</p></div>
 </div>
 {/if}
 {#if debug}<label class="devswitch"><span><b>TurboWarp 標準の起動画面</b><small>NS 作品を緑の旗で開始し、Joy-Con 操作バーは折りたたみます。自動開始が有効な場合はそのまま起動します。</small></span><input id="ns-standard" type="checkbox" bind:checked={standardStart}></label>{/if}
 <label class="devswitch"><span><b>開発用ツールを含める</b><small>Joy-Con 操作バーを表示し、NS 作品で仮想入力・記録・再生を使えます。配布時はオフにしてください。</small></span><input id="ns-debug" type="checkbox" role="switch" bind:checked={debug}></label>
 <details id="ns-batch"><summary>複数の作品を一括変換</summary>
 <p>追加した作品に現在の設定を使います。タイトルと ID はファイル名に合わせます。</p>
 <Batch {options} {debug} {standardStart}/>
 </details>
</div>