import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const out = 'generated-artifacts/project-demo';
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: '/repl/tools/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const context = await browser.newContext({
  viewport: { width: 402, height: 874 },
  deviceScaleFactor: 1,
  recordVideo: { dir: out, size: { width: 402, height: 874 } },
});
const start = Date.now();
const page = await context.newPage();
const video = page.video();
const pause = ms => page.waitForTimeout(ms);
const chapters = [];
async function chapter(title, body) {
  chapters.push({ time: (Date.now() - start) / 1000, title, body });
}
async function tap(locator) {
  await locator.scrollIntoViewIfNeeded();
  await pause(400);
  const box = await locator.boundingBox();
  if (!box) throw new Error('Target is not visible');
  await page.evaluate(({ x, y }) => {
    const dot = document.createElement('div');
    Object.assign(dot.style, {
      position: 'fixed', left: `${x - 20}px`, top: `${y - 20}px`,
      width: '40px', height: '40px', borderRadius: '50%',
      border: '3px solid #b45d42', background: '#b45d4233',
      zIndex: '999999', pointerEvents: 'none',
    });
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 900);
  }, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
  await pause(300);
  await locator.click();
  await pause(1000);
}
try {
  await page.goto(`https://${process.env.REPLIT_EXPO_DEV_DOMAIN}/`, { waitUntil: 'networkidle' });
  await page.getByTestId('catalog-search').waitFor();
  await pause(2000);
  await chapter('شي ان فلسطين', 'أزياء وتراث فلسطيني في مكان واحد\\Nاكتشفي المنتجات والمحلات حسب المدينة');
  await pause(4500);
  await chapter('تصفّحي واكتشفي', 'صور متنوعة وأثواب تراثية وإكسسوارات\\Nمنتجات إضافية تظهر أثناء النزول');
  await page.mouse.move(220, 740);
  for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, 340); await pause(650); }
  await pause(1500);
  await chapter('اختاري مدينتك', 'فلتر المدن يقرّب لك المنتجات\\Nمثال: أزياء من رام الله');
  await tap(page.getByTestId('filter-ramallah'));
  await page.mouse.wheel(0, 400);
  await pause(2200);
  await chapter('نوع القطعة والمحل', 'اختاري العقال أو الأثواب أو الملابس\\Nواجمعي فلتر النوع مع المحل والمدينة');
  await tap(page.getByTestId('filter-عقال'));
  await tap(page.getByText('دار الزيتون · تجريبي', { exact: true }).first());
  await page.mouse.wheel(0, 330);
  await pause(2500);
  await tap(page.getByTestId('reset-filters'));
  await chapter('تفاصيل كل قطعة', 'افتحي المنتج وشاهدي الصور والتفاصيل\\Nوملاحظات البائع والتعليقات إن توفرت');
  await tap(page.getByRole('button', { name: 'View details for ثوب الدار' }).first());
  await pause(2200);
  await tap(page.getByRole('button', { name: 'Show قصاصة من الصورة · تطريز الصدر', exact: true }));
  await pause(1500);
  await page.mouse.wheel(0, 530);
  await pause(2200);
  await chapter('احفظي ما يعجبك', 'كبسة على القلب تحفظ القطعة\\Nوتجدينها لاحقًا في صفحة المفضلة');
  await tap(page.getByTestId('detail-favorite'));
  await tap(page.getByRole('button', { name: 'Back to catalog', exact: true }));
  await tap(page.getByTestId('open-favorites'));
  await pause(2300);
  await chapter('أضيفي إلى السلة', 'احتفظي بالمنتجات التي اخترتها\\Nوعدّلي الكمية قبل المتابعة');
  await tap(page.getByRole('button', { name: /View.*ثوب الدار/ }).first());
  await tap(page.getByTestId('add-to-cart'));
  await tap(page.getByTestId('detail-open-cart'));
  await pause(1800);
  await tap(page.getByTestId('cart-increment-3'));
  await pause(1400);
  await chapter('تسجيل الدخول عند المتابعة', 'واجهة للاسم وكلمة المرور\\Nوتسجيل جديد يربط الحساب بالبريد');
  await tap(page.getByTestId('checkout'));
  await page.mouse.wheel(0, 350);
  await pause(2500);
  await chapter('فكرة محلية بهوية فلسطينية', 'هذا نموذج تجريبي بمنتجات وصور توضيحية\\Nلا تُنشأ حسابات ولا تُنفّذ مشتريات فعلية');
  await pause(4500);
  await page.screenshot({ path: `${out}/last-screen.png` });
  const end = (Date.now() - start) / 1000;
  await context.close();
  await browser.close();
  const raw = await video.path();
  const trim = chapters[0].time;
  const stamp = value => {
    const n = Math.max(0, Math.round(value * 100));
    return `${Math.floor(n / 360000)}:${String(Math.floor(n / 6000) % 60).padStart(2, '0')}:${String(Math.floor(n / 100) % 60).padStart(2, '0')}.${String(n % 100).padStart(2, '0')}`;
  };
  const ass = `[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 900
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,DejaVu Sans,46,&H00263133,&H00263133,&H00F6F0E5,&H00F6F0E5,1,0,0,0,100,100,0,0,1,0,0,5,40,500,0,1
Style: Body,DejaVu Sans,28,&H004E5F64,&H004E5F64,&H00F6F0E5,&H00F6F0E5,0,0,0,0,100,100,0,0,1,0,0,5,40,500,0,1
Style: Footer,DejaVu Sans,17,&H006C7A7D,&H006C7A7D,&H00F6F0E5,&H00F6F0E5,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
${chapters.map((c, i) => {
  const s = stamp(c.time - trim), e = stamp((chapters[i + 1]?.time ?? end) - trim);
  return `Dialogue: 0,${s},${e},Title,,0,0,0,,{\\pos(400,345)\\fad(180,180)}${c.title}\nDialogue: 0,${s},${e},Body,,0,0,0,,{\\pos(400,460)\\fad(180,180)}${c.body}`;
}).join('\n')}
Dialogue: 0,0:00:00.00,${stamp(end - trim)},Footer,,0,0,0,,{\\pos(400,805)}شي ان فلسطين · جولة في النموذج التجريبي
`;
  await writeFile(`${out}/captions.ass`, ass);
  await writeFile(`${out}/chapters.json`, JSON.stringify({ trim, end, chapters }, null, 2));
  execFileSync('ffmpeg', [
    '-y', '-ss', String(trim), '-i', raw, '-t', String(end - trim),
    '-vf', `pad=1280:900:830:13:color=0xF6F0E5,drawbox=x=826:y=9:w=410:h=882:color=0xD8CBB8:t=2,ass=${out}/captions.ass`,
    '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '20', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', `${out}/shein-palestine-demo.mp4`,
  ], { stdio: 'inherit' });
  console.log(`DELIVERABLE: ${out}/shein-palestine-demo.mp4`);
} catch (error) {
  await page.screenshot({ path: `${out}/recording-error.png` }).catch(() => {});
  console.error(await page.locator('body').innerText().catch(() => ''));
  await context.close().catch(() => {});
  await browser.close().catch(() => {});
  throw error;
}
