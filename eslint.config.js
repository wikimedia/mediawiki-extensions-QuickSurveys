'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const globals = require( 'globals' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	resources: [ 'resources/**' ],
	jest: [ 'tests/jest/**' ],
	qunit: [ 'tests/qunit/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		'coverage/',
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// jest.config.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.resources,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'object-shorthand': [ 'error', 'always' ]
		}
	},

	// Tests
	{
		files: rootDirs.jest,
		extends: [ wikimedia( 'mediawiki', 'server', 'jest' ) ],
		languageOptions: {
			globals: globals.browser
		},
		rules: {
			'compat/compat': 'off',
			'max-len': 'off'
		}
	},
	{
		files: rootDirs.qunit,
		extends: [ wikimedia( 'mediawiki/qunit' ) ],
		rules: {
			'no-jquery/no-parse-html-literal': 'off',
			'no-jquery/no-class-state': 'off'
		}
	}
] );
