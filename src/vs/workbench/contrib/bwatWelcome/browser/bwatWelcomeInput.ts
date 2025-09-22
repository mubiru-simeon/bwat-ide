/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { URI } from '../../../../base/common/uri.js';
import { EditorInput } from '../../../common/editor.js';
import { ThemeIcon } from '../../../../base/common/themables.js';
import { Codicon } from '../../../../base/common/codicons.js';
import { localize } from '../../../../nls.js';

export const bwatWelcomeInputTypeId = 'workbench.editors.bwatWelcomeInput';

export interface BwatWelcomeEditorOptions {
	readonly pinned?: boolean;
	readonly index?: number;
	readonly preserveFocus?: boolean;
	readonly inactive?: boolean;
}

export class BwatWelcomeInput extends EditorInput {

	static readonly ID = bwatWelcomeInputTypeId;
	static readonly RESOURCE = URI.from({ scheme: 'bwatWelcome', path: 'bwatWelcome' });

	override get typeId(): string {
		return BwatWelcomeInput.ID;
	}

	override get editorId(): string {
		return this.typeId;
	}

	override get resource(): URI {
		return BwatWelcomeInput.RESOURCE;
	}

	constructor(
		options: BwatWelcomeEditorOptions = {}
	) {
		super();
	}

	override getName(): string {
		return localize('bwatWelcome', "Bwat IDE");
	}

	override getIcon(): ThemeIcon {
		return Codicon.heart;
	}

	override matches(other: EditorInput): boolean {
		return other instanceof BwatWelcomeInput;
	}

	override async resolve(): Promise<null> {
		return null;
	}
}

export class BwatWelcomeInputSerializer {

	static readonly ID = BwatWelcomeInput.ID;

	public canSerialize(): boolean {
		return true;
	}

	public serialize(editor: BwatWelcomeInput): string {
		return '';
	}

	public deserialize(instantiationService: any): BwatWelcomeInput {
		return new BwatWelcomeInput();
	}
}