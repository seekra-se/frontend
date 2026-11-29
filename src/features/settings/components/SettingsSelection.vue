<!--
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
-->

<script setup lang="ts">
import { useSettingsStore } from '../stores/settingsStore';
import type { SelectionSetting } from '../types';
import UIIcon from '@/features/icons/components/UIIcon.vue';
import { computed, useId } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const normalizeSelectedValue = function normalizeSelectedValue(value: unknown) {
    if (props.setting.allowMultiple) {
        if (Array.isArray(value)) {
            return value.filter(
                (item): item is string => typeof item === 'string',
            );
        }

        if (typeof value !== 'string') {
            return [];
        }

        return [value];
    }

    if (Array.isArray(value)) {
        return typeof value[0] === 'string' ? value[0] : null;
    }

    return typeof value === 'string' ? value : null;
};

interface Props {
    setting: SelectionSetting;
    path: string;
}

const props = defineProps<Props>();

const store = useSettingsStore();

const optionType = computed(() =>
    props.setting.allowMultiple ? 'checkbox' : 'radio',
);
const selected = computed({
    get: () =>
        normalizeSelectedValue(store.get(props.path) ?? props.setting.default),
    set: (value) => {
        if (value !== null) {
            store.set(props.path, value);
        }
    },
});

const labelId = useId();
</script>

<template>
    <div>
        <div class="label" :id="labelId">
            {{ t(props.setting.i18n) }}
        </div>
        <ul class="options-list" :aria-labelledby="labelId">
            <li v-for="option in props.setting.options" :key="option.name">
                <label
                    class="settings-button"
                    :title="t(option.i18n)"
                    :aria-label="
                        t('settings.selection.option.ariaLabel', {
                            option: t(option.i18n),
                        })
                    "
                >
                    <input
                        :type="optionType"
                        :name="props.path"
                        :value="option.name"
                        class="option-input"
                        v-model="selected"
                    />
                    <div class="option-check-mark-wrapper">
                        <UIIcon
                            class="option-check-mark"
                            name="check-mark"
                            size="1em"
                        />
                    </div>
                    <div class="input-label">
                        {{ t(option.i18n) }}
                    </div>
                </label>
            </li>
        </ul>
    </div>
</template>

<style scoped src="./SettingsButton.css"></style>
<style scoped>
.options-list {
    list-style: none;
    padding: 0;
    margin: 0;
    margin-top: 0.5em;
}

.option-input {
    appearance: none;
    display: none;
}

.option-check-mark-wrapper {
    width: 1em;
    height: 1em;
    display: flex;
    justify-content: center;
    align-items: center;
}

.option-check-mark {
    visibility: hidden;
}

.option-input:checked + .option-check-mark-wrapper .option-check-mark {
    visibility: visible;
}
</style>
