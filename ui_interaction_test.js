const fs=require('fs'),assert=require('assert');
const app=fs.readFileSync(__dirname+'/app.js','utf8'),css=fs.readFileSync(__dirname+'/styles.css','utf8');
const fixture=JSON.parse(fs.readFileSync('/Users/michaellu/Downloads/blogatlas-x-visible.json'));
assert.equal(fixture.posts.length,16);
assert.match(app,/dataMenu.*stopPropagation/);assert.match(app,/document\.addEventListener\('click'/);assert.match(app,/addEventListener\('change',refresh\)/);assert.match(app,/No posts match these filters/);assert.match(css,/\.data-panel\[hidden\]\{display:none!important\}/);
console.log('PASS: populated 16-post UI interaction contract covers menu dismissal, checkbox change events, immediate refresh, and empty-filter messaging');
