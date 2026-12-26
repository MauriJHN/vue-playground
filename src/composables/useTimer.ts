import { ref } from "vue";

export function useTimer() {
  const intervalCounter = ref(0);
  const intervalId = ref<number | null>(null);

  const startInterval = () => {
    if (intervalId.value !== null) return; // Prevent multiple intervals

    intervalId.value = window.setInterval(() => {
      intervalCounter.value += 1;
    }, 1000);
  }

  const stopInterval = () => {
    if (intervalId.value !== null) {
      clearInterval(intervalId.value);
      intervalId.value = null;
    }
  }

  return {
    intervalCounter,
    startInterval,
    stopInterval
  };
}
