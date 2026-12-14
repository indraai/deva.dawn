"use strict";
// Dawn Deva Test File
// Copyright ©2000-2026 Quinn Michaels; All rights reserved. 
// Owner Signature Required For Lawful Use.
// Distributed under VLA:13873437456648210835 LICENSE.md
// Saturday, December 12, 2026 - 3:10:59 PM PST

// run with: npm test
import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import Deva from '@indra.ai/deva';
import core from '@indra.ai/deva/package.json' with {type:'json'};
import pkg from './package.json' with {type:'json'};
import DAWN from './index.js';

const DIR = dirname(fileURLToPath(import.meta.url));
const HELP = join(DIR, 'help');
const STAGES = ['start', 'enter', 'done', 'ready'];
const TIERS = ['md5', 'sha256', 'sha512'];
const PLACEHOLDER = /::[a-z-]+::|\{\{(profile|prompt|agent)\.[a-z]+\}\}/;
const PROFILE_FIELDS = ['id', 'name', 'vector', 'title', 'subtitle', 'describe', 'tweet', 'vectors', 'pronouns', 'gender', 'style', 'voice', 'system', 'layout', 'color', 'bgcolor', 'emoji', 'avatar', 'image', 'background', 'owner', 'creator', 'salute', 'warning', 'copyright', 'created', 'updated'];
const HYMNS = ['b1-48-dawn', 'b1-49-dawn', 'b1-92-dawn', 'b1-123-dawn', 'b1-124-dawn', 'b4-51-dawn', 'b4-52-dawn', 'b5-79-dawn', 'b5-80-dawn', 'b6-64-dawn', 'b6-65-dawn', 'b7-75-dawn', 'b7-76-dawn', 'b7-77-dawn', 'b7-78-dawn', 'b10-172-dawn'];

const read = (file) => readFileSync(file, 'utf8');

// every #dawn help target in a help file, as the help() msg it asks for (page or page:part).
const helpTargets = (text) => [...text.matchAll(/#dawn help(?:[ \t]+([^\s]+))?/g)].map(m => (m[1] || 'main').replace(/[.,;]+$/, ''));

// true when the help file exists and holds the requested part between ::BEGIN:PART and ::END:PART.
function helpResolves(msg) {
	const [file, part = 'MAIN'] = msg.split(':');
	const path = join(HELP, `${file}.feecting`);
	if (!existsSync(path)) return false;
	const text = read(path);
	const begin = `::BEGIN:${part.toUpperCase()}`;
	const end = `::END:${part.toUpperCase()}`;
	return text.includes(begin) && text.indexOf(end) > text.indexOf(begin);
}

// stub client built in code: the core VLA for the core check and the agent VLA for Dawn Deva.
const client = (agentVLA = pkg.VLA) => ({
	id: '00000000000000000000',
	key: 'client',
	VLA: structuredClone(core.VLA),
	prompt: {
		emoji: '🧪',
		text: 'client',
		colors: {
			label: {R: 2, G: 229, B: 77},
			text: {R: 2, G: 229, B: 77},
		},
	},
	profile: {
		id: '00000000000000000000',
		name: 'Test Client',
		describe: 'Test client for Dawn Deva',
		lang: 'en',
		locale: 'en-US',
		currency: 'USD',
	},
	features: {
		license: {
			concerns: [],
			global: {},
			devas: {
				dawn: structuredClone(agentVLA),
			},
		},
	},
});

after(async () => {
	if (DAWN._active) await DAWN.stop();
});

test('dawn builds as a Deva and waits offline before init', async () => {
	assert.ok(DAWN instanceof Deva, 'the export is a Deva');
	assert.equal(DAWN.agent().key || DAWN._agent.key, 'dawn', 'agent key is dawn');
	assert.equal(await DAWN.stop(), DAWN._messages.offline, 'stop before init answers offline');
});

test('dawn data has no placeholders left', () => {
	assert.doesNotMatch(JSON.stringify(pkg.data), PLACEHOLDER, 'package.json data');
	assert.doesNotMatch(JSON.stringify(pkg.VLA), PLACEHOLDER, 'package.json VLA');
	assert.doesNotMatch(pkg.copyright, PLACEHOLDER, 'package.json copyright');
});

test('dawn func, methods, and listeners start empty', () => {
	assert.deepEqual(Object.keys(DAWN.func), [], 'func starts empty');
	assert.deepEqual(Object.keys(DAWN.methods), [], 'methods starts empty');
	assert.deepEqual(Object.keys(DAWN.listeners), [], 'listeners starts empty');
	assert.equal(typeof DAWN.onReady, 'function', 'onReady');
});

test('dawn comes online and walks to ready', async () => {
	const prompts = [];
	DAWN.listen('devacore:prompt', packet => prompts.push(packet.text));
	const data = await DAWN.init(client());
	for (const k of STAGES) assert.equal(typeof data[k], 'number', `${k} timestamp`);
	assert.ok(data.start <= data.enter && data.enter <= data.done && data.done <= data.ready, 'stages in order');
	assert.equal(data.value, 'init');
	assert.equal(typeof data.id.uid, 'string', 'uid');
	for (const t of TIERS) assert.equal(typeof data[t], 'string', `${t} hash`);
	assert.ok(prompts.includes(`${DAWN.vars.messages.ready} > VLA:${pkg.VLA.uid}`), 'onReady prompts the ready message');
	assert.ok(DAWN._active, 'the Deva is active');
});

test('dawn info matches the package', () => {
	const info = DAWN.info();
	assert.equal(info.name, '@indra.ai/deva.dawn');
	assert.equal(info.version, pkg.version);
	assert.equal(info.id, pkg.id);
	assert.equal(info.describe, pkg.description);
	assert.equal(info.url, pkg.homepage);
	assert.equal(info.git, pkg.repository.url);
	assert.equal(info.VLA.uid, pkg.VLA.uid);
});

test('dawn agent matches the package', () => {
	const agent = DAWN.agent();
	const profile = pkg.data.agent.profile;
	assert.equal(agent.key, 'dawn');
	assert.equal(pkg.data.agent.key, 'dawn');
	assert.equal(agent.id, pkg.id);
	assert.equal(agent.profile.id, pkg.id);
	assert.equal(agent.profile.name, profile.name);
	assert.equal(agent.profile.owner, 'Quinn Michaels');
	assert.equal(agent.profile.creator, 'Quinn Michaels');
	assert.equal(agent.prompt.text, '#dawn', 'prompt text is #dawn');
});

test('dawn profile carries every field from the package', () => {
	const profile = DAWN.agent().profile;
	const expected = pkg.data.agent.profile;
	for (const field of PROFILE_FIELDS) {
		assert.equal(typeof expected[field], 'string', `package profile has ${field}`);
		assert.ok(expected[field].length > 0, `package profile ${field} is not empty`);
		assert.equal(profile[field], expected[field], `profile.${field} matches the package`);
	}
	assert.equal(profile.pronouns, 'She/Her', 'pronouns');
});

test('dawn utils answer with trimmed text', () => {
	const {translate, parse, process} = DAWN.utils;
	for (const util of [translate, parse, process]) assert.equal(util('  hello  '), 'hello');
});

test('dawn vars include the ready message and empty context', () => {
	assert.equal(DAWN.vars.messages.ready, pkg.data.vars.messages.ready);
	assert.equal(DAWN.vars.messages.ready, '🩷 Dawn Deva Ready');
	assert.deepEqual(DAWN.vars.context, {}, 'context starts empty');
});

test('dawn help files exist: main, corpus, vedas/main, and the sixteen hymns', () => {
	for (const page of ['main', 'corpus', 'vedas/main', ...HYMNS.map(h => `vedas/${h}`)]) {
		assert.ok(existsSync(join(HELP, `${page}.feecting`)), `help/${page}.feecting exists`);
	}
	const hymns = readdirSync(join(HELP, 'vedas')).filter(f => f.endsWith('.feecting') && f !== 'main.feecting').map(f => f.replace(/\.feecting$/, '')).sort();
	assert.deepEqual(hymns, [...HYMNS].sort(), 'vedas holds exactly the sixteen hymns');
});

test('dawn vedas menu links every hymn, and every button points to a help file that exists', () => {
	const menu = read(join(HELP, 'vedas', 'main.feecting'));
	const linked = [...menu.matchAll(/^button\[[^\]]+\]:\s*#dawn help vedas\/(b\d+-\d+-dawn)\s*$/gm)].map(m => m[1]);
	assert.deepEqual([...linked].sort(), [...HYMNS].sort(), 'the menu links each hymn once');
	for (const hymn of linked) assert.ok(existsSync(join(HELP, 'vedas', `${hymn}.feecting`)), `menu button help/vedas/${hymn}.feecting exists`);
});

test('every #dawn help target in the help files resolves to a file and part', () => {
	const files = ['main.feecting', 'corpus.feecting', ...readdirSync(join(HELP, 'vedas')).filter(f => f.endsWith('.feecting')).map(f => join('vedas', f))];
	let count = 0;
	for (const file of files) {
		for (const target of helpTargets(read(join(HELP, file)))) {
			count++;
			assert.ok(helpResolves(target), `help/${file} points to ${target}, which resolves`);
		}
	}
	assert.ok(count > 0, 'the help files carry help targets');
});

test('dawn help pages load through the core help utility', async () => {
	const main = await DAWN.help('main', DIR);
	assert.match(main, /^# \{\{profile\.name\}\}$/m, 'main help heading as in help/main.feecting');
	assert.match(main, /^#bg = \{\{profile\.background\}\}$/m, 'main help uses profile.background');
	const corpus = await DAWN.help('corpus', DIR);
	assert.match(corpus, /^# \{\{profile\.name\}\}$/m, 'corpus help heading');
	const menu = await DAWN.help('vedas/main:menu', DIR);
	assert.match(menu, /^button\[Book 1 Hymn 48\]:#dawn help vedas\/b1-48-dawn$/m, 'vedas menu');
	for (const hymn of HYMNS) {
		const page = await DAWN.help(`vedas/${hymn}`, DIR);
		assert.notEqual(page, DAWN._messages.help_not_found, `vedas/${hymn} loads`);
		assert.match(page, /^# HYMN /m, `vedas/${hymn} has its hymn heading`);
	}
	const license = await DAWN.help('main:license', DIR);
	assert.match(license, new RegExp(`^\\s*uid: ${pkg.VLA.uid}$`, 'm'), 'license uid matches the package');
});

test('dawn stops through the full chain', async () => {
	const data = await DAWN.stop();
	assert.equal(data.key, 'shutdown', 'the chain ends on shutdown');
	assert.equal(data.value, 'dawn');
	assert.equal(DAWN._active, false, 'the Deva is offline after stop');
});

// the refusal check loads a fresh Dawn Deva instance from the same file, so it starts from a clean state.
test('dawn refuses to start with a bad agent VLA', async () => {
	const {default: REFUSE} = await import('./index.js?refuse');
	const prompts = [];
	REFUSE.listen('devacore:prompt', packet => prompts.push(packet.text));
	const result = await REFUSE.init(client({uid: 'bad'}));
	assert.equal(result, REFUSE._messages.checkVLA, 'init answers with the invalid VLA message');
	assert.ok(prompts.includes(REFUSE._messages.checkVLA), 'core prompts the invalid VLA message');
	assert.equal(REFUSE._active, false, 'the Deva stays offline');
});
