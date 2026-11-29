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

import type { Section, Setting } from '../types';

export const getSetting = function getSetting(
    name: string,
    settings: Setting[],
): Setting | null {
    return settings.filter((setting) => setting.name === name)[0] ?? null;
};

export const getSettingRecursively = function getSettingRecursively(
    sectionPath: string[],
    settings: Setting[],
): Setting | null {
    const oneSettingsLevel = function oneSettingsLevel(
        cursor: string[],
        acc: Section,
    ): Setting | null {
        const setting = getSetting(cursor[0], acc.content);
        if (!setting) return null;

        if (!('type' in setting) || setting.type === 'section') {
            const newCursor = cursor.slice(1, cursor.length);

            if (newCursor.length !== 0) {
                return oneSettingsLevel(
                    cursor.slice(1, cursor.length),
                    setting,
                );
            } else {
                return setting;
            }
        } else if (cursor.length <= 1) {
            return setting;
        } else {
            return null;
        }
    };
    return oneSettingsLevel(sectionPath, {
        type: 'section',
        content: settings,
        name: '',
        i18n: '',
    });
};
