<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import Textarea from "primevue/textarea";
import { useSpeechTranscription } from "./composables/use-speech-transcription";

const { transcriptText, isRecognizing, errorMessage, isSupported, toggle } =
  useSpeechTranscription();
</script>

<template>
  <main class="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
    <div class="max-w-2xl mx-auto">
      <h1
        class="text-4xl font-bold text-center text-gray-800 dark:text-white mb-8"
      >
        aibou
      </h1>

      <Card>
        <template #title>音声認識</template>
        <template #content>
          <div class="flex flex-col gap-4">
            <!-- ブラウザ非対応メッセージ -->
            <p v-if="!isSupported" class="text-red-500 text-sm">
              このブラウザはWeb Speech APIに対応していません
            </p>

            <!-- エラーメッセージ -->
            <p v-if="errorMessage" class="text-red-500 text-sm">
              {{ errorMessage }}
            </p>

            <!-- 認識結果表示エリア -->
            <Textarea
              v-model="transcriptText"
              readonly
              rows="8"
              placeholder="マイクボタンを押して音声認識を開始..."
              class="w-full"
              aria-label="音声認識結果"
            />

            <!-- マイクボタン -->
            <div class="flex justify-center">
              <Button
                :icon="
                  isRecognizing ? 'pi pi-spin pi-spinner' : 'pi pi-microphone'
                "
                :severity="isRecognizing ? 'danger' : 'primary'"
                :label="isRecognizing ? '停止' : '開始'"
                :disabled="!isSupported"
                size="large"
                :aria-label="
                  isRecognizing ? '音声認識を停止' : '音声認識を開始'
                "
                @click="toggle"
              />
            </div>
          </div>
        </template>
      </Card>
    </div>
  </main>
</template>
