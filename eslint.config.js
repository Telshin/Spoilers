const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = [
	...wikimedia( 'client', 'jquery', 'mediawiki' ),
	{
		files: [ 'Gruntfile.js', 'eslint.config.js' ],
		languageOptions: { sourceType: 'commonjs' }
	}
];
