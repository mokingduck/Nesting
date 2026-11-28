// Runs before first paint so there is no flash of the wrong theme.
const code = `(function(){try{var d=document.documentElement;d.classList.add('js');var p=JSON.parse(localStorage.getItem('nesting-prefs')||'{}');
if(p.theme==='light'||p.theme==='dark')d.setAttribute('data-theme',p.theme);
d.setAttribute('data-accent',p.accent||'red');d.setAttribute('data-bg',p.bg||'aurora');d.setAttribute('data-motion',p.motion||'full');
if(!p.motion&&matchMedia('(prefers-reduced-motion: reduce)').matches)d.setAttribute('data-motion','reduced');}catch(e){document.documentElement.classList.add('js')}})();`;
export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
