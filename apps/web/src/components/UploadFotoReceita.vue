<template>
  <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-red-400 transition-colors">
    <input
      ref="inputRef"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      class="hidden"
      @change="onFileChange"
    />

    <div v-if="preview" class="mb-4">
      <img :src="preview" alt="Preview" class="w-full h-48 object-cover rounded-lg mx-auto" />
    </div>
    <div v-else class="text-gray-400 mb-4">
      <div class="text-4xl mb-2">📸</div>
      <p class="text-sm">Clique para selecionar uma foto</p>
      <p class="text-xs">JPG, PNG ou WebP — máx. 5MB</p>
    </div>

    <button
      type="button"
      @click="inputRef?.click()"
      class="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors mr-2"
    >
      {{ preview ? 'Trocar foto' : 'Selecionar foto' }}
    </button>

    <button
      v-if="preview && !uploaded"
      type="button"
      @click="upload"
      :disabled="loading"
      class="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors disabled:opacity-50"
    >
      {{ loading ? 'Enviando...' : 'Salvar foto' }}
    </button>

    <p v-if="uploaded" class="text-green-600 text-sm mt-2">✓ Foto salva com sucesso!</p>
    <p v-if="erro" class="text-red-600 text-sm mt-2">{{ erro }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const props = defineProps<{ receitaId: string }>()
const emit = defineEmits<{ (e: 'uploaded', url: string): void }>()

const inputRef = ref<HTMLInputElement | null>(null)
const preview = ref<string | null>(null)
const file = ref<File | null>(null)
const loading = ref(false)
const uploaded = ref(false)
const erro = ref('')

function onFileChange(e: Event) {
  const target = e.target as HTMLInputElement
  if (!target.files?.length) return
  file.value = target.files[0]
  preview.value = URL.createObjectURL(file.value)
  uploaded.value = false
  erro.value = ''
}

async function upload() {
  if (!file.value) return
  loading.value = true
  erro.value = ''
  try {
    const form = new FormData()
    form.append('file', file.value)
    const { data } = await axios.post(`/api/upload/receita/${props.receitaId}`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    uploaded.value = true
    emit('uploaded', data.url)
  } catch {
    erro.value = 'Erro ao enviar foto. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>