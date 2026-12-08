/* Legal notice and privacy policy, shown over the site when the address ends in #legal-notice or #privacy-policy.
   Plain script (no build step): the footer links point to these anchors.
   Facts still to supply are written as [placeholders] in a .todo span, so the setup page (?setup) lists them as missing
   and texts.js can fill them like any other text of the site. */
(function () {
  var PAGES = { '#legal-notice': 'legal', '#privacy-policy': 'privacy' }
  var UPDATED = '3 December 2026'
  var EMAIL = 'Handling@jetbridgeintl.com'

  // placeholder: its own element so the whole text node matches a key of texts.js
  function t(s) { return '<span class="todo">[' + s + ']</span>' }
  // on the public site, words that only make sense with a missing fact are hidden with it; alt is shown instead (see index.css)
  function opt(s, alt) { return '<span class="jb-opt">' + s + '</span>' + (alt ? '<span class="jb-alt">' + alt + '</span>' : '') }
  var mail = '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>'
  var company = opt(t('Raison sociale'), 'JetBridge International')
  var privacyMail = opt(t('Email contact données personnelles'), mail)

  var LEGAL = [
    '<h1>Legal notice</h1>',
    '<p class="jbl-lead">Information required by article 6 of French law no. 2004-575 of 21 June 2004 on confidence in the digital economy (LCEN).</p>',

    '<h2>Publisher</h2>',
    '<dl>',
    '<dt>Company</dt><dd>' + opt(t('Raison sociale') + ', trading as ') + 'JetBridge International</dd>',
    '<dt>Legal form and share capital</dt><dd>' + t('Forme juridique') + ' with a share capital of ' + t('Capital social') + '</dd>',
    '<dt>Registered office</dt><dd>' + t('Adresse du siège') + '</dd>',
    '<dt>Registration</dt><dd>RCS ' + t('Ville du RCS') + ' ' + t('Numéro RCS') + ' · SIRET ' + t('Numéro SIRET') + '</dd>',
    '<dt>EU VAT number</dt><dd>' + t('Numéro de TVA intracommunautaire') + '</dd>',
    '<dt>Phone, 24/7</dt><dd>' + t('Téléphone 24/7') + '</dd>',
    '<dt>Email</dt><dd>' + mail + '</dd>',
    '<dt>Director of publication</dt><dd>' + t('Directeur de la publication') + '</dd>',
    '</dl>',

    '<div class="jb-opt-all">',
    '<h2>Hosting</h2>',
    '<dl>',
    '<dt>Host</dt><dd>' + t('Hébergeur : nom') + '</dd>',
    '<dt>Address</dt><dd>' + t('Hébergeur : adresse') + '</dd>',
    '<dt>Phone</dt><dd>' + t('Hébergeur : téléphone') + '</dd>',
    '</dl>',
    '</div>',

    '<h2>Purpose of this website</h2>',
    '<p>This website presents the flight support services of JetBridge International: ground handling, dispatch, flight operations, inflight catering and fuel, for private, diplomatic, military, medical and cargo flights. The information it contains is general. It is not a binding offer: every service is confirmed in writing, for each flight, by our operations team.</p>',

    '<h2>Intellectual property</h2>',
    '<p>The whole of this website, including its structure, texts, graphics, images, animations, 3D scenes, logos and the JetBridge name and brand, is protected by French and international intellectual property law. Unless stated otherwise, it belongs to ' + company + ' or is used with permission. Any reproduction, representation, adaptation or reuse, in whole or in part and by any means, without our prior written consent is prohibited and may constitute an infringement under articles L.335-2 and following of the French Intellectual Property Code.</p>',
    '<p>Aircraft manufacturer names and models are mentioned for information only and remain the property of their owners.</p>',
    '<p class="jb-opt">Credits: ' + t('Crédits photos et modèles 3D') + '</p>',

    '<h2>Liability</h2>',
    '<p>We take care to keep the information on this website accurate and up to date, but we cannot guarantee that it is complete or free of errors, and it may change without notice. Operational information (airport conditions, permits, slots, fuel availability) is always confirmed for each flight and must never be relied on from this website alone.</p>',
    '<p>We cannot be held liable for any damage resulting from access to or use of this website, from a temporary unavailability, or from a virus or intrusion despite the security measures in place.</p>',

    '<h2>Links</h2>',
    '<p>This website may link to other websites. We have no control over their content and accept no liability for it. Linking to this website is allowed provided that it does not use framing and does not suggest an affiliation with JetBridge International that does not exist.</p>',

    '<h2>Personal data</h2>',
    '<p>How we handle personal data, your rights under the GDPR and our use of cookies are explained in our <a href="#privacy-policy">privacy policy</a>.</p>',

    '<h2>Applicable law</h2>',
    '<p>This legal notice is governed by French law. Any dispute relating to this website shall be brought before the competent courts' + opt(' of ' + t('Ville du tribunal compétent')) + ', subject to any mandatory rule to the contrary.</p>',

    '<p class="jbl-date">Last updated: ' + UPDATED + '</p>',
  ].join('')

  var PRIVACY = [
    '<h1>Privacy policy</h1>',
    '<p class="jbl-lead">How JetBridge International collects and uses personal data, in line with Regulation (EU) 2016/679 (GDPR) and the amended French Data Protection Act of 6 January 1978.</p>',

    '<h2>1. Data controller</h2>',
    '<p>The controller is ' + opt(t('Raison sociale') + ', trading as ') + 'JetBridge International' + opt(', ' + t('Adresse du siège')) + '.</p>',
    '<p>For any question about your personal data, or to exercise your rights, write to ' + privacyMail + opt(' or by post to ' + t('Adresse du siège')) + opt(', for the attention of ' + t('Responsable données personnelles ou DPO')) + '.</p>',

    '<h2>2. What we collect and how</h2>',
    '<p>This website has no account, no newsletter and no database. Its forms (the handling request and the flight brief) do not send anything to our servers: they prepare an email in your own email software, which you review and send yourself. We receive the data only if you send that email, or when you write to us or call us. It may include:</p>',
    '<ul>',
    '<li><b>Contact details:</b> name, company or operator, email address, phone number, billing details.</li>',
    '<li><b>Flight details:</b> aircraft registration and type, callsign, airports, dates and times, number of passengers and crew, services requested.</li>',
    '<li><b>Passenger and crew details</b> needed for a flight, when you send them to us: names, passport or ID details, nationality, special requests.</li>',
    '<li><b>Exchanges with you:</b> your emails, messages and call notes.</li>',
    '</ul>',
    '<p>Please do not send health data through the forms or by plain email. For medical flights, our coordinator will agree with you on a secure way to share what the mission requires.</p>',

    '<h2>3. Why we use it and on what legal basis</h2>',
    '<table><thead><tr><th>Purpose</th><th>Legal basis (GDPR art. 6)</th></tr></thead><tbody>',
    '<tr><td>Answering your request, preparing a quote, organising and supporting your flight</td><td>Steps taken at your request before a contract, and performance of the contract (6.1.b)</td></tr>',
    '<tr><td>Passing passenger and crew details to customs, border police, airport and civil aviation authorities</td><td>Legal obligation (6.1.c)</td></tr>',
    '<tr><td>Invoicing and bookkeeping</td><td>Legal obligation (6.1.c)</td></tr>',
    '<tr><td>Managing our relationship with operators and partners, and following up on business enquiries</td><td>Our legitimate interest in developing our business (6.1.f)</td></tr>',
    '<tr><td>Establishing, exercising or defending legal claims</td><td>Our legitimate interest (6.1.f)</td></tr>',
    '</tbody></table>',
    '<p>We never sell your data, never use it for advertising, and make no automated decisions about you.</p>',

    '<h2>4. Who receives it</h2>',
    '<p>Only what each party needs, and only for your flight:</p>',
    '<ul>',
    '<li>our operations team and coordinators;</li>',
    '<li>the service providers that carry out the services you order: ground handlers at other airports, fuel suppliers, caterers, transport and hotel providers;</li>',
    '<li>airport operators and public authorities (customs, border police, civil aviation, overflight and landing permit offices), when the law or the flight requires it;</li>',
    '<li>our technical providers (email, hosting, IT), who act on our instructions and are bound by confidentiality.</li>',
    '</ul>',

    '<h2>5. Transfers outside the European Union</h2>',
    '<p>Flights often go to or over countries outside the European Economic Area. When a flight requires it, we send the data needed to handlers and authorities in those countries. These transfers are necessary to perform the service you asked for (GDPR art. 49.1.b). For our own providers based outside the EEA, transfers rely on an adequacy decision of the European Commission or on the Commission’s standard contractual clauses.</p>',

    '<h2>6. How long we keep it</h2>',
    '<table><thead><tr><th>Data</th><th>Kept for</th></tr></thead><tbody>',
    '<tr><td>Enquiries that do not lead to a service</td><td>3 years from our last contact</td></tr>',
    '<tr><td>Customer and flight files</td><td>The duration of our business relationship, then 5 years (limitation period for civil claims)</td></tr>',
    '<tr><td>Invoices and accounting records</td><td>10 years (article L.123-22 of the French Commercial Code)</td></tr>',
    '<tr><td>Passenger and crew identity documents</td><td>Only as long as needed for the flight and the related formalities, unless the law requires longer</td></tr>',
    '</tbody></table>',

    '<h2>7. Security</h2>',
    '<p>We take appropriate technical and organisational measures to protect your data against loss, misuse and unauthorised access: restricted access for staff who need it, secured accounts, and confidentiality commitments from our staff and providers.</p>',

    '<h2>8. Your rights</h2>',
    '<p>Under the GDPR you have the right to:</p>',
    '<ul>',
    '<li>access your data and get a copy of it;</li>',
    '<li>have it corrected if it is inaccurate or incomplete;</li>',
    '<li>have it erased, unless we must keep it by law or for an ongoing flight or contract;</li>',
    '<li>restrict its use;</li>',
    '<li>object to its use based on our legitimate interest, and at any time to any business prospecting;</li>',
    '<li>receive the data you gave us in a common format (portability);</li>',
    '<li>give instructions on what happens to your data after your death (French Data Protection Act, article 85).</li>',
    '</ul>',
    '<p>Write to ' + privacyMail + '. We answer within one month; this may be extended by two months for complex requests, in which case we tell you. We may ask for proof of identity if we have a reasonable doubt about it.</p>',
    '<p>If you believe your rights are not respected, you can lodge a complaint with the French data protection authority: CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, <a href="https://www.cnil.fr/en" target="_blank" rel="noopener">www.cnil.fr</a>.</p>',

    '<h2>9. Cookies and similar technologies</h2>',
    '<p>This website sets <b>no cookies</b> and uses no audience measurement, advertising or social network trackers. That is why it shows no consent banner.</p>',
    '<p>It only keeps, in your browser’s local storage, the flight type you last selected (key <code>jb-m</code>), so the page opens on it next time. This is strictly necessary for a feature you use and is exempt from consent (French Data Protection Act, article 82). You can delete it at any time from your browser settings.</p>',
    '<p>To display its typefaces, the website loads fonts from Google Fonts, a service of Google Ireland Ltd. Your browser therefore connects to Google’s servers, which receive your IP address. No cookie is set for this. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google’s privacy policy</a>.</p>',
    '<p>When you visit, our host may record technical data (IP address, date and time, page requested, browser) in its server logs, for the security and proper running of the website.</p>',

    '<h2>10. Changes</h2>',
    '<p>We may update this policy, for example when our services or the law change. The date below shows the latest version.</p>',

    '<p class="jbl-date">Last updated: ' + UPDATED + '</p>',
  ].join('')

  var CSS = [
    '.jbl{position:fixed;inset:0;z-index:2147482000;overflow-y:auto;overscroll-behavior:contain;background:#06172c;color:#eef4fa;font:300 16px/1.7 Jost,Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased}',
    '.jbl-bar{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:20px;padding:14px max(16px,calc((100vw - 760px)/2));background:rgb(6 23 44 / .92);backdrop-filter:blur(8px);border-bottom:1px solid rgb(238 244 250 / .12)}',
    '.jbl-brand{font:500 .7rem/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:#9aacbf;margin-right:auto}',
    '.jbl-tab{font:400 .7rem/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#9aacbf;text-decoration:none;padding:6px 0;border-bottom:1px solid transparent}',
    '.jbl-tab[aria-current=page]{color:#eef4fa;border-bottom-color:#5bc6f4}',
    '.jbl-x{width:38px;height:38px;flex:none;border:1px solid rgb(238 244 250 / .18);background:none;color:#eef4fa;font-size:1.15rem;cursor:pointer}',
    '.jbl-x:hover{border-color:#5bc6f4}',
    '.jbl-doc{max-width:760px;margin:0 auto;padding:48px 16px 96px}',
    '.jbl h1{font:300 clamp(2.4rem,6vw,3.6rem)/1.05 "Cormorant Garamond",Georgia,serif;margin:0 0 16px}',
    '.jbl h2{font:400 1.55rem/1.2 "Cormorant Garamond",Georgia,serif;margin:44px 0 12px;padding-top:18px;border-top:1px solid rgb(238 244 250 / .12)}',
    '.jbl p,.jbl li,.jbl dd,.jbl td{color:#b9c6d4}',
    '.jbl b{font-weight:500;color:#eef4fa}',
    '.jbl a{color:#5bc6f4}',
    '.jbl code{font:400 .85em "JetBrains Mono",ui-monospace,monospace;color:#eef4fa}',
    '.jbl-lead{font-size:1.05rem;color:#eef4fa !important}',
    '.jbl p{margin:0 0 14px}',
    '.jbl ul{list-style:disc;padding-left:1.2em;margin:0 0 14px}',
    '.jbl li::marker{color:#5bc6f4}',
    '.jbl li{margin:4px 0}',
    '.jbl dl{display:grid;grid-template-columns:minmax(150px,220px) 1fr;gap:10px 24px;margin:0}',
    '.jbl dt{font:400 .68rem/1.9 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#9aacbf}',
    '.jbl dd{margin:0}',
    '.jbl table{width:100%;border-collapse:collapse;margin:12px 0;font-size:.95rem}',
    '.jbl th{text-align:left;font:400 .66rem/1.5 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#9aacbf;padding:8px 12px 8px 0;border-bottom:1px solid rgb(238 244 250 / .2)}',
    '.jbl td{vertical-align:top;padding:10px 12px 10px 0;border-bottom:1px solid rgb(238 244 250 / .08)}',
    '.jbl-date{margin-top:48px;font:400 .7rem/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#9aacbf !important}',
    '@media (max-width:560px){.jbl dl{grid-template-columns:1fr;gap:2px}.jbl dd{margin-bottom:10px}.jbl-brand{display:none}.jbl-bar{gap:16px}.jbl table,.jbl tbody,.jbl tr,.jbl td{display:block}.jbl thead{display:none}.jbl tr{padding:10px 0;border-bottom:1px solid rgb(238 244 250 / .1)}.jbl td{border:0;padding:2px 0}.jbl td:first-child{color:#eef4fa}}',
    'html.jbl-open,html.jbl-open body{overflow:hidden}',
  ].join('')

  var root = null, back = null

  function close() {
    if (!root) return
    root.remove(); root = null
    document.documentElement.classList.remove('jbl-open')
    if (PAGES[location.hash]) history.replaceState(null, '', location.pathname + location.search)
    if (back && back.focus) back.focus()
  }

  function show(which) {
    if (!root) {
      back = document.activeElement
      if (!document.getElementById('jbl-css')) {
        var st = document.createElement('style'); st.id = 'jbl-css'; st.textContent = CSS; document.head.append(st)
      }
      root = document.createElement('div')
      root.className = 'jbl'
      root.setAttribute('role', 'dialog')
      root.setAttribute('aria-modal', 'true')
      root.innerHTML =
        '<div class="jbl-bar"><span class="jbl-brand">JetBridge International</span>' +
        '<a class="jbl-tab" href="#legal-notice">Legal notice</a><a class="jbl-tab" href="#privacy-policy">Privacy policy</a>' +
        '<button type="button" class="jbl-x" aria-label="Close">×</button></div><article class="jbl-doc"></article>'
      root.querySelector('.jbl-x').addEventListener('click', close)
      document.body.append(root)
      document.documentElement.classList.add('jbl-open')
    }
    root.setAttribute('aria-label', which === 'legal' ? 'Legal notice' : 'Privacy policy')
    root.querySelector('.jbl-doc').innerHTML = which === 'legal' ? LEGAL : PRIVACY
    root.querySelectorAll('.jbl-tab').forEach(function (a) {
      if (PAGES[a.getAttribute('href')] === which) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current')
    })
    root.scrollTop = 0
    root.querySelector('.jbl-x').focus({ preventScroll: true })
  }

  function check() { var p = PAGES[location.hash]; if (p) show(p); else close() }
  addEventListener('hashchange', check)
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && root) close() })
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check()
})()
