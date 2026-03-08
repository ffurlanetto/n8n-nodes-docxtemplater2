// Loosely based on https://github.com/n8n-io/n8n/blob/master/packages/nodes-base/nodes/Code/JavaScriptSandbox.ts

import EventEmitter from 'events';
// @ts-ignore
import { VM } from 'vm2';

export class JavaScriptTinySandbox extends EventEmitter {
	private readonly vm: VM;

	constructor(
		context: any,
		private jsCode: string,
		options?: any,
	) {
		super();
		this.vm = new VM({
			console: 'redirect',
			wrapper: 'none',
			sandbox: context,
			require: options?.resolver,
			wasm: false,
			strict: true,
		});

		this.vm.on('console.log', (...args: unknown[]) => this.emit('output', ...args));
	}

	async runCode<T = unknown>(): Promise<T> {
		return this.vm.run(this.jsCode, __dirname) as T;
	}
}
