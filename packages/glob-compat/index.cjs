// rimraf calls glob directly and @electron/asar promisifies glob.glob.
const { callbackify } = require('node:util');
const { glob, globSync, hasMagic } = require('glob');

const legacyGlob = callbackify(glob);
module.exports = Object.assign(legacyGlob, {
	glob: legacyGlob,
	sync: globSync,
	hasMagic,
});
