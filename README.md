# أبناء القريتلي للساعات | Abnaa Al Gritli Watches

صفحة هبوط بالعربية والإنجليزية لمحل ساعات في بن عاشور، طرابلس. الهدف منها الطلب عبر واتساب.

A bilingual (Arabic and English) landing page for a watch shop in Ben Ashour, Tripoli, Libya, built around ordering on WhatsApp.

**Live:** https://alaaalmuaqadimi.github.io/algritli-watches/ · [English](https://alaaalmuaqadimi.github.io/algritli-watches/?lang=en)

> نموذج مقترح غير رسمي. الاسم والشعار والصور ملك للمحل، وأسماء الماركات ملك لأصحابها.
> An unofficial proposal. The name, logo and photos belong to the shop, and brand names belong to their owners.

## الملفات | Files

| File | What it holds |
|---|---|
| `index.html` | الصفحة والنص العربي · page structure and the Arabic text |
| `data.js` | النص الإنجليزي وقائمة الساعات والماركات · English text, the watches and the brands |
| `app.js` | اللغة والنموذج ورقم واتساب (`PHONE`) · language, order form, WhatsApp number |
| `mechanics.js` | الإطار الدوّار وطبقات الساعة وأوقات الدوام · bezel, exploded watch, opening hours |
| `style.css` | الألوان والتنسيق · colours and layout |

## عند الاعتماد رسميًا | When it becomes official

1. حذف سطر التنبيه أعلى `index.html` وعبارة «نموذج مقترح غير رسمي» في آخره، ومقابلهما في `data.js`.
2. حذف وسم `robots` من `index.html` حتى تظهر الصفحة في نتائج البحث.

No build step. To preview locally: `python -m http.server`

Icons: [Phosphor](https://phosphoricons.com) (MIT). Fonts: Reem Kufi and IBM Plex Sans Arabic from Google Fonts (OFL).
