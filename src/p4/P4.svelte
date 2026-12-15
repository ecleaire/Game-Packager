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
    FEEDBACK_PRIMARY,
    FEEDBACK_SECONDARY,
    ACCENT_COLOR,
    SOURCE_CODE,
    WEBSITE,
    DONATE,
    PRIVACY_POLICY
  } from '../packager/brand.js';

  let projectData;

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
    <div class="wordmark"><img class="logo" alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiI+CiA8ZGVmcz4KICA8cmFkaWFsR3JhZGllbnQgaWQ9Im5pZ2h0IiBjeD0iLjUiIGN5PSIwIiByPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMDkxZTYwIi8+PHN0b3Agb2Zmc2V0PSIuNTYiIHN0b3AtY29sb3I9IiMwMzEwNDQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMDA4MmYiLz48L3JhZGlhbEdyYWRpZW50PgogIDxsaW5lYXJHcmFkaWVudCBpZD0iYXJjIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNjZmFjZmYiLz48c3RvcCBvZmZzZXQ9Ii40NCIgc3RvcC1jb2xvcj0iIzljNjlmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzYzMzZlZCIvPjwvbGluZWFyR3JhZGllbnQ+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJwYWQiIHgyPSIuMDgiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZGZjM2ZmIi8+PHN0b3Agb2Zmc2V0PSIuNTIiIHN0b3AtY29sb3I9IiNhYTc4ZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3NzQxZmMiLz48L2xpbmVhckdyYWRpZW50PgogPC9kZWZzPgogPHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjEyNCIgaGVpZ2h0PSIxMjQiIHJ4PSIyMiIgZmlsbD0idXJsKCNuaWdodCkiLz4KIDxwYXRoIGZpbGw9InVybCgjYXJjKSIgZD0iTTIwIDcwQTQ1IDQ1IDAgMSAxIDEwOCA3MFExMDUgNjIgOTggNTdBMzQuMiAzNC4yIDAgMCAwIDMwIDU3UTIzIDYyIDIwIDcwWiIvPgogPHBhdGggZmlsbD0iI2U2Y2ZmZiIgZD0iTTUzIDM5IDY0IDMzIDc1IDM5IDY0IDQ1WiIvPgogPHBhdGggZmlsbD0iI2MzOWFmZiIgZD0iTTUyIDQxIDYzIDQ3VjU5TDUyIDUzWiIvPgogPHBhdGggZmlsbD0iIzk1NjRmZiIgZD0iTTc2IDQxIDY1IDQ3VjU5TDc2IDUzWiIvPgogPHBhdGggZmlsbD0idXJsKCNwYWQpIiBkPSJNNjQgNjNINjBDNTQgNjMgNTQgNTUgNDMgNTVRMjggNTUgMjIgNzNDMTggODQgMTIgOTcgMTYgMTA0QzIwIDExMyAyOSAxMTUgMzYgMTA3TDQ0IDk4UTQ3IDk1IDUyIDk1SDc2UTgxIDk1IDg0IDk4TDkyIDEwN0M5OSAxMTUgMTA4IDExMyAxMTIgMTA0QzExNiA5NyAxMTAgODQgMTA2IDczUTEwMCA1NSA4NSA1NUM3NCA1NSA3NCA2MyA2OCA2M1oiLz4KIDxnIGZpbGw9IiMwMjBiMzciPgogIDxyZWN0IHg9IjM4LjUiIHk9IjY2IiB3aWR0aD0iOCIgaGVpZ2h0PSIyMyIgcng9IjIuNiIvPgogIDxyZWN0IHg9IjMwLjUiIHk9IjczLjUiIHdpZHRoPSIyNCIgaGVpZ2h0PSI4IiByeD0iMi42Ii8+CiAgPGNpcmNsZSBjeD0iODAiIGN5PSI4Mi41IiByPSI1LjUiLz48Y2lyY2xlIGN4PSI5MSIgY3k9IjcyLjUiIHI9IjUuNSIvPgogPC9nPgo8L3N2Zz4="/>Game Packager</div>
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
    <SelectProject bind:projectData />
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
    <details><summary>Game Packager について</summary>
     <p>TurboWarp Packager 3.14.0 をベースに、KuriKit の NS コントローラーに対応した非公式の変換ツールです。Joy-Con の接続には PC 版 Chrome または Edge を推奨します。</p>
     <p>{$_('p4.disclaimer')}</p>
     <a href={SOURCE_CODE}>TurboWarp Packager</a> · <a href="https://docs.turbowarp.org/packager">{$_('p4.documentation')}</a>
    </details>
    <div class="prefs"><SelectLocale/><SelectTheme/></div>
  </footer>
  </div>
</main>



