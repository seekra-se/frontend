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

import type { BaseValue } from '../types';
import { defineStore } from 'pinia';
import { reactive } from 'vue';

export const useSettingsStore = defineStore(
    'settings',
    () => {
        // Settings are addressed by dynamically constructed paths (for example
        // `appearance.theme`), so the object needs an index signature.
        const settings = reactive<Record<string, BaseValue>>({});

        const set = function set(key: string, value: BaseValue): void {
            settings[key] = value;
        };

        const get = function get(key: string): BaseValue | undefined {
            return settings[key];
        };

        const remove = function remove(key: string): void {
            delete settings[key];
        };

        const clear = function clear(): void {
            Object.keys(settings).forEach((key) => delete settings[key]);
        };

        return { set, get, remove, clear, settings };
    },
    {
        persist: true,
    },
);
