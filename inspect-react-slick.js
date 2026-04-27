const m = require('react-slick');
console.log('keys', Object.keys(m));
console.log('default type', typeof m.default);
console.log('default keys', m.default ? Object.keys(m.default).slice(0, 10) : []);
console.log('m', m);
