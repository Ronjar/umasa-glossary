import { compile, define_grammar } from '@twinkleplop/core/compile';
import { create_language, to_html } from '@twinkleplop/core';
import { code_rules, create_c_reclassifiers, shared_states } from '@twinkleplop/c';

const javaKeywords = [
	'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
	'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
	'extends', 'false', 'final', 'finally', 'float', 'for', 'goto', 'if',
	'implements', 'import', 'instanceof', 'int', 'interface', 'long', 'native',
	'new', 'null', 'package', 'private', 'protected', 'public', 'record',
	'return', 'sealed', 'short', 'static', 'strictfp', 'super', 'switch',
	'synchronized', 'this', 'throw', 'throws', 'transient', 'true', 'try',
	'var', 'void', 'volatile', 'while', 'yield', 'String'
];

const processingKeywords = [
	...javaKeywords,
	'color', 'PImage', 'PVector', 'PFont', 'PShape', 'PGraphics',
	'Table', 'XML', 'JSONObject', 'JSONArray',
	'width', 'height', 'mouseX', 'mouseY', 'pmouseX', 'pmouseY',
	'mousePressed', 'mouseButton', 'key', 'keyCode', 'keyPressed',
	'frameCount', 'frameRate', 'focused',
	'PI', 'HALF_PI', 'QUARTER_PI', 'TWO_PI', 'TAU',
	'CENTER', 'CORNER', 'CORNERS', 'RADIUS', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM',
	'RGB', 'HSB', 'CLOSE', 'OPEN', 'P2D', 'P3D'
];

function buildLanguage(name, keywords) {
	const raw_grammar = define_grammar({
		name,
		states: {
			...shared_states(keywords, true),
			code: { rules: code_rules(keywords, true) }
		}
	});

	const reclassifiers = create_c_reclassifiers(true);
	const grammar = compile(raw_grammar);
	const tokenize = create_language(grammar, reclassifiers);

	function language(options) {
		const tok = tokenize(options);
		return (input, render) => to_html(input, tok(input, render), render);
	}

	return { grammar, language, raw_grammar, reclassifiers, tokenize };
}

export const java = buildLanguage('java', javaKeywords);
export const processing = buildLanguage('processing', processingKeywords);