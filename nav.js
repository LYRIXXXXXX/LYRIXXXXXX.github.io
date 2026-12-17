// Меню приложений: кнопка с тремя полосками слева в шапке + выезжающая панель
{
const APPS = [
{ id: 'lyrqon', href: 'index.html', img: 'lyrqon-mark.svg', name: 'Lyrqon', desc: 'Музыка из Spotify, YouTube Music и SoundCloud в одном окне',
bg: 'linear-gradient(180deg,#f1f1f4,#a9a9b2)', fg: '#141417',
icon: '<rect x="2" y="6" width="2.4" height="6" rx="1.2"/><rect x="6.8" y="2" width="2.4" height="12" rx="1.2"/><rect x="11.6" y="4.5" width="2.4" height="8" rx="1.2"/>' },
{ id: 'otkat', href: 'otkat.html', img: 'lyxx-mark.svg', name: 'Lyxx', desc: 'Запись игровых моментов: мгновенный повтор по Alt+F10',
bg: 'linear-gradient(135deg,#6d8bff,#8b5cff)', fg: '#fff',
icon: '<circle cx="8" cy="8" r="4.2"/>' },
{ id: 'voicemod', href: 'voicemod.html', img: 'ly-wave-icon.svg', name: 'Ly-Wave', desc: 'Меняй голос в играх и Discord: эффекты, звуки, эквалайзер',
bg: 'linear-gradient(135deg,#a855f7,#ec4899)', fg: '#fff',
icon: '<rect x="1.5" y="6" width="2" height="4" rx="1"/><rect x="5" y="3.5" width="2" height="9" rx="1"/><rect x="8.5" y="1.5" width="2" height="13" rx="1"/><rect x="12" y="5" width="2" height="6" rx="1"/>' }
];
const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
const here = (APPS.find(a => a.href === file) || APPS[0]).id;
const css = document.createElement('style');
css.textContent = `
.am-btn{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;flex:none;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:#f2f2f4;cursor:pointer;padding:0;transition:background .15s}
.am-btn:hover{background:rgba(255,255,255,.12)}
.am-btn:focus-visible,.am-x:focus-visible,.am-app:focus-visible{outline:2px solid #fff;outline-offset:2px}
.am-btn i{display:block;width:18px;height:2px;border-radius:2px;background:currentColor;box-shadow:0 -6px 0 currentColor,0 6px 0 currentColor}
.am-veil{position:fixed;inset:0;z-index:100;background:rgba(5,5,8,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}
.am-panel{position:fixed;z-index:101;top:0;left:0;bottom:0;width:min(360px,88vw);display:flex;flex-direction:column;gap:10px;padding:18px 16px max(18px,env(safe-area-inset-bottom));background:linear-gradient(180deg,#17171c,#0f0f13);border-right:1px solid rgba(255,255,255,.08);box-shadow:30px 0 80px rgba(0,0,0,.6);transform:translateX(-102%);transition:transform .3s cubic-bezier(.2,.8,.2,1);font-family:Manrope,system-ui,sans-serif;color:#f2f2f4;overflow-y:auto}
.am-open .am-veil{opacity:1;visibility:visible}
.am-open .am-panel{transform:none}
.am-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
.am-head b{font:700 17px/1 Unbounded,Manrope,sans-serif}
.am-x{width:40px;height:40px;border-radius:11px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.05);color:#f2f2f4;font-size:20px;cursor:pointer}
.am-app{display:flex;gap:14px;align-items:center;padding:12px;border-radius:16px;text-decoration:none;color:inherit;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.03);transition:background .15s,transform .15s}
.am-app:hover{background:rgba(255,255,255,.07);transform:translateX(3px)}
.am-app.on{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.16)}
.am-ic{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;flex:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.am-app strong{display:flex;align-items:center;gap:8px;font:700 15px/1.2 Unbounded,Manrope,sans-serif}
.am-app strong em{font:600 11px/1 Manrope,sans-serif;font-style:normal;padding:3px 7px;border-radius:6px;background:#f2f2f4;color:#141417}
.am-app div>span{display:block;color:#8d8d95;font-size:13px;line-height:1.4;margin-top:5px}
.am-soc{display:flex;gap:8px;margin-top:6px}
.am-soc a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:11px;border-radius:12px;text-decoration:none;color:#f2f2f4;font:600 14px Manrope,sans-serif;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04)}
.am-soc a:hover{background:rgba(255,255,255,.09)}
.am-foot{margin-top:auto;color:#6f6f78;font-size:13px;padding:8px 4px 0}
@media (prefers-reduced-motion:reduce){.am-veil,.am-panel,.am-app{transition:none}}`;
document.head.appendChild(css);
const root = document.createElement('div');
root.innerHTML = `
<div class="am-veil" data-close></div>
<aside class="am-panel" id="am-panel" aria-label="Приложения" aria-hidden="true">
<div class="am-head"><b>Приложения</b><button class="am-x" data-close aria-label="Закрыть">×</button></div>
${APPS.map(a => `
<a class="am-app${a.id === here ? ' on' : ''}" href="${a.href}">
${a.img ? `<span class="am-ic" style="background:none;box-shadow:none"><img src="${a.img}" alt="" width="56" height="56" style="display:block"></span>` : `<span class="am-ic" style="background:${a.bg}"><svg width="22" height="22" viewBox="0 0 16 16" fill="${a.fg}">${a.icon}</svg></span>`}
<div><strong>${a.name}${a.id === here ? '<em>Ты здесь</em>' : ''}</strong><span>${a.desc}</span></div>
</a>`).join('')}
<div class="am-foot">Все приложения Ly бесплатные<div class="am-soc"><a href="https://t.me/Lycompanyy" target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5L18 6.2c.4-.4-.1-.6-.6-.2L6.2 13.1 1.4 11.6c-1-.3-1-1 .2-1.5L20.6 2.8c.9-.3 1.6.2 1.3 1.5z"/></svg>Telegram</a><a href="https://www.tiktok.com/@lycompanyy" target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.7 1.5V6.7a4.7 4.7 0 0 1-4.7-4.7z"/></svg>TikTok</a></div></div>
</aside>`;
document.body.appendChild(root);
const btn = document.createElement('button');
btn.className = 'am-btn';
btn.setAttribute('aria-label', 'Открыть меню приложений');
btn.setAttribute('aria-controls', 'am-panel');
btn.setAttribute('aria-expanded', 'false');
btn.innerHTML = '<i></i>';
const bar = document.querySelector('nav .in') || document.querySelector('nav');
if (bar) bar.prepend(btn);
const panel = root.querySelector('.am-panel');
const set = open => {
document.documentElement.classList.toggle('am-open', open);
btn.setAttribute('aria-expanded', open);
panel.setAttribute('aria-hidden', !open);
if (open) panel.querySelector('.am-app.on, .am-app').focus(); else btn.focus({ preventScroll: true });
};
btn.addEventListener('click', () => set(true));
root.addEventListener('click', e => { if (e.target.closest('[data-close]')) set(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('am-open')) set(false); });
}
