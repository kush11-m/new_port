const lucide = require('lucide-react');
const keys = Object.keys(lucide);
console.log('Has Github:', keys.includes('Github'), keys.includes('GitHub'));
console.log('Has Linkedin:', keys.includes('Linkedin'), keys.includes('LinkedIn'));
console.log('Any key with Git:', keys.filter(k => k.toLowerCase().includes('git')));
console.log('Any key with Link:', keys.filter(k => k.toLowerCase().includes('link')));
console.log('Any key with Hub:', keys.filter(k => k.toLowerCase().includes('hub')));
console.log('Any key with In:', keys.filter(k => k.toLowerCase().includes('linkedin') || k.toLowerCase().includes('in')));
