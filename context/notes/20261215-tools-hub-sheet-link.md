# Tools & Log: link to the Hub's Google Sheet (Dec 15 2026)

Brett asked for a one-tap link to the Hub sheet's Config tab on the Tools & Log page (he adds Config rows such as `vendor_invoice_v2` by hand).

## What changed
- index.html, Tools & Log (Dev Log) tool list: new tool `hub-sheet` next to "BrettOS Tasks Sheet". Opens the Hub's live Google Sheet in a new tab. Pinnable like the other tools.
- Display only. No Worker change, no data change. The sheet itself still requires Brett's Google sign-in; the ID alone gives no access.

## Pre-build gate
Shapes: `ui`. Y: B33 (same button parts as the neighbouring tool, 44px via existing classes). N: everything else (no data, no messages, no money, no roles). SAFE.

## Silent-failure check
No new code paths that can fail silently: a plain window.open link.

## Late requests
None.

## FEATURE_LOG
- Tools & Log has a "Hub Sheet (Config and all tabs)" link to the live Hub Google Sheet.
