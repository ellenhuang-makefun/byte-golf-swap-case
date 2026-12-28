import { readFileSync, writeFileSync, readdirSync } from 'fs';
const path = readdirSync('/input')[0];
writeFileSync('/output/' + path.slice(0, -2) + 'out', readFileSync('/input/' + path).map(c => ((c | 32) > 96 && (c | 32) < 123 ? c ^ 32 : c)));
