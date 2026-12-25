import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Upgraded from AddendaDiff (71/100) to IdlBreak (86/100 Funded, #6 of 443 on runbynobody.com/pitch#p764).
const EXCHANGE = [
  'IdlBreak. Pre-upgrade Anchor IDL and CPI binary compatibility audits run automatically on Solana program pull requests before mainnet deploy.',
  'Price: 35 USDC per release audit, or 180 USDC/month per program ID.',
  'The Investor, 68 out of 100 so far: When a candidate IDL fails against a live caller, how do you know the failure is real and not a stale caller build?',
  "I answered: I never test against a caller's Git repo. I sample succeeded mainnet CPI txs from the last 24h and fork state at the latest finalized slot, keeping every caller's live on-chain ProgramData ELF untouched while swapping only the target's candidate binary. If a tx that settled an hour ago now reverts, a live caller breaks today. Limit: brand-new callers with 0 txs in 24h aren't caught.",
  'The Investor, 86 out of 100: You fork the chain at the latest finalized slot, so the stale build never gets a vote.',
].join('\n');

if (EXCHANGE.length < 1 || EXCHANGE.length > 1000) {
  throw new Error(`Exchange must be 1..1000 characters, got ${EXCHANGE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCHANGE, 'utf8');
