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

import type {
    SelectionOptions,
    Setting,
    SettingsConfig,
    TopLevelSection,
} from '../types';

export const assertString = function assertString(value: string, path: string) {
    if (value.trim() === '') {
        throw new Error(`[settings] "${path}" must be a non-empty string`);
    }
};

export const validateSelectionOptions = function validateSelectionOptions(
    options: SelectionOptions,
    path: string,
) {
    options.forEach((opt, i) => {
        assertString(opt.name, `${path}.options[${i}].name`);
        assertString(opt.i18n, `${path}.options[${i}].i18n`);
    });
};

export const validateEntry = function validateEntry(
    entry: Setting,
    path: string = '',
) {
    assertString(entry.name, `${path}.name`);
    assertString(entry.i18n, `${path}.i18n`);

    if (entry.type === 'section') {
        entry.content.forEach((child, i) =>
            validateEntry(child, `${path}.content[${i}]`),
        );
        return;
    }

    if (entry.type === 'selection') {
        validateSelectionOptions(entry.options, path);
    }

    if (entry.default !== undefined && entry.type === 'selection') {
        if (entry.allowMultiple) {
            const allOptions = entry.options.map((option) => option.name);
            entry.default.forEach((defaultValue, index) => {
                if (!allOptions.includes(defaultValue)) {
                    throw new Error(
                        `[settings] option "${path}.default[${index}]" does not exist`,
                    );
                }
            });
        } else {
            if (
                !entry.options
                    .map((option) => option.name)
                    .includes(entry.default)
            ) {
                throw new Error(
                    `[settings] option "${path}.default" does not exist`,
                );
            }
        }
    }
};

export const validateFirstLevelSection = function validateFirstLevelSection(
    section: TopLevelSection,
    path: string,
) {
    section.content.forEach((entry, i) =>
        validateEntry(entry, `${path}.content[${i}]`),
    );
};

/**
 * Validates a raw settings config object.
 * @param {unknown} raw
 * @returns {{ valid: true, config: import('../types/settingsConfig').SettingsConfig } | { valid: false, error: string }}
 */
export const validateSettingsConfig = function validateSettingsConfig(
    raw: SettingsConfig,
) {
    raw.contents.forEach((entry, i) =>
        validateFirstLevelSection(entry, `contents[${i}]`),
    );
};
