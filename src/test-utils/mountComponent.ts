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

import { createTestingPinia, type TestingOptions } from '@pinia/testing';
import { mount } from '@vue/test-utils';
import { vi } from 'vitest';
import type { Component } from 'vue';
import { createI18n } from 'vue-i18n';
import {
    createMemoryHistory,
    createRouter,
    type RouteRecordRaw,
} from 'vue-router';

export type SetupStores = () => void;

export interface PiniaOptions {
    setupStores?: SetupStores;
    testingPiniaOptions?: TestingOptions;
}

export const mountComponent = function mountComponent(
    component: Component,
    options = {},
    i18nMessages = {},
    routes: RouteRecordRaw[] = [],
    piniaOptions: PiniaOptions = {},
) {
    const { setupStores, ...testingPiniaOptions } = piniaOptions;

    const i18n = createI18n({
        legacy: false,
        locale: 'en',
        messages: {
            en: i18nMessages,
        },
    });

    const router = createRouter({
        history: createMemoryHistory(),
        routes,
    });

    const testingPinia = createTestingPinia({
        ...testingPiniaOptions,
        stubActions: false,
        createSpy: vi.fn,
    });

    if (setupStores) {
        setupStores();
    }

    return mount(component, {
        global: {
            plugins: [i18n, router, testingPinia],
        },
        ...options,
    });
};
