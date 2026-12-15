<script>
 export let name;
</script>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
{#if name==='file'}<path d="M5 4Q5 2 7 2H14L20 8V20Q20 22 18 22H7Q5 22 5 20ZM14 2V8H20M9 12H16M9 16H14"/>
{:else if name==='upload'}<path d="M12 16V3M7 8L12 3L17 8M3 15V19Q3 21 5 21H19Q21 21 21 19V15"/>
{:else if name==='link'}<path d="M9 15L15 9M10 6L12 4A5.65 5.65 0 0 1 20 12L18 14M14 18L12 20A5.65 5.65 0 0 1 4 12L6 10"/>
{:else if name==='hash'}<path d="M10 3L6 21M18 3L14 21M4 8H21M3 16H20"/>
{:else if name==='pad'}<path d="M8 6H16Q20 6 21 12L22 17Q22 22 17 18L15 16H9L7 18Q2 22 2 17L3 12Q4 6 8 6ZM6 11H10M8 9V13M16 12H16.1M18 10H18.1"/>
{:else if name==='code'}<path d="M7 7L2 12L7 17M17 7L22 12L17 17M14 4L10 20"/>
{:else if name==='moon'}<path d="M21 13A9 9 0 1 1 11 3A8 8 0 0 0 21 13Z"/>
{:else if name==='sun'}<circle cx="12" cy="12" r="4"/><path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.4 6.4M17.6 17.6L19 19M19 5L17.6 6.4M6.4 17.6L5 19"/>
{:else if name==='download'}<path d="M12 3V16M7 11L12 16L17 11M3 16V19Q3 21 5 21H19Q21 21 21 19V16"/>
{:else if name==='overview'}<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
{:else if name==='play'}<path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/>
{:else if name==='tune'}<path d="M3 6H6M10 6H21M3 12H14M18 12H21M3 18H8M12 18H21"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>
{:else if name==='screen'}<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18V21M8 21H16"/>
{:else if name==='cloud'}<path d="M6 19A5 5 0 0 1 5 9.1A7 7 0 0 1 18.6 10A4.5 4.5 0 0 1 18 19Z"/>
{:else if name==='check'}<circle cx="12" cy="12" r="9"/><path d="M8 12L11 15L16 9"/>
{:else if name==='stack'}<path d="M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17"/>
{:else}<path d="M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22M8 4.3L17 9.3V13"/>
{/if}
</svg>

