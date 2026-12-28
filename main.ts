import { readFileSync, writeFileSync, readdirSync } from 'fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file).map(c => ((c | 32) > 96 && (c | 32) < 123 ? c ^ 32 : c)));
