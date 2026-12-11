#!/usr/bin/env python3
"""
Build the Admin Web Brand Website preview page from the Team 03 standalone prototype.

Source (supplied by Team 03, Nov 29, 2026):
  "Cuidance Brand Website Prototype (Standalone)(3).html"
  sha256 3ca82c996feadb3e8eb2cc7f9bb494f5773ccb74a8106ae80454f00fd6e017a4

What it does:
  1. Keeps everything up to the prototype's outer <body> byte-for-byte: the embedded fonts,
     the website component ("Cuidance Web Screen") with all of its embedded images and app
     screens, the bundled React build and the design-tool runtime.
  2. Replaces only the prototype *viewer* (the dark review toolbar with Back, Restart,
     Hide spot and Desktop / Tablet / Mobile, its status label and frame chrome) with a
     minimal host that renders the website directly, starting at the website header.
     The device width comes from the page address (?vp=desktop|tablet|mobile), set by the
     Admin Web Live preview controls. Website navigation is the prototype's own.
  3. Replaces two embedded app-screen images (Download App phones) with retouched copies
     from retouched/, approved by Team 03 on Nov 29, 2026: the screen-recording click
     marker and hand cursor on the Products screen, and the mouse cursor on the Home screen,
     are removed. Nothing else in those screens changes. Each original is matched by its
     sha256, so no other image can be touched.
  4. Points the App Store and Google Play buttons (3 of each: the Home page Download App band,
     the Download App page and its "Get the Cuidance app today." band) to the live Cuidance
     web app in a new tab (PR #34), with the screen reader label "Open the Cuidance web app (opens
     in a new tab)". The visible button text is unchanged.

Usage:
  python3 -I derive_brand_website.py SOURCE.html OUTPUT.html
"""
import base64
import hashlib
import os
import re
import sys

SOURCE_SHA256 = '3ca82c996feadb3e8eb2cc7f9bb494f5773ccb74a8106ae80454f00fd6e017a4'
VIEWER_START = '</script>\n</head>\n<body>\n<x-dc>\n'
HERE = os.path.dirname(os.path.abspath(__file__))

# PR #34: the store buttons open the live Cuidance web app (the source's links are placeholders)
LIVE_APP = 'https://alyssaramirez601.github.io/Cuidance_Prototype/app/'
# Each button's link and screen reader label; the visible text ("App Store", "Google Play") stays
STORE_LINKS = [
    'href=\\"https://apps.apple.com/\\" target=\\"_blank\\" rel=\\"noopener\\" aria-label=\\"Download Cuidance on the App Store (opens in a new tab)\\"',
    'href=\\"https://play.google.com/store\\" target=\\"_blank\\" rel=\\"noopener\\" aria-label=\\"Get Cuidance on Google Play (opens in a new tab)\\"',
]
LIVE_LINK = f'href=\\"{LIVE_APP}\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\" aria-label=\\"Open the Cuidance web app (opens in a new tab)\\"'
# sha256 of the original embedded image -> retouched replacement (same size, 314 x 680)
RETOUCHED = {
    '5ff5e6fc710341e2825ed4a404d36bde4024d32bcb125194cd69f6ee22ab5336': 'retouched/app-screen-products.webp',
    'ff1c1144be06be3bff2f08fe31428fb5509008fe0a0bd124d5d4b5383fdf2456': 'retouched/app-screen-home.webp',
}

HOST = r'''<x-dc>
<helmet><style>html,body{margin:0;height:100%;overflow:hidden;background:#F4F2EC}a{color:#21332B}a:hover{color:#A8432A}</style></helmet>
<div ref="{{ areaRef }}" style="height:100vh;position:relative;overflow:hidden;display:flex;justify-content:center;background:#F4F2EC">
<div style="width:{{ boxW }};height:100%;flex-shrink:0;position:relative;overflow:hidden">
<div style="width:{{ vpW }};height:{{ innerH }};transform:{{ tf }};transform-origin:0 0;position:relative">
<div ref="{{ scrollRef }}" style="height:100%;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain">
<dc-import name="Cuidance Web Screen" screen="{{ screen }}" vp="{{ vp }}" theme="light" popup-open="{{ popupOpen }}" updates-open="{{ updatesOpen }}" reset-key="{{ resetKey }}" product-idx="{{ productIdx }}" on-nav="{{ onNav }}" on-popup="{{ onPopup }}" on-updates="{{ onUpdates }}" hint-size="100%,100%"></dc-import>
</div>
</div>
</div>
<sc-if value="{{ toast }}" hint-placeholder-val="{{ false }}"><div role="status" style="position:absolute;left:50%;bottom:28px;transform:translateX(-50%);max-width:calc(100% - 32px);padding:12px 18px;background:#21332B;color:#F4F2EC;border-radius:999px;font:500 14px/1.4 Archivo,sans-serif;z-index:20">{{ toast }}</div></sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script>
// Admin Web host for the Cuidance Brand Website prototype (no prototype review controls).
// Website navigation and screens are unchanged from the supplied prototype's viewer logic.
const VPS = { desktop: 1440, tablet: 834, mobile: 390 };
const MAP = { home: 'home', about: 'about', explore: 'explore-products', news: 'news', article: 'article', ingredient: 'ingredient', topic: 'topic', product: 'product', download: 'download' };
const OFF = { privacy: 'Privacy Policy', terms: 'Terms', accessibility: 'Accessibility' };
const pickVp = () => { const v = new URLSearchParams(window.location.search).get('vp'); return VPS[v] ? v : 'desktop'; };
class Component extends DCLogic {
  state = { productIdx: -1, screen: 'home', vp: pickVp(), popupOpen: true, updatesOpen: false, resetKey: 0, aw: 0, ah: 0, toast: '' };
  areaRef = React.createRef(); scrollRef = React.createRef();
  componentDidMount() {
    try { sessionStorage.setItem('cuidance-theme-override', 'light'); } catch (e) {}
    window.dispatchEvent(new CustomEvent('cuidance-theme', { detail: 'light' }));
    this.measure = () => { const el = this.areaRef.current; if (!el) return; const aw = el.clientWidth, ah = el.clientHeight; if (aw && (aw !== this.state.aw || ah !== this.state.ah)) this.setState({ aw, ah }); };
    this.ro = new ResizeObserver(() => this.measure());
    window.addEventListener('resize', this.measure);
    this.rebind(); this.measure();
    this.poll = setInterval(() => { this.rebind(); this.measure(); }, 500);
  }
  rebind() { const el = this.areaRef.current; if (el && this.ro && this.observed !== el) { if (this.observed) this.ro.unobserve(this.observed); this.observed = el; this.ro.observe(el); } }
  componentWillUnmount() { if (this.ro) this.ro.disconnect(); window.removeEventListener('resize', this.measure); clearInterval(this.poll); clearTimeout(this.tt); }
  componentDidUpdate() {
    this.rebind(); this.measure();
    if (this.pending == null) return;
    const p = this.pending; this.pending = null;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const sc = this.scrollRef.current; if (!sc) return;
      if (p === 'contact') { const el = sc.querySelector('#contact'); if (el) sc.scrollTop += (el.getBoundingClientRect().top - sc.getBoundingClientRect().top) / this.scale - 16; }
      else sc.scrollTop = p;
    }));
  }
  go(next, scroll) { this.setState(next); if (scroll !== undefined) this.pending = scroll; }
  showToast(t) { clearTimeout(this.tt); this.setState({ toast: t }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2600); }
  onNav = h => {
    const s = this.state.screen;
    if (h === 'contact' || h === 'contact-form') {
      if (s === 'home') { this.pending = 'contact'; this.setState({ updatesOpen: false }); this.forceUpdate(); }
      else this.go({ screen: 'home', updatesOpen: false, popupOpen: false }, 'contact');
      return;
    }
    if (/^product-\d+$/.test(h)) { this.go({ screen: 'product', productIdx: +h.slice(8), updatesOpen: false, popupOpen: false }, 0); return; }
    if (OFF[h]) { this.showToast(OFF[h] + ' is not part of this preview'); return; }
    const target = h.startsWith('explore-') ? h : MAP[h];
    if (!target) return;
    if (target === s && !this.state.updatesOpen) { const sc = this.scrollRef.current; if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const keepScroll = s.startsWith('explore-') && target.startsWith('explore-');
    this.go({ screen: target, productIdx: target === 'product' ? -1 : this.state.productIdx, updatesOpen: false, popupOpen: target === 'home' ? this.state.popupOpen : false }, keepScroll ? undefined : 0);
  };
  onPopup = v => this.go({ popupOpen: v });
  onUpdates = v => this.go({ updatesOpen: v });
  renderVals() {
    const s = this.state, W = VPS[s.vp];
    const aw = s.aw || W, ah = s.ah || 900;
    const scale = Math.min(1, aw / W); this.scale = scale;
    return {
      productIdx: String(s.productIdx), screen: s.screen, vp: s.vp, popupOpen: s.popupOpen, updatesOpen: s.updatesOpen, resetKey: s.resetKey,
      onNav: this.onNav, onPopup: this.onPopup, onUpdates: this.onUpdates,
      areaRef: this.areaRef, scrollRef: this.scrollRef,
      vpW: W + 'px', boxW: Math.floor(W * scale) + 'px', innerH: (ah / scale) + 'px', tf: 'scale(' + scale + ')', toast: s.toast
    };
  }
}
</script>
</body>
</html>
'''


def main(src, out):
    data = open(src, 'rb').read()
    digest = hashlib.sha256(data).hexdigest()
    if digest != SOURCE_SHA256:
        sys.exit(f'Unexpected source file (sha256 {digest}). Expected the approved Nov 29, 2026 prototype.')
    text = data.decode('utf-8')
    cut = text.rfind(VIEWER_START)
    if cut < 0 or text.count(VIEWER_START) != 1:
        sys.exit('Could not find the prototype viewer in the source file.')
    keep = text[: cut + len(VIEWER_START) - len('<x-dc>\n')]
    page = keep + HOST
    page = page.replace('<title>Cuidance Brand Website Prototype</title>', '<title>Cuidance Brand Website (preview)</title>', 1)
    replaced = {}

    def swap(m):
        digest = hashlib.sha256(base64.b64decode(m.group(1))).hexdigest()
        if digest not in RETOUCHED:
            return m.group(0)
        replaced[digest] = replaced.get(digest, 0) + 1
        data = open(os.path.join(HERE, RETOUCHED[digest]), 'rb').read()
        return 'data:image/webp;base64,' + base64.b64encode(data).decode('ascii')

    page = re.sub(r'data:image/webp;base64,([A-Za-z0-9+/=]+)', swap, page)
    if set(replaced) != set(RETOUCHED):
        sys.exit('Could not find both app-screen images to replace.')
    for link in STORE_LINKS:
        if page.count(link) != 3:
            sys.exit('Could not find the three App Store and three Google Play buttons.')
        page = page.replace(link, LIVE_LINK)
    print('pointed 3 App Store and 3 Google Play buttons to', LIVE_APP)
    print('replaced app-screen images:', ', '.join(f'{RETOUCHED[k]} x{v}' for k, v in replaced.items()))
    open(out, 'w', encoding='utf-8').write(page)
    print(f'kept the first {len(keep)} of {len(text)} characters (fonts, website, runtime) unchanged except the two app-screen images; wrote {out}')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
