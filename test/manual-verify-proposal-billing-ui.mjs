// Dec 30 2026 (WO-1310). Drives the REAL index.html and signed-proposals.html with a mocked network.
//   node test/manual-verify-proposal-billing-ui.mjs [screenshot-folder]
import { chromium } from 'playwright';
const shots = process.argv[2] || '';
let pass = 0, fail = 0; const ok = (c, m, x) => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + m + (c || x === undefined ? '' : ' :: ' + JSON.stringify(x).slice(0, 300))); };
const P = (o) => ({ scope_id: '1', signature_id: '8', vendor_id: '3', property_id: 'P1', title: 'Painting', mode: 'milestones', stage: 'part_billed', total: 2450, billed_total: 816.83, left: 1633.17, vendor_cost_total: 1700,
  billed: [{ label: 'Deposit', amount: 816.83, invoice: '1834' }], open: [{ label: 'Final', amount: 1633.17 }], ...o });
const BILLING = [P({ wo_id: 'WO-1310' }), P({ wo_id: 'WO-1311', signature_id: '9' }),
  P({ wo_id: 'WO-1312', signature_id: '10', stage: 'all_billed', left: 0, billed_total: 2450, billed: [{ label: 'Deposit', amount: 816.83, invoice: '1834' }, { label: 'Final', amount: 1633.17, invoice: '1842' }], open: [] }),
  P({ wo_id: 'WO-1180', signature_id: '3', vendor_id: '5', property_id: 'P2', title: 'Roof Repairs, Stop leaks into front bedroom', stage: 'none_billed', total: 925, billed_total: 0, left: 925, vendor_cost_total: 680, billed: [], open: [{ label: 'Deposit', amount: 462.5 }, { label: 'Final balance', amount: 462.5 }] })];
BILLING.push(P({ wo_id: 'WO-1500', signature_id: '11', stage: 'all_billed', left: 0, vendor_unbilled: 1700, billed: [{ label: 'Final', amount: 2450, invoice: '1850' }], open: [] }));
const W = (id, st, x) => ({ ID: id, Property_ID: 'P1', Vendor_ID: '3', Trade: 'Painting', Description: 'Paint', Status: st, Priority: 'normal', Created_Date: '2026-12-18', ...x });
const DB = { properties: [{ ID: 'P1', Address: '1518 S Hanover St', Owner_ID: '1', Active: 'TRUE' }, { ID: 'P2', Address: '522 E Fort Ave', Owner_ID: '1', Active: 'TRUE' }], units: [], tenants: [], invoices: [], keys: [],
  owners: [{ ID: '1', Company: 'TAF', Active: 'TRUE' }], vendors: [{ ID: '3', Name: 'Cesar Diaz', Trade: 'General', Active: 'TRUE' }, { ID: '5', Name: 'Eddie Smith', Trade: 'General', Active: 'TRUE' }],
  workorders: [W('WO-1310', 'Complete'), W('WO-1311', 'In Progress'), W('WO-1312', 'Invoiced'), W('WO-1154', 'Complete', { Property_ID: 'P2', Vendor_ID: '5' }), W('WO-1180', 'Cancelled', { Property_ID: 'P2', Vendor_ID: '5' }), W('WO-1400', 'Paid'), W('WO-1500', 'Invoiced')] };
const B = (id, wo, v, n, tot) => ({ ID: id, WO_ID: wo, Vendor_ID: v, Vendor_Name: n, Bill_Type: 'flat', Flat_Rate: tot, Total: tot, Status: 'submitted', Active: 'TRUE', Created_Date: '2026-12-30', Receipts_JSON: '[]' });
const BILLS = [B('168', 'WO-1310', '3', 'Cesar Diaz', '1700'), B('169', 'WO-1312', '3', 'Cesar Diaz', '1700'), B('96', 'WO-1154', '5', 'Eddie Smith', '680'), B('170', 'WO-1400', '3', 'Cesar Diaz', '90'), B('171', 'WO-1311', '5', 'Eddie Smith', '50'), B('172', 'WO-1500', '3', 'Cesar Diaz', '1700')];
const SIGNED = [{ id: '8', scope_id: '17', wo_id: 'WO-1310', property: '1518 S Hanover St', title: 'Painting', signer: 'Tyler Frank', signed_date: '2026-12-18', signed_ts: '2026-12-18', subtotal: 2450, deposit: 1225, status: 'Signed', vendor_cost_total: 1700, vendor_bill_amount: 850, materials: { state: 'none' },
  milestones: [{ id: '6', label: 'Deposit', percent: 33.34, trigger: 'upfront', customer_amount: 816.83, vendor_amount: 566.78, status: 'billed', qb_invoice_number: '1834' }, { id: '7', label: 'Final', percent: 66.66, trigger: 'completion', customer_amount: 1633.17, vendor_amount: 1133.22, status: 'pending' }] }];
const browser = await chromium.launch();
for (const [w, h] of [[412, 915], [1366, 900]]) {
  console.log('== ' + w);
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  let down = false; const posts = [];
  await ctx.addInitScript(() => { try { localStorage.setItem('mh_auth', 'T'); } catch (e) {} });
  await ctx.route(/^https?:/, r => {
    const u = new URL(r.request().url()), p = u.pathname; if (r.request().method() === 'POST') posts.push([p, JSON.parse(r.request().postData() || '{}')]);
    const j = (o, s) => r.fulfill({ status: s || 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(o) });
    if (p === '/hub-bootstrap') return j({ ...DB, proposal_billing: down ? null : BILLING });
    if (p === '/scope-proposal/billing-summary') return down ? j({ error: 'Sheets is down' }, 500) : j({ ok: true, rows: BILLING });
    if (p === '/vendor-bills') return j(BILLS.filter(b => !u.searchParams.get('wo_id') || b.WO_ID === u.searchParams.get('wo_id')));
    if (p === '/scope-proposal/signed') return j(SIGNED); if (p === '/proposal/signatures') return j([]);
    if (p === '/vendor-bill/update') return j({ success: true });
    return j(/list|pending|wishlist|s$/.test(p) ? [] : { success: true });
  });
  const page = await ctx.newPage(), errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('dialog', d => d.accept());
  const X = s => page.$eval(s, e => e.innerText), shot = async (n, s) => { if (shots) { const el = s && await page.$(s); await (el || page).screenshot({ path: `${shots}/${n}-${w}.png` }); } };
  await page.goto('file://' + process.cwd() + '/index.html'); await page.waitForTimeout(900);
  ok(!errs.length, 'Hub loads with no page errors', errs);
  await page.evaluate(() => showPage('workorders'));
  // work orders list
  await page.selectOption('#wo-filter', 'all').catch(() => page.evaluate(() => { document.getElementById('wo-filter').value = 'all'; renderWOPage(); })); await page.waitForTimeout(150);
  const card = id => page.$eval(`#wo-list-full .wo-card[data-woid="${id}"]`, e => e.innerText).catch(() => '');
  ok(/Deposit invoiced, \$1,633\.17 left to bill/.test(await card('WO-1310')) && /COMPLETE/i.test(await card('WO-1310')), 'finished job: status Complete plus the label', await card('WO-1310'));
  ok(/Deposit invoiced/.test(await card('WO-1311')) && /IN PROGRESS/i.test(await card('WO-1311')), 'running job keeps In Progress and shows the label');
  ok(!/left to bill/.test(await card('WO-1312')) && !/to bill/.test(await card('WO-1180')), 'fully invoiced and cancelled jobs show no label');
  ok(/\(1\)/.test(await X('#finalToBillBtn')), 'button counts one finished job with money left', await X('#finalToBillBtn')); await shot('list');
  await page.click('#finalToBillBtn'); const only = await page.$$eval('#wo-list-full .wo-card', c => c.map(x => x.dataset.woid)); ok(only.join() === 'WO-1310', 'the button lists exactly that job', only);
  await page.evaluate(() => { document.getElementById('wo-filter').value = '__partbilled__'; renderWOPage(); }); const pb = (await page.$$eval('#wo-list-full .wo-card', c => c.map(x => x.dataset.woid))).sort(); ok(pb.join() === 'WO-1310,WO-1311', 'the deposit-invoiced filter lists both', pb);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'list does not scroll sideways');
  // work order screen
  await page.evaluate(() => openWODetail('WO-1310')); await page.waitForTimeout(300);
  const a = await page.$('#detail-body a[href*="signed-proposals.html?sig=8&bill=open"]'); ok(!!a && /Bill the final \$1,633\.17/.test(await a.innerText()), 'work order has the bill button to the proposal');
  ok(!!a && (await a.boundingBox()).height >= 43.5, 'it is finger size'); if (a) await a.scrollIntoViewIfNeeded(); await shot('wo'); await page.evaluate(() => closeModal('modal-wo-detail'));
  // review bills
  await page.evaluate(() => { showPage('invoice-review'); loadInvoiceReview(); }); await page.waitForTimeout(900);
  const c0 = await X('#ir-card-0'); ok(/on a signed proposal\. Bill it there, not here/.test(c0) && /Bill the final \$1,633\.17/.test(c0) && !/Already handled/.test(c0), 'part-billed: points to the proposal, no "already handled"', c0.slice(0, 500));
  ok(!(await page.isVisible('#inv-bill-btn-ir0')), 'the normal approve button is folded away'); ok(!(await page.$('#ir-card-0 .ir-bulk-check')), 'it cannot be bulk approved'); await shot('review-part', '#ir-card-0');
  await page.click('#ir-card-0 summary:has-text("extra work")'); ok(await page.isVisible('#inv-bill-btn-ir0'), 'extra work can still be billed here');
  const c1 = await X('#ir-card-1'); ok(/fully invoiced on its signed proposal/.test(c1) && /invoice 1842/.test(c1), 'fully billed: says so with the invoice number', c1.slice(0, 400)); await shot('review-full', '#ir-card-1');
  await page.click('#ir-clear-btn-1'); await page.waitForTimeout(150); ok(posts.some(([p, b]) => p === '/vendor-bill/update' && b.id === '169' && b.fields.Status === 'reviewed'), 'Clear from this list retires that bill');
  const c2 = await X('#ir-card-2'); ok(/signed proposal for this address and vendor on WO-1180/.test(c2) && /\$925\.00/.test(c2) && await page.isVisible('#inv-bill-btn-ir2'), 'WO-1154: names the proposal on the other work order, normal billing stays', c2.slice(0, 500)); await shot('review-near', '#ir-card-2');
  const c3 = await X('#ir-card-3'); ok(/Already handled/.test(c3) && !/proposal/i.test(c3.split('VENDOR COST')[0]), 'a regular paid job is unchanged', c3.slice(0, 300));
  const c4 = await X('#ir-card-4'); ok(!/Bill it there/.test(c4) && await page.isVisible('#inv-bill-btn-ir4'), "another vendor's bill on a proposal job bills as always");
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'review page does not scroll sideways');
  const c5 = await X('#ir-card-5'); ok(/\$1,700\.00 of the vendor's share has no QuickBooks bill/.test(c5) && !(await page.$('#ir-clear-btn-5')) && !/nothing to approve/.test(c5), 'owner billed but vendor share not in QuickBooks: says so, no Clear button', c5.slice(0, 300)); await shot('review-novendorbill', '#ir-card-5');
  down = true; await page.evaluate(() => loadInvoiceReview()); await page.waitForTimeout(900);
  ok(/Could not check for a signed proposal/.test(await X('#ir-card-0')) && /Retry/.test(await X('#ir-card-0')) && !(await page.$('#ir-card-1 .ir-bulk-check')) && !/Already handled/.test(await X('#ir-card-3')), 'a failed check is said on the card, with no clear button and no bulk approve'); await page.evaluate(() => renderWOPage());
  ok(/could not check/.test(await page.$eval('#finalToBillBtn', e => e.textContent)), 'and on the work orders button'); down = false;
  // proposals page
  const p2 = await ctx.newPage(); p2.on('pageerror', e => errs.push(String(e)));
  await p2.goto('file://' + process.cwd() + '/signed-proposals.html?sig=8&bill=open'); await p2.waitForTimeout(700);
  ok(await p2.$eval('input[data-ms="7"]', e => e.checked) && await p2.$eval('#msbtn-8', e => !e.disabled && /\(1\)/.test(e.textContent)), 'the link opens the proposal with the final ticked');
  ok(!posts.some(([p]) => /bill-milestones/.test(p)), 'opening the link bills nothing'); if (shots) await p2.screenshot({ path: `${shots}/proposal-${w}.png` });
  await p2.goto('file://' + process.cwd() + '/signed-proposals.html'); await p2.waitForTimeout(500); ok(!(await p2.$eval('input[data-ms="7"]', e => e.checked)), 'without the link nothing is ticked');
  ok(!errs.length, 'no page errors at the end', errs); await ctx.close();
}
await browser.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
