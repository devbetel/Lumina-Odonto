#!/usr/bin/env python3
"""Gera a imagem Open Graph (1200x630) em public/images/og-lumina.jpg.

Uso (opcional — a imagem já versionada é o resultado deste script):
    python3 scripts/generate_og.py

Requer Playwright para Python com Chromium instalado e acesso às Google Fonts
(Fraunces e Manrope) no momento da geração.
"""

from __future__ import annotations

import base64
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
HERO = ROOT / "public" / "images" / "hero-smile-1280.jpg"
OUTPUT = ROOT / "public" / "images" / "og-lumina.jpg"

TOOTH_PATH = (
    "M16 8.2c-1.9-1.5-4-2.2-5.9-1.6-2.5.7-3.9 3.1-3.5 5.9.4 3 2.2 5.1 3 8.5"
    ".6 2.3 1 4.8 2.3 4.8 1.4 0 1.5-3 2.2-5.2.5-1.5 1.3-2 1.9-2s1.4.5 1.9 2"
    "c.7 2.2.8 5.2 2.2 5.2 1.3 0 1.7-2.5 2.3-4.8.8-3.4 2.6-5.5 3-8.5"
    ".4-2.8-1-5.2-3.5-5.9-1.9-.6-4 .1-5.9 1.6Z"
)

HTML = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Manrope:wght@400..700&display=swap" rel="stylesheet" />
<style>
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  html, body {{ width: 1200px; height: 630px; overflow: hidden; }}
  body {{
    position: relative;
    background: #faf9f6;
    color: #111827;
    font-family: 'Manrope', system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .bg {{
    position: absolute; inset: 0;
    background:
      radial-gradient(52% 62% at 90% 0%, rgba(167, 243, 208, 0.6), rgba(167, 243, 208, 0) 70%),
      radial-gradient(46% 56% at 0% 100%, rgba(231, 224, 213, 0.92), rgba(231, 224, 213, 0) 72%),
      linear-gradient(180deg, #eff5f1 0%, #faf9f6 62%);
  }}
  .grid-line {{
    position: absolute; top: 0; bottom: 0; left: 760px; width: 1px;
    background: rgba(231, 224, 213, 0.9);
  }}
  .frame {{
    position: absolute; inset: 0; padding: 52px 64px 48px 64px;
    display: flex; align-items: stretch; gap: 44px;
  }}
  .left {{ flex: 1; min-width: 0; display: flex; flex-direction: column; }}
  .brand {{ display: flex; align-items: center; gap: 14px; }}
  .mark {{
    position: relative; width: 56px; height: 56px; border-radius: 50%;
    border: 1px solid rgba(15, 76, 74, 0.22); background: #fff;
    display: grid; place-items: center;
    box-shadow: 0 10px 24px -16px rgba(15, 76, 74, 0.55);
  }}
  .mark svg {{ width: 34px; height: 34px; }}
  .mark i {{
    position: absolute; right: 8px; top: 8px; width: 7px; height: 7px;
    border-radius: 50%; background: #2f9e7a;
  }}
  .brand-text {{ display: flex; flex-direction: column; line-height: 1; }}
  .brand-name {{
    font-family: 'Fraunces', Georgia, serif; font-weight: 600; font-size: 40px;
    letter-spacing: -0.035em; color: #111827;
  }}
  .brand-sub {{
    margin-top: 7px; font-size: 11px; font-weight: 700; letter-spacing: 0.3em;
    color: rgba(15, 76, 74, 0.88); text-transform: uppercase;
  }}
  .eyebrow {{
    margin-top: 46px; display: flex; align-items: center; gap: 10px;
    font-size: 13px; font-weight: 700; letter-spacing: 0.18em; line-height: 1.5;
    text-transform: uppercase; color: #0f4c4a;
  }}
  .eyebrow b {{
    width: 7px; height: 7px; border-radius: 50%; background: #2f9e7a; flex-shrink: 0;
  }}
  h1 {{
    margin-top: 18px; max-width: 640px;
    font-family: 'Fraunces', Georgia, serif; font-weight: 500; font-size: 65px;
    line-height: 1.05; letter-spacing: -0.03em; color: #111827;
  }}
  h1 em {{
    font-style: italic; font-weight: 500; color: #0f4c4a;
    background-image: linear-gradient(to top, rgba(167, 243, 208, 0.85) 0, rgba(167, 243, 208, 0.85) 0.16em, transparent 0.16em);
  }}
  .footer {{ margin-top: auto; display: flex; align-items: center; gap: 16px; }}
  .pill {{
    display: inline-flex; align-items: center; gap: 9px;
    background: #0f4c4a; color: #fff; border-radius: 999px;
    padding: 13px 22px; font-size: 15px; font-weight: 700; line-height: 1;
  }}
  .pill b {{ width: 7px; height: 7px; border-radius: 50%; background: #a7f3d0; }}
  .note {{ font-size: 13px; font-weight: 600; line-height: 1.5; color: #6b7280; max-width: 230px; }}
  .right {{
    position: relative; width: 344px; flex-shrink: 0; display: flex;
    align-items: center; justify-content: center;
  }}
  .photo-wrap {{ position: relative; width: 300px; }}
  .mint-block {{
    position: absolute; left: 22px; top: -18px; right: -18px; bottom: 30px;
    border-radius: 32px; background: rgba(167, 243, 208, 0.72);
  }}
  .photo {{
    position: relative; width: 300px; height: 375px; border-radius: 28px;
    overflow: hidden; background: #e7e0d5;
    box-shadow: 0 34px 60px -30px rgba(17, 24, 39, 0.45);
  }}
  .photo img {{ width: 100%; height: 100%; object-fit: cover; object-position: 50% 38%; display: block; }}
  .caption {{
    position: absolute; left: -26px; bottom: -24px; display: flex; align-items: center; gap: 12px;
    background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(231, 224, 213, 0.9);
    border-radius: 20px; padding: 13px 18px 13px 14px;
    box-shadow: 0 22px 40px -24px rgba(17, 24, 39, 0.5);
  }}
  .caption-icon {{
    width: 40px; height: 40px; border-radius: 50%; background: #a7f3d0;
    display: grid; place-items: center; color: #0f4c4a;
  }}
  .caption strong {{
    display: block; font-family: 'Fraunces', Georgia, serif; font-weight: 500;
    font-size: 19px; line-height: 1.1; letter-spacing: -0.01em; color: #111827;
  }}
  .caption span {{ display: block; margin-top: 4px; font-size: 12px; font-weight: 600; color: #6b7280; }}
  .url {{
    position: absolute; right: 64px; bottom: 22px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.16em; text-transform: uppercase; color: rgba(15, 76, 74, 0.55);
  }}
</style>
</head>
<body>
  <div class="bg"></div>
  <div class="grid-line"></div>
  <div class="frame">
    <div class="left">
      <div class="brand">
        <div class="mark">
          <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="{TOOTH_PATH}" stroke="#0F4C4A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <i></i>
        </div>
        <div class="brand-text">
          <span class="brand-name">Lumina</span>
          <span class="brand-sub">Odontologia</span>
        </div>
      </div>

      <p class="eyebrow"><b></b>Odontologia com hora marcada · Moema, São Paulo</p>
      <h1>Odontologia para viver <em>sem pensar</em> no sorriso.</h1>

      <div class="footer">
        <span class="pill"><b></b>Projeto conceitual</span>
        <span class="note">Marca, pessoas e dados são fictícios. Imagens ilustrativas.</span>
      </div>
    </div>

    <div class="right">
      <div class="photo-wrap">
        <div class="mint-block"></div>
        <div class="photo">
          <img src="data:image/jpeg;base64,{base64.b64encode(HERO.read_bytes()).decode('ascii')}" alt="" />
        </div>
        <div class="caption">
          <span class="caption-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="3" />
              <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
            </svg>
          </span>
          <div>
            <strong>Sua próxima consulta</strong>
            <span>Hora marcada, sem pressa.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <span class="url">lumina-odontologia.example</span>
</body>
</html>
"""


def main() -> None:
    if not HERO.exists():
        raise SystemExit(f"Imagem não encontrada: {HERO}")
    html_path = Path("/tmp/opencode/og-lumina.html")
    html_path.parent.mkdir(parents=True, exist_ok=True)
    html_path.write_text(HTML, encoding="utf-8")

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        page.goto(html_path.as_uri(), wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        fonts = page.evaluate(
            """() => ({
              fraunces: document.fonts.check('500 65px Fraunces'),
              frauncesItalic: document.fonts.check('italic 500 65px Fraunces'),
              manrope: document.fonts.check('700 13px Manrope'),
            })"""
        )
        print("Fontes carregadas:", fonts)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUTPUT), type="jpeg", quality=90)
        browser.close()
    print(f"OG salva em {OUTPUT} ({OUTPUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
