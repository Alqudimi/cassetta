<div dir="rtl">

# Cassetta

[![CI](https://github.com/Alqudimi/cassetta/actions/workflows/ci.yml/badge.svg)](https://github.com/Alqudimi/cassetta/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/Alqudimi/cassetta/blob/main/LICENSE)
[![Node 20+](https://img.shields.io/badge/node-20%2B-green.svg)](https://nodejs.org/)
[![GitHub stars](https://img.shields.io/github/stars/Alqudimi/cassetta?style=social)](https://github.com/Alqudimi/cassetta/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/Alqudimi/cassetta)](https://github.com/Alqudimi/cassetta/issues)

**اختبار العقود محلياً وإعادة تشغيل حتمية لتدفقات MCP وأدوات الذكاء الاصطناعي**

Local-first contract testing and deterministic replay for MCP and AI tool workflows

> بناء وصيانة [Abdulaziz Mohammed Alqudimi](https://github.com/Alqudimi) — Alqudimi Technology · abodx1234freey@gmail.com

---

## جدول المحتويات

- [نظرة عامة](#نظرة-عامة)
- [الميزات الرئيسية](#الميزات-الرئيسية)
- [كيف يعمل](#كيف-يعمل)
- [البدء السريع](#البدء-السريع)
  - [المتطلبات](#المتطلبات)
  - [التثبيت](#التثبيت)
  - [الاستخدام](#الاستخدام)
- [بنية المشروع](#بنية-المشروع)
- [التوثيق](#التوثيق)
- [المساهمة](#المساهمة)
- [الأمان](#الأمان)
- [الترخيص](#الترخيص)
- [الدعم](#الدعم)

## نظرة عامة

Record once, reproduce without the network: local-first contract testing and deterministic replay for MCP servers and AI tool workflows, with evidence-grade cassettes and CI.

**Cassetta** أحد مشاريع مجموعة [Alqudimi](https://github.com/Alqudimi?tab=repositories) — ذكاء اصطناعي، معالجة لغة عربية، أدوات مطورين، وهندسة قائمة على الأدلة. هذا المستودع يخدم مجال **agent-infra** وهو من نوع **library**.

**التقنيات المستخدمة:** TypeScript · MCP · Vitest-style testing

## الميزات الرئيسية

- سجّل تفاعلات الأدوات مرة وأعد تشغيلها حتمياً دون شبكة
- اختبارات عقود لخوادم MCP واستدعاءات الأدوات
- صيغة كاسيت مع تجزئة مستقرة كدليل قابل للتكرار
- محلي أولاً: لا شبكة أثناء إعادة التشغيل
- خطوط CI وإصدارات مدمجة

## كيف يعمل

Cassette architecture: a recording layer captures MCP tool requests/responses into hashed cassettes; the replay layer serves them deterministically, making contract tests network-free and CI-stable.

## البدء السريع

### المتطلبات

- نود جي إس 20 أو أحدث
- أداة npm (تأتي مع نود)

### التثبيت

```bash
npm install
npm run build
npm test
```

### الاستخدام

```bash
npm test
```

## بنية المشروع

| المسار | الغرض |
|---|---|
| `src/` | Core cassette engine |
| `tests/` | Contract and replay tests |
| `.github/workflows/` | CI and release |

## التوثيق

| المستند | اللغة | الغرض |
|---|---|---|
| [README_AR.md](README_AR.md) | العربية | هذا الملف — الدليل العربي الشامل |
| [README.md](README.md) | English | Project overview in English |
| [docs/GUIDE_AR.md](docs/GUIDE_AR.md) | العربية | الدليل الكامل خطوة بخطوة |
| [docs/GUIDE.md](docs/GUIDE.md) | English | Complete step-by-step guide |
| [docs/FAQ.md](docs/FAQ.md) | عربي + English | الأسئلة الشائعة |
| [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | عربي + English | حل المشاكل الشائعة |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | English | تصميم النظام |
| [docs/SETUP.md](docs/SETUP.md) | English | التهيئة التفصيلية |
| [CONTRIBUTING.md](CONTRIBUTING.md) | English | دليل المساهمة |
| [SECURITY.md](SECURITY.md) | English | سياسة الأمان |

## المساهمة

المساهمات مرحب بها! اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) لمعرفة سير العمل والمعايير. نُقدّر بشكل خاص مساهمات التوثيق بالعربية والإنجليزية معاً.

1. اعمل Fork للمستودع
2. أنشئ فرعاً (`git checkout -b feature/amazing`)
3. ارفع تغييراتك (`git commit -m "إضافة: ميزة رائعة"`)
4. ادفع الفرع (`git push origin feature/amazing`)
5. افتح Pull Request

## الأمان

وجدت مشكلة أمنية؟ اقرأ [SECURITY.md](SECURITY.md) — أبلغ عنها بشكل خاص فقط، وليس عبر المشاكل العامة.

## الترخيص

مرخص بموجب **رخصة MIT** — راجع [LICENSE](LICENSE) للنص الكامل.

```
MIT License — Copyright (c) 2026 Abdulaziz Mohammed Alqudimi
```

## الدعم

- 📖 راجع [التوثيق](#التوثيق) و[الأسئلة الشائعة](docs/FAQ.md) أولاً
- 🐛 [افتح مشكلة](../../issues/new/choose) للأخطاء أو طلبات الميزات
- 📧 راسل المشرف: abodx1234freey@gmail.com
- ⭐ امنح المستودع نجمة إذا ساعدك

---

**[⬆ العودة للأعلى](#readme)**

صُنع بـ ❤️ بواسطة [Abdulaziz Mohammed Alqudimi](https://github.com/Alqudimi) · [Alqudimi Technology](https://github.com/Alqudimi)

</div>
