import * as vscode from 'vscode';

function compressSql(text: string): string {
	return text
		.replace(/\r\n/g, '\n')
		.replace(/[\n\t]+/g, ' ')
		.replace(/ +/g, ' ')
		.trim();
}

export function activate(context: vscode.ExtensionContext) {
	console.log('[SQLine] Extension activated!');

	const disposable = vscode.commands.registerCommand('sqline.compressSql', () => {
		console.log('[SQLine] Command executed!');
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			vscode.window.showErrorMessage('No active editor found');
			return;
		}

		const selection = editor.selection;
		if (selection.isEmpty) {
			vscode.window.showErrorMessage('No text selected — select SQL text first');
			return;
		}

		const selectedText = editor.document.getText(selection);
		const compressed = compressSql(selectedText);

		vscode.env.clipboard.writeText(compressed).then(() => {
			const preview = compressed.length > 80
				? compressed.slice(0, 80) + '...'
				: compressed;
			vscode.window.showInformationMessage(
				`Copied! ${selectedText.length} → ${compressed.length} chars: "${preview}"`
			);
		});
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}
