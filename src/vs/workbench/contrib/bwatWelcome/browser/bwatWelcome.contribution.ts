/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { localize, localize2 } from '../../../../nls.js';
import { BwatWelcomeInput, BwatWelcomeInputSerializer } from './bwatWelcomeInput.js';
import { Registry } from '../../../../platform/registry/common/platform.js';
import { EditorExtensions, IEditorFactoryRegistry } from '../../../common/editor.js';
import { MenuId, registerAction2, Action2 } from '../../../../platform/actions/common/actions.js';
import { ServicesAccessor } from '../../../../platform/instantiation/common/instantiation.js';
import { IEditorService, SIDE_GROUP } from '../../../services/editor/common/editorService.js';
import { EditorPaneDescriptor, IEditorPaneRegistry } from '../../../browser/editor.js';
import { SyncDescriptor } from '../../../../platform/instantiation/common/descriptors.js';
import { BwatWelcomePage } from './bwatWelcomePage.js';
import { Categories } from '../../../../platform/action/common/actionCommonCategories.js';

// Import CSS
import './media/bwatWelcome.css';

registerAction2(class extends Action2 {
	constructor() {
		super({
			id: 'workbench.action.openBwatWelcome',
			title: localize2('bwatWelcome', 'Bwat Welcome'),
			category: Categories.Help,
			f1: true,
			menu: {
				id: MenuId.MenubarHelpMenu,
				group: '1_welcome',
				order: 2,
			},
			metadata: {
				description: localize2('bwatWelcomeDescription', 'Opens the Bwat IDE welcome page.')
			}
		});
	}

	public run(accessor: ServicesAccessor, toSide?: boolean) {
		const editorService = accessor.get(IEditorService);

		return editorService.openEditor({
			resource: BwatWelcomeInput.RESOURCE,
			options: { pinned: false }
		}, toSide ? SIDE_GROUP : undefined);
	}
});

Registry.as<IEditorFactoryRegistry>(EditorExtensions.EditorFactory).registerEditorSerializer(BwatWelcomeInput.ID, BwatWelcomeInputSerializer);
Registry.as<IEditorPaneRegistry>(EditorExtensions.EditorPane).registerEditorPane(
	EditorPaneDescriptor.create(
		BwatWelcomePage,
		BwatWelcomePage.ID,
		localize('bwatWelcome', "Bwat Welcome")
	),
	[
		new SyncDescriptor(BwatWelcomeInput)
	]
);