/*
Copyright 2026 Seekra

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import { getNavigatorLanguage } from '../i18n/utils/navigatorLanguage';
import type { SettingsConfig } from './types';
import { mapNonEmpty } from '@/utils/nonEmptyArray';
import { fallbackLocale, SUPPORTED_LANGUAGES } from '@/i18n';

let defaultLanguage;
{
    const navigatorLanguage = getNavigatorLanguage();
    if (SUPPORTED_LANGUAGES.includes(navigatorLanguage)) {
        defaultLanguage = navigatorLanguage;
    } else {
        defaultLanguage = fallbackLocale;
    }
}

const settings: SettingsConfig = {
    contents: [
        {
            name: 'general',
            i18n: 'settings.settings.general.title',
            content: [
                {
                    name: 'language',
                    type: 'selection',
                    i18n: 'settings.settings.general.settings.language.title',
                    default: defaultLanguage,
                    options: mapNonEmpty(SUPPORTED_LANGUAGES, (language) => ({
                        name: language,
                        i18n: `preferences.locale.languages.${language}`,
                    })),
                },
            ],
        },
        {
            name: 'appearance',
            i18n: 'settings.settings.appearance.title',
            content: [
                {
                    name: 'colorScheme',
                    type: 'selection',
                    i18n: 'settings.settings.appearance.contents.colorScheme.title',
                    default: 'auto',
                    options: [
                        {
                            name: 'auto',
                            i18n: 'settings.settings.appearance.contents.colorScheme.options.auto',
                        },
                        {
                            name: 'light',
                            i18n: 'settings.settings.appearance.contents.colorScheme.options.light',
                        },
                        {
                            name: 'dark',
                            i18n: 'settings.settings.appearance.contents.colorScheme.options.dark',
                        },
                    ],
                },
            ],
        },
    ],
};

export default settings;
