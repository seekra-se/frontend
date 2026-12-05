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

import type { NonEmptyArray } from '@/utils/nonEmptyArray';

export type BaseValue = boolean | number | string | string[];

interface BaseSetting {
    name: string;
    i18n: string;
    default?: BaseValue;
}

export interface TopLevelSection extends BaseSetting {
    content: Setting[];
}

export interface Section extends TopLevelSection {
    type: 'section';
}

export interface BooleanSetting extends BaseSetting {
    type: 'bool';
    default?: boolean;
}

export interface NumberSetting extends BaseSetting {
    type: 'number';
    default?: number;
}

export interface StringSetting extends BaseSetting {
    type: 'string';
    default?: string;
}

export type InputSetting = NumberSetting | StringSetting;

interface BaseSelectionSetting extends BaseSetting {
    type: 'selection';
    allowMultiple?: boolean;
    options: SelectionOptions;
}

interface SingleOptionSelectionSetting extends BaseSelectionSetting {
    allowMultiple?: false;
    default?: SelectionOptions[number]['name'];
}

interface AllowMultipleSelectionSetting extends BaseSelectionSetting {
    allowMultiple: true;
    default?: SelectionOptions[number]['name'][];
}

export type SelectionSetting =
    AllowMultipleSelectionSetting | SingleOptionSelectionSetting;

export interface SelectionOption {
    i18n: string;
    name: string;
}

export type SelectionOptions = NonEmptyArray<SelectionOption>;

export type Setting =
    Section | BooleanSetting | NumberSetting | StringSetting | SelectionSetting;

export type TopLevelSections = TopLevelSection[];

export interface SettingsConfig {
    contents: TopLevelSections;
}
