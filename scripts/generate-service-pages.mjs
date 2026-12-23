import { mkdir, writeFile } from 'node:fs/promises';

const root = 'public';
const site = 'https://sriganapathy-lilac.vercel.app';
const pages = [
  { slug: 'banana-procurement', photo: 'plantation-banana', title: 'Banana procurement in Coimbatore', description: 'Speak with Sri Ganapathy Banana Commission Mundy about banana harvest discussions and procurement enquiries in Coimbatore.', taTitle: 'கோயம்புத்தூரில் வாழை கொள்முதல்', taDescription: 'கோயம்புத்தூரில் வாழை அறுவடை மற்றும் கொள்முதல் விசாரணைகளுக்கு ஸ்ரீ கணபதி வாழைக்காய் கமிஷன் மண்டியுடன் பேசுங்கள்.', body: 'Tell us where your farm is, what you are growing and when you expect to cut. We will talk through the bunches and the terms with you directly.', taBody: 'உங்கள் தோட்டம் எங்கே, என்ன வகை, எப்போது அறுவடை என்று சொல்லுங்கள். குலைகளையும் விதிமுறைகளையும் நேரடியாகப் பேசுவோம்.' },
  { slug: 'banana-storage', photo: 'hot-ripening', title: 'Banana storage and ripening in Coimbatore', description: 'Ask Sri Ganapathy Banana Commission Mundy about banana storage and ripening requirements in Coimbatore.', taTitle: 'கோயம்புத்தூரில் வாழை சேமிப்பு மற்றும் பழுக்க வைத்தல்', taDescription: 'கோயம்புத்தூரில் வாழை சேமிப்பு மற்றும் பழுக்க வைத்தல் தேவைகள் குறித்து ஸ்ரீ கணபதி வாழைக்காய் கமிஷன் மண்டியிடம் விசாரிக்கவும்.', body: 'Tell us how ripe the bunches are and when you need them. Storage and ripening depend on the day, so check with us before you plan.', taBody: 'குலைகள் எவ்வளவு பழுத்துள்ளன, எப்போது வேண்டும் என்று சொல்லுங்கள். சேமிப்பும் பழுக்க வைத்தலும் நாளைப் பொறுத்தது; முதலில் எங்களிடம் கேளுங்கள்.' },
  { slug: 'banana-wholesale-coimbatore', photo: 'cold-storage', title: 'Banana wholesale in Coimbatore', description: 'Connect with Sri Ganapathy Banana Commission Mundy for banana wholesale enquiries in Coimbatore.', taTitle: 'கோயம்புத்தூரில் வாழை மொத்த விற்பனை', taDescription: 'கோயம்புத்தூரில் வாழை மொத்த விற்பனை விசாரணைகளுக்கு ஸ்ரீ கணபதி வாழைக்காய் கமிஷன் மண்டியுடன் இணைக.', body: 'For banana shops, market traders and resellers. Tell us the variety, how ripe you need it and how much.', taBody: 'வாழைக் கடைகள், சந்தை வணிகர்கள், மறுவிற்பனையாளர்களுக்கு. எந்த வகை, எவ்வளவு பழுத்தது, எவ்வளவு வேண்டும் என்று சொல்லுங்கள்.' },
  { slug: 'institutional-banana-supply', photo: 'farmer-market', title: 'Institutional banana supply', description: 'Discuss banana supply requirements for schools, colleges, hospitals, hostels and shops with Sri Ganapathy Banana Commission Mundy.', taTitle: 'நிறுவன வாழை விநியோகம்', taDescription: 'பள்ளிகள், கல்லூரிகள், மருத்துவமனைகள், விடுதிகள் மற்றும் கடைகளுக்கான வாழை விநியோக தேவைகளை ஸ்ரீ கணபதி வாழைக்காய் கமிஷன் மண்டியுடன் பேசுங்கள்.', body: 'For schools, colleges, hospitals, hostels and shops. Tell us the place, the schedule and the quantity.', taBody: 'பள்ளிகள், கல்லூரிகள், மருத்துவமனைகள், விடுதிகள், கடைகளுக்கு. இடம், அட்டவணை, அளவு ஆகியவற்றைச் சொல்லுங்கள்.' },
];
const nav = [['/', 'Home', 'முகப்பு'], ['/banana-procurement/', 'Procurement', 'கொள்முதல்'], ['/banana-storage/', 'Storage', 'சேமிப்பு'], ['/banana-wholesale-coimbatore/', 'Wholesale', 'மொத்த விற்பனை'], ['/institutional-banana-supply/', 'Institutional supply', 'நிறுவன விநியோகம்']];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const page = (item) => {
  const url = `${site}/${item.slug}/`;
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: item.title, description: item.description, inLanguage: ['en', 'ta'] },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` }, { '@type': 'ListItem', position: 2, name: item.title, item: url }] },
    { '@type': 'LocalBusiness', '@id': `${site}/#business`, name: 'Sri Ganapathy Banana Commission Mundy', url: `${site}/`, telephone: '+919842466544', address: { '@type': 'PostalAddress', streetAddress: '51-52, 8th Street Extension, Subbana Gounder Layout, New Siddhapudur', addressLocality: 'Coimbatore', addressRegion: 'Tamil Nadu', postalCode: '641012', addressCountry: 'IN' } },
  ] });
  const pair = (en, ta) => `data-en="${escape(en)}" data-ta="${escape(ta)}">${escape(en)}`;
  const others = nav.slice(1).filter(([href]) => href !== `/${item.slug}/`);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffd92e">
<title>${escape(item.title)} | Sri Ganapathy Banana Commission Mundy</title>
<meta name="description" content="${escape(item.description)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/icons/favicon-96.png" type="image/png" sizes="96x96">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fonts/anek-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/service-pages.css">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(item.title)} | Sri Ganapathy Banana Commission Mundy">
<meta property="og:description" content="${escape(item.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/images/og-cover.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${jsonLd}</script>
</head>
<body>
<a class="skip-link" href="#main-content" ${pair('Skip to content', 'உள்ளடக்கத்திற்குச் செல்லவும்')}</a>
<header class="header">
<a class="brand" href="/"><img src="/images/vinayagar.webp" width="48" height="48" alt=""><span><b ${pair('Sri Ganapathy', 'ஸ்ரீ கணபதி')}</b><small ${pair('Banana Commission Mundy', 'வாழைக்காய் கமிஷன் மண்டி')}</small></span></a>
<button class="lang" type="button" data-lang-toggle aria-label="Switch to Tamil">தமிழ்</button>
<a class="header-call" href="tel:+919842466544">+91 98424 66544</a>
</header>
<main id="main-content">
<section class="lead">
<div class="lead-copy">
<h1 ${pair(item.title, item.taTitle)}</h1>
<p ${pair(item.body, item.taBody)}</p>
<div class="actions"><a class="button dark" href="https://wa.me/919842466544" target="_blank" rel="noreferrer" ${pair('Ask on WhatsApp', 'WhatsApp-இல் கேட்க')}</a><a class="button" href="tel:+919842466544" ${pair('Call the mundy', 'மண்டியை அழைக்க')}</a></div>
</div>
<img src="/images/${item.photo}-1200.webp" srcset="/images/${item.photo}-480.webp 480w, /images/${item.photo}-800.webp 800w, /images/${item.photo}-1200.webp 1200w" sizes="(max-width: 900px) 100vw, 50vw" alt="" fetchpriority="high">
</section>
<nav class="more" aria-label="Services">${others.map(([href, en, ta]) => `<a href="${href}" ${pair(en, ta)}</a>`).join('')}</nav>
</main>
<footer class="footer"><p><b>Sri Ganapathy Banana Commission Mundy</b><br>51–52, 8th Street Extension, Subbana Gounder Layout, New Siddhapudur, Coimbatore 641012</p><a href="/" ${pair('Home', 'முகப்பு')}</a></footer>
<script src="/page-language.js" defer></script>
</body>
</html>
`;
};
for (const item of pages) { await mkdir(`${root}/${item.slug}`, { recursive: true }); await writeFile(`${root}/${item.slug}/index.html`, page(item)); }
