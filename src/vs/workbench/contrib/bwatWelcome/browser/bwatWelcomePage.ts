/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { localize } from '../../../../nls.js';
import { EditorPane } from '../../../browser/parts/editor/editorPane.js';
import { ITelemetryService } from '../../../../platform/telemetry/common/telemetry.js';
import { IThemeService } from '../../../../platform/theme/common/themeService.js';
import { IStorageService } from '../../../../platform/storage/common/storage.js';
import { BwatWelcomeInput } from './bwatWelcomeInput.js';
import { CancellationToken } from '../../../../base/common/cancellation.js';
import { EditorOptions } from '../../../common/editor.js';
import { $, append, clearNode } from '../../../../base/browser/dom.js';
import { ICommandService } from '../../../../platform/commands/common/commands.js';
import { Button } from '../../../../base/browser/ui/button/button.js';
import { attachButtonStyler } from '../../../../platform/theme/common/styler.js';
import { FileAccess } from '../../../../base/common/network.js';
import { onUnexpectedError } from '../../../../base/common/errors.js';

const BWAT_WELCOME_PAGE_BACKGROUND = 'bwatWelcomePage.background';
const BWAT_WELCOME_PAGE_BUTTON_BACKGROUND = 'bwatWelcomePage.buttonBackground';
const BWAT_WELCOME_PAGE_BUTTON_HOVER_BACKGROUND = 'bwatWelcomePage.buttonHoverBackground';

export class BwatWelcomePage extends EditorPane {

	static readonly ID = 'workbench.editor.bwatWelcome';

	private content: HTMLElement | undefined;

	constructor(
		@ITelemetryService telemetryService: ITelemetryService,
		@IThemeService themeService: IThemeService,
		@IStorageService storageService: IStorageService,
		@ICommandService private readonly commandService: ICommandService
	) {
		super(BwatWelcomePage.ID, telemetryService, themeService, storageService);
	}

	override async setInput(input: BwatWelcomeInput, options: EditorOptions | undefined, context: any, token: CancellationToken): Promise<void> {
		await super.setInput(input, options, context, token);
		this.updateContent();
	}

	protected createEditor(parent: HTMLElement): void {
		this.content = $('.bwat-welcome-page');
		parent.appendChild(this.content);
		this.updateContent();
	}

	private async updateContent(): Promise<void> {
		if (!this.content) {
			return;
		}

		clearNode(this.content);

		// Create main container
		const container = append(this.content, $('.bwat-welcome-container'));

		// Logo container
		const logoContainer = append(container, $('.bwat-logo-container'));
		const logo = append(logoContainer, $('img.bwat-logo'));

		// Set logo source based on theme
		const isDark = this.themeService.getColorTheme().type === 'dark';
		const logoPath = isDark
			? 'vs/workbench/contrib/welcomeGettingStarted/common/media/logos/bwat-logo-dark.png'
			: 'vs/workbench/contrib/welcomeGettingStarted/common/media/logos/bwat-logo-light.png';

		logo.src = FileAccess.asBrowserUri(logoPath).toString();
		logo.alt = 'Bwat IDE Logo';

		// Welcome message
		const messageContainer = append(container, $('.bwat-message-container'));
		const title = append(messageContainer, $('.bwat-title'));
		title.textContent = localize('bwatWelcome.title', 'Welcome to Bwat IDE');

		const subtitle = append(messageContainer, $('.bwat-subtitle'));
		subtitle.textContent = localize('bwatWelcome.subtitle', 'Your personal AI Software Engineer');

		// Login button
		const buttonContainer = append(container, $('.bwat-button-container'));
		const loginButton = new Button(buttonContainer, {
			title: localize('bwatWelcome.login', 'Log in'),
			...this.getButtonStyles()
		});

		loginButton.label = localize('bwatWelcome.login', 'Log in');

		this._register(loginButton.onDidClick(() => {
			this.handleLogin();
		}));

		this._register(attachButtonStyler(loginButton, this.themeService));
	}

	private getButtonStyles() {
		return {
			buttonBackground: this.themeService.getColorTheme().getColor(BWAT_WELCOME_PAGE_BUTTON_BACKGROUND),
			buttonHoverBackground: this.themeService.getColorTheme().getColor(BWAT_WELCOME_PAGE_BUTTON_HOVER_BACKGROUND)
		};
	}

	private async handleLogin(): Promise<void> {
		try {
			// For now, this is a placeholder. In the future, this would integrate with actual auth
			await this.commandService.executeCommand('workbench.action.showCommands');
		} catch (error) {
			onUnexpectedError(error);
		}
	}

	override layout(dimension: any): void {
		// Layout is handled by CSS flexbox
	}

	override clearInput(): void {
		if (this.content) {
			clearNode(this.content);
		}
		super.clearInput();
	}
}