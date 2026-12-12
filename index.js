"use strict";
// Dawn Deva
// Copyright ©2000-2026 Quinn Michaels; All rights reserved. 
// Owner Signature Required For Lawful Use.
// Distributed under VLA:13873437456648210835 LICENSE.md
// Saturday, December 12, 2026 - 3:10:59 PM PST

import Deva from '@indra.ai/deva';

import pkg from './package.json' with {type:'json'};
const {agent, vars} = pkg.data;

import {methods} from './methods/index.js';
import {func} from './func/index.js';

// set the __dirname
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';    
const __dirname = dirname(fileURLToPath(import.meta.url));

const info = {
	id: pkg.id,
	name: pkg.name,
	version: pkg.version,
	author: pkg.author,
	describe: pkg.description,
	dir: __dirname,
	url: pkg.homepage,
	git: pkg.repository.url,
	bugs: pkg.bugs.url,
	license: pkg.license,
	VLA: pkg.VLA,
	copyright: pkg.copyright
};

const DawnDeva = new Deva({
	info,
	agent,
	vars,
	utils: {
		translate(input) {return input.trim();},
		parse(input) {return input.trim();},
		process(input) {return input.trim();},
	},
	listeners: {},
	modules: {},
	devas: {},
	func: {},
	methods: {},
	onReady(data, resolve) {
		const {VLA} = this.info();
		this.prompt(`${this.vars.messages.ready} > VLA:${VLA.uid}`);
		return resolve(data);
	},
});
export default DawnDeva
