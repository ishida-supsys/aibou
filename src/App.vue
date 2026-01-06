<script setup lang="ts">
import { ref } from "vue";
import Button from "primevue/button";
import Card from "primevue/card";
import InputText from "primevue/inputtext";

const name = ref("");
const greeting = ref("");

function greet() {
  if (name.value) {
    greeting.value = `Hello, ${name.value}!`;
  }
}
</script>

<template>
  <main class="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
    <div class="max-w-2xl mx-auto">
      <h1 class="text-4xl font-bold text-center text-gray-800 dark:text-white mb-8">
        aibou
      </h1>

      <Card class="mb-6">
        <template #title>Setup Complete</template>
        <template #content>
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-2">
              <span class="text-green-500 font-bold">Tauri</span>
              <span class="text-gray-600 dark:text-gray-300">+ Vue + TypeScript</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-blue-500 font-bold">TailwindCSS</span>
              <span class="text-gray-600 dark:text-gray-300">v4</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-purple-500 font-bold">PrimeVue</span>
              <span class="text-gray-600 dark:text-gray-300">with Aura theme</span>
            </div>
          </div>
        </template>
      </Card>

      <Card>
        <template #title>Test Components</template>
        <template #content>
          <div class="flex flex-col gap-4">
            <div class="flex gap-2">
              <InputText v-model="name" placeholder="Enter your name" class="flex-1" />
              <Button label="Greet" @click="greet" />
            </div>
            <p v-if="greeting" class="text-lg text-center text-gray-700 dark:text-gray-200">
              {{ greeting }}
            </p>
          </div>
        </template>
      </Card>
    </div>
  </main>
</template>
