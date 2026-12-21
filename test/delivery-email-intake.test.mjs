// Delivery EMAIL watcher, Hub side (Phase 1, Oct 23 2026). POST /intake/delivery-email.
// Written BEFORE the code (acceptance checks A-L, N-O of the spec). Two halves:
//   PART 1  the pure parser / status / calendar / timing functions, extracted straight out of worker.js and fed realistic
//           synthetic Home Depot / Lowe's fixtures (no real delivery email existed yet: tighten the DEP table and add the first real
//           one as a fixture when it arrives).
//   PART 2  the REAL worker.js default export (router, token gate, Deliveries / Work_Orders / Message_Queue writes, Brett's text, the
//           tenant notice) driven over a fake Google Sheets and a fake Twilio, so it proves what Brett's inbox would actually do.
// Time is pinned to Wed Oct 14 2026 11:00 ET (see _midday-clock.mjs): "today" is 2026-10-14.
// Run: node test/delivery-email-intake.test.mjs
import './_midday-clock.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const src = fs.readFileSync(root + 'worker.js', 'utf8');
let pass = 0, fail = 0;
const t = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL:', n, extra === undefined ? '' : JSON.stringify(extra).slice(0, 600)); } };
const eq = (n, a, b) => { if (JSON.stringify(a) === JSON.stringify(b)) pass++; else { fail++; console.log('FAIL:', n, '\n   got ', JSON.stringify(a), '\n   want', JSON.stringify(b)); } };
function grabFn(sig) {
  const i = src.indexOf(sig); if (i < 0) throw new Error('missing ' + sig);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}

// ════════════════════════════════ PART 1: pure functions ════════════════════════════════
const pa = src.indexOf('// ═══ DELIVERY-EMAIL-PURE-START'), pb = src.indexOf('// ═══ DELIVERY-EMAIL-PURE-END');
t('pure block markers exist', pa > 0 && pb > pa);
const P = new Function(grabFn('function nyOffsetMinutes(') + '\n' + grabFn('function etHour(') + '\n' + src.slice(pa, pb) +
  '\nreturn { DEP, deliveryApplianceVerdict, deliverySenderDomain, deliveryParseEmail, deliveryNextStatus, deliveryNoticeHoldUntil, deliveryCalendarObject, deliveryPlainSms, deliveryBrettText, deliveryParseWindow, deliveryParseDate, deliveryParseOrderNumber, deliveryEmailText, deliveryParseAddress, deliveryEtWallToUtc, deliveryWindowHuman, deliveryDateYY, deliveryStreet, deliveryLongDate, deliverySmsSegments, deliveryTenantText };')();

// ── B. sender check ──
{
  const ok = f => P.deliverySenderDomain(f);
  t('homedepot.com passes', ok('orders@homedepot.com') === 'homedepot.com');
  t('order.homedepot.com passes', ok('"The Home Depot" <HomeDepotOrder@order.homedepot.com>') === 'homedepot.com');
  t('mg.homedepot.com passes', ok('Home Depot <noreply@mg.homedepot.com>') === 'homedepot.com');
  t('lowes.com passes', ok('Lowes <orders@lowes.com>') === 'lowes.com');
  t('display name containing homedepot.com with an evil real address FAILS', ok('"orders@homedepot.com" <x@evil.io>') === '' && ok('Home Depot homedepot.com <x@evil.io>') === '');
  t('lookalike domains fail', ok('x@homedepot.com.evil.io') === '' && ok('x@evilhomedepot.com') === '' && ok('x@nothomedepot.com') === '');
  t('unknown domain fails', ok('promo@randomshop.com') === '');
  t('garbage / empty sender fails', ok('') === '' && ok('not an address') === '' && ok(null) === '');
  t('custom allow-list (Config Delivery_Sender_Domains) is honoured', P.deliverySenderDomain('a@appliancesdirect.com', 'appliancesdirect.com, homedepot.com') === 'appliancesdirect.com' && P.deliverySenderDomain('a@lowes.com', 'appliancesdirect.com') === '');
}

// ── C. parser fixtures (synthetic, realistic) ──
const RECV = '2026-10-14T14:00:00Z';   // 10:00 ET Wed Oct 14 2026
const ADDR_BELLE = 'Delivery Address:\nBrett Lambert\n5425 Belle Vista Ave\nBaltimore, MD 21206\n';
const ADDR_CALVERT = 'Delivery Address:\nBrett Lambert\n928 N Calvert St Apt 2\nBaltimore, MD 21202\n';
const FX = {
  confirm: { subject: 'Your Home Depot Order Confirmation - H2345-678901', body: 'Thank you for your order!\nOrder Number: H2345-678901\nOrder Date: October 13, 2026\n\n' + ADDR_BELLE + '\nItem\nWhirlpool 25 cu. ft. Side by Side Refrigerator in Fingerprint Resistant Stainless Steel\nModel # WRS325SDHZ\nQty: 1\nEstimated Delivery: Fri, Oct 16\n\nYou may also like\nGE 30 in. Gas Range GGF300ABC\n\nUnsubscribe | Privacy' },
  scheduled: { subject: 'Your delivery has been scheduled - Order H2345-678901', body: 'Hello Brett,\nYour delivery is scheduled for Friday, October 16, 2026.\nOrder Number: H2345-678901\n\n' + ADDR_BELLE + '\nWhirlpool Side by Side Refrigerator\nNeed to reschedule? Call 1-800-555-0100.' },
  window: { subject: 'Your delivery window for order H2345-678901', body: 'Your delivery window is between 9:00 AM and 1:00 PM on Fri, Oct 16.\nOrder Number: H2345-678901\n' + ADDR_BELLE },
  window2: { subject: 'Delivery time window - H2345-678901', body: 'Order # H2345-678901\nWe will arrive between 11 AM - 3 PM on Friday, October 16.' },
  enroute: { subject: 'Your Home Depot delivery is on its way', body: 'Great news, your driver is on the way!\nOrder H2345-678901 will arrive today between 9am-1pm.\nTrack your delivery: https://example.com/t/abc' },
  approaching: { subject: 'Your driver is 3 stops away', body: 'Your Home Depot delivery for order H2345-678901 is 3 stops away.' },
  approaching1: { subject: 'Your driver is 1 stop away', body: 'Order H2345-678901 is 1 stop away.' },
  delivered: { subject: 'Your order was delivered', body: 'Your Home Depot order H2345-678901 has been delivered. How was your experience?' },
  reschedule: { subject: 'Your delivery has been rescheduled', body: 'We have rescheduled your delivery for order H2345-678901.\nNew delivery date: Mon, Oct 19\nYou can expect us to arrive between 11 AM - 3 PM.\n' + ADDR_BELLE },
  cancel: { subject: 'Your order H2345-678901 has been cancelled', body: 'We have cancelled your order H2345-678901. A refund is on the way.' },
  w: { subject: 'Order confirmation', body: 'Thank you for your order.\nOrder W123456789\nFrigidaire 30 in. Electric Range FFEH3054USS\nDeliver to: 928 N Calvert St Apt 3R, Baltimore, MD 21202\nDelivery date: Oct 22' },
  cm: { subject: 'We received your order CM12345678', body: 'Samsung 27 cu. ft. Refrigerator RF27T5201SR. Ship to 5425 Belle Vista Ave, Baltimore, MD 21206.' },
  lowes: { subject: "Thanks for your Lowe's order", body: "Order #123456789\nThank you for your order!\nMaytag Top Load Washer MVW6230HW\nDelivery Address: 10 Dup Ave, Baltimore, MD 21201\nScheduled delivery: 10/22/2026 between 8am-12pm" },
  promo: { subject: 'Save 30% on appliances this weekend only!', body: 'Shop now. Black Friday deals on refrigerators and washers. Free delivery on orders over $396. Unsubscribe from these emails.' },
  promoWithOrderWord: { subject: 'Order now: our biggest sale of the year', body: 'Appliance blowout. 20% off ranges. Delivery included. To unsubscribe click here.' },
  unknown: { subject: 'Important information about your Home Depot order H3456-789012', body: 'Please contact us regarding your order and your delivery options. Thank you for shopping with us.' },
};
// Dec 20 2026 (appliance-only): an email that is the FIRST one for its order must name an appliance, or the watcher (rightly) does not file it. Follow-up fixtures that
// are used as first emails get one appliance line so they keep testing what they were written for (dates, windows, status). The item-less case is tested in delivery-appliance-gate.test.mjs.
for (const k of ['window', 'window2', 'enroute', 'approaching', 'approaching1', 'delivered', 'reschedule', 'cancel', 'unknown']) FX[k].body += '\nWhirlpool refrigerator WRS325SDHZ';
const parse = (k, over) => P.deliveryParseEmail(Object.assign({ received_at: RECV }, FX[k], over || {}));
{
  let r = parse('confirm');
  eq('confirm: kind', r.kind, 'order_confirmation'); eq('confirm: HD order number', r.order_number, 'H2345-678901');
  eq('confirm: item', r.item_type, 'Refrigerator'); eq('confirm: make/model (cross-sell block ignored)', r.make_model, 'Whirlpool WRS325SDHZ');
  eq('confirm: address', r.address, '5425 Belle Vista Ave, Baltimore, MD 21206'); eq('confirm: date from "Estimated Delivery" (order date ignored)', r.expected_date, '2026-10-16');
  eq('confirm: no window', r.expected_window, ''); eq('confirm: nothing missing', r.missing, []);
  r = parse('scheduled'); eq('scheduled: kind', r.kind, 'scheduled'); eq('scheduled: date', r.expected_date, '2026-10-16'); eq('scheduled: order', r.order_number, 'H2345-678901');
  eq('scheduled: address after the label, name line skipped', r.address, '5425 Belle Vista Ave, Baltimore, MD 21206'); eq('scheduled: "Need to reschedule?" footer is NOT a reschedule', r.kind, 'scheduled');
  r = parse('window'); eq('window: kind', r.kind, 'window_set'); eq('window: "between 9:00 AM and 1:00 PM" -> 9a-1p', r.expected_window, '9a-1p'); eq('window: date carried too', r.expected_date, '2026-10-16');
  r = parse('window2'); eq('window2: "arrive between 11 AM - 3 PM"', r.expected_window, '11a-3p'); eq('window2: kind', r.kind, 'window_set'); eq('window2: date', r.expected_date, '2026-10-16'); eq('window2: address missing is flagged', r.missing, ['delivery_address']);
  r = parse('enroute'); eq('enroute: kind', r.kind, 'en_route'); eq('enroute: "8am-12pm"-style window', r.expected_window, '9a-1p'); eq('enroute: "arrive today" = received day (ET)', r.expected_date, '2026-10-14');
  r = parse('approaching'); eq('approaching: kind', r.kind, 'approaching'); eq('approaching: 3 stops', r.stops_away, 3);
  eq('approaching: 1 stop', parse('approaching1').stops_away, 1);
  r = parse('delivered'); eq('delivered: kind', r.kind, 'delivered'); eq('delivered: order', r.order_number, 'H2345-678901');
  r = parse('reschedule'); eq('reschedule: kind', r.kind, 'reschedule'); eq('reschedule: new date', r.expected_date, '2026-10-19'); eq('reschedule: window', r.expected_window, '11a-3p');
  r = parse('cancel'); eq('cancel: kind', r.kind, 'cancel'); eq('cancel: order from the subject', r.order_number, 'H2345-678901');
  r = parse('w'); eq('W-format order', r.order_number, 'W123456789'); eq('W: kind (subject says confirmation, body has a date)', r.kind, 'order_confirmation');
  eq('W: item Range', r.item_type, 'Range'); eq('W: make/model', r.make_model, 'Frigidaire FFEH3054USS'); eq('W: address with Apt 3R', r.address, '928 N Calvert St Apt 3R, Baltimore, MD 21202'); eq('W: unit_raw', r.unit_raw, 'Apt 3R'); eq('W: date "Oct 22"', r.expected_date, '2026-10-22');
  r = parse('cm'); eq('CM-format order', r.order_number, 'CM12345678'); eq('CM: kind', r.kind, 'order_confirmation'); eq('CM: Samsung model', r.make_model, 'Samsung RF27T5201SR'); eq('CM: "Ship to" address', r.address, '5425 Belle Vista Ave, Baltimore, MD 21206');
  r = parse('lowes'); eq("Lowe's numeric order (Order #...)", r.order_number, '123456789'); eq("Lowe's: Washer", r.item_type, 'Washer'); eq("Lowe's: date mm/dd/yyyy", r.expected_date, '2026-10-22'); eq("Lowe's: window 8am-12pm", r.expected_window, '8a-12p'); eq("Lowe's: kind = window_set (scheduled + window)", r.kind, 'window_set');
  eq("Lowe's: make/model", r.make_model, 'Maytag MVW6230HW');
  // labelled fallbacks
  eq('"Order No." label', P.deliveryParseOrderNumber('Your Order No. 88776655 is confirmed'), '88776655');
  eq('"Order Number:" label with store format wins', P.deliveryParseOrderNumber('Order Number: H1111-222222'), 'H1111-222222');
  eq('"order #" followed by a short word is not an order number', P.deliveryParseOrderNumber('Order #1 priority'), '');
  eq('no order number', P.deliveryParseOrderNumber('hello there'), '');
}
// ── D. promo / not a delivery ──
{
  let r = parse('promo'); eq('promo: not_delivery', r.kind, 'not_delivery'); t('promo: has a reason', /promotional/.test(r.reason));
  eq('promo with the word "order" but no order number: not_delivery', parse('promoWithOrderWord').kind, 'not_delivery');
  eq('a store email with nothing about orders/deliveries: not_delivery', P.deliveryParseEmail({ subject: 'Welcome to Pro Xtra', body: 'Your account is ready. Log in to see your profile.', received_at: RECV }).kind, 'not_delivery');
  eq('an "unsubscribe" footer does NOT hide a real order email (has an order number)', P.deliveryParseEmail({ subject: 'Your delivery is on its way', body: 'Order H2345-678901 is on its way.\nUnsubscribe', received_at: RECV }).kind, 'en_route');
  eq('promo wording + live-delivery SUBJECT (no order number) still counts', P.deliveryParseEmail({ subject: 'Your delivery is on its way', body: 'Sale on grills! Unsubscribe', received_at: RECV }).kind, 'en_route');
}
// ── E. unknown ──
{
  const r = parse('unknown'); eq('unknown: kind', r.kind, 'unknown'); eq('unknown: order number still read', r.order_number, 'H3456-789012'); t('unknown: carries an excerpt for the Needs Review row', /Please contact us/.test(r.excerpt));
}
// ── C. dates, years, windows ──
{
  const d = (txt, recv) => P.deliveryParseDate(txt.replace(/\s+/g, ' '), recv);
  eq('Dec -> Jan boundary: "January 3" received Dec 28 2026 = 2027-01-03', d('Delivery date: Sunday, January 3', '2026-12-28T15:00:00Z'), '2027-01-03');
  eq('Jan -> Jan: "Fri, Jan 8" received Jan 2 2027 = 2027-01-08', d('Your delivery is scheduled for Fri, Jan 8', '2027-01-02T15:00:00Z'), '2027-01-08');
  eq('same year in December', d('Delivery date: Dec 22', '2026-12-20T15:00:00Z'), '2026-12-22');
  eq('slightly past (late-processed delivered mail) stays this year', d('delivered on Dec 30', '2027-01-02T15:00:00Z'), '2026-12-30');
  eq('far past rolls to next year', d('Delivery date: Oct 5', '2026-10-23T15:00:00Z'), '2027-10-05');
  eq('explicit year is kept', d('Delivery date: 10/24/2026', '2026-10-01T15:00:00Z'), '2026-10-24');
  eq('ISO date', d('Delivery date: 2026-11-02', '2026-10-01T15:00:00Z'), '2026-11-02');
  eq('ordinal "October 24th"', d('scheduled for October 24th', '2026-10-01T15:00:00Z'), '2026-10-24');
  eq('"Oct. 24" with a dot', d('Estimated delivery: Oct. 24', '2026-10-01T15:00:00Z'), '2026-10-24');
  eq('order date before the delivery date is skipped', d('Order date: Oct 13 Delivery date: Oct 30', '2026-10-14T15:00:00Z'), '2026-10-30');
  eq('"tomorrow"', d('Your order will be delivered tomorrow', '2026-10-14T15:00:00Z'), '2026-10-15');
  eq('evening UTC email belongs to the ET day (23:30Z Oct 14 = 7:30pm ET Oct 14; "today")', d('arriving today', '2026-10-14T23:30:00Z'), '2026-10-14');
  eq('no delivery keyword near a date: no date', d('Thank you! Your card ending 4242 was charged on Oct 14.', RECV), '');
  eq('impossible date is ignored', d('Delivery date: Feb 30', RECV), '');
  const w = P.deliveryParseWindow;
  eq('"between 9:00 AM and 1:00 PM"', w('between 9:00 AM and 1:00 PM'), '9a-1p'); eq('"8am-12pm"', w('8am-12pm'), '8a-12p'); eq('"arrive between 11 AM - 3 PM"', w('arrive between 11 AM - 3 PM'), '11a-3p');
  eq('"9:30 am to 1 pm"', w('9:30 am to 1 pm'), '9:30a-1p'); eq('"8 AM - 12 PM"', w('8 AM - 12 PM'), '8a-12p'); eq('"11 - 3 PM" borrows am for the first hour', w('11 - 3 PM'), '11a-3p');
  eq('"1-5 PM" stays pm', w('1-5 PM'), '1p-5p'); eq('"12pm-4pm"', w('12pm-4pm'), '12p-4p'); eq('"8-12" with no am/pm is NOT a window', w('Oct 8-12'), ''); eq('a phone number is not a window', w('call 410-555-0100'), '');
  eq('"8:00 a.m. - 12:00 p.m."', w('8:00 a.m. - 12:00 p.m.'), '8a-12p');
}
// ── address branches ──
{
  const a = txt => P.deliveryParseAddress(txt.replace(/\s+/g, ' '));
  eq('"Deliver to:" street + unit + city', a('Deliver to: 928 N Calvert St Apt 2, Baltimore, MD 21202').address, '928 N Calvert St Apt 2, Baltimore, MD 21202');
  eq('"#3" unit', a('Ship to: 928 N Calvert St #3, Baltimore, MD 21202').unit_raw, 'Unit 3');
  eq('street only (no city/state/zip) still read after a label', a('Delivery address: 10 Dup Ave').address, '10 Dup Ave');
  eq('store pick-up address in a footer is not taken when a label exists', a('Delivery Address: 5425 Belle Vista Ave, Baltimore, MD 21206 ... Pick up at store 2455 Paces Ferry Rd, Atlanta, GA 30339').address, '5425 Belle Vista Ave, Baltimore, MD 21206');
  eq('no label: first full street+zip anywhere', a('Hi. We will bring it to 77 Nowhere Rd, Baltimore, MD 21201 soon').address, '77 Nowhere Rd, Baltimore, MD 21201');
  eq('no label and no zip: nothing guessed', a('We will bring it to 77 Nowhere Rd soon').address, '');
  eq('"St. Paul Street"', a('Deliver to: 931 St. Paul Street, Baltimore, MD 21202').address, '931 St. Paul Street, Baltimore, MD 21202');
}
// ── HTML-only email ──
{
  const html = '<html><style>.x{}</style><body><p>Thank you for your order!</p><table><tr><td>Order Number:</td><td>H2345-678901</td></tr><tr><td>Delivery Address:</td></tr><tr><td>5425 Belle Vista Ave<br>Baltimore, MD 21206</td></tr></table><p>Estimated Delivery: Fri, Oct 16</p></body></html>';
  const r = P.deliveryParseEmail({ subject: 'Order Confirmation', body: '', html, received_at: RECV });
  eq('HTML-only: kind', r.kind, 'order_confirmation'); eq('HTML-only: order', r.order_number, 'H2345-678901'); eq('HTML-only: address', r.address, '5425 Belle Vista Ave, Baltimore, MD 21206'); eq('HTML-only: date', r.expected_date, '2026-10-16');
  const h2 = P.deliveryEmailText('<p>a &lt;b&gt; &amp; c</p>', '');
  t('entities decode but never re-create tags', !/<b>/.test(h2) && /& c/.test(h2));
}
// ── status never moves backward ──
{
  const s = P.deliveryNextStatus;
  eq('Ordered + scheduled -> Scheduled', s('Ordered', 'scheduled').status, 'Scheduled');
  eq('Window-Set + scheduled stays Window-Set', s('Window-Set', 'scheduled'), { status: 'Window-Set', changed: false, anomaly: '' });
  eq('En-Route + window_set stays En-Route', s('En-Route', 'window_set').status, 'En-Route');
  eq('Approaching + en_route stays Approaching', s('Approaching', 'en_route').status, 'Approaching');
  eq('Delivered + en_route stays Delivered (late email)', s('Delivered', 'en_route'), { status: 'Delivered', changed: false, anomaly: '' });
  eq('Window-Set + reschedule -> Scheduled (the one allowed backward move)', s('Window-Set', 'reschedule').status, 'Scheduled');
  eq('En-Route + cancel -> Cancelled', s('En-Route', 'cancel').status, 'Cancelled');
  t('Delivered + cancel is flagged, not applied', s('Delivered', 'cancel').status === 'Delivered' && /already Delivered/.test(s('Delivered', 'cancel').anomaly));
  t('Delivered + reschedule is flagged, not applied', s('Delivered', 'reschedule').status === 'Delivered' && !!s('Delivered', 'reschedule').anomaly);
  eq('Cancelled + reschedule reopens as Scheduled', s('Cancelled', 'reschedule').status, 'Scheduled');
  t('Cancelled + scheduled is flagged and unchanged', s('Cancelled', 'scheduled').status === 'Cancelled' && !!s('Cancelled', 'scheduled').anomaly);
  eq('Needs Review + scheduled takes the new status', s('Needs Review', 'scheduled').status, 'Scheduled');
  eq('Ordered + delivered -> Delivered', s('Ordered', 'delivered').status, 'Delivered');
}
// ── L. calendar object ──
{
  const c1 = P.deliveryCalendarObject({ order: 'H2345-678901', item: 'Refrigerator', date: '2026-10-16', window: '9a-1p', address: '5425 Belle Vista Ave', wo_id: 'WO-1300', kind: 'window_set', status: 'Window-Set', is_new: true });
  eq('window: action create, timed, ET offset (EDT)', [c1.action, c1.all_day, c1.start_iso, c1.end_iso], ['create', false, '2026-10-16T09:00:00-04:00', '2026-10-16T13:00:00-04:00']);
  eq('title + stable key + location', [c1.title, c1.key, c1.location], ['Delivery: Refrigerator (H2345-678901)', 'delivery-h2345-678901', '5425 Belle Vista Ave']);
  t('description says order, WO and "call Brett"', /Order H2345-678901/.test(c1.description) && /WO-1300/.test(c1.description) && /Driver calls Brett/.test(c1.description));
  const c2 = P.deliveryCalendarObject({ order: 'H2345-678901', item: 'Refrigerator', date: '2026-10-16', window: '', kind: 'scheduled', status: 'Scheduled', is_new: false });
  eq('date only: all-day, end date exclusive, action update, same key', [c2.action, c2.all_day, c2.start_iso, c2.end_iso, c2.key], ['update', true, '2026-10-16', '2026-10-17', c1.key]);
  const c3 = P.deliveryCalendarObject({ order: 'H2345-678901', item: 'Refrigerator', date: '2026-10-16', kind: 'cancel', status: 'Cancelled' });
  eq('cancel: action cancel, same key', [c3.action, c3.key], ['cancel', c1.key]);
  eq('no date: action none', P.deliveryCalendarObject({ order: 'H1', item: 'Range', date: '', kind: 'order_confirmation', status: 'Ordered', is_new: true }).action, 'none');
  const c5 = P.deliveryCalendarObject({ order: 'H2345-678901', item: 'Refrigerator', date: '2026-12-10', window: '11a-3p', kind: 'window_set', status: 'Window-Set' });
  eq('winter date uses EST (-05:00)', [c5.start_iso, c5.end_iso], ['2026-12-10T11:00:00-05:00', '2026-12-10T15:00:00-05:00']);
  eq('Month-end all-day rolls the exclusive end date', P.deliveryCalendarObject({ order: 'H1', date: '2026-10-31', kind: 'scheduled', status: 'Scheduled' }).end_iso, '2026-11-01');
  eq('key falls back to the delivery id when there is no order number', P.deliveryCalendarObject({ order: '', delivery_id: '42', date: '2026-10-16', kind: 'scheduled', status: 'Scheduled' }).key, 'delivery-id-42');
}
// ── tenant notice timing (batched: today 6pm ET if before 6pm, else tomorrow 9am ET; same-day delivery = now) ──
{
  const H = (iso, date) => { const r = P.deliveryNoticeHoldUntil(new Date(iso), date); return r ? r.toISOString() : null; };
  eq('9:00am ET (13:00Z) -> today 6pm ET', H('2026-10-14T13:00:00Z', '2026-10-16'), '2026-10-14T22:00:00.000Z');
  eq('3:00am ET (07:00Z) -> today 6pm ET', H('2026-10-14T07:00:00Z', '2026-10-16'), '2026-10-14T22:00:00.000Z');
  eq('5:59pm ET (21:59Z) -> today 6pm ET', H('2026-10-14T21:59:00Z', '2026-10-16'), '2026-10-14T22:00:00.000Z');
  eq('exactly 6:00pm ET (22:00Z) -> tomorrow 9am ET', H('2026-10-14T22:00:00Z', '2026-10-16'), '2026-10-15T13:00:00.000Z');
  eq('6:45pm ET -> tomorrow 9am ET', H('2026-10-14T22:45:00Z', '2026-10-16'), '2026-10-15T13:00:00.000Z');
  eq('7:30pm ET (quiet hours) -> tomorrow 9am ET', H('2026-10-14T23:30:00Z', '2026-10-16'), '2026-10-15T13:00:00.000Z');
  eq('11:30pm ET -> tomorrow 9am ET', H('2026-10-15T03:30:00Z', '2026-10-16'), '2026-10-15T13:00:00.000Z');
  eq('winter (EST): 10am ET Dec 10 -> 6pm EST = 23:00Z', H('2026-12-10T15:00:00Z', '2026-12-12'), '2026-12-10T23:00:00.000Z');
  eq('fall-back night: 8pm ET Oct 31 -> Nov 1 9am EST = 14:00Z', H('2026-11-01T00:00:00Z', '2026-11-03'), '2026-11-01T14:00:00.000Z');
  eq('spring-forward night: 7pm ET Mar 13 2027 -> Mar 14 9am EDT = 13:00Z', H('2027-03-13T23:00:00Z', '2027-03-16'), '2027-03-14T13:00:00.000Z');
  eq('no date yet (just ordered): batched like any other', H('2026-10-14T15:00:00Z', ''), '2026-10-14T22:00:00.000Z');
  eq('delivery TODAY (ET) is urgent: no hold at 10am', H('2026-10-14T14:00:00Z', '2026-10-14'), null);
  eq('delivery TODAY (ET) uses the ET day: 03:00Z Oct 15 is still Oct 14 ET', H('2026-10-15T03:00:00Z', '2026-10-14'), null);
  eq('delivery TOMORROW is not urgent', H('2026-10-14T14:00:00Z', '2026-10-15'), '2026-10-14T22:00:00.000Z');
}
// ── texts: plain characters, short, one per event ──
{
  const s = P.deliveryBrettText({ event: 'new', order: 'H2345-678901', item: 'Refrigerator', date: '2026-10-16', window: '9a-1p', address: '5425 Belle Vista Ave, Baltimore, MD 21206', wo_id: 'WO-1300' });
  t('text names order, item, date/window, address, WO', /H2345-678901/.test(s) && /Refrigerator/.test(s) && /Fri 10\/16 9a-1p/.test(s) && /5425 Belle Vista/.test(s) && /WO WO-1300/.test(s), s);
  t('text is plain GSM characters only and one segment here', /^[\x20-\x7e]+$/.test(s) && s.length <= 160, s.length);
  eq('smart quotes / dashes / emoji are stripped to plain', P.deliveryPlainSms('Brett’s “fridge” — ok ✅'), 'Brett\'s "fridge" - ok');
  t('stops away wording', /3 stops away/.test(P.deliveryBrettText({ event: 'approaching', order: 'H1', stops: 3 })) && /you are next/.test(P.deliveryBrettText({ event: 'approaching', order: 'H1', stops: 0 })));
  t('a runaway note is capped at 300', P.deliveryBrettText({ event: 'review', note: 'x'.repeat(900) }).length <= 300);
}

// ── tenant wording (Brett, Oct 23: terse summary; the warm detail lives on the RSVP page) ──
{
  const LINK = 'https://maintenance-hub.brett-2f8.workers.dev/r/42.AbCdEfGh';
  const base = { item: 'Refrigerator', date: '2026-10-16', window: '9a-1p', link: LINK };
  const rq = P.deliveryTenantText(Object.assign({ kind: 'request' }, base));
  console.log('SAMPLE request text (' + rq.length + ' chars, ' + P.deliverySmsSegments(rq) + ' segments):\n' + rq + '\n');
  eq('request: exactly Brett\'s format', rq, 'New refrigerator ordered. Delivery 9am-1pm 10/16/26. Please let us know if you can be there: ' + LINK);
  eq('request (Brett\'s own example)', P.deliveryTenantText({ kind: 'request', item: 'washer', date: '2026-10-18', window: '9a-12p', link: '<link>' }), 'New washer ordered. Delivery 9am-12pm 10/18/26. Please let us know if you can be there: <link>');
  t('request: one segment, plain GSM characters only, no street / greeting / haul-away / reschedule lines', P.deliverySmsSegments(rq) === 1 && /^[\x20-\x7e]+$/.test(rq) && !/Hi |Ridge Co|Belle Vista|hauled|rescheduled|worries/.test(rq), rq);
  const noWin = P.deliveryTenantText(Object.assign({ kind: 'request' }, base, { window: '' }));
  eq('request without a window: date only', noWin, 'New refrigerator ordered. Delivery 10/16/26. Please let us know if you can be there: ' + LINK);
  const ch = P.deliveryTenantText(Object.assign({ kind: 'changed' }, base, { date: '2026-10-19', window: '11a-3p' }));
  eq('changed: exactly the short format, same link', ch, 'Delivery changed: refrigerator now 11am-3pm 10/19/26. Can you be there? ' + LINK);
  const cx = P.deliveryTenantText(Object.assign({ kind: 'cancel' }, base, { link: '' }));
  eq('cancel: courteous, no link, no need to be home', cx, 'Refrigerator delivery is no longer scheduled. No need to be home.');
  t('changed + cancel: one segment each, plain characters', P.deliverySmsSegments(ch) === 1 && P.deliverySmsSegments(cx) === 1 && /^[\x20-\x7e]+$/.test(ch + cx));
  eq('date YY', [P.deliveryDateYY('2026-10-18'), P.deliveryDateYY('2027-01-05'), P.deliveryDateYY(''), P.deliveryDateYY('nonsense')], ['10/18/26', '1/5/27', '', '']);
  eq('window words', [P.deliveryWindowHuman('9a-1p'), P.deliveryWindowHuman('11a-3p'), P.deliveryWindowHuman('9:30a-1p'), P.deliveryWindowHuman('')], ['9am-1pm', '11am-3pm', '9:30am-1pm', '']);
  eq('street only', [P.deliveryStreet('5425 Belle Vista Ave, Baltimore, MD 21206'), P.deliveryStreet('928 N Calvert St Apt 2, Baltimore, MD 21202'), P.deliveryStreet('')], ['5425 Belle Vista Ave', '928 N Calvert St Apt 2', '']);
  eq('long date', [P.deliveryLongDate('2026-10-16'), P.deliveryLongDate('2026-12-01'), P.deliveryLongDate('')], ['Friday, October 16', 'Tuesday, December 1', '']);
  eq('segments', [P.deliverySmsSegments(''), P.deliverySmsSegments('a'.repeat(160)), P.deliverySmsSegments('a'.repeat(161)), P.deliverySmsSegments('a'.repeat(306)), P.deliverySmsSegments('a'.repeat(307))], [0, 1, 2, 2, 3]);
}

// ════════════════════════════════ PART 2: the real worker over fake Sheets + Twilio ════════════════════════════════
const tick = (ms) => new Promise(r => setTimeout(r, ms));
function makeStore() {
  const tabs = new Map(); const calls = [];
  const st = { tabs, calls, latency: () => 0, failWhen: null };
  const missing = (name) => ({ error: { code: 400, message: `Unable to parse range: ${name}` } });
  st.handle = async (method, path, body) => {
    calls.push(method + ' ' + path); if (process.env.DBG) console.error('  sheets', method, path);
    const lat = st.latency(); if (lat) await tick(lat);
    if (st.failWhen && st.failWhen(method, path, body)) return { error: { code: 500, message: 'injected sheets failure' } };
    let m;
    if (method === 'GET' && (m = /^\/values\/([^!:?]+)$/.exec(path))) { const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name); return { range: name, values: tabs.get(name).map(r => r.slice()) }; }
    if (method === 'GET' && (m = /^\/values:batchGet\?(.*)$/.exec(path))) {
      const names = m[1].split('&').map(x => decodeURIComponent(x.replace(/^ranges=/, ''))); const valueRanges = [];
      for (const name of names) { if (!tabs.has(name)) return missing(name); valueRanges.push({ range: name, values: tabs.get(name).map(r => r.slice()) }); }
      return { valueRanges };
    }
    if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 200, rowCount: 1000 } } })) };
    if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) { const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name); for (const r of body.values) tabs.get(name).push(r.slice()); return { updates: { updatedRows: body.values.length, updatedRange: name + '!A' + tabs.get(name).length } }; }
    if (method === 'POST' && path === '/values:batchUpdate') {
      for (const d of body.data) {
        const [tab, cell] = d.range.split('!'); const mm = /^([A-Z]+)(\d+)$/.exec(cell);
        const c = mm[1].split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1, row = +mm[2] - 1;
        const rows = tabs.get(tab); if (!rows) return missing(tab);
        while (rows.length <= row) rows.push([]); while (rows[row].length <= c) rows[row].push(''); rows[row][c] = d.values[0][0];
      }
      return { totalUpdatedCells: body.data.length };
    }
    if (method === 'POST' && path === ':batchUpdate') { for (const r of body.requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []); return {}; }
    return { error: { code: 400, message: 'fake sheets: unsupported ' + method + ' ' + path } };
  };
  return st;
}
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
let store = makeStore();
const twilio = [];            // every outbound text the worker tried to send
let twilioFailTo = '';       // fail only this number (a co-tenant whose text bounces)
let twilioMode = 'ok';        // 'ok' | 'fail'
let tokenMode = 'ok', calMode = 'ok', jwksMode = 'ok', jwksFetches = 0, calSeq = 0, jwksKeys = [];   // fake Google: sign-in token endpoint, Calendar API, published sign-in keys
const calEvents = new Map(), calLog = [];
let lastClaim = null;
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url; const method = (init && init.method) || 'GET';
  if (url.startsWith('https://oauth2.googleapis.com/token')) { try { const a = /assertion=([^&]+)/.exec(String(init && init.body || '')); lastClaim = JSON.parse(Buffer.from(a[1].split('.')[1], 'base64url').toString()); } catch (_) {} }
  if (url.startsWith('https://oauth2.googleapis.com/token')) return tokenMode === 'ok' ? new Response(JSON.stringify({ access_token: 'fake-access', expires_in: 3600 }), { status: 200 }) : new Response(JSON.stringify({ error: 'unauthorized_client', error_description: 'Client is unauthorized to retrieve access tokens using this method' }), { status: 400 });
  if (url.startsWith('https://www.googleapis.com/oauth2/v3/certs')) {
    jwksFetches++;
    if (jwksMode !== 'ok') return new Response('boom', { status: 500 });
    return new Response(JSON.stringify({ keys: jwksKeys }), { status: 200, headers: { 'Cache-Control': 'public, max-age=3600' } });
  }
  const cm = /^https:\/\/www\.googleapis\.com\/calendar\/v3\/calendars\/primary(\/events.*)?$/.exec(url);
  if (cm) {
    const sub = cm[1] || '', b = init && init.body ? JSON.parse(init.body) : undefined; calLog.push(method + ' ' + decodeURIComponent(sub).slice(0, 80));
    if (calMode === 'down') return new Response(JSON.stringify({ error: { code: 503, message: 'backend error' } }), { status: 503 });
    if (method === 'GET') { const q = /privateExtendedProperty=([^&]+)/.exec(sub); const [k, v] = q ? decodeURIComponent(q[1]).split('=') : []; return new Response(JSON.stringify({ items: [...calEvents.values()].filter(e => !k || (e.extendedProperties && e.extendedProperties.private && e.extendedProperties.private[k] === v)).map(e => ({ id: e.id, status: e.status })) }), { status: 200 }); }
    if (method === 'POST') { const id = 'ev' + (++calSeq); calEvents.set(id, Object.assign({ id }, b)); return new Response(JSON.stringify({ id }), { status: 200 }); }
    const idm = /^\/events\/([^?]+)/.exec(sub), eid = idm && decodeURIComponent(idm[1]);
    if (method === 'PATCH') {
      if (!calEvents.has(eid)) return new Response('{"error":{"code":404}}', { status: 404 });
      const cur = calEvents.get(eid), merged = Object.assign({}, cur, b);
      for (const k of ['start', 'end']) if (b[k]) {   // Google merges nested objects on PATCH; null clears a field; date AND dateTime together is a 400
        const m2 = Object.assign({}, cur[k] || {}, b[k]); for (const kk of Object.keys(m2)) if (m2[kk] === null) delete m2[kk];
        if (m2.date && m2.dateTime) return new Response('{"error":{"code":400,"errors":[{"domain":"global","reason":"invalid","message":"Invalid start time."}],"message":"Invalid start time."}}', { status: 400 });
        merged[k] = m2;
      }
      calEvents.set(eid, merged); return new Response(JSON.stringify({ id: eid }), { status: 200 });
    }
    if (method === 'DELETE') { if (!calEvents.has(eid)) return new Response('{"error":{"code":410}}', { status: 410 }); calEvents.delete(eid); return new Response(null, { status: 204 }); }
  }
  const m = /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/TESTSHEET(.*)$/.exec(url);
  if (m) { const b = init && init.body ? JSON.parse(init.body) : undefined; const r = await store.handle(method, decodeURIComponent(m[1]).replace(/%3A/gi, ':'), b); return new Response(JSON.stringify(r), { status: r && r.error ? r.error.code : 200 }); }
  if (url.startsWith('https://api.twilio.com/')) {
    const p = new URLSearchParams(init.body); twilio.push({ to: p.get('To'), body: p.get('Body') });
    return twilioMode === 'ok' && p.get('To') !== twilioFailTo ? new Response(JSON.stringify({ sid: 'SM' + twilio.length, status: 'queued' }), { status: 201 }) : new Response(JSON.stringify({ code: 21608, message: 'forced failure' }), { status: 400 });
  }
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
// The main Worker is also loaded from a temp copy that exports its 6-second sheet-tab cache, so seed() can empty it: tests that jump the clock FORWARD
// (token expiry, the quiet-hours release) leave cache entries whose expiry is in the "future" of the normal test clock, and the next seed would then be
// served the PREVIOUS seed's Tenants rows (that is how two seeds once produced the identical text "Hi Tamvb..." and tripped the D-16 duplicate guard).
const WK = await (async () => {
  const os = await import('node:os'), path = await import('node:path'), url = await import('node:url');
  const f = path.join(os.tmpdir(), 'worker-wk-' + process.pid + '-' + Date.now() + '.mjs');
  fs.writeFileSync(f, src + '\nexport { __tabCache };\nexport function __resetGoogleAuth() { __gJwks = null; __gJwksTriedAt = 0; __gAuthAlertAt = {}; }\n');
  try { return await import(url.pathToFileURL(f).href); } finally { try { fs.unlinkSync(f); } catch (_) {} }
})();
const worker = WK.default;
// A second copy of worker.js that also exports the (module-private) release sweep, so the test can run exactly that step without the whole cronSweep.
const QH = await (async () => {
  const os = await import('node:os'), path = await import('node:path'), url = await import('node:url');
  const f = path.join(os.tmpdir(), 'worker-qh-' + process.pid + '-' + Date.now() + '.mjs');
  fs.writeFileSync(f, src + '\nexport { processQuietHoursQueue, __smsRecent, __tabCache };\n');
  try { return await import(url.pathToFileURL(f).href); } finally { try { fs.unlinkSync(f); } catch (_) {} }
})();
// Run fn with "now" set to an exact instant (the clock keeps advancing from there).
let clockBump = 0;   // each use starts 10 s later than the last so the release module's 6 s tab cache can never serve a previous store's rows
async function withClock(iso, fn) {
  const D0 = globalThis.Date, n0 = D0.now, start = n0.call(D0), target = Date.parse(iso) + (clockBump += 10000);
  class Fixed extends D0 { constructor(...a) { if (a.length === 0) super(target + (n0.call(D0) - start)); else super(...a); } static now() { return target + (n0.call(D0) - start); } }
  const dn = D0.now; globalThis.Date = Fixed;
  try { return await fn(); } finally { globalThis.Date = D0; D0.now = dn; }
}
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const SECRET = 'admin-secret-for-tests-0123456789', INTAKE = 'intake-token-for-tests-9876543210';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET, INTAKE_TOKEN: INTAKE, TWILIO_SID: 'ACtest', TWILIO_API_SID: 'SKtest', TWILIO_API_KEY: 'keytest', TWILIO_FROM: '+14105550999' };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the 6s tab cache between calls
const call = async (method, path, token, body, e) => {
  if (process.env.DBG) console.error('CALL', method, path);
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), e || env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const ADMIN = '+14435550000', TENANT_PHONE = '+14105550101';
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);
const rowsOf = (name) => { const t = store.tabs.get(name); if (!t || !t.length) return []; const h = t[0]; return t.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const WOH = ['Vendor_Needs_Access', 'ID', 'Property_ID', 'Unit_ID', 'Tenant_ID', 'Vendor_ID', 'Type', 'Trade', 'Description', 'Priority', 'Status', 'Scheduled_Date', 'Scheduled_Window', 'Completed_Date', 'Invoice_ID', 'Owner_WO_Ref', 'WO_Contact_Name', 'WO_Contact_Phone', 'Tenant_Visible', 'Tenant_Notify_Created', 'Tenant_Notify_Updates', 'Vendor_SMS_Sent', 'Tenant_SMS_Sent', 'Owner_Notified', 'Created_By', 'Created_Date', 'Notes', 'Room', 'Checklist', 'Source', 'Intake_Message_ID'];
// The Worker now refuses to send the SAME text to the SAME number twice within 10 minutes (D-16 guard). Every seed is a fresh world, so give its tenant a fresh first name.
let seedNo = 0, SEED_NAME = 'Tam';
function seed(over) {
  over = over || {};
  seedNo++; SEED_NAME = 'Tam' + 'abcdefghijklmnopqrstuvwxyz'[seedNo % 26] + 'abcdefghijklmnopqrstuvwxyz'[Math.floor(seedNo / 26) % 26];
  // The worker memoises ensureColumns for 10 minutes per process, so a brand-new fake store must keep the HEADER rows the previous run created
  // (exactly what the live sheet looks like after the first email): carry headers over, drop the data.
  WK.__tabCache.clear(); QH.__tabCache.clear();   // every seed is a fresh world: no sheet rows may be served from a previous seed's cache. NOTE: the D-16 duplicate-text memory is deliberately NOT cleared.
  const prev = store; store = makeStore(); skew += 60000; twilio.length = 0; twilioMode = 'ok'; twilioFailTo = ''; tokenMode = 'ok'; calMode = 'ok'; calEvents.clear(); calLog.length = 0;
  for (const [name, rows] of prev.tabs) if (rows.length && rows[0].length) store.tabs.set(name, [rows[0].slice()]);
  tab('Config', ['Key', 'Value'], Object.entries(Object.assign({ admin_phone: ADMIN, TWILIO_ENABLED: 'TRUE', TWILIO_TEST_MODE: 'FALSE', Delivery_Claim_Settle_Ms: '40', Delivery_Cal_Impersonate: 'brett@bmoremanagement.com' }, over.config || {})).map(([Key, Value]) => ({ Key, Value })));
  tab('Owners', ['ID', 'First_Name', 'Company', 'SMS_Enabled', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Company: 'Phoenix Estate Rentals', SMS_Enabled: 'TRUE' }]);
  tab('Properties', ['ID', 'Owner_ID', 'Address', 'City', 'Type', 'Unit_Count', 'Active', 'Access_Notes', 'SMS_Enabled'], [
    { ID: 'P1', Owner_ID: 'O1', Address: '5425 Belle Vista Ave', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE' },
    { ID: 'P2', Owner_ID: 'O1', Address: '928 N Calvert St', City: 'Baltimore', Type: 'multi', Unit_Count: '2', Active: 'TRUE' },
    { ID: 'P3', Owner_ID: 'O1', Address: '10 Dup Ave', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE' },
    { ID: 'P4', Owner_ID: 'O1', Address: '10 Dup Ave', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE' },
    { ID: 'P5', Owner_ID: 'O1', Address: '3 Test Ct', City: 'Baltimore', Type: 'house', Unit_Count: '1', Active: 'TRUE', Access_Notes: 'TEST-PROPERTY' },
  ]);
  tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Active'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1', Active: 'TRUE' }, { ID: 'U2', Property_ID: 'P2', Unit_Label: 'Apt 2', Active: 'TRUE' }, { ID: 'U3', Property_ID: 'P2', Unit_Label: 'Apt 3R', Active: 'TRUE' }]);
  tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'SMS_Enabled', 'SMS_OptOut', 'Move_In_Date', 'Move_Out_Date'], [
    Object.assign({ ID: 'T1', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: SEED_NAME, Last_Name: 'One', Phone: TENANT_PHONE, Move_In_Date: '2025-01-01' }, over.t1 || {}),
    { ID: 'T2', Property_ID: 'P2', Unit_ID: 'U2', Active: 'TRUE', First_Name: 'Tia', Last_Name: 'Two', Phone: '+14105550102', Move_In_Date: '2025-01-01' },
    { ID: 'T3', Property_ID: 'P2', Unit_ID: 'U3', Active: 'TRUE', First_Name: 'Tom', Last_Name: 'Three', Phone: '+14105550103', Move_In_Date: '2025-01-01' },
    { ID: 'T4', Property_ID: 'P2', Unit_ID: 'U3', Active: 'TRUE', First_Name: 'Tess', Last_Name: 'Four', Phone: '+14105550104', Move_In_Date: '2025-01-01' },
  ]);
  tab('Work_Orders', WOH, []);
  tab('Vendors', ['ID', 'Name', 'Phone', 'SMS_Enabled'], []);
  tab('WO_Tenants', ['ID', 'WO_ID', 'Tenant_ID', 'Tenant_Name', 'Tenant_Phone', 'Added_By', 'Added_Date', 'Active'], []);
}
let mseq = 0;
const send = (k, over, mailbox) => call('POST', '/intake/delivery-email', INTAKE, Object.assign({ from: 'Home Depot <orders@order.homedepot.com>', message_id: 'MSG-' + (++mseq), received_at: RECV, mailbox: mailbox || 'info@bmoremanagement.com' }, typeof k === 'string' ? FX[k] : k, over || {}));
const snap = () => JSON.stringify([...store.tabs.entries()]);
const dels = () => rowsOf('Deliveries'), wos = () => rowsOf('Work_Orders'), mq = () => rowsOf('Message_Queue');
const noticeRows = () => mq().filter(r => r.Message_Type === 'delivery_tenant_notice');
const toAdmin = () => twilio.filter(x => x.to === ADMIN), toTenant = () => twilio.filter(x => x.to === TENANT_PHONE);

// ── A. token gate ──
{
  seed();
  const ok1 = await call('POST', '/intake/delivery-email', INTAKE, { from: 'a@evil.io', message_id: 'x' });
  t('A: INTAKE_TOKEN passes the gate on /intake/delivery-email (400 = reached the handler, not 401)', ok1.status === 400 && /allowed store domain/.test(ok1.json.error), ok1);
  const ok2 = await call('POST', '/intake/email', INTAKE, { from: 'a@evil.io', message_id: 'x', subject: 'Work order 1', body: '' });
  t('A: INTAKE_TOKEN still passes on /intake/email', ok2.status === 400 && /managebuilding/.test(ok2.json.error), ok2);
  for (const [m, p] of [['POST', '/delivery/add'], ['POST', '/delivery/update'], ['POST', '/delivery/relay'], ['GET', '/deliveries'], ['POST', '/intake/retry'], ['GET', '/intake-queue'], ['POST', '/workorder'], ['GET', '/config'], ['POST', '/cron/run'], ['POST', '/admin-notify'], ['GET', '/intake/delivery-email']]) {
    const r = await call(m, p, INTAKE, m === 'POST' ? {} : undefined);
    t(`A: INTAKE_TOKEN is refused on ${m} ${p}`, r.status === 401, r.status);
  }
  const bad = await call('POST', '/intake/delivery-email', 'wrong-token', { from: 'orders@homedepot.com', message_id: 'x' });
  t('A: a wrong token is 401', bad.status === 401, bad.status);
  const none = await call('POST', '/intake/delivery-email', '', { from: 'orders@homedepot.com', message_id: 'x' });
  t('A: no token is 401', none.status === 401, none.status);
  const noEnv = await call('POST', '/intake/delivery-email', INTAKE, { from: 'orders@homedepot.com', message_id: 'x' }, Object.assign({}, env, { INTAKE_TOKEN: undefined }));
  t('A: with env.INTAKE_TOKEN unset the gate is inert (401)', noEnv.status === 401, noEnv.status);
  const emptyEnv = await call('POST', '/intake/delivery-email', '', { from: 'orders@homedepot.com', message_id: 'x' }, Object.assign({}, env, { INTAKE_TOKEN: '' }));
  t('A: with env.INTAKE_TOKEN blank and an empty header it is still 401', emptyEnv.status === 401, emptyEnv.status);
  const admin = await call('POST', '/intake/delivery-email', SECRET, { from: 'a@evil.io', message_id: 'x' });
  t('A: the admin secret still works on the route (400 for the bad sender)', admin.status === 400, admin.status);
  t('A: nothing was written by any of that', dels().length === 0 && twilio.length === 0);
}

// ── B. unknown sender: 400 and nothing written ──
{
  seed();
  const before = snap();
  for (const from of ['promo@randomshop.com', '"orders@homedepot.com" <x@evil.io>', 'x@homedepot.com.evil.io', '']) {
    const r = await send('confirm', { from });
    t('B: sender "' + from + '" -> 400', r.status === 400 && r.json.success === false, r);
  }
  t('B: nothing written, nothing sent', snap() === before && twilio.length === 0);
  const noId = await call('POST', '/intake/delivery-email', INTAKE, { from: 'orders@homedepot.com', subject: 'x', body: 'y' });
  t('B: missing message_id -> 400', noId.status === 400);
  seed({ config: { Delivery_Sender_Domains: 'lowes.com' } });
  t('B: Config Delivery_Sender_Domains narrows the list (homedepot now refused)', (await send('confirm')).status === 400);
  const lw = await send('lowes', { from: "Lowe's <orders@lowes.com>" });
  t('B: ...and lowes.com is accepted', lw.status === 200 && lw.json.success === true, lw);
}

// ── D. promo: zero writes, zero SMS ──
{
  seed(); const before = snap();
  for (const k of ['promo', 'promoWithOrderWord']) {
    const r = await send(k);
    t('D: ' + k + ' -> success, not_delivery', r.status === 200 && r.json.success && r.json.kind === 'not_delivery' && !r.json.delivery_id && !r.json.parked, r);
  }
  t('D: zero writes to ANY tab (no Deliveries tab, no telemetry, no queue), zero texts', snap() === before && twilio.length === 0 && dels().length === 0);
}

// ── S1: new order, exact property (G exact), WO once (H), Brett text, tenant notice batched, calendar ──
let firstDelivery;
{
  seed();
  const r = await send('confirm');
  const j = r.json;
  t('S1: 200 success created', r.status === 200 && j.success && j.created && !j.updated && !j.duplicate && !j.parked && j.kind === 'order_confirmation', j);
  eq('S1: parsed fields echoed', [j.order_number, j.item_type, j.make_model, j.expected_date, j.delivery_address], ['H2345-678901', 'Refrigerator', 'Whirlpool WRS325SDHZ', '2026-10-16', '5425 Belle Vista Ave, Baltimore, MD 21206']);
  eq('S1: exact property matched, unit and the single tenant resolved', [j.property_matched, j.property_id, j.unit_id, j.tenant_id], [true, 'P1', 'U1', 'T1']);
  const d = dels(); eq('S1: exactly one Deliveries row', d.length, 1); firstDelivery = d[0];
  eq('S1: row core fields', [d[0].Order_Number, d[0].Store, d[0].Status, d[0].Source, d[0].Property_ID, d[0].Unit_ID, d[0].Tenant_ID, d[0].Expected_Date, d[0].Active], ['H2345-678901', 'Home Depot', 'Ordered', 'email-watcher', 'P1', 'U1', 'T1', '2026-10-16', 'TRUE']);
  eq('S1: tenant preferred on site, Brett is the backup with his admin phone', [d[0].Onsite_Contact, d[0].Backup_Contact, d[0].Backup_Phone], ['tenant', 'Brett', ADMIN]);
  t('S1: notes say the driver calls Brett and who receives', /Driver calls Brett/.test(d[0].Delivery_Notes) && /Brett receives/.test(d[0].Delivery_Notes), d[0].Delivery_Notes);
  t('S1: Message_ID + Seen_Message_IDs recorded', d[0].Message_ID === 'MSG-' + mseq && d[0].Seen_Message_IDs === d[0].Message_ID);
  const w = wos(); eq('H: exactly one WO', w.length, 1);
  t('H: WO is on the property/unit/tenant, trade Appliance, Source email-watcher', w[0].Property_ID === 'P1' && w[0].Unit_ID === 'U1' && w[0].Tenant_ID === 'T1' && w[0].Trade === 'Appliance' && w[0].Source === 'email-watcher' && w[0].Intake_Message_ID === d[0].Message_ID, w[0]);
  t('H: WO description says Ridge Co receives, crew hauls away the old unit, Brett installs, tenant does not', /Ridge Co receives the delivery/.test(w[0].Description) && /haul away the old unit/.test(w[0].Description) && /Brett installs \(tenant does not install\)/.test(w[0].Description) && /Brett opens the door/.test(w[0].Description), w[0].Description);
  t('H: no tenant "received your request" notice was queued by the WO (Tenant_Notify_Created FALSE)', w[0].Tenant_Notify_Created === 'FALSE' && rowsOf('Notification_Queue').length === 0);
  eq('S1: delivery links the WO', [d[0].Linked_WO_IDs, j.wo_id, j.wo_created], [w[0].ID, w[0].ID, true]);
  eq('S1: Brett got ONE text, to his admin phone', toAdmin().length, 1);
  const tx = toAdmin()[0].body;
  t('S1: text has order #, item, date, address, WO; plain characters', /H2345-678901/.test(tx) && /Refrigerator/.test(tx) && /Fri 10\/16/.test(tx) && /5425 Belle Vista/.test(tx) && new RegExp(w[0].ID).test(tx) && /^[\x20-\x7e]+$/.test(tx), tx);
  eq('S1: brett_sms_sent true + status', [j.brett_sms_sent, j.sms_status], [true, 'sent']);
  // tenant notice 'auto' (default), Oct 14 11:00 ET, delivery Oct 16 -> batched to 6pm ET today = 22:00Z
  eq('S1: tenant notice is QUEUED (default auto), not sent now', j.tenant_sms, 'queued');
  eq('S1: nothing went to the tenant yet', toTenant().length, 0);
  const n = noticeRows(); eq('S1: one held Message_Queue row', n.length, 1);
  eq('S1: held until today 6pm ET (22:00Z), still pending', [n[0].Send_After, n[0].Status], ['2026-10-14T22:00:00.000Z', 'pending']);
  t('S1: request text: Brett\'s terse format, short link, STOP line (first text), plain characters', /^New refrigerator ordered\. Delivery 10\/16\/26\. Please let us know if you can be there: https:\/\/maintenance-hub\.brett-2f8\.workers\.dev\/r\/1\.[A-Za-z0-9_-]{8} Reply STOP to opt out/.test(n[0].Message_Body) && /^[\x20-\x7e\n]+$/.test(n[0].Message_Body) && !/Belle Vista|Phoenix|hauled|rescheduled/.test(n[0].Message_Body), n[0].Message_Body);
  eq('S1: queue row is the tenant\'s, tied to the WO and property', [n[0].Recipient_Type, n[0].Recipient_Phone, n[0].WO_ID, n[0].Property_ID], ['tenant', TENANT_PHONE, w[0].ID, 'P1']);
  eq('S1: calendar create, all-day Oct 16, stable key', [j.calendar.action, j.calendar.all_day, j.calendar.start_iso, j.calendar.end_iso, j.calendar.key], ['create', true, '2026-10-16', '2026-10-17', 'delivery-h2345-678901']);
  t('S1: telemetry written and reported', j.telemetry_ok === true && rowsOf('Ops_Telemetry').some(x => x.Job_Type === 'delivery_email_intake' && x.Success === 'TRUE'));
  t('S1: no needs_attention', j.needs_attention === false && j.warnings.length === 0, j);
  // F. duplicate: same Message-ID again, from the OTHER mailbox
  const s0 = snap(), nTw = twilio.length;
  const dup = await call('POST', '/intake/delivery-email', INTAKE, { from: 'Home Depot <orders@order.homedepot.com>', subject: FX.confirm.subject, body: FX.confirm.body, message_id: d[0].Message_ID, received_at: RECV, mailbox: 'brett@bmoremanagement.com' });
  t('F: same Message-ID from the second mailbox -> duplicate:true, same delivery', dup.status === 200 && dup.json.duplicate === true && dup.json.delivery_id === d[0].ID && !dup.json.created && !dup.json.updated, dup.json);
  t('F: no new row, no new WO, no text, no write at all', snap() === s0 && twilio.length === nTw);
}

// ── F/L: lifecycle on the same order: updates not inserts, status never backward, alerts only on real news ──
{
  const id = firstDelivery.ID;
  const nWO = () => wos().length;
  let r = await send('window');
  let d = dels();
  t('F: window email UPDATES the same row (no second row)', d.length === 1 && r.json.updated === true && !r.json.created && r.json.delivery_id === id, r.json);
  eq('F: status Window-Set, window 9a-1p', [d[0].Status, d[0].Expected_Window, d[0].Expected_Date], ['Window-Set', '9a-1p', '2026-10-16']);
  eq('H: still exactly one WO', nWO(), 1);
  eq('S: Brett texted about the window (2 texts total now)', toAdmin().length, 2);
  t('S: window text carries the window', /9a-1p/.test(toAdmin()[1].body), toAdmin()[1].body);
  eq('L: calendar update with the timed window', [r.json.calendar.action, r.json.calendar.all_day, r.json.calendar.start_iso, r.json.calendar.end_iso], ['update', false, '2026-10-16T09:00:00-04:00', '2026-10-16T13:00:00-04:00']);
  const n = noticeRows();
  t('K: the newer tenant notice REPLACED the waiting one (one pending, older skipped)', n.filter(x => x.Status === 'pending').length === 1 && n.filter(x => x.Status === 'skipped').length === 1 && /9am-1pm/.test(n.find(x => x.Status === 'pending').Message_Body), n.map(x => x.Status));
  eq('K: the tenant was still not texted yet', toTenant().length, 0);
  // an older kind arriving later does not move status back and says nothing
  const t0 = twilio.length;
  r = await send('scheduled');
  d = dels();
  t('F: a later "scheduled" email never moves Window-Set back', d[0].Status === 'Window-Set' && r.json.updated === false && r.json.reason === 'no_change', r.json);
  t('F: ...and sends Brett nothing (no routine duplicate chatter)', twilio.length === t0 && r.json.brett_sms_sent === null);
  t('F: ...and no calendar change', r.json.calendar.action === 'none');
  // same news with a NEW message id (the store re-sends): still nothing
  r = await send('window');
  t('F: the same window email re-sent (new Message-ID) -> no change, no text', twilio.length === t0 && r.json.reason === 'no_change' && dels()[0].Seen_Message_IDs.split(',').length === 4, r.json);
  // en route
  r = await send('enroute');
  d = dels(); eq('S: en route -> En-Route', d[0].Status, 'En-Route');
  t('S: en-route text goes out', toAdmin().length === 3 && /on its way/i.test(toAdmin()[2].body), toAdmin()[2] && toAdmin()[2].body);
  r = await send('approaching');
  eq('S: approaching 3 stops', [dels()[0].Status, dels()[0].Stops_Away], ['Approaching', '3']);
  t('S: text says 3 stops away', /3 stops away/.test(toAdmin()[3].body), toAdmin()[3].body);
  const t1 = twilio.length; r = await send('approaching');
  t('S: the same "3 stops away" again -> no second text', twilio.length === t1 && r.json.reason === 'no_change');
  r = await send('approaching1');
  t('S: "1 stop away" is news -> texted', twilio.length === t1 + 1 && /1 stop away/.test(toAdmin()[4].body) && dels()[0].Stops_Away === '1', toAdmin()[4] && toAdmin()[4].body);
  r = await send('enroute');
  eq('F: an en-route email after Approaching does not move status back', dels()[0].Status, 'Approaching');
  // delivered
  r = await send('delivered');
  eq('S: delivered', dels()[0].Status, 'Delivered');
  t('S: delivered text', /Delivered/.test(toAdmin()[toAdmin().length - 1].body) && r.json.brett_sms_sent === true);
  eq('L: delivered keeps the event, retitled', [r.json.calendar.action, /^Delivered:/.test(r.json.calendar.title)], ['update', true]);
  {   // queue #264: the real intake hook seeds the appliance registry once, on the Delivered transition only
    const ar = rowsOf('Asset_Registry');
    t('R (#264): the Delivered email seeded exactly ONE registry row, linked by Source to this delivery', ar.length === 1 && ar[0].Source === 'delivery:' + id && ar[0].Confirmed_By === '', ar);
    t('R (#264): the delivery notes say "Registry: seeded <id>" and the intake answer carries no registry warning', new RegExp('Registry: seeded ' + (ar[0] && ar[0].ID)).test(dels()[0].Delivery_Notes) && !(r.json.warnings || []).some(w => /registry/i.test(w)), { notes: dels()[0].Delivery_Notes, warnings: r.json.warnings });
  }
  const t2 = twilio.length;
  r = await send('reschedule');
  t('F: a reschedule on a DELIVERED order is flagged to Brett and NOT applied', dels()[0].Status === 'Delivered' && dels()[0].Expected_Date === '2026-10-16' && twilio.length === t2 + 1 && /Delivery problem/.test(toAdmin()[toAdmin().length - 1].body) && /already Delivered/.test(r.json.detail), [r.json, toAdmin().slice(-1)]);
  r = await send('enroute');
  t('F: Delivered never goes back to En-Route', dels()[0].Status === 'Delivered');
  eq('R (#264): later emails on the delivered order never add a second registry row', rowsOf('Asset_Registry').length, 1);
  eq('H: STILL exactly one WO and one delivery after the whole lifecycle', [nWO(), dels().length], [1, 1]);
}

// ── reschedule => Scheduled (allowed backward) + window per email; cancel ──
{
  seed();
  await send('window');   // new order straight from a window email (we never saw the confirmation)
  let d = dels(); eq('R: first email being a window email still creates the order', [d.length, d[0].Status], [1, 'Window-Set']);
  const r = await send('reschedule');
  d = dels();
  eq('R: reschedule -> Scheduled, new date and the NEW window', [d[0].Status, d[0].Expected_Date, d[0].Expected_Window, r.json.updated], ['Scheduled', '2026-10-19', '11a-3p', true]);
  t('R: Brett texted the change', /Delivery changed/.test(toAdmin().slice(-1)[0].body) && /Mon 10\/19/.test(toAdmin().slice(-1)[0].body), toAdmin().slice(-1));
  t('R: notes keep the history', /was 2026-10-16/.test(d[0].Delivery_Notes), d[0].Delivery_Notes);
  const c = await send('cancel');
  d = dels();
  eq('C: cancel -> Cancelled, Active stays TRUE', [d[0].Status, d[0].Active], ['Cancelled', 'TRUE']);
  eq('C: calendar action cancel', c.json.calendar.action, 'cancel');
  t('C: Brett told', /CANCELLED/.test(toAdmin().slice(-1)[0].body));
  const n0 = twilio.length;
  const x = await send('scheduled');
  t('C: a "scheduled" email after cancel is flagged, status stays Cancelled', dels()[0].Status === 'Cancelled' && /Cancelled/.test(x.json.detail) && twilio.length === n0 + 1, x.json);
  // a fresh cancel for an order we never saw: row exists as Cancelled, NO work order
  seed(); const nc = await send('cancel', { body: FX.cancel.body + ' ' + 'Deliver to: 5425 Belle Vista Ave, Baltimore, MD 21206' });
  t('C: a cancel for an unseen order records it Cancelled and creates no WO', nc.json.success && dels()[0].Status === 'Cancelled' && wos().length === 0, nc.json);
}

// ── G. address branches ──
{
  seed();
  // unit "Apt 2" on a multi-unit property: unit + that unit's single tenant
  let r = await send('w', { body: FX.w.body.replace('Apt 3R', 'Apt 2') });
  eq('G unit: multi-unit property + Apt 2', [r.json.property_id, r.json.unit_id, r.json.tenant_id, r.json.property_matched, r.json.wo_created], ['P2', 'U2', 'T2', true, true]);
  eq('G unit: row + WO on that unit/tenant', [dels()[0].Unit_ID, dels()[0].Tenant_ID, wos()[0].Unit_ID, wos()[0].Tenant_ID], ['U2', 'T2', 'U2', 'T2']);
  // Apt 3R has TWO active tenants: unit resolved, tenant left blank (never guessed), Brett on site
  r = await send('w', { subject: 'Order confirmation', body: FX.w.body.replace('W123456789', 'W222222222') });
  const d3 = dels().find(x => x.Order_Number === 'W222222222');
  eq('G unit: two tenants in the unit -> unit set, Tenant_ID blank, Brett meets the delivery', [d3.Unit_ID, d3.Tenant_ID, d3.Onsite_Contact, d3.Onsite_Contact_Phone, r.json.tenant_sms], ['U3', '', 'me', ADMIN, 'skipped']);
  // multi-unit, no unit in the address -> property set, unit unknown flagged, WO still created at property level
  r = await send('w', { body: 'Order W333333333. Frigidaire Range FFEH3054USS. Deliver to: 928 N Calvert St, Baltimore, MD 21202. Delivery date: Oct 22' });
  const d4 = dels().find(x => x.Order_Number === 'W333333333');
  t('G unit: multi-unit address with no unit -> property matched, unit blank, flagged', d4.Property_ID === 'P2' && d4.Unit_ID === '' && /UNIT UNKNOWN/.test(d4.Delivery_Notes) && /UNIT UNKNOWN/.test(toAdmin().slice(-1)[0].body), [d4.Delivery_Notes, toAdmin().slice(-1)]);
  // ambiguous: two active properties at 10 Dup Ave
  const w0 = wos().length;
  r = await send('lowes');
  const da = dels().find(x => x.Order_Number === '123456789');
  t('G ambiguous: 2 properties -> row created, Property blank, NEEDS PROPERTY in notes, status Ordered/Window-Set', da && da.Property_ID === '' && /NEEDS PROPERTY/.test(da.Delivery_Notes) && /more than one property/.test(da.Delivery_Notes), da);
  t('G ambiguous: no WO created, property_matched false', wos().length === w0 && r.json.property_matched === false && r.json.wo_id === '' && r.json.wo_created === false);
  t('G ambiguous: Brett alerted with NEEDS PROPERTY', /NEEDS PROPERTY/.test(toAdmin().slice(-1)[0].body) && r.json.brett_sms_sent === true, toAdmin().slice(-1));
  eq('G ambiguous: no tenant text', r.json.tenant_sms, 'skipped');
  // no match
  r = await send('w', { body: 'Order W444444444. Samsung Refrigerator RF27T5201SR. Deliver to: 77 Nowhere Rd, Baltimore, MD 21201. Delivery date: Oct 22' });
  const dn = dels().find(x => x.Order_Number === 'W444444444');
  t('G no match: row created blank-property with the address as received', dn && dn.Property_ID === '' && /NEEDS PROPERTY: address as received "77 Nowhere Rd, Baltimore, MD 21201"/.test(dn.Delivery_Notes), dn && dn.Delivery_Notes);
  t('G no match: no WO, alert says NEEDS PROPERTY + the address', wos().length === w0 && /NEEDS PROPERTY/.test(toAdmin().slice(-1)[0].body) && /77 Nowhere Rd/.test(toAdmin().slice(-1)[0].body));
  // no address in the email at all
  r = await send('w', { body: 'Order W555555555. Samsung Refrigerator RF27T5201SR. Delivery date: Oct 22' });
  const dz = dels().find(x => x.Order_Number === 'W555555555');
  t('G no address: row created, flagged missing address + NEEDS PROPERTY', dz && dz.Property_ID === '' && /delivery_address/.test(dz.Delivery_Notes) && /NEEDS PROPERTY/.test(dz.Delivery_Notes), dz && dz.Delivery_Notes);
  // the address arrives later (a scheduled email carries it): the property is attached and the WO is created then, once
  r = await send('scheduled', { subject: 'Your delivery has been scheduled', body: 'Delivery date: Oct 22. Order W555555555. Deliver to: 5425 Belle Vista Ave, Baltimore, MD 21206' });
  const dz2 = dels().find(x => x.Order_Number === 'W555555555');
  t('G late address: property attached, WO created once on update', dz2.Property_ID === 'P1' && dz2.Linked_WO_IDs && r.json.wo_created === true && wos().filter(w => w.Property_ID === 'P1').length === 1, dz2);
  const r2 = await send('scheduled', { subject: 'Your delivery has been scheduled', body: 'Delivery date: Oct 23. Order W555555555. Deliver to: 5425 Belle Vista Ave, Baltimore, MD 21206' });
  t('G late address: a further update does not create a second WO', wos().filter(w => w.Property_ID === 'P1').length === 1 && r2.json.wo_created === false);
  // address in a later email names ANOTHER property: not changed, flagged
  const r3 = await send('scheduled', { subject: 'Your delivery has been scheduled', body: 'Delivery date: Oct 23. Order W555555555. Deliver to: 928 N Calvert St Apt 2, Baltimore, MD 21202' });
  t('G wrong-property guard: a different address in a later email does not re-link the delivery, Brett is warned', dels().find(x => x.Order_Number === 'W555555555').Property_ID === 'P1' && /CHECK/.test(r3.json.detail) && /Delivery problem/.test(toAdmin().slice(-1)[0].body), r3.json);
}

// ── E. unknown store email => parked, never an error, never dropped ──
{
  seed();
  const r = await send('unknown');
  t('E: success:true parked:true (not an error)', r.status === 200 && r.json.success === true && r.json.parked === true && r.json.kind === 'unknown', r.json);
  const d = dels();
  eq('E: a Needs Review row exists with the excerpt in the notes', [d.length, d[0].Status, d[0].Source, d[0].Order_Number], [1, 'Needs Review', 'email-watcher', 'H3456-789012']);
  t('E: notes carry subject + excerpt', /NEEDS REVIEW/.test(d[0].Delivery_Notes) && /Please contact us regarding your order/.test(d[0].Delivery_Notes), d[0].Delivery_Notes);
  eq('E: Brett alerted', [toAdmin().length, /NEEDS REVIEW/.test(toAdmin()[0].body), r.json.brett_sms_sent], [1, true, true]);
  eq('E: no WO, no tenant text, no calendar', [wos().length, toTenant().length, r.json.calendar.action], [0, 0, 'none']);
  const again = await call('POST', '/intake/delivery-email', INTAKE, { from: 'orders@homedepot.com', subject: FX.unknown.subject, body: FX.unknown.body, message_id: d[0].Message_ID, received_at: RECV });
  t('E: the same unknown email again is a duplicate, no second row or text', again.json.duplicate === true && dels().length === 1 && toAdmin().length === 1);
  // unknown for an order we already track: noted on that row, status untouched, Brett told
  seed(); await send('confirm'); const n0 = twilio.length;
  const u = await send({ subject: 'Important: your order H2345-678901', body: 'Please call us about your order and delivery.' });
  t('E: unknown email for a KNOWN order is appended to that row (no second row), status kept, Brett told', u.json.parked && dels().length === 1 && dels()[0].Status === 'Ordered' && /UNRECOGNISED EMAIL/.test(dels()[0].Delivery_Notes) && twilio.filter(x => x.to === ADMIN).length === 2 && twilio.length === n0 + 1, u.json);
  // a clear kind but nothing ties it to an order
  seed();
  const nn = await send({ subject: 'Your delivery is on its way', body: 'Your driver is on the way.\nWhirlpool refrigerator WRS325SDHZ' });   // Dec 20 2026: input gained an appliance line (appliance-only rule)
  t('E: a clear email with no order number and no open delivery to match is PARKED, not dropped', nn.json.parked === true && dels()[0].Status === 'Needs Review' && toAdmin().length === 1, nn.json);
  // no order number, but exactly one open delivery at that address: applied to it
  seed(); await send('confirm');
  const na = await send({ subject: 'Your delivery is on its way', body: 'Your driver is on the way to 5425 Belle Vista Ave, Baltimore, MD 21206.' });
  t('E: no order number but ONE open delivery at that address -> applied to it', na.json.updated === true && !na.json.parked && dels().length === 1 && dels()[0].Status === 'En-Route', na.json);
}

// ── I. dry run ──
{
  seed(); const before = snap();
  const r = await send('confirm', { dry_run: true });
  t('I: dry_run reports what it would do', r.json.success && r.json.dry_run === true && r.json.kind === 'order_confirmation' && r.json.created === true && r.json.property_id === 'P1' && r.json.tenant_id === 'T1' && r.json.reason === 'would_create', r.json);
  t('I: dry_run writes NOTHING (no tab, no row, no WO, no telemetry) and sends NOTHING', snap() === before && twilio.length === 0 && dels().length === 0);
  t('I: dry_run still returns the calendar it would create', r.json.calendar.action === 'create');
  const u = await send('unknown', { dry_run: true });
  t('I: dry_run on an unknown email: parked flagged, still nothing written', u.json.parked === true && snap() === before && twilio.length === 0);
  await send('confirm'); const b2 = snap(), tw = twilio.length;
  const w = await send('window', { dry_run: true });
  t('I: dry_run on an existing order: would_update, nothing written, nothing sent', w.json.updated === true && w.json.reason === 'would_update' && snap() === b2 && twilio.length === tw, w.json);
  const dupDry = await send('confirm', { message_id: dels()[0].Message_ID, dry_run: true });
  t('I: dry_run duplicate still just says duplicate', dupDry.json.duplicate === true && snap() === b2);
}

// ── J. Brett's text fails: success stays, row exists, flagged ──
{
  seed(); twilioMode = 'fail';
  const r = await send('confirm');
  t('J: SMS failure still 200 success with the delivery + WO written', r.status === 200 && r.json.success === true && r.json.created === true && dels().length === 1 && wos().length === 1, r.json);
  t('J: brett_sms_sent:false, status says why, needs_attention + warning', r.json.brett_sms_sent === false && /FAILED/.test(r.json.sms_status) && r.json.needs_attention === true && r.json.warnings.some(w => /Brett text not sent/.test(w)), r.json);
  t('J: telemetry row is a FAILURE (reaches Needs Attention)', rowsOf('Ops_Telemetry').some(x => x.Job_Type === 'delivery_email_intake' && x.Success === 'FALSE'), rowsOf('Ops_Telemetry').slice(-2));
  t('J: the row remembers the alert failed', /FAILED/.test(dels()[0].Brett_SMS_Status));
  seed({ config: { TWILIO_ENABLED: 'FALSE' } });
  const b = await send('confirm');
  t('J: the global text switch OFF is reported too (BLOCKED), record still written', b.json.brett_sms_sent === false && /BLOCKED/.test(b.json.sms_status) && dels().length === 1);
  seed({ config: { admin_phone: '' } });
  const np = await send('confirm');
  t('J: admin_phone missing is a loud warning, record still written', np.json.success && np.json.brett_sms_sent === false && np.json.warnings.some(w => /admin_phone/.test(w)) && dels().length === 1, np.json);
}

// ── K. tenant notice switch ──
{
  const run = async (cfg, t1, k, over) => { seed({ config: cfg, t1 }); return await send(k || 'confirm', over); };
  let r = await run({ Delivery_Tenant_Notice: 'off' });
  t('K: off -> nothing queued, nothing sent to the tenant', r.json.tenant_sms === 'off' && noticeRows().length === 0 && toTenant().length === 0, r.json);
  r = await run({ Delivery_Tenant_Notice: 'draft' });
  t('K: draft -> text saved on the delivery, nothing queued, nothing sent', r.json.tenant_sms === 'draft' && noticeRows().length === 0 && toTenant().length === 0 && /^New refrigerator ordered\. Delivery 10\/16\/26\./.test(dels()[0].Tenant_Notice_Draft), r.json);
  r = await run({});
  t('K: default (blank) is AUTO', r.json.tenant_sms === 'queued' && noticeRows().length === 1);
  r = await run({ Delivery_Tenant_Notice: 'AUTO ' });
  t('K: value is case/space tolerant', r.json.tenant_sms === 'queued');
  r = await run({ Delivery_Tenant_Notice: 'sometimes' });
  t('K: an unknown value fails SAFE (no text) and says so', r.json.tenant_sms === 'off' && noticeRows().length === 0 && r.json.warnings.some(w => /unknown value/.test(w)) && r.json.needs_attention === true, r.json);
  // consent
  r = await run({}, { SMS_Enabled: 'FALSE' });
  t('K: tenant SMS switched off (no consent yet) -> skipped, nothing reaches the tenant', r.json.tenant_sms === 'skipped' && toTenant().length === 0 && noticeRows().every(x => x.Status === 'pending' && !x.Send_After) && /Tenant OFF/.test(r.json.tenant_sms_detail), [r.json, noticeRows()]);
  r = await run({}, { SMS_OptOut: 'TRUE' });
  t('K: tenant opted out (STOP) -> skipped', r.json.tenant_sms === 'skipped' && toTenant().length === 0 && /opted out/.test(r.json.tenant_sms_detail), r.json);
  r = await run({ TWILIO_ENABLED: 'FALSE' });
  t('K: global text switch off -> skipped for the tenant', r.json.tenant_sms === 'skipped' && toTenant().length === 0 && /Global OFF/.test(r.json.tenant_sms_detail), r.json);
  r = await run({}, { Move_Out_Date: '2026-09-30' });
  t('K: a tenant who has moved out is never texted (and is not attached to the delivery)', r.json.tenant_sms === 'skipped' && r.json.tenant_id === '' && toTenant().length === 0 && dels()[0].Onsite_Contact === 'me', r.json);
  r = await run({}, { Phone: '' });
  t('K: tenant without a phone -> skipped', r.json.tenant_sms === 'skipped' && /no phone/.test(r.json.tenant_sms_detail) && noticeRows().length === 0, r.json);
  // same-day delivery (date == today ET = 2026-10-14) is urgent: sent NOW through the gate
  r = await run({}, undefined, 'confirm', { body: FX.confirm.body.replace('Estimated Delivery: Fri, Oct 16', 'Estimated Delivery: Wed, Oct 14') });
  t('K: delivery TODAY -> sent immediately (no hold)', r.json.tenant_sms === 'sent' && toTenant().length === 1 && /^New refrigerator ordered\. Delivery 10\/14\/26\./.test(toTenant()[0].body) && noticeRows().length === 1 && noticeRows()[0].Status === 'sent', [r.json, toTenant()]);
  r = await run({ Delivery_Tenant_Notice: 'auto' }, { SMS_Enabled: 'FALSE' }, 'confirm', { body: FX.confirm.body.replace('Estimated Delivery: Fri, Oct 16', 'Estimated Delivery: Wed, Oct 14') });
  t('K: delivery TODAY but no consent -> still not sent', r.json.tenant_sms === 'skipped' && toTenant().length === 0);
  // first-touch STOP line only for a tenant never texted before
  seed(); const mqHead = (store.tabs.get('Message_Queue') || [[]])[0]; tab('Message_Queue', mqHead.length ? mqHead : ['ID', 'WO_ID', 'Message_Type', 'Recipient_Type', 'Recipient_Name', 'Recipient_Phone', 'Property_ID', 'Property_Address', 'Message_Body', 'Status', 'Delivered_To', 'Gate_Snapshot', 'Created_Date', 'Sent_Date', 'Twilio_Message_SID', 'Active', 'Send_After', 'Original_Body', 'Translated_To', 'Skip_If_Seen'], [{ ID: '1', Message_Type: 'tenant_welcome', Recipient_Type: 'tenant', Recipient_Phone: TENANT_PHONE, Status: 'sent', Active: 'TRUE' }]);
  r = await send('confirm');
  t('K: a tenant who already got a text does not get the STOP line again', r.json.tenant_sms === 'queued' && !/Reply STOP/.test(noticeRows()[0].Message_Body), noticeRows()[0] && noticeRows()[0].Message_Body);
  // re-send only when date/window change
  seed(); await send('confirm'); await send('scheduled');
  t('K: same date again (scheduled email, same Oct 16) -> NO second notice', noticeRows().length === 1 && noticeRows().every(x => x.Status === 'pending'), noticeRows().map(x => x.Status));
  await send('reschedule');
  t('K: date change -> new notice replaces the waiting one (still ONE pending)', noticeRows().filter(x => x.Status === 'pending').length === 1 && noticeRows().filter(x => x.Status === 'skipped').length === 1 && /10\/19\/26/.test(noticeRows().find(x => x.Status === 'pending').Message_Body));
  await send('enroute'); await send('delivered');
  t('K: en route / delivered never text the tenant', noticeRows().length === 2);
  // draft mode leaves a draft per change, still no send
  // the release sweep: the held row is sent at 6pm by the existing sweep (re-checks the gate)
  seed(); await send('confirm');
  const rel = await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));   // 6:05pm ET
  t('K: (existing release sweep) a due held notice is released to the tenant at 6pm ET', toTenant().length === 1 && noticeRows()[0].Status === 'sent' && rel.checked === 1, [rel, toTenant(), noticeRows().map(x => x.Status)]);
  seed(); await send('confirm');
  const early = await withClock('2026-10-14T21:30:00Z', () => QH.processQuietHoursQueue(env));   // 5:30pm ET: not due yet
  t('K: the sweep before 6pm leaves it held', early.checked === 0 && toTenant().length === 0 && noticeRows()[0].Status === 'pending');
  // released late (after 7pm) is pushed to 9am next day, not sent at night
  seed(); await send('confirm');
  await withClock('2026-10-14T23:40:00Z', () => QH.processQuietHoursQueue(env));   // 7:40pm ET
  t('K: a notice found due after 7pm ET is moved to 9am next day, not sent', toTenant().length === 0 && noticeRows()[0].Status === 'pending' && String(noticeRows()[0].Send_After).startsWith('2026-10-15T13:00:00') && new Date(noticeRows()[0].Send_After).getTime() - Date.parse('2026-10-15T13:00:00Z') < 1000, [noticeRows()[0].Status, noticeRows()[0].Send_After, noticeRows()[0].Gate_Snapshot, toTenant().length]);
  await withClock('2026-10-15T13:05:00Z', () => QH.processQuietHoursQueue(env));   // 9:05am next day
  t('K: ...and goes out at 9am the next day', toTenant().length === 1 && noticeRows()[0].Status === 'sent', noticeRows()[0]);
}

// ── stale (out-of-order) email ──
{
  seed(); await send('window', { received_at: '2026-10-14T16:00:00Z' });
  const t0 = twilio.length;
  const r = await send('scheduled', { received_at: '2026-10-14T12:00:00Z', body: FX.scheduled.body.replace('October 16', 'October 21') });
  t('stale: an email OLDER than the last applied one changes nothing and texts nothing', r.json.reason === 'stale_email' && dels()[0].Expected_Date === '2026-10-16' && dels()[0].Status === 'Window-Set' && twilio.length === t0 && r.json.calendar.action === 'none', r.json);
}

// ── concurrency: two mailboxes, same instant ──
{
  seed(); store.latency = () => Math.floor(Math.random() * 6);
  const mid = 'RACE-1';
  const [a, b] = await Promise.all([send('confirm', { message_id: mid }, 'info@bmoremanagement.com'), send('confirm', { message_id: mid }, 'brett@bmoremanagement.com')]);
  const active = dels().filter(d => d.Active !== 'FALSE');
  t('race: same email in both mailboxes at once -> exactly ONE active delivery', active.length === 1, dels());
  t('race: both calls succeeded; at most one WO; Brett texted once', a.json.success && b.json.success && wos().length <= 1 && toAdmin().length === 1, [a.json.success, b.json.success, a.json.duplicate, b.json.duplicate, a.json.wo_created, b.json.wo_created, 'wos', wos().map(w => [w.ID, w.Property_ID]), 'admin', toAdmin().map(x => x.body.slice(0, 50)), 'dels', dels().map(d => [d.ID, d.Active, d.Linked_WO_IDs])]);
  seed(); store.latency = () => Math.floor(Math.random() * 6);
  const [c, d2] = await Promise.all([send('confirm'), send('scheduled')]);   // different emails, same order, same moment
  t('race: two different emails for one NEW order at once -> one active row', dels().filter(d => d.Active !== 'FALSE').length === 1, dels().map(x => [x.ID, x.Active, x.Order_Number]));
}

// ── failure paths are loud ──
{
  seed();
  store.failWhen = (m, p) => m === 'POST' && /Work_Orders:append/.test(p);
  const r = await send('confirm');
  t('loud: WO creation failing -> HTTP 500 success:false (the script retries + emails), delivery row kept, Brett texted', r.status === 500 && r.json.success === false && /work order failed/.test(r.json.error) && dels().length === 1 && toAdmin().length >= 1, r);
  store.failWhen = null;
  // a copy arriving while the first attempt may still be creating the WO (two mailboxes, same instant) must leave it alone...
  const tooSoon = await send('confirm', { message_id: dels()[0].Message_ID });
  t('loud: a copy of the email seconds after the row was made does NOT create a second WO (the first attempt may still be at it)', tooSoon.json.duplicate === true && tooSoon.json.wo_created === false && wos().length === 0, tooSoon.json);
  // ...but a retry a minute or more later (the Apps Script retry) heals it
  { const tb = store.tabs.get('Deliveries'), ci = tb[0].indexOf('Created_Date'); tb[1][ci] = new Date(new Date().getTime() - 5 * 60000).toISOString(); skew += 70000; }
  const retry = await send('confirm', { message_id: dels()[0].Message_ID });
  t('loud: the retry of the same email heals it: WO created, no second delivery', retry.status === 200 && retry.json.duplicate === true && retry.json.wo_created === true && wos().length === 1 && dels().length === 1 && dels()[0].Linked_WO_IDs === wos()[0].ID, retry.json);
  seed(); store.failWhen = (m, p) => /Deliveries/.test(p) && m === 'POST' && /append/.test(p);
  const f = await send('confirm');
  t('loud: a Deliveries write failure -> 500 success:false, an Error row + one alert for the message', f.status === 500 && f.json.success === false && rowsOf('Intake_Queue').some(q => q.Status === 'Error' && q.Source === 'Delivery email'), [f.status, f.json]);
  const alerts = toAdmin().length; await send('confirm', { message_id: f.json && 'x' }).catch(() => {});
  store.failWhen = null;
  seed(); store.failWhen = (m, p) => /Config/.test(p);
  const cf = await send('confirm');
  t('loud: an unreadable Config is a 500, not silently the default list', cf.status === 500 && cf.json.success === false && /Config/.test(cf.json.error) && twilio.length === 0, cf);
}

// ═════════════ ADDENDUM 1 (Oct 23 2026): tenant request + RSVP link, cross-mailbox dedupe ═════════════
const pub = async (method, path, body, ip, e) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, ip ? { 'CF-Connecting-IP': ip } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), e || env, { waitUntil() {} });
  let j = null; try { j = JSON.parse(await res.clone().text()); } catch (_) {}
  return { status: res.status, json: j };
};
// The SMS carries a short link (<host>/r/<code>); the page token is what that link redirects to. Resolve it through the real route.
const SHORT_RE = /\/r\/([A-Za-z0-9_.-]+)/;
const shortGet = async (code, ip) => worker.fetch(new Request(BASE + '/r/' + code, { method: 'GET', redirect: 'manual', headers: ip ? { 'CF-Connecting-IP': ip } : {} }), env, { waitUntil() {}, passThroughOnException() {} });
const tokOfBody = async (body) => { const m = SHORT_RE.exec(String(body || '')); if (!m) return undefined; const r = await shortGet(m[1], '10.9.' + (++shortIp % 200) + '.1'); const loc = r.headers.get('Location') || ''; const mm = /[?&]t=([^&]+)/.exec(loc); return mm ? decodeURIComponent(mm[1]) : undefined; };
let shortIp = 0;
const NODATE = { body: FX.confirm.body.replace('Estimated Delivery: Fri, Oct 16\n', '') };

// ── P. tenant request: no date -> nothing; date later -> one request; reschedule -> short "changed"; cancel -> courteous; once per event ──
{
  seed();
  let r = await send('confirm', NODATE);
  t('P: order email with NO date: no tenant text and nothing queued', r.json.expected_date === '' && r.json.tenant_sms === 'skipped' && /no delivery date yet/.test(r.json.tenant_sms_detail) && noticeRows().length === 0 && toTenant().length === 0, r.json);
  t('P: ...and Brett is told the tenant was not texted yet because there is no date', /tenant NOT texted yet: no delivery date/.test(toAdmin()[0].body), toAdmin()[0] && toAdmin()[0].body);
  r = await send('scheduled');
  t('P: a later email sets the date -> ONE request queued (6pm hold), nothing sent yet', r.json.tenant_sms === 'queued' && noticeRows().length === 1 && noticeRows()[0].Send_After === '2026-10-14T22:00:00.000Z' && toTenant().length === 0, [r.json.tenant_sms, noticeRows()]);
  t('P: request text has the link, the ask, the no-worries line, 9am-1pm style window absent (date only)', /^New refrigerator ordered\. Delivery 10\/16\/26\. Please let us know if you can be there: https:\/\/[a-z0-9.-]+\/r\/1\.[A-Za-z0-9_-]{8}( |$)/.test(noticeRows()[0].Message_Body), noticeRows()[0].Message_Body);
  eq('P: Tenant_Notice_Sent_At recorded and the status says queued', [!!dels()[0].Tenant_Notice_Sent_At, /^queued/.test(dels()[0].Tenant_Notice_Status)], [true, true]);
  const n0 = noticeRows().length;
  await send('scheduled'); await send('confirm');
  t('P: the same news again (new Message-IDs): still ONE request', noticeRows().length === n0 && noticeRows().filter(x => x.Status === 'pending').length === 1);
  await send('enroute'); await send('approaching'); await send('delivered');
  t('P: en route / approaching / delivered never text the tenant', noticeRows().length === n0 && toTenant().length === 0);
}
{
  // sent request, then reschedule -> short "changed" text with the SAME link, RSVP reset; then cancel -> courteous text
  seed(); await send('confirm');
  await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));   // 6:05pm: the request goes out
  t('P: request released to the tenant at 6pm', toTenant().length === 1 && /^New refrigerator ordered\./.test(toTenant()[0].body));
  const tok1 = (await tokOfBody(toTenant()[0].body));
  const ans = await pub('POST', '/delivery/rsvp', { t: tok1, answer: 'no' }, '10.0.0.1');
  t('P: (setup) tenant declines', ans.json.ok === true && dels()[0].Tenant_RSVP === 'Declined' && dels()[0].Onsite_Contact === 'me');
  await send('reschedule');
  const ch = noticeRows().filter(x => x.Status === 'pending').slice(-1)[0];
  t('P: reschedule after a sent request -> a short CHANGED text is queued (not the long request), same link, new date/window', ch && /^Delivery changed: refrigerator now 11am-3pm 10\/19\/26\. Can you be there\? https:/.test(ch.Message_Body) && (SHORT_RE.exec(ch.Message_Body) || [])[1] === (SHORT_RE.exec(toTenant()[0].body) || [])[1] && (await tokOfBody(ch.Message_Body)) === tok1, ch && ch.Message_Body);
  t('P: ...and the RSVP is reset to none and Declined no longer makes Brett the on-site contact', dels()[0].Tenant_RSVP === '' && dels()[0].Tenant_RSVP_At === '' && dels()[0].Onsite_Contact === 'tenant' && /Tenant answer reset \(was Declined\)/.test(dels()[0].Delivery_Notes), dels()[0]);
  const tw = toTenant().length;
  await withClock('2026-10-15T13:05:00Z', () => QH.processQuietHoursQueue(env));   // 9:05am next day... (7pm hold passed) the changed text goes out
  t('P: the changed text is released at the next window', toTenant().length === tw + 1 && /^Delivery changed:/.test(toTenant().slice(-1)[0].body), toTenant().map(x => x.body.slice(0, 40)));
  await send('cancel');
  const cx = noticeRows().filter(x => x.Status === 'pending').slice(-1)[0];
  t('P: cancel after a request was sent -> courteous "no longer scheduled, no need to be home" queued', cx && cx.Message_Body === 'Refrigerator delivery is no longer scheduled. No need to be home.', cx && cx.Message_Body);
  const nr = noticeRows().length;
  await send('cancel');
  t('P: a repeat cancel email -> no second cancel text', noticeRows().length === nr);
}
{
  // cancel while the request is still waiting for 6pm: withdrawn, the tenant is never texted
  seed(); await send('confirm');
  await send('cancel');
  t('P: cancel BEFORE the request went out: the waiting request is withdrawn and nothing is sent to the tenant', toTenant().length === 0 && noticeRows().every(x => x.Status !== 'pending') && /withdrawn/.test(dels()[0].Tenant_Notice_Status), [noticeRows().map(x => x.Status), dels()[0].Tenant_Notice_Status]);
  await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));
  t('P: ...and the 6pm sweep sends nothing', toTenant().length === 0);
}
{
  // mode switch still rules, unknown fails safe, consent still gates the new text
  seed({ config: { Delivery_Tenant_Notice: 'off' } }); let r = await send('confirm');
  t('P: Delivery_Tenant_Notice=off -> no request', r.json.tenant_sms === 'off' && noticeRows().length === 0);
  seed({ config: { Delivery_Tenant_Notice: 'draft' } }); r = await send('confirm');
  t('P: draft -> request text saved with the link, not queued', r.json.tenant_sms === 'draft' && /\/r\/1\.[A-Za-z0-9_-]{8}/.test(dels()[0].Tenant_Notice_Draft) && noticeRows().length === 0);
  seed({}, undefined); r = await send('confirm', { body: FX.confirm.body.replace('Estimated Delivery: Fri, Oct 16', 'Estimated Delivery: Wed, Oct 14') });
  t('P: same-day delivery -> sent at once', r.json.tenant_sms === 'sent' && toTenant().length === 1 && /\/r\/\d+\.[A-Za-z0-9_-]{8}/.test(toTenant()[0].body));
  seed({ t1: { SMS_Enabled: 'FALSE' } }); r = await send('confirm');
  t('P: no tenant consent -> no request is queued or sent', r.json.tenant_sms === 'skipped' && toTenant().length === 0);
}

// ── Q. RSVP token + page data ──
{
  seed(); await send('confirm'); await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));
  const tok = (await tokOfBody(toTenant()[0].body));
  t('Q: token format is "<delivery id>.<16 url-safe chars>"', /^1\.[A-Za-z0-9_-]{16}$/.test(tok), tok);
  const g = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.1.0.1');
  const allowed = ['ok', 'closed', 'delivered', 'cancelled', 'message', 'first_name', 'item_type', 'date_text', 'window_text', 'street', 'current', 'note'];
  t('Q: valid token -> exactly the allowed fields', g.status === 200 && g.json.ok === true && JSON.stringify(Object.keys(g.json).sort()) === JSON.stringify(allowed.slice().sort()), g.json);
  eq('Q: values', [g.json.first_name, g.json.item_type, g.json.date_text, g.json.window_text, g.json.street, g.json.current, g.json.note, g.json.closed], [SEED_NAME, 'refrigerator', 'Friday, October 16', '', '5425 Belle Vista Ave', '', '', false]);
  const flat = JSON.stringify(g.json);
  t('Q: nothing else leaks (no phone numbers, order number, other tenants, ids, sheet id, owner)', !/\+?1?4\d{9}|H2345|Tia|Tom|TESTSHEET|Phoenix|O1|P1|U1|T1/.test(flat), flat);
  const dead = [];
  dead.push(['empty', await pub('GET', '/delivery/rsvp?t=', undefined, '10.1.0.2')]);
  dead.push(['garbage', await pub('GET', '/delivery/rsvp?t=hello', undefined, '10.1.0.2')]);
  dead.push(['tampered sig', await pub('GET', '/delivery/rsvp?t=' + tok.slice(0, -1) + (tok.slice(-1) === 'A' ? 'B' : 'A'), undefined, '10.1.0.2')]);
  dead.push(['wrong delivery id, valid-looking sig', await pub('GET', '/delivery/rsvp?t=2.' + tok.split('.')[1], undefined, '10.1.0.2')]);
  dead.push(['id of a delivery that does not exist, correctly signed for it? (unsigned)', await pub('GET', '/delivery/rsvp?t=99.AAAAAAAAAAAAAAAA', undefined, '10.1.0.2')]);
  dead.push(['sql/script junk', await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent("1.'; DROP--<script>"), undefined, '10.1.0.2')]);
  t('Q: bad / tampered / wrong-delivery tokens all fail safely with the SAME friendly answer (no leak)', dead.every(([, d]) => d.status === 200 && d.json.ok === false && d.json.expired === true && JSON.stringify(d.json) === JSON.stringify(dead[0][1].json)), dead.map(([n, d]) => [n, d.status, d.json]));
  const exp = await withClock('2026-10-20T16:00:00Z', () => pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.1.0.3'));
  t('Q: expired (3 days after the date) -> the same friendly answer as a bad token', exp.status === 200 && JSON.stringify(exp.json) === JSON.stringify(dead[0][1].json), exp.json);
  const stillOk = await withClock('2026-10-19T16:00:00Z', () => pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.1.0.3'));
  t('Q: still valid on the 3rd day after', stillOk.json.ok === true, stillOk.json);
  const expPost = await withClock('2026-10-20T16:00:00Z', () => pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.1.0.3'));
  t('Q: POST with an expired link writes nothing', expPost.json.expired === true && dels()[0].Tenant_RSVP === '');
  // a reschedule moves the expiry but the SAME token keeps working
  await send('reschedule');
  const g2 = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.1.0.4');
  t('Q: token survives a reschedule (tied to the delivery, not the date); page shows the NEW date/window', g2.json.ok === true && g2.json.date_text === 'Monday, October 19' && g2.json.window_text === '11am-3pm', g2.json);
  const later = await withClock('2026-10-20T16:00:00Z', () => pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.1.0.4'));
  t('Q: ...and its expiry follows the new date', later.json.ok === true);
  // no secret configured: nothing validates
  const g3 = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.1.0.5', Object.assign({}, env, { WORKER_SECRET: undefined }));
  t('Q: with no WORKER_SECRET nothing validates (friendly dead answer)', g3.json.ok === false && g3.json.expired === true);
  // note escaping
  const tokN = tok;
  await pub('POST', '/delivery/rsvp', { t: tokN, answer: 'unsure', note: '<script>alert(1)</script>\u0000 <b>hi</b>' + 'x'.repeat(400) }, '10.1.0.6');
  const noteStored = dels()[0].Tenant_RSVP_Note;
  t('Q: note is stripped of tags/control characters and capped at 300', !/[<>\u0000]/.test(noteStored) && noteStored.length <= 300 && /script/.test(noteStored), noteStored);
  const g4 = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tokN), undefined, '10.1.0.6');
  t('Q: the page gets the (safe) note back', g4.json.note === noteStored && g4.json.current === 'unsure');
}

// ── R. answers: effects, Brett texts, flipping, closed deliveries, validation, rate limits, staging guard ──
{
  seed(); await send('confirm'); const relz = await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));
  const tok = (await tokOfBody(toTenant()[0].body));
  const T = encodeURIComponent(tok), a0 = toAdmin().length;
  let r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.2.0.1');
  t('R: yes -> Confirmed, warm message, NO text to Brett', r.json.ok === true && r.json.current === 'yes' && /Thank you/.test(r.json.message) && dels()[0].Tenant_RSVP === 'Confirmed' && !!dels()[0].Tenant_RSVP_At && toAdmin().length === a0 && dels()[0].Onsite_Contact === 'tenant', [r.json, dels()[0].Tenant_RSVP]);
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.2.0.1');
  t('R: tapping yes again changes nothing (idempotent)', r.json.ok === true && r.json.unchanged === true && toAdmin().length === a0);
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'no', note: 'Working that day' }, '10.2.0.1');
  t('R: no -> Declined, Onsite_Contact becomes Brett, notes updated, the tenant message is warm and mentions a possible reschedule once', r.json.ok === true && r.json.current === 'no' && dels()[0].Tenant_RSVP === 'Declined' && dels()[0].Onsite_Contact === 'me' && dels()[0].Onsite_Contact_Phone === ADMIN && /Tenant can't be present\. Driver calls Brett\./.test(dels()[0].Delivery_Notes) && /^No problem at all, thank you for letting us know\. We'll do our best to be there instead\./.test(r.json.message) && (r.json.message.match(/reschedul/g) || []).length === 1 && dels()[0].Tenant_RSVP_Note === 'Working that day', [r.json, dels()[0]]);
  t('R: ...and Brett is texted ONCE with the street, date and "driver will call you"', toAdmin().length === a0 + 1 && toAdmin().slice(-1)[0].body === "5425 Belle Vista Ave: tenant can't be there for Fri 10/16. Driver will call you. Update the order if needed.", toAdmin().slice(-1)[0].body);
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'no', note: 'Working that day' }, '10.2.0.1');
  t('R: tapping no again -> still ONE text to Brett', toAdmin().length === a0 + 1 && r.json.unchanged === true);
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'no', note: 'Working that day, sorry' }, '10.2.0.1');
  t('R: same answer with a new note updates the note but does not text Brett again', toAdmin().length === a0 + 1 && dels()[0].Tenant_RSVP_Note === 'Working that day, sorry');
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.2.0.1');
  t('R: re-answering yes flips Onsite_Contact back to the tenant (Brett stays backup) with no text', dels()[0].Tenant_RSVP === 'Confirmed' && dels()[0].Onsite_Contact === 'tenant' && dels()[0].Onsite_Contact_Phone === '' && dels()[0].Backup_Contact === 'Brett' && toAdmin().length === a0 + 1);
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'unsure' }, '10.2.0.1');
  t('R: unsure -> Unsure, short text to Brett, tenant stays the on-site contact', dels()[0].Tenant_RSVP === 'Unsure' && dels()[0].Onsite_Contact === 'tenant' && toAdmin().length === a0 + 2 && /tenant is not sure yet about Fri 10\/16/.test(toAdmin().slice(-1)[0].body), toAdmin().slice(-1)[0].body);
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'no' }, '10.2.0.1');
  t('R: declining again after a flip texts Brett again (a new decline)', toAdmin().length === a0 + 3 && dels()[0].Onsite_Contact === 'me');
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'maybe' }, '10.2.0.1');
  t('R: an unknown answer is a polite 400 and writes nothing', r.status === 400 && /three buttons/.test(r.json.message) && dels()[0].Tenant_RSVP === 'Declined');
  t('R: every answer left a telemetry row', rowsOf('Ops_Telemetry').filter(x => x.Job_Type === 'delivery_email_intake' && /rsvp delivery/.test(x.Notes)).length >= 6);
  // delivered / cancelled refuse politely
  await send('delivered');
  const a1 = toAdmin().length;
  r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.2.0.1');
  t('R: a Delivered delivery refuses the answer politely and changes nothing', r.json.ok === false && r.json.closed === true && /already arrived/.test(r.json.message) && dels()[0].Tenant_RSVP === 'Declined' && toAdmin().length === a1, r.json);
  const g = await pub('GET', '/delivery/rsvp?t=' + T, undefined, '10.2.0.1');
  t('R: ...and the page says so (closed:true, message)', g.json.ok === true && g.json.closed === true && /already arrived/.test(g.json.message));
  seed(); await send('confirm'); const tok2 = (await tokOfBody(noticeRows()[0].Message_Body));
  await send('cancel'); const a2 = toAdmin().length;
  r = await pub('POST', '/delivery/rsvp', { t: tok2, answer: 'no' }, '10.2.0.2');
  { const gcx = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok2), undefined, '10.2.0.3'); t('CONTRACT: a cancelled delivery returns cancelled:true', gcx.json.ok === true && gcx.json.cancelled === true && gcx.json.delivered === false, gcx.json); }
  t('R: a Cancelled delivery also refuses politely, nothing written, Brett not texted', r.json.ok === false && r.json.closed === true && /no longer scheduled/.test(r.json.message) && toAdmin().length === a2 && dels()[0].Tenant_RSVP === '', r.json);
}
{
  // Brett text failing does not lose the tenant's answer, and is visible
  seed(); await send('confirm'); const tok = (await tokOfBody(noticeRows()[0].Message_Body));
  twilioMode = 'fail';
  const r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'no' }, '10.3.0.1');
  t('R: the answer is saved even if the text to Brett fails, and the failure is recorded (telemetry FALSE + Brett_SMS_Status)', r.json.ok === true && dels()[0].Tenant_RSVP === 'Declined' && /FAILED|BLOCKED/.test(dels()[0].Brett_SMS_Status) && rowsOf('Ops_Telemetry').some(x => /rsvp delivery/.test(x.Notes) && x.Success === 'FALSE'), [dels()[0].Brett_SMS_Status, rowsOf('Ops_Telemetry').slice(-2)]);
  twilioMode = 'ok';
  // a Sheets write failure is a friendly 500, not a stack trace, and nothing half-written
  const r2 = await (async () => { store.failWhen = (m, p) => m === 'POST' && /batchUpdate/.test(p); try { return await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.3.0.1'); } finally { store.failWhen = null; } })();
  t('R: a failed save -> friendly 500 "was not saved", no raw error text', r2.status === 500 && r2.json.ok === false && /not saved/.test(r2.json.message) && !/injected|sheets/i.test(JSON.stringify(r2.json)), r2.json);
}
{
  // rate limits
  seed(); await send('confirm'); const tok = (await tokOfBody(noticeRows()[0].Message_Body));
  let last; for (let i = 0; i < 17; i++) last = await pub('GET', '/delivery/rsvp?t=bad' + i, undefined, '10.4.0.1');
  t('R: more than 15 bad tokens from one IP in 10 minutes -> 429 with a friendly message', last.status === 429 && /wait a minute/.test(last.json.message), last);
  const other = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.4.0.2');
  t('R: a different IP is unaffected', other.json.ok === true);
  let l2; for (let i = 0; i < 22; i++) l2 = await pub('POST', '/delivery/rsvp', { t: tok, answer: i % 2 ? 'yes' : 'unsure' }, '10.4.0.' + (10 + i));
  t('R: more than 20 answers on one token in 10 minutes (from many IPs) -> 429', l2.status === 429, l2);
}
{
  // staging: only TEST- deliveries can be answered
  seed(); await send('confirm'); const tok = (await tokOfBody(noticeRows()[0].Message_Body));
  const stg = Object.assign({}, env, { STAGING: '1' });
  let r = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.5.0.1', stg);
  t('R: on staging a non-TEST delivery cannot be answered', r.status === 403 && /test/i.test(r.json.message) && dels()[0].Tenant_RSVP === '');
  seed(); await send('confirm', { message_id: 'TEST-rsvp-1' }); const tokT = (await tokOfBody(noticeRows()[0].Message_Body));
  r = await pub('POST', '/delivery/rsvp', { t: tokT, answer: 'yes' }, '10.5.0.2', stg);
  t('R: ...but a TEST- delivery can', r.json.ok === true && dels()[0].Tenant_RSVP === 'Confirmed', r);
}

// ── W. the D-16 10-minute duplicate-text guard must never swallow a REAL second text. Nothing in this section clears the guard between steps. ──
{
  // W1: RSVP no -> yes -> no -> unsure -> no inside a few minutes: Brett gets the identical "can't be there" text every time it is a new decline.
  seed(); skew += 11 * 60000;   // delivery ids restart at 1 in every fresh seed, so the token (and its 10-minute tap counter) repeats: move past the earlier sections' taps
  await send('confirm'); await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));
  const tokW = (await tokOfBody(toTenant()[0].body));
  const a0 = toAdmin().length;
  for (const ans of ['no', 'yes', 'no', 'unsure', 'no']) await pub('POST', '/delivery/rsvp', { t: tokW, answer: ans }, '10.4.0.1');
  const declines = toAdmin().slice(a0).filter(x => /can't be there/.test(x.body));
  t('W1: three declines within minutes -> THREE identical texts to Brett (no D-16 suppression of a real repeat)', declines.length === 3 && declines[0].body === declines[2].body && declines[0].body === declines[1].body, toAdmin().slice(a0).map(x => x.body));
  t('W1: ...and the unsure in between texted him too (4 Brett texts in all), none logged as a suppressed duplicate', toAdmin().length === a0 + 4 && !rowsOf('SMS_Logs').some(x => /suppressed/.test(x.Status || '')) && !mq().some(x => /suppressed/.test(x.Status || '')), [rowsOf('SMS_Logs').map(x => x.Status)]);

  // W2: two different deliveries, same property, same date and window, same tenant number, minutes apart: two tenant requests with their own links, two Brett alerts.
  const second = (k) => ({ subject: FX[k].subject.replace(/H2345-678901/g, 'H7777-111111'), body: FX[k].body.replace(/H2345-678901/g, 'H7777-111111') });
  const t0 = toTenant().length, b0 = toAdmin().length;
  const o2 = await send(Object.assign(second('confirm'), { message_id: 'MSG-W2' }));
  const o2b = await send(Object.assign(second('scheduled'), { message_id: 'MSG-W2b' }));
  await withClock('2026-10-14T22:07:00Z', () => QH.processQuietHoursQueue(env));
  const newReq = toTenant().slice(t0);
  const toks = await Promise.all(newReq.map(x => tokOfBody(x.body)));
  t('W2: a second delivery to the same tenant number minutes later gets its OWN request text (a different link), and it goes out', o2.json.created === true && dels().length === 2 && newReq.length === 1 && toks[0] && toks[0] !== tokW, [o2.json.reason, dels().length, newReq.length]);
  t('W2: ...and Brett is alerted for the second order too', toAdmin().length > b0 && o2.json.brett_sms_sent === true, [o2.json.sms_status]);

  // W3: a delivery moved Y, back to X, then to Y again within minutes: the tenant must hear about EVERY move, including the second "changed to Y" which reads exactly like the first.
  seed(); await send('confirm'); await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));
  const toY = () => send(FX.reschedule), toX = () => send(Object.assign({}, FX.reschedule, { body: FX.reschedule.body.replace('Mon, Oct 19', 'Fri, Oct 16').replace('11 AM - 3 PM', '9 AM - 1 PM') }));
  await toY(); await withClock('2026-10-14T22:07:00Z', () => QH.processQuietHoursQueue(env));
  await toX(); await withClock('2026-10-14T22:09:00Z', () => QH.processQuietHoursQueue(env));
  await toY(); await withClock('2026-10-14T22:11:00Z', () => QH.processQuietHoursQueue(env));
  const tw = toTenant();
  t('W3: request + three moves = four tenant texts, the last identical to the second (flip back to the same new date inside 10 minutes is NOT swallowed)', tw.length === 4 && tw[3].body === tw[1].body && /changed|rescheduled/i.test(tw[3].body), tw.map(x => x.body.slice(0, 60)));
  t('W3: ...every notice row is sent, none skipped as a duplicate', noticeRows().filter(x => x.Status === 'sent').length === 4 && !noticeRows().some(x => /duplicate/.test((x.Error_Reason || '') + (x.Status || ''))), noticeRows().map(x => [x.Status, x.Error_Reason]));
  t('W3: the delivery does not show a failed notice (it shows the queue state of the last move)', /^(queued|sent)/.test(dels()[0].Tenant_Notice_Status), dels()[0].Tenant_Notice_Status);
}

// ── X. short link: stateless, signed, redirects to the page with the full token; bad and expired look the same ──
{
  seed(); skew += 11 * 60000;
  await send('confirm');
  const body = noticeRows()[0].Message_Body;
  const m = /(https:\/\/[a-z0-9.-]+)\/r\/(\d+\.[A-Za-z0-9_-]{8})\b/.exec(body);
  const code = m && m[2];
  console.log('SHORT LINK as sent: ' + (m && m[0]) + '  (' + (m && m[0].length) + ' chars); full text ' + body.length + ' chars, ' + P.deliverySmsSegments(body) + ' segment(s):\n' + body + '\n');
  t('X: the text carries a short link on this Worker\'s own host', !!m && m[1] === 'https://maintenance-hub.brett-2f8.workers.dev' && code === '1.' + code.slice(2), m && m[0]);
  const calls0 = store.calls.length;
  const ok = await shortGet(code, '10.8.0.1');
  const loc = ok.headers.get('Location') || '';
  t('X: a good code answers 302 to the page with the full token, uncached, no referrer', ok.status === 302 && /^https:\/\/ridge-co\.github\.io\/RidgeCo\/rsvp\.html\?t=1\.[A-Za-z0-9_-]{16}$/.test(loc) && /no-store/.test(ok.headers.get('Cache-Control') || '') && ok.headers.get('Referrer-Policy') === 'no-referrer', [ok.status, loc]);
  t('X: ...and the redirect itself reads no sheet (stateless: nothing stored, nothing looked up)', store.calls.length === calls0);
  const tok = decodeURIComponent(/t=([^&]+)/.exec(loc)[1]);
  const g = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.8.0.2');
  t('X: the redirected token works on the page API', g.json.ok === true && g.json.item_type === 'refrigerator' && g.json.street === '5425 Belle Vista Ave', g.json);
  // bad codes: tampered signature, wrong id with a real signature, garbage, oversized, empty-ish
  const flip = code.slice(0, -1) + (code.slice(-1) === 'A' ? 'B' : 'A');
  const other = '2.' + code.slice(2);
  const bads = [flip, other, 'abc', 'x'.repeat(300), '1.', '1.' + 'A'.repeat(9), '%00', '1.' + code.slice(2) + '/x'];
  const badLocs = [];
  for (const b of bads) { const r = await shortGet(encodeURIComponent(b), '10.8.0.3'); badLocs.push([r.status, r.headers.get('Location')]); }
  t('X: tampered / wrong-id / garbage / oversized codes all get the SAME 302 to a dead token (nothing leaks which part was wrong)', badLocs.every(x => x[0] === 302 && x[1] === 'https://ridge-co.github.io/RidgeCo/rsvp.html?t=x'), badLocs);
  const dead = await pub('GET', '/delivery/rsvp?t=x', undefined, '10.8.0.4');
  t('X: the dead token shows the friendly "link not working" answer', dead.json.ok === false && dead.json.expired === true, dead.json);
  // expired delivery: the code still redirects (the redirect never reads the sheet) but the page gives the exact same answer as a dead token
  const exp = await withClock('2026-10-20T16:00:00Z', () => pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tok), undefined, '10.8.0.5'));
  t('X: after the grace days the page answer for the real token equals the answer for a bad code (expired == bad)', exp.json.ok === false && JSON.stringify(exp.json) === JSON.stringify(dead.json), [exp.json, dead.json]);
  // no secret: still a friendly redirect, never an error page
  const ns = await worker.fetch(new Request(BASE + '/r/' + code, { method: 'GET', redirect: 'manual' }), Object.assign({}, env, { WORKER_SECRET: undefined }), { waitUntil() {}, passThroughOnException() {} });
  t('X: with no WORKER_SECRET the redirect is the same dead-token 302 (no error dump)', ns.status === 302 && /t=x$/.test(ns.headers.get('Location') || ''));
  // only GET; other methods fall through to the normal gate
  const post = await worker.fetch(new Request(BASE + '/r/' + code, { method: 'POST', body: '{}' }), env, { waitUntil() {}, passThroughOnException() {} });
  t('X: POST /r/<code> is not a short-link route (normal auth gate applies)', post.status !== 302);
  // rate limit per IP
  let last = null; for (let i = 0; i < 125; i++) last = await shortGet(code, '10.8.9.9');
  t('X: more than 120 taps from one IP in ten minutes -> polite 429', last.status === 429 && /wait a minute/.test(await last.text()));
  // survives a reschedule: same code before and after, same token
  const before = code; await send('reschedule');
  const after = (/\/r\/(\d+\.[A-Za-z0-9_-]{8})/.exec(noticeRows().filter(x => x.Status !== 'skipped').slice(-1)[0].Message_Body) || [])[1];
  t('X: the code is tied to the delivery, not the date: a reschedule keeps the same short link', before === after, [before, after]);
  // configurable base (ridgeco.app once it is attached to the Worker); junk values are ignored
  seed(); await send('confirm', {}, undefined);
  seed({ config: { Delivery_Link_Base: 'https://ridgeco.app/' } }); await send('confirm');
  const nb = noticeRows()[0].Message_Body, mm = /(https:\/\/ridgeco\.app\/r\/\d+\.[A-Za-z0-9_-]{8})/.exec(nb);
  t('X: Config Delivery_Link_Base moves the short link to another host (ridgeco.app), trailing slash tolerated', !!mm, nb);
  console.log('SHORT LINK on ridgeco.app would be: ' + (mm && mm[1]) + '  (' + (mm && mm[1].length) + ' chars)');
  seed({ config: { Delivery_Link_Base: 'http://evil.example.com/path' } }); await send('confirm');
  t('X: a non-https or malformed base is ignored (falls back to this Worker)', /^New refrigerator ordered\. Delivery 10\/16\/26\. Please let us know if you can be there: https:\/\/maintenance-hub\.brett-2f8\.workers\.dev\/r\//.test(noticeRows()[0].Message_Body), noticeRows()[0].Message_Body);
}

// ── Y. staging dry run: real parse/record/calendar object, but every text is the logged-only stub and says so ──
{
  seed(); const stg2 = Object.assign({}, env, { STAGING: '1' });
  const r = await call('POST', '/intake/delivery-email', INTAKE, Object.assign({ from: 'Home Depot <orders@order.homedepot.com>', message_id: 'TEST-stg-1', received_at: RECV, mailbox: 'dry-run@example.com' }, FX.confirm), stg2);
  t('Y: on staging the intake works end to end (record, WO, calendar object) and succeeds', r.status === 200 && r.json.success === true && r.json.created === true && r.json.calendar.action === 'create' && dels().length === 1, r.json);
  t('Y: ...Brett\'s alert is the stub: nothing reaches Twilio, and the response says so plainly (not a vague failure)', twilio.length === 0 && r.json.brett_sms_sent === false && /^STAGING STUB/.test(r.json.sms_status || ''), [r.json.sms_status, twilio.length]);
  t('Y: ...the tenant text is queued as normal (held for 6pm) and would be stubbed on release', r.json.tenant_sms === 'queued' && noticeRows().length === 1);
}

// ── Z. the Hub writes the calendar event itself, as Brett (domain-wide delegation, narrow scope), idempotently ──
{
  const evs = () => [...calEvents.values()];
  seed(); skew += 11 * 60000;
  const r1 = await send('confirm');
  t('Z: a new order creates ONE event on Brett\'s primary calendar and says so (calendar_status, event id on the row)', r1.json.calendar_status === 'created' && evs().length === 1 && dels()[0].Calendar_Event_ID === evs()[0].id && r1.json.calendar_event_id === evs()[0].id && dels()[0].Calendar_Status === 'created', [r1.json.calendar_status, evs().length]);
  t('Z: ...it acts as Brett with ONLY the narrow calendar.events scope', lastClaim && lastClaim.sub === 'brett@bmoremanagement.com' && lastClaim.scope === 'https://www.googleapis.com/auth/calendar.events', lastClaim);
  const e0 = evs()[0];
  t('Z: title / location / description per the calendar object, all-day while there is no window, tagged with the private delivery key', e0.summary === 'Delivery: Refrigerator (H2345-678901)' && e0.location === '5425 Belle Vista Ave, Baltimore, MD 21206' && /Driver calls Brett/.test(e0.description) && e0.start.date === '2026-10-16' && e0.end.date === '2026-10-17' && e0.extendedProperties.private.ridgecoDeliveryKey === 'delivery-h2345-678901', e0);
  const idBefore = e0.id;
  await send('window');
  t('Z: a window email MOVES the same event (patched, not duplicated) to a timed slot in New York time', evs().length === 1 && evs()[0].id === idBefore && /^2026-10-16T09:00:00-04:00$/.test(evs()[0].start.dateTime) && evs()[0].start.timeZone === 'America/New_York' && dels()[0].Calendar_Status === 'updated', evs()[0]);
  await send('reschedule');
  t('Z: a reschedule moves it to the new day and time', evs().length === 1 && /^2026-10-19T11:00:00-04:00$/.test(evs()[0].start.dateTime), evs()[0].start);
  const n0 = calLog.length;
  await send('confirm', { message_id: 'MSG-Z-copy', rfc_message_id: 'z-copy@x.example' });
  t('Z: an email that changes nothing touches Google Calendar zero times', calLog.length === n0 && evs().length === 1);
  // a lost id is found again by the tag
  { const tb = store.tabs.get('Deliveries'), ci = tb[0].indexOf('Calendar_Event_ID'); tb[1][ci] = ''; skew += 11000; }
  const rWin2 = await send('window2');
  t('Z: with the stored id LOST, the event is re-found by its key (no second event) and the id stored again', evs().length === 1 && dels()[0].Calendar_Event_ID === idBefore && rWin2.json.calendar_status === 'updated', [rWin2.json.calendar_status, dels()[0].Calendar_Event_ID]);
  // deleted by hand in Google: recreated
  calEvents.clear(); skew += 11000;
  await send('enroute');
  await send('scheduled', { subject: 'Your delivery has been scheduled - Order H2345-678901 (again)', body: FX.scheduled.body.replace('October 16', 'October 21'), rfc_message_id: 'z-new-date@x.example' });
  t('Z: an event Brett deleted by hand is recreated on the next real change (404 -> search -> create)', evs().length === 1 && dels()[0].Calendar_Event_ID === evs()[0].id && evs()[0].id !== idBefore, [evs().length, dels()[0].Calendar_Status]);
  await send('cancel');
  t('Z: a cancelled order DELETES the event and clears the id', evs().length === 0 && dels()[0].Calendar_Event_ID === '' && dels()[0].Calendar_Status === 'cancelled', [evs().length, dels()[0].Calendar_Status]);
}
{
  // failures are never silent
  seed(); skew += 11 * 60000; calMode = 'down';
  const f = await send('confirm');
  t('Z: Google Calendar down -> the delivery is still saved (HTTP 200) but calendar_status says failed, needs_attention, warning, and the row remembers', f.status === 200 && f.json.success === true && /^failed: .*503/.test(f.json.calendar_status) && f.json.needs_attention === true && f.json.warnings.some(w => /^calendar: failed/.test(w)) && /^failed/.test(dels()[0].Calendar_Status) && dels().length === 1, [f.json.calendar_status, f.json.warnings]);
  t('Z: ...and it is on the failure ledger (P1) with the delivery id', rowsOf('Failure_Events').some(x => x.Where === 'delivery_calendar' && x.Severity === 'P1' && /Delivery 1 was saved but its calendar event was NOT written/.test(x.Message)), rowsOf('Failure_Events').map(x => [x.Where, x.Severity]));
  calMode = 'ok';
  { const tb = store.tabs.get('Deliveries'), ci = tb[0].indexOf('Created_Date'); tb[1][ci] = new Date(new Date().getTime() - 5 * 60000).toISOString(); skew += 70000; }
  const heal = await send('confirm', { message_id: dels()[0].Message_ID });
  t('Z: a later copy of the same email retries the failed write and heals it (idempotent)', heal.json.duplicate === true && heal.json.calendar_status === 'created' && calEvents.size === 1 && dels()[0].Calendar_Status === 'created', [heal.json.calendar_status, calEvents.size]);
  // not configured
  seed({ config: { Delivery_Cal_Impersonate: '' } });
  const nc = await send('confirm');
  t('Z: no Config Delivery_Cal_Impersonate (and no STR_CAL_IMPERSONATE) -> loud, says exactly which Config key to set, nothing written', /^failed: Config Delivery_Cal_Impersonate/.test(nc.json.calendar_status) && calEvents.size === 0 && nc.json.needs_attention === true && rowsOf('Failure_Events').some(x => x.Where === 'delivery_calendar' && x.Ref === 'not_configured'), nc.json.calendar_status);
  seed({ config: { Delivery_Cal_Impersonate: '', STR_CAL_IMPERSONATE: 'brett@bmoremanagement.com' } });
  const fb = await send('confirm');
  t('Z: falls back to the existing STR_CAL_IMPERSONATE setting', fb.json.calendar_status === 'created' && calEvents.size === 1);
  // delegation not approved
  seed({ config: { Delivery_Cal_Impersonate: 'nodwd@bmoremanagement.com' } }); tokenMode = 'no';
  const dw = await send('confirm');
  t('Z: Google not approving the act-as (delegation missing) is reported in plain English, not a stack trace', /^failed: /.test(dw.json.calendar_status) && /domain-wide delegation/i.test(dw.json.calendar_status) && calEvents.size === 0, dw.json.calendar_status);
  tokenMode = 'ok';
  // staging + dry run
  seed(); const stg3 = Object.assign({}, env, { STAGING: '1' });
  const st = await call('POST', '/intake/delivery-email', INTAKE, Object.assign({ from: 'Home Depot <orders@order.homedepot.com>', message_id: 'TEST-z-stg', received_at: RECV, mailbox: 'x@y.example' }, FX.confirm), stg3);
  t('Z: on staging the calendar write is a labelled stub (nothing reaches Google)', /^staged:/.test(st.json.calendar_status) && calEvents.size === 0 && !st.json.warnings.some(w => /calendar/.test(w)), st.json.calendar_status);
  seed();
  const dr = await send('confirm', { dry_run: true });
  t('Z: dry_run writes nothing to the sheet or the calendar and says what it would do', dr.json.calendar_status === 'dry_run: would create' && calEvents.size === 0 && dels().length === 0, dr.json.calendar_status);
  seed(); await send('confirm');
  const ls = await call('GET', '/deliveries', SECRET), lm = (ls.json.deliveries || [])[0] || {};
  t('Z: /deliveries rows carry calendar_status and calendar_event_id (strings)', lm.calendar_status === 'created' && /^ev\d+$/.test(lm.calendar_event_id), lm);
}

// ── AUTH. Google identity token instead of a shared secret ──
{
  const kp = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }), kp2 = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const jwk = (k, kid) => Object.assign(k.publicKey.export({ format: 'jwk' }), { kid, alg: 'RS256', use: 'sig' });
  const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
  const mint = (over, o) => {
    o = o || {}; const now = Math.floor(Date.now() / 1000);
    const claims = Object.assign({ iss: 'https://accounts.google.com', aud: 'some-script-client-id.apps.googleusercontent.com', sub: '1234567890', email: 'info@bmoremanagement.com', email_verified: true, iat: now - 5, exp: now + 3000 }, over || {});
    const head = b64({ alg: o.alg || 'RS256', typ: 'JWT', kid: o.kid || 'k1' }), body = b64(claims);
    let sig = (o.alg === 'none') ? '' : crypto.sign('RSA-SHA256', Buffer.from(head + '.' + body), (o.key || kp).privateKey).toString('base64url');
    if (o.tamper) sig = sig.slice(0, -2) + (sig.slice(-2) === 'AA' ? 'BB' : 'AA');
    return head + '.' + body + '.' + sig;
  };
  const bearer = async (jwt, body, e, path) => {
    skew += 10000;
    const res = await worker.fetch(new Request(BASE + (path || '/intake/delivery-email'), { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + jwt }, body: JSON.stringify(body) }), e || env, { waitUntil() {}, passThroughOnException() {} });
    const text = await res.text(); let j = null; try { j = JSON.parse(text); } catch (_) {}
    return { status: res.status, json: j, text };
  };
  const payload = (k, over) => Object.assign({ from: 'Home Depot <orders@order.homedepot.com>', message_id: 'AUTH-' + (++mseq), gmail_id: 'g' + mseq, received_at: RECV, mailbox: 'liar@evil.example' }, FX[k || 'confirm'], over || {});
  const ledger = (w) => rowsOf('Failure_Events').filter(x => x.Where === w);
  const fresh = (cfg) => { seed(cfg ? { config: cfg } : undefined); skew += 11 * 60000; WK.__resetGoogleAuth(); jwksKeys = [jwk(kp, 'k1')]; jwksMode = 'ok'; jwksFetches = 0; };

  fresh();
  const tk = mint();
  const ok = await bearer(tk, payload());
  t('AUTH: a valid Google identity token (info@) is accepted: record created, no shared secret anywhere', ok.status === 200 && ok.json.success === true && ok.json.created === true && dels().length === 1, ok);
  t('AUTH: the body\'s mailbox claim is OVERRIDDEN by the verified e-mail', /info@bmoremanagement\.com/.test(dels()[0].Delivery_Notes) && !/liar@evil/.test(dels()[0].Delivery_Notes + dels()[0].Seen_Message_IDs) && /gmail:info@bmoremanagement\.com:/.test(dels()[0].Seen_Message_IDs), [dels()[0].Delivery_Notes.slice(-120), dels()[0].Seen_Message_IDs]);
  t('AUTH: aud is not pinned (any script client id works)', mint({ aud: 'another-project.apps.googleusercontent.com' }).length > 10 && (await bearer(mint({ aud: 'another-project.apps.googleusercontent.com' }), payload('window'))).status === 200);
  const f1 = jwksFetches;
  await bearer(mint(), payload('window2'));
  t('AUTH: Google\'s key list is cached per Worker instance (no refetch on the next call)', jwksFetches === f1 && f1 === 1, [f1, jwksFetches]);
  const okB = await bearer(mint({ email: 'Brett@BMoreManagement.com' }), payload('approaching'));
  t('AUTH: the e-mail match is case-insensitive (brett@ is on the default list)', okB.status === 200);

  // every rejection: the SAME 401 body, nothing written, one ledger row per reason
  const n0 = dels().length, win0 = dels()[0].Expected_Window, bodies = [];
  const cases = [
    ['expired', mint({ exp: Math.floor(Date.now() / 1000) - 600, iat: Math.floor(Date.now() / 1000) - 4000 })],
    ['future iat', mint({ iat: Math.floor(Date.now() / 1000) + 900, exp: Math.floor(Date.now() / 1000) + 4000 })],
    ['wrong issuer', mint({ iss: 'https://evil.example.com' })],
    ['tampered signature', mint({}, { tamper: true })],
    ['signed by another key under a known kid', mint({}, { key: kp2 })],
    ['email not allowed', mint({ email: 'stranger@gmail.com' })],
    ['email not verified', mint({ email_verified: false })],
    ['no email', mint({ email: '' })],
    ['alg none', mint({}, { alg: 'none' })],
    ['alg HS256', mint({}, { alg: 'HS256' })],
    ['not a jwt', 'abc.def'],
    ['garbage', 'x'.repeat(5000)],
  ];
  for (const [name, jwt] of cases) {
    const r = await bearer(jwt, payload('window', { message_id: 'AUTH-BAD-' + name }));
    bodies.push(r.text);
    t('AUTH: ' + name + ' -> 401', r.status === 401, [r.status, r.text]);
  }
  t('AUTH: every rejection returns the identical body (nothing about which check failed)', new Set(bodies).size === 1 && /Unauthorized/.test(bodies[0]), bodies.slice(0, 2));
  t('AUTH: ...and wrote nothing', dels().length === n0 && dels()[0].Expected_Window === win0);
  const rej = rowsOf('Failure_Events').filter(x => /^delivery_auth_rejected_/.test(x.Where));
  t('AUTH: each kind of rejection is on the failure ledger (not silent)', ['expired', 'bad_issuer', 'bad_signature', 'email_not_allowed', 'email_not_verified'].every(k => rej.some(x => x.Where === 'delivery_auth_rejected_' + k)), rej.map(x => x.Where));
  t('AUTH: ledger rows never contain a token', !rowsOf('Failure_Events').some(x => /eyJ[A-Za-z0-9_-]{10,}/.test(Object.values(x).join(' '))) && !rowsOf('Ops_Telemetry').some(x => /eyJ[A-Za-z0-9_-]{10,}/.test(Object.values(x).join(' '))));
  const before = rowsOf('Failure_Events').length;
  for (let i = 0; i < 6; i++) await bearer(mint({}, { tamper: true }), payload('window'));
  t('AUTH: repeated bad tokens do not flood the ledger (one report per reason per 10 minutes)', rowsOf('Failure_Events').length === before, [before, rowsOf('Failure_Events').length]);
  const wrongPath = await bearer(mint(), { subject: 'x', body: 'y', from: 'z', message_id: 'm' }, env, '/intake/email');
  t('AUTH: the identity token opens ONLY /intake/delivery-email (not /intake/email, not anything else)', wrongPath.status === 401, wrongPath.status);
  const other = await bearer(mint(), {}, env, '/workorders');
  t('AUTH: ...nor an admin route', other.status === 401, other.status);

  // unknown key id: refetch once
  fresh(); const k2tok = mint({}, { kid: 'k2', key: kp2 });
  await bearer(mint(), payload());                       // loads {k1}
  const fa = jwksFetches; jwksKeys = [jwk(kp, 'k1'), jwk(kp2, 'k2')];
  clockJump: { skew += 61000; }
  const nk = await bearer(k2tok, payload('window'));
  t('AUTH: an unknown key id triggers ONE refetch and then verifies (Google rotated its keys)', nk.status === 200 && jwksFetches === fa + 1, [nk.status, fa, jwksFetches]);
  const fb2 = jwksFetches;
  const zz = await bearer(mint({}, { kid: 'zz' }), payload('window'));
  const zz2 = await bearer(mint({}, { kid: 'zz' }), payload('window'));
  t('AUTH: a forged key id is refused and cannot make us hammer Google (refetch rate-limited to once a minute)', zz.status === 401 && zz2.status === 401 && jwksFetches <= fb2 + 1, [fb2, jwksFetches]);

  // Google's key list unreachable: fail closed + loud; the shared-secret fallback is untouched
  fresh(); jwksMode = 'down';
  const down = await bearer(mint(), payload());
  t('AUTH: key list unreachable and nothing cached -> FAILS CLOSED (503), nothing written', down.status === 503 && dels().length === 0, [down.status, down.text]);
  t('AUTH: ...with a loud ledger alert', ledger('delivery_auth_jwks_unavailable').length === 1 && /could not fetch Google/i.test(ledger('delivery_auth_jwks_unavailable')[0].Message), ledger('delivery_auth_jwks_unavailable'));
  const fbk = await send('confirm', { message_id: 'FALLBACK-1', mailbox: 'anything@example.com' });
  t('AUTH: the INTAKE_TOKEN fallback still works while Google is unreachable (and keeps the mailbox from the body)', fbk.status === 200 && fbk.json.created === true && /anything@example\.com/.test(dels()[0].Delivery_Notes), [fbk.status]);
  jwksMode = 'ok';

  // allow-list is Config
  fresh({ Delivery_Mailboxes: 'ridgeco.notices@gmail.com' });
  const gm = await bearer(mint({ email: 'ridgeco.notices@gmail.com' }), payload());
  const gm2 = await bearer(mint({ email: 'info@bmoremanagement.com' }), payload('window'));
  t('AUTH: Config Delivery_Mailboxes replaces the default list (a new RidgeCo address = one entry)', gm.status === 200 && gm2.status === 401, [gm.status, gm2.status]);
  fresh(); jwksKeys = [jwk(kp, 'k1')];
  const stale = await bearer(mint(), payload());
  jwksMode = 'down'; skew += 3 * 3600000;
  const grace = await bearer(mint(), payload('window'));
  t('AUTH: after the cache TTL, if Google is unreachable the last known keys are still used for a few hours, loudly', stale.status === 200 && grace.status === 200 && ledger('delivery_auth_jwks_unavailable').length === 1 && /last known keys/.test(ledger('delivery_auth_jwks_unavailable')[0].Message), [stale.status, grace.status]);
  jwksMode = 'ok';
}

// ── S/T/U + C. the same email in two mailboxes, forwards, any mailbox string ──
{
  seed();
  const common = { rfc_message_id: '<CAF+abc123@mail.gmail.com>' };
  const a = await send('confirm', Object.assign({ message_id: 'gmail-AAA', gmail_id: 'AAA' }, common), 'info@bmoremanagement.com');
  const b = await send('confirm', Object.assign({ message_id: 'gmail-BBB', gmail_id: 'BBB' }, common), 'brett@bmoremanagement.com');
  t('S: first mailbox creates; the SAME email (same RFC id, different gmail id) in the second mailbox is a duplicate of it', a.json.created === true && b.json.duplicate === true && b.json.delivery_id === a.json.delivery_id && !b.json.created, [a.json.delivery_id, b.json]);
  t('S: one record, one WO, ONE Brett alert, ONE tenant request', dels().length === 1 && wos().length === 1 && toAdmin().length === 1 && noticeRows().length === 1);
  t('S: the primary id is the RFC Message-ID (brackets stripped); the first mailbox\'s Gmail id is remembered too', dels()[0].Message_ID === 'CAF+abc123@mail.gmail.com' && /gmail:info@bmoremanagement\.com:AAA/.test(dels()[0].Seen_Message_IDs), [dels()[0].Message_ID, dels()[0].Seen_Message_IDs]);
  t('S: the first mailbox gets the calendar create; the duplicate carries the current event (idempotent upsert by key) so a failed attempt can be finished', a.json.calendar.action === 'create' && b.json.calendar.key === a.json.calendar.key && b.json.calendar.action === 'update', [a.json.calendar.action, b.json.calendar]);
  const c = await send('confirm', Object.assign({ message_id: 'gmail-CCC', gmail_id: 'CCC', rfc_message_id: 'CAF+abc123@MAIL.GMAIL.COM' }), 'brett@bmoremanagement.com');
  t('S: the RFC id matches case-insensitively and brackets do not matter', c.json.duplicate === true && dels().length === 1);
  // T: forwarded / re-sent copy with a DIFFERENT message id and different RFC id but the same content
  const a1 = toAdmin().length, n1 = noticeRows().length;
  const f = await send('confirm', { subject: 'Fwd: ' + FX.confirm.subject, rfc_message_id: 'forward-1@elsewhere.example', message_id: 'fw1' }, 'brett@bmoremanagement.com');
  t('T: the same order email re-sent with a new Message-ID -> duplicate:true, same delivery, no alert, no tenant text, no second WO or row', f.json.duplicate === true && f.json.delivery_id === a.json.delivery_id && toAdmin().length === a1 && noticeRows().length === n1 && wos().length === 1 && dels().length === 1 && f.json.calendar.action === 'none', f.json);
  const sc = await send('scheduled', { rfc_message_id: 'again-2@x.example', message_id: 'x2' });
  t('T: a later "scheduled" email repeating the same date (new Message-ID) is silent: no alert, no second tenant request', toAdmin().length === a1 && noticeRows().length === n1 && sc.json.success === true, sc.json);
  const w1 = await send('window', { rfc_message_id: 'win-1@x.example' }, 'info@bmoremanagement.com');
  const a2 = toAdmin().length;
  const w2 = await send('window', { rfc_message_id: 'win-1-copy@x.example' }, 'brett@bmoremanagement.com');
  t('T: new news (window) alerts once; its copy in the other mailbox with a different Message-ID is silent', w1.json.updated === true && w2.json.duplicate === true && toAdmin().length === a2 && w1.json.brett_sms_sent === true, [w1.json.reason, w2.json]);
  // U: unknown mailbox strings
  for (const mb of ['ridgeco.notices@gmail.com', 'Some Name <x@y.example>', 'a'.repeat(300), 'bad\u0000box\nname', '']) {
    const u = await send('confirm', { rfc_message_id: 'u-' + Math.random().toString(36).slice(2) + '@x', message_id: undefined }, mb);
    t('U: mailbox "' + mb.slice(0, 30).replace(/[\u0000-\u001f]/g, '?') + '" is accepted (never allow-listed)', u.status === 200 && u.json.success === true, u);
  }
  const noKey = await call('POST', '/intake/delivery-email', INTAKE, { from: 'orders@homedepot.com', subject: 'x', body: 'y', mailbox: 'info@bmoremanagement.com' });
  t('C: a request with no message_id, rfc_message_id or gmail_id is a 400', noKey.status === 400 && /required/.test(noKey.json.error));
  const onlyGmail = await call('POST', '/intake/delivery-email', INTAKE, Object.assign({ from: 'orders@homedepot.com', gmail_id: 'ONLYG', mailbox: 'newbox@x.example', received_at: RECV }, { subject: FX.confirm.subject.replace('H2345-678901', 'H7777-000001'), body: FX.confirm.body.replace(/H2345-678901/g, 'H7777-000001') }));
  t('C: gmail_id alone is enough (message_id falls back to it)', onlyGmail.status === 200 && onlyGmail.json.success === true && onlyGmail.json.created === true, onlyGmail.json);
}
{
  // S under a race: both mailboxes post the same email at the same instant
  seed(); store.latency = () => Math.floor(Math.random() * 6);
  const common = { rfc_message_id: 'race-rfc-1@x.example' };
  const [a, b] = await Promise.all([send('confirm', Object.assign({ message_id: 'g1', gmail_id: 'g1' }, common), 'info@bmoremanagement.com'), send('confirm', Object.assign({ message_id: 'g2', gmail_id: 'g2' }, common), 'brett@bmoremanagement.com')]);
  store.latency = () => 0;
  t('S race: both succeed, exactly one active delivery, at most one WO', a.json.success && b.json.success && dels().filter(d => d.Active !== 'FALSE').length === 1 && wos().length <= 1, [dels().map(d => [d.ID, d.Active]), wos().length, a.status, a.json, b.status, b.json]);
  t('S race: Brett is texted once and the tenant is asked once', toAdmin().length === 1 && noticeRows().filter(x => x.Status === 'pending').length === 1, [toAdmin().length, noticeRows().map(x => x.Status)]);
  // a concurrent UPDATE (window email in both mailboxes at once) alerts once
  const w = { subject: FX.window.subject, body: FX.window.body };
  const a0 = toAdmin().length;
  store.latency = () => Math.floor(Math.random() * 6);
  const [c, d] = await Promise.all([send(w, { rfc_message_id: 'race-win@x.example', message_id: 'w1', gmail_id: 'w1' }, 'info@bmoremanagement.com'), send(w, { rfc_message_id: 'race-win@x.example', message_id: 'w2', gmail_id: 'w2' }, 'brett@bmoremanagement.com')]);
  store.latency = () => 0;
  t('S race: the same window email in both mailboxes at once -> both succeed, updated once, Brett texted once', c.json.success && d.json.success && toAdmin().length === a0 + 1 && dels()[0].Expected_Window === '9a-1p', [toAdmin().length - a0, c.json.reason, d.json.reason]);
}

// ── an existing (Phase 0) Deliveries sheet gets the new columns without losing its rows; /deliveries returns the RSVP fields ──
{
  const W2 = await (async () => {   // a fresh copy of the Worker: its per-process "columns are fine" memo is empty, like a freshly deployed Worker meeting the old sheet
    const os = await import('node:os'), path = await import('node:path'), url = await import('node:url');
    const f = path.join(os.tmpdir(), 'worker-w2-' + process.pid + '-' + Date.now() + '.mjs'); fs.writeFileSync(f, src + '\n');
    try { return (await import(url.pathToFileURL(f).href)).default; } finally { try { fs.unlinkSync(f); } catch (_) {} }
  })();
  seed();
  const legacy = ['ID', 'Order_Number', 'Store', 'Item_Type', 'New_Make_Model', 'New_Dims', 'Property_ID', 'Unit_ID', 'Tenant_ID', 'Delivery_Address', 'Expected_Date', 'Expected_Window', 'Onsite_Contact', 'Onsite_Contact_Phone', 'Backup_Contact', 'Backup_Phone', 'Delivery_Notes', 'Linked_WO_IDs', 'Status', 'Source', 'Message_ID', 'Created_Date', 'Active'];
  tab('Deliveries', legacy, [{ ID: '7', Order_Number: 'OLD-1', Store: 'Lowes', Item_Type: 'Range', Property_ID: 'P3', Expected_Date: '2026-10-30', Status: 'Scheduled', Source: 'manual', Active: 'TRUE', Onsite_Contact: 'tenant' }]);
  skew += 70 * 60000;   // past the 10-minute memo of the shared copy as well
  const r0 = await W2.fetch(new Request(BASE + '/intake/delivery-email', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth-Token': INTAKE }, body: JSON.stringify(Object.assign({ from: 'orders@homedepot.com', message_id: 'MSG-LEGACY-1', received_at: RECV, mailbox: 'info@bmoremanagement.com' }, FX.confirm)) }), env, { waitUntil() {} });
  const j0 = await r0.json();
  t('legacy sheet: the first email adds the new columns and saves the row', r0.status === 200 && j0.success && j0.created === true && dels().length === 2, j0);
  const hdr = store.tabs.get('Deliveries')[0];
  t('legacy sheet: every new column now exists (Tenant_RSVP, Tenant_RSVP_At, Tenant_RSVP_Note, Tenant_Notice_Sent_At, Event_Claim, Seen_Message_IDs)', ['Tenant_RSVP', 'Tenant_RSVP_At', 'Tenant_RSVP_Note', 'Tenant_Notice_Sent_At', 'Event_Claim', 'Seen_Message_IDs'].every(c => hdr.indexOf(c) >= 0), hdr);
  t('legacy sheet: the old row is untouched', dels().find(d => d.ID === '7').Order_Number === 'OLD-1' && dels().find(d => d.ID === '7').Status === 'Scheduled');
  const lst = await call('GET', '/deliveries', SECRET);
  const mine = lst.json.deliveries.find(d => d.order_number === 'H2345-678901');
  t('/deliveries returns the RSVP fields for the page', mine && 'tenant_rsvp' in mine && 'tenant_rsvp_at' in mine && 'tenant_rsvp_note' in mine && 'tenant_notice_sent_at' in mine && mine.tenant_rsvp === '' && !!mine.tenant_notice_sent_at, mine);
  const tk = (await tokOfBody(noticeRows()[0].Message_Body));
  await pub('POST', '/delivery/rsvp', { t: tk, answer: 'no', note: 'away' }, '10.6.0.1');
  const lst2 = await call('GET', '/deliveries', SECRET);
  const m2 = lst2.json.deliveries.find(d => d.order_number === 'H2345-678901');
  t('/deliveries shows Declined + time + note, and Brett as the on-site contact', m2.tenant_rsvp === 'Declined' && !!m2.tenant_rsvp_at && m2.tenant_rsvp_note === 'away' && m2.onsite_contact === 'me', m2);
  // UI/Hub contract (PR #431 page rsvp.html + staff screens): exact keys and shapes
  const need = ['tenant_rsvp', 'tenant_rsvp_at', 'tenant_rsvp_note', 'tenant_notice_sent_at', 'tenant_notice_status'];
  t('CONTRACT: /deliveries rows carry exactly these lowercase RSVP keys', need.every(k => k in m2 && typeof m2[k] === 'string'), Object.keys(m2));
  t('CONTRACT: tenant_rsvp is one of "", Confirmed, Declined, Unsure and tenant_rsvp_at is an ISO timestamp', ['', 'Confirmed', 'Declined', 'Unsure'].indexOf(m2.tenant_rsvp) >= 0 && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(m2.tenant_rsvp_at));
  const gc = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tk), undefined, '10.6.0.2');
  t('CONTRACT: GET gives the page first_name, item_type, date_text, window_text, street, current ("" | yes | no | unsure), note, plus delivered / cancelled flags', ['first_name', 'item_type', 'date_text', 'window_text', 'street', 'current', 'note', 'delivered', 'cancelled'].every(k => k in gc.json) && ['', 'yes', 'no', 'unsure'].indexOf(gc.json.current) >= 0 && gc.json.current === 'no' && gc.json.delivered === false && gc.json.cancelled === false, gc.json);
  const gp = await pub('POST', '/delivery/rsvp', { t: tk, answer: 'unsure', note: '' }, '10.6.0.2');
  t('CONTRACT: a good POST returns ok:true with a valid `current`', gp.status === 200 && gp.json.ok === true && ['yes', 'no', 'unsure'].indexOf(gp.json.current) >= 0, gp.json);
  const bad = await pub('GET', '/delivery/rsvp?t=nope', undefined, '10.6.0.3');
  t('CONTRACT: a bad token answers ok:false + expired:true (page shows its "link not working" view)', bad.json.ok === false && bad.json.expired === true);
  await send('delivered');
  const gd = await pub('GET', '/delivery/rsvp?t=' + encodeURIComponent(tk), undefined, '10.6.0.2');
  t('CONTRACT: a delivered delivery returns delivered:true', gd.json.ok === true && gd.json.delivered === true && gd.json.cancelled === false, gd.json);
  const noAuth = await call('GET', '/deliveries', '');
  t('/deliveries still needs the admin secret', noAuth.status === 401);
  const intakeTok = await call('GET', '/deliveries', INTAKE);
  t('INTAKE_TOKEN still cannot read /deliveries', intakeTok.status === 401);
}

// ── N/O. source guards ──
{
  const hs = src.indexOf('// ═══ DELIVERY-EMAIL-HANDLER-START'), he = src.indexOf('// ═══ DELIVERY-EMAIL-HANDLER-END');
  const block = src.slice(pa, he);
  t('handler markers exist', hs > 0 && he > hs);
  t('no swallowing catch in the new code (every catch records or returns the failure)', !/catch\s*\(\s*\w*\s*\)\s*\{\s*(?:\/\/[^\n]*)?\s*\}/.test(block) && !/\.catch\(\s*\(\s*\)\s*=>\s*(?:\{\s*\}|null|undefined)\s*\)/.test(block));
  t('no cron / schedule introduced', !/\bcrons?\b|CronTrigger|\bschedule:/i.test(block.replace(/no cron/gi, '')));
  t('route is wired', /path === '\/intake\/delivery-email'\)\s+return await deliveryEmailIntake\(env, _idEmail \?/.test(src));
  t('token gate allows EXACTLY the two intake paths', /_intakeOk = !!env\.INTAKE_TOKEN\s+&& _tok === env\.INTAKE_TOKEN\s+&& request\.method === 'POST' && \(path === '\/intake\/email' \|\| path === '\/intake\/delivery-email'\);/.test(src));
  t('placeholders for later phases are marked', /PLACEHOLDER \(Phase 2 size check\)/.test(block) && /PLACEHOLDER \(Phase 4 voice routing\)/.test(block));
  t('the staging test token can reach the route only for TEST- message ids / properties', /path === '\/intake\/delivery-email'\) \{\s*const _mid[\s\S]{0,200}startsWith\('TEST-'\)/.test(src));
  t('the one patterns table is a single DEP object', (block.match(/^const DEP = \{/gm) || []).length === 1);
  t('/delivery/rsvp is public at the gate and wired for GET and POST', /'\/delivery\/rsvp',/.test(src.slice(0, 60000)) && /path === '\/delivery\/rsvp'\)\s+return await deliveryRsvpGet\(/.test(src) && /path === '\/delivery\/rsvp'\)\s+return await deliveryRsvpPost\(/.test(src));
  t('RSVP token is bound to the delivery id and signed with WORKER_SECRET (no new secret, no date in it)', /_hmac\('delivery-rsvp\|' \+ String\(id\), env\.WORKER_SECRET\)/.test(src) && !/delivery-rsvp\|' \+ [^)]*(?:Expected_Date|date)/.test(src));
  t('token compare is constant-time', /function deliveryCtEq\(a, b\)[^\n]*\|=/.test(src));
  t('no reminder texts in this build (no sweep that texts unanswered tenants)', !/reminder/i.test(block.replace(/no reminder texts[^\n]*/gi, '')));
  t('BUILD_VERSION bumped', /const BUILD_VERSION = '\d{4}-\d{2}-\d{2}\.\d{2}-[a-z0-9-]+'/.test(src)); // any stamped version: a later build must not break this test
}


// ═════════════ ADDENDUM (Oct 30 2026): co-tenants get the text; a yes given before the window stays; calendar all-day -> timed ═════════════
const CO_PHONE = '+14105550177';
const addCoTenant = (name) => { store.tabs.get('Tenants').push(['T9', 'P1', 'U1', 'TRUE', name, 'Mate', CO_PHONE, '', '', '2025-01-01', '']); WK.__tabCache.clear(); QH.__tabCache.clear(); };
const toCo = () => twilio.filter(x => x.to === CO_PHONE);
const pendingNotices = () => noticeRows().filter(x => x.Status === 'pending');
// A delivery with a date but no window (the "all day" order), a co-tenant in the same unit, the request released at 6pm.
async function coWorld() {
  seed(); await send('confirm', NODATE);
  addCoTenant('Cory' + SEED_NAME);
  const r = await send('scheduled');
  await withClock('2026-10-14T22:05:00Z', () => QH.processQuietHoursQueue(env));
  return r;
}
{
  const r = await coWorld();
  t('CO: the request is queued for BOTH people in the unit (not just the tenant on the row)', r.json.tenant_sms === 'queued' && noticeRows().length === 2 && new Set(noticeRows().map(x => x.Recipient_Phone)).size === 2 && noticeRows().some(x => x.Recipient_Phone === CO_PHONE), noticeRows().map(x => x.Recipient_Phone));
  t('CO: both get the same terse request with their own link to the same delivery', toTenant().length === 1 && toCo().length === 1 && /^New refrigerator ordered\./.test(toCo()[0].body) && /\/r\/1\./.test(toCo()[0].body) && /\/r\/1\./.test(toTenant()[0].body), [toTenant().map(x => x.body), toCo().map(x => x.body)]);
  t('CO: the first-ever text to each number carries its own STOP note', /STOP/i.test(toCo()[0].body) === /STOP/i.test(toTenant()[0].body));
  const n = noticeRows().length;
  await send('scheduled'); await send('confirm');
  t('CO: the same news again does not text either person a second time', noticeRows().length === n);
}
{
  // THE case from Oct 30: said yes while the delivery was all day, then the window is set the same day -> update text, NOT a question; the yes stands.
  await coWorld();
  const tok = await tokOfBody(toTenant()[0].body);
  const ans = await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes', note: 'Cory will be there' }, '10.0.1.1');
  t('KEEP: (setup) tenant said yes while the delivery had no window', ans.json.ok === true && dels()[0].Tenant_RSVP === 'Confirmed' && dels()[0].Expected_Window === '');
  const sentBefore = toTenant().length + toCo().length;
  const w = await send('window');
  const pend = pendingNotices();
  t('KEEP: the yes is kept (not reset) and the note says why', dels()[0].Tenant_RSVP === 'Confirmed' && dels()[0].Tenant_RSVP_Note === 'Cory will be there' && /Tenant answer kept \(Confirmed before the window was known\)/.test(dels()[0].Delivery_Notes) && !/Tenant answer reset/.test(dels()[0].Delivery_Notes), dels()[0]);
  t('KEEP: BOTH people get an update text with the new window, no link and no question', pend.length === 2 && pend.every(x => x.Message_Body === 'Update: refrigerator delivery now 9am-1pm 10/16/26. Thanks for being there, no need to reply.'), pend.map(x => x.Message_Body));
  t('KEEP: the response reports the notice as queued with no warning', w.json.tenant_sms === 'queued' && w.json.warnings.length === 0, w.json);
  await withClock('2026-10-14T22:10:00Z', () => QH.processQuietHoursQueue(env));
  t('KEEP: both phones receive the update at the next window', toTenant().length === 2 && toCo().length === 2 && /^Update: refrigerator delivery now 9am-1pm/.test(toTenant().slice(-1)[0].body) && /^Update: refrigerator delivery now 9am-1pm/.test(toCo().slice(-1)[0].body) && !/http/.test(toCo().slice(-1)[0].body), [toTenant().map(x => x.body), toCo().map(x => x.body)]);
  // ...but a SECOND window change after a specific window was already given is a new question again
  await send('window2');
  const again = pendingNotices();
  t('KEEP: a later window change (a specific time was already known) resets the yes and ASKS again with a link', dels()[0].Tenant_RSVP === '' && /Tenant answer reset \(was Confirmed\)/.test(dels()[0].Delivery_Notes) && again.length === 2 && again.every(x => /^Delivery changed: refrigerator now 11am-3pm 10\/16\/26\. Can you be there\? https:/.test(x.Message_Body)), [dels()[0].Tenant_RSVP, again.map(x => x.Message_Body)]);
}
{
  // Not answered, then the window is set -> they ARE asked, with the specific time (both people)
  await coWorld();
  await send('window');
  const pend = pendingNotices();
  t('ASK: no answer yet + window set -> both get "can you be there?" with the specific window and a link', pend.length === 2 && pend.every(x => /^Delivery changed: refrigerator now 9am-1pm 10\/16\/26\. Can you be there\? https:/.test(x.Message_Body)) && dels()[0].Tenant_RSVP === '', pend.map(x => x.Message_Body));
}
{
  // Said yes, then the DATE moves: the yes was for another day -> reset and ask
  await coWorld();
  const tok = await tokOfBody(toTenant()[0].body);
  await pub('POST', '/delivery/rsvp', { t: tok, answer: 'yes' }, '10.0.1.2');
  await send('reschedule');
  const pend = pendingNotices();
  t('ASK: yes, then a different DATE -> the yes is reset and both are asked again', dels()[0].Tenant_RSVP === '' && /Tenant answer reset \(was Confirmed\)/.test(dels()[0].Delivery_Notes) && pend.length === 2 && pend.every(x => /^Delivery changed:/.test(x.Message_Body) && /Can you be there\?/.test(x.Message_Body)), pend.map(x => x.Message_Body));
}
{
  // Declined / unsure answers are still reset and asked again when a window arrives (unchanged rule)
  await coWorld();
  const tok = await tokOfBody(toTenant()[0].body);
  await pub('POST', '/delivery/rsvp', { t: tok, answer: 'no' }, '10.0.1.3');
  await send('window');
  t('ASK: a Declined tenant is still reset and asked again when the window arrives', dels()[0].Tenant_RSVP === '' && pendingNotices().length === 2 && pendingNotices().every(x => /Can you be there\?/.test(x.Message_Body)));
}
{
  // Single-tenant units behave exactly as before (no extra text, no label noise)
  seed(); await send('confirm');
  t('SOLO: one tenant in the unit -> exactly one request, as before', noticeRows().length === 1 && noticeRows()[0].Recipient_Phone === TENANT_PHONE);
}
{
  // FAULT INJECTION: the co-tenant's text bounces. Tenant on the row still gets theirs, the failure is NAMED and surfaced, never swallowed.
  seed(); await send('confirm', NODATE);
  addCoTenant('Cory' + SEED_NAME); twilioFailTo = CO_PHONE;
  const today = await send('scheduled', { body: FX.scheduled.body.replace('Friday, October 16, 2026', 'Wednesday, October 14, 2026') });
  t('FAULT: the on-row tenant still got the same-day text', toTenant().length === 1 && /ordered/i.test(toTenant()[0].body), toTenant());
  t('FAULT: the co-tenant failure is reported (needs_attention, a warning naming who and why) and the happy path stays quiet', today.json.needs_attention === true && today.json.warnings.some(x => /tenant notice/.test(x) && new RegExp('Cory' + SEED_NAME).test(x)), today.json.warnings);
  twilioFailTo = '';
  seed(); await send('confirm', NODATE); addCoTenant('Cory' + SEED_NAME);
  const ok = await send('scheduled', { body: FX.scheduled.body.replace('Friday, October 16, 2026', 'Wednesday, October 14, 2026') });
  t('FAULT: with nothing forced, both texts go out and no tenant-notice warning appears', toTenant().length === 1 && toCo().length === 1 && !ok.json.warnings.some(x => /tenant notice/.test(x)), ok.json.warnings);
}
{
  // CALENDAR: an all-day event that gets its window must become a timed event (the Oct 29 "Invalid start time" 400)
  seed(); await send('confirm');
  t('CAL: (setup) the order without a window is an all-day event', calEvents.size === 1 && !![...calEvents.values()][0].start.date);
  const w = await send('window');
  const ev = [...calEvents.values()][0];
  t('CAL: window arrives -> event PATCHed to a timed event, no date left behind, status updated (no 400)', w.json.calendar_status === 'updated' && !!ev.start.dateTime && !ev.start.date && !!ev.end.dateTime && !ev.end.date && !(w.json.warnings || []).some(x => /calendar/.test(x)), [w.json.calendar_status, ev.start, ev.end, w.json.warnings]);
}

console.log(`\ndelivery-email-intake: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
