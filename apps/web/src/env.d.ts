/// <reference types="vite/client" />

// Permite importar arquivos .vue como modulos TypeScript
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

// Permite importar arquivos CSS sem erro de tipo
declare module '*.css' {
  const content: string
  export default content
}
