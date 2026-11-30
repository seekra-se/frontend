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
import UIIcon from '@/features/icons/components/UIIcon.vue';

interface Emits {
    (e: 'click', event: Event): void;
}

const emit = defineEmits<Emits>();

const click = function click(event: Event) {
    emit('click', event);
};
</script>

<template>
    <button class="button sidebar-expand-button">
        <UIIcon name="sidebar-expand" @click="click" />
    </button>
</template>

<style scoped>
.sidebar-expand-button {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 4px;
    border-radius: 10px;
}
</style>
