# MahaGPT — AI Knowledge Assistant (GIGW 3.0 Compliant)
### Government of Maharashtra

Full website (frontend + Node.js backend) built to follow **GIGW 3.0 —
Guidelines for Indian Government Websites and Apps** and **WCAG 2.1 Level AA**.

## 📁 Project Structure

```
mahagpt/
├── index.html          → Home (emblem masthead + chatbot + quick cards)
├── about.html          → About MahaGPT
├── resources.html      → GRs, Acts, Cabinet Decisions, Court Orders
├── contact.html        → Contact Us + Web Information Manager
├── feedback.html       → Feedback form (GIGW mandatory)
├── policies.html       → Website Policies: Terms of Use, Privacy,
│                          Copyright, Hyperlinking, Accessibility, Archival
├── screen-reader.html  → Screen Reader Access (GIGW mandatory)
├── sitemap.html        → Sitemap (GIGW mandatory)
├── assets/
│   ├── emblem.svg      → ⚠️ PLACEHOLDER State Emblem — replace with the
│   │                      official artwork from DGIPR before going live
│   └── mahagpt-logo.svg→ MahaGPT logo mark (also used as favicon)
├── css/style.css       → All styling incl. GIGW header/footer + contrast mode
├── js/main.js          → Font size, EN/HI/MR language, contrast toggle,
│                          search, visitor counter
├── js/chat.js          → Chatbot logic (calls backend /api/chat)
└── server/             → Node.js + Express backend
```

## ✅ GIGW 3.0 Checklist Covered

| GIGW Requirement | Where |
|---|---|
| State Emblem prominently on homepage with alt text (5.1.1) | Masthead on every page |
| Government ownership clearly stated | Masthead + footer disclaimer |
| Skip to Main Content link (WCAG 2.4.1) | First element on every page |
| Screen Reader Access page | screen-reader.html |
| Sitemap + site Search | sitemap.html + navbar search box |
| Link to National Portal of India | Footer |
| Feedback mechanism via online form | feedback.html |
| Contact Us + Web Information Manager | contact.html |
| Terms of Use, Privacy, Copyright, Hyperlinking policies | policies.html |
| Accessibility Statement (WCAG 2.1 AA) | policies.html#accessibility |
| Content Archival Policy | policies.html#archival |
| Last Updated date + visitor counter | Footer (every page) |
| Font resize (A- A A+) + High Contrast view | Top strip (every page) |
| Multilingual: Marathi / Hindi / English | Top strip toggle |
| Breadcrumbs + link to Home on inner pages | All inner pages |
| Data tables with caption + th scope (5.1.19) | resources.html, screen-reader.html |
| Visible keyboard focus (WCAG 2.4.7) | Global CSS |
| Self-explanatory page titles + meta description | All pages |

## ⚠️ Before Going Live

1. **Replace `assets/emblem.svg`** with the official State Emblem artwork
   (usage must comply with the State Emblem of India (Prohibition of
   Improper Use) Act, 2005).
2. Update the **Last Updated** date in the footer whenever content changes.
3. Replace the demo **visitor counter** with a server-side counter/analytics.
4. Point the navbar **search** to your real search results page (js/main.js → siteSearch).
5. Connect the chatbot to your real AI/RAG backend (server/server.js → DEMO LOGIC).
6. Get the site audited and **STQC certified** for formal GIGW conformity.

## 🚀 How to Run (VS Code)

**Frontend only:** open folder in VS Code → Live Server → `index.html`

**Full site with backend:**
```
cd server
npm install
npm start
```
Then open http://localhost:5000
