const lucide = require('lucide-react');
const keys = Object.keys(lucide);
const matches = keys.filter(k => k.toLowerCase().includes('link') || k.toLowerCase().includes('git'));
console.log('Matches:', matches);
