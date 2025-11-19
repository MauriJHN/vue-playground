<template>
  <div class="container mx-auto border rounded">
    <TimeInput v-model="workTime" :label="'Work Time'" :min-range="0" :max-range="100"
      @update:model-value="handleTimeInput" />
    <TimeInput v-model="restTime" :label="'Rest Time'" :min-range="0" :max-range="100"
      @update:model-value="handleTimeInput" />
    <ReactiveSlider v-model="workLoad" :min="0" :max="100" @update:model-value="handleSliderUpdate" />
  </div>
</template>

<script setup lang="ts">
import TimeInput from '@/components/VModel/TimeInput/Mark2/TimeInput.vue';
import ReactiveSlider from './ReactiveSlider.vue';
import { computed, ref, watch } from 'vue';

const workTime = ref(0);
const restTime = ref(0);
const totalTime = computed(() => workTime.value + restTime.value);
const totalTimeRef = ref(workTime.value + restTime.value);
const workLoad = ref(0);

const handleSliderUpdate = (newValue: number) => {
  totalTimeRef.value = workTime.value + restTime.value;
  workTime.value = totalTimeRef.value * (newValue / 100);
  console.log(`Work Time: ${workTime.value}, Total Time: ${totalTimeRef.value}`);
  restTime.value = totalTimeRef.value - workTime.value;
  console.log(`Rest Time: ${restTime.value}`);
};

const handleTimeInput = () => {
  totalTimeRef.value = workTime.value + restTime.value;
  if (totalTimeRef.value === 0) {
    workLoad.value = 0;
  } else {
    workLoad.value = (workTime.value / totalTimeRef.value) * 100;
  }
};
</script>
