const { Readable } = require('node:stream');
const { extract } = require('tar');

// node-gyp 12 uses extract() as the destination of stream.pipeline for downloads.
exports.extract = (options) => {
	if (options.file) return extract(options);
	return async (source) =>
		extract({ ...options, input: Readable.toWeb(source) });
};
