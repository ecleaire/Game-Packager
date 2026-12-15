<script>
  import Glyph from './Glyph.svelte';
  import './studio.js';
  const hosted=location.protocol!=='file:';
  import {_} from '../locales/index.js';
  import {fade} from 'svelte/transition';
  import ComplexMessage from './ComplexMessage.svelte';
  import Section from './Section.svelte';
  import SelectProject from './SelectProject.svelte';
  import SelectLocale from './SelectLocale.svelte';
  import SelectTheme from './SelectTheme.svelte';
  import Progress from './Progress.svelte';
  import Modals from './Modals.svelte';
  import News from './News.svelte';
  import {progress, theme, error} from './stores.js';
  import {isSupported, isSafari, isStandalone, version} from './environment.js';
  import {
    APP_NAME,
    RELEASE, RELEASE_SOURCE, FEEDBACK_PRIMARY,
    FEEDBACK_SECONDARY,
    ACCENT_COLOR,
    SOURCE_CODE,
    WEBSITE,
    DONATE,
    PRIVACY_POLICY
  } from '../packager/brand.js';

  let projectData, selector;

  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
  let systemTheme = darkMedia.matches ? 'dark' : 'light';
  if (darkMedia.addEventListener) {
    darkMedia.addEventListener('change', () => {
      systemTheme = darkMedia.matches ? 'dark' : 'light';
    });
  }
  $: document.documentElement.setAttribute('theme', $theme === 'system' ? systemTheme : $theme);

  let modalVisible = false;

  const defaultTitle = document.title;
  let title = '';
  $: document.title = projectData && title ? `${title} - ${APP_NAME}` : defaultTitle;

  const getPackagerOptionsComponent = () => import(
    /* webpackChunkName: "packager-options-ui" */
    './PackagerOptions.svelte'
  ).catch((err) => {
    $error = err;
  });

  // We know for sure we will need this component very soon, so start loading it immediately.
  getPackagerOptionsComponent();
</script>

<style>
  .legal{max-width:44rem;line-height:1.7;text-align:left}
  .legal .release{margin:0}
  .release span{font-weight:650}
  .legal summary{cursor:pointer;font-weight:600}
  .legal details[open]{padding-bottom:1rem}
  .legal a{text-decoration:underline;text-underline-offset:3px}
  @media(max-width:720px){.legal .release,.legal summary{text-align:center}}
  button.wordmark {background:none;border:none;padding:0;color:inherit;font-family:inherit;cursor:pointer;border-radius:8px}
  button.wordmark:hover {opacity:.84}
  button.wordmark:focus-visible {outline:3px solid #9772ff;outline-offset:4px}
  :root {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    background: white;
    color: black;
  }
  :global([theme="dark"]) {
    background: #111;
    color: #eee;
    color-scheme: dark;
  }
  :global(a) {
    color: blue;
  }
  :global([theme="dark"] a) {
    color: #56b2ff;
  }
  :global(a:active) {
    color: red;
  }
  :global(input[type="text"]),
  :global(input[type="number"]),
  :global(textarea) {
    padding: 2px;
  }
  :global(input[type="text"]),
  :global(input[type="number"]),
  :global(textarea),
  :global(.is-not-safari select) {
    background-color: white;
    color: black;
    border: 1px solid rgb(160, 160, 160);
    border-radius: 2px;
  }
  :global(.is-not-safari select:hover) {
    border-color: rgb(30, 30, 30);
  }
  :global([theme="dark"] input[type="text"]),
  :global([theme="dark"] input[type="number"]),
  :global([theme="dark"] textarea),
  :global([theme="dark"] .is-not-safari select) {
    background-color: #333;
    color: white;
    border-color: #888;
  }
  :global([theme="dark"] .is-not-safari select:hover) {
    border-color: #bbb;
  }
  :global(p), :global(h1), :global(h2), :global(h3) {
    margin: 12px 0;
  }
  :global(summary) {
    cursor: pointer;
  }
  :global(input) {
    font-size: 0.8em;
  }
  main {
    padding-bottom: 10px;
  }
  footer {
    text-align: center;
  }
  footer > div {
    margin-top: 12px;
  }
  .disclaimer {
    font-style: italic;
  }
  .version {
    font-size: small;
    opacity: 0.8;
  }
  .version a {
    color: inherit;
  }
</style>

<Modals bind:modalVisible={modalVisible} />

<main aria-hidden={modalVisible} class:is-not-safari={!isSafari}>
  <header class="topbar">
   <div class="barinner">
    <button class="wordmark" type="button" title="ホームに戻る" aria-label="Game Packager ホームに戻る" disabled={$progress.visible} on:click={()=>selector ? selector.home() : window.scrollTo(0,0)}><img class="logo" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJwIiB4Mj0iLjE4IiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2VjZDZmZiIvPjxzdG9wIG9mZnNldD0iLjQ2IiBzdG9wLWNvbG9yPSIjYmE4YWZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNzc0MWZmIi8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9ImIiIGN5PSIwIiByPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMTAyNzY5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDEwOTM0Ii8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIHJ4PSIyNCIgZmlsbD0idXJsKCNiKSIvPjxwYXRoIGZpbGw9InVybCgjcCkiIGQ9Ik0zMCAxNUg4NkwxMDYgMzVWMTA1UTEwNiAxMTMgOTggMTEzSDMwUTIyIDExMyAyMiAxMDVWMjNRMjIgMTUgMzAgMTUiLz48cGF0aCBmaWxsPSIjMDQwZDNiIiBkPSJNMzUgMzBIODJMOTMgNDFWNzZIMzVaIE0zOSA4N0g0OFYxMTRIMzlaIE01OSA4N0g2OFYxMTRINTlaIE03OSA4N0g4OFYxMTRINzlaIi8+PHBhdGggZmlsbD0iI2U1Y2FmZiIgZD0iTTU1IDM4IDc4IDUyIDU1IDY3WiIvPjwvc3ZnPg=="/>Game Packager</button>
    <nav>
      {#if hosted}
       <a href="./NS-Debug-Test.html" target="_blank" rel="noopener" aria-label="入力テスト"><Glyph name="pad"/><span>入力テスト</span></a>
       <a href="./Game-Packager-source.zip" download aria-label="ソースコード"><Glyph name="code"/><span>ソースコード</span></a>
      {/if}
      <button class="night" title="ライト・ダーク切替" aria-label="ライト・ダーク切替" on:click={()=>{$theme=document.documentElement.getAttribute('theme')==='dark'?'light':'dark'}}><Glyph name={($theme==='system'?systemTheme:$theme)==='dark'?'sun':'moon'}/></button>
    </nav>
   </div>
  </header>
  <div class="desk" class:activeProject={!!projectData}>
  {#if isSupported}
    <SelectProject bind:this={selector} bind:projectData />
  {:else}
    <Section accent="#4C97FF">
      <h2>{$_('p4.browserNotSupported')}</h2>
      <p>{$_('p4.browserNotSupportedDescription')}</p>
    </Section>
  {/if}

  {#if projectData}
    {#await getPackagerOptionsComponent()}
      <Section center>
        <Progress text={$_('p4.importingInterface')} />
      </Section>
    {:then { default: PackagerOptions }}
      <div in:fade>
        <PackagerOptions
          projectData={projectData}
          bind:title={title}
        />
      </div>
    {:catch}
      <Section center>
        <p>
          {$_('p4.unknownImportError')}
        </p>
      </Section>
    {/await}
  {/if}

  {#if $progress.visible}<div class="busy-toast" role="status">
    <Section center>
      <Progress progress={$progress.progress} text={$progress.text} />
    </Section></div>
  {/if}

  <footer class="foot">
    <div class="legal">
     <div class="release"><strong>Game Packager</strong> <span>v{RELEASE}</span> · 非公式ツール</div>
     <details>
      <summary>免責事項・ライセンス</summary>
      <p>Game Packager は独立したプロジェクトです。Scratch Foundation や TurboWarp 開発チームが提供・公認するサービスではありません。</p>
      <p>すべての作品や機器での動作は保証していません。配布時は変換後のファイルに含まれる著作権表示・ライセンスとソースの案内を残してください。元のファイルを保管し、配布前に実際の利用環境で動作を確認してください。</p>
      <p>作品・画像・音声などの利用や再配布に必要な許可と、作者名の表示などのライセンス条件を確認してください。変換によって権利や利用条件は変わりません。</p>
      <p>法令で認められる範囲で、本ツールの利用に伴うデータの消失や損害について、開発者は責任を負いません。</p>
      <p><a href="https://github.com/TurboWarp/packager">TurboWarp Packager 3.14.0</a> を基に、一括変換やコントローラー対応などを追加しています。</p>
      <a href={RELEASE_SOURCE}>この版のソース（ZIP）</a> · <a href={SOURCE_CODE}>GitHub</a> · <a href="https://www.mozilla.org/en-US/MPL/2.0/">MPL 2.0</a> · <a href={FEEDBACK_PRIMARY.link}>不具合の報告</a>
     </details>
    </div>
    <div class="prefs"><SelectLocale/><SelectTheme/></div>
  </footer>
  </div>
</main>



