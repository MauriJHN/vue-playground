<template>
  <div class="container border border-black-200 rounded p-4 mb-4">
    <h1 class="text-2xl font-bold mb-4">VModel Time Input - Mark 1</h1>
    <p class="mb-2">
      This example demonstrates a time input component that allows users to input hours and minutes. The total time is
      then used to adjust a slider representing a proportion value.
    </p>
    <div class="container mx-auto mb-4">
      <TimeInput v-model:work-time="workTime" v-model:rest-time="restTime" @update:time="handleTimeUpdate" />
    </div>
    <div class="container mx-auto">
      <label>Working {{ Math.round(proportion) }}% of total session</label>
      <br />
      <ReactiveSlider v-model:slider-value="proportion" />
    </div>
  </div>

</template>

<script setup lang="ts">
import TimeInput from '@/components/VModel/TimeInput/Mark1/TimeInput.vue';
import ReactiveSlider from '@/components/VModel/TimeInput/Mark1/ReactiveSlider.vue';
import { ref } from 'vue';

const workTime = ref(0)
const restTime = ref(0)
const proportion = ref(restTime.value / ((workTime.value * 60) + restTime.value) * 100 || 0)

function handleTimeUpdate(workTime: number, restTime: number) {
  proportion.value = (workTime / (workTime + restTime)) * 100 || 0
}

</script>
