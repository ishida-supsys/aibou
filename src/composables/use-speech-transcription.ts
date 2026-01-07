import { useSpeechRecognition } from "@vueuse/core";
import { ref, watch } from "vue";

export function useSpeechTranscription() {
  const transcriptText = ref("");
  const isRecognizing = ref(false);
  const errorMessage = ref("");

  const {
    isSupported,
    isFinal,
    result,
    error,
    recognition,
    start: srStart,
    stop: srStop,
  } = useSpeechRecognition({
    lang: "ja-JP",
    continuous: false,
    interimResults: true,
  });

  // 確定結果を蓄積
  watch(isFinal, (final) => {
    if (final && result.value) {
      transcriptText.value += result.value;
    }
  });

  // onendループ：認識終了時に自動再開
  if (recognition) {
    recognition.onend = () => {
      if (isRecognizing.value) {
        srStart();
      }
    };
  }

  // エラーハンドリング
  watch(error, (err) => {
    if (err) {
      // VueUseのerrorはSpeechRecognitionErrorEventを返す
      const errorEvent = err as { error: string; message?: string };
      const errorType = errorEvent.error;
      if (errorType !== "no-speech" && errorType !== "aborted") {
        if (errorType === "audio-capture") {
          errorMessage.value = "マイクが見つかりません";
        } else if (errorType === "not-allowed") {
          errorMessage.value = "マイクの使用が許可されていません";
        } else {
          errorMessage.value = `エラー: ${errorType}`;
        }
        stop();
      }
    }
  });

  function start() {
    transcriptText.value = ""; // テキストリセット
    errorMessage.value = "";
    isRecognizing.value = true;
    srStart();
  }

  function stop() {
    isRecognizing.value = false;
    srStop();
  }

  function toggle() {
    if (isRecognizing.value) {
      stop();
    } else {
      start();
    }
  }

  return {
    transcriptText,
    isRecognizing,
    errorMessage,
    isSupported,
    start,
    stop,
    toggle,
  };
}
