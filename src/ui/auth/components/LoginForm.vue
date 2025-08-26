<template>
  <div class="flex items-center justify-center p-4 mt-10">
    <div class="w-full max-w-md">
      <n-form class="bg-white p-8 rounded-lg shadow-lg w-full" @submit.prevent="onSubmit">
        <h2 class="text-2xl font-bold mb-6 text-center text-cyan-950">Iniciar Sesión</h2>

        <n-form-item
          label="Email"
          :feedback="errors.email"
          :validation-status="errors.email ? 'error' : 'success'"
        >
          <n-input v-model:value="email" v-bind="emailAttrs" placeholder="Email" clearable />
        </n-form-item>

        <n-form-item
          label="Contraseña"
          :feedback="errors.password"
          :validation-status="errors.password ? 'error' : 'success'"
        >
          <n-input
            type="password"
            v-model:value="password"
            v-bind="passwordAttrs"
            placeholder="Contraseña"
            clearable
          />
        </n-form-item>
        <div class="flex justify-center m-2">
          <span class="text-cyan-950">
            ¿No tienes cuenta?
            <router-link to="/register" class="text-blue-600 underline hover:text-blue-800">
              Regístrate
            </router-link>
          </span>
        </div>
        <div class="flex items-center justify-center">
          <n-button type="primary" size="large" attr-type="submit" class="mt-6"> Entrar </n-button>
        </div>
      </n-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as yup from 'yup'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import { NForm, NFormItem, NInput, NButton } from 'naive-ui'
import { inject } from 'vue'
import type { Store } from '@/domain/stores/store'

const store = inject<Store>('store')!
const { auth, loginUser } = store.auth

const schema = toTypedSchema(
  yup.object({
    email: yup.string().required('El email es obligatorio'),
    password: yup
      .string()
      .required('La contraseña es obligatoria')
      .min(6, 'La contraseña debe tener al menos 6 caracteres'),
  }),
)

const { errors, defineField, handleSubmit, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    email: '',
    password: '',
  },
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')

const onSubmit = handleSubmit(async (values) => {
  try {
    console.log('LoginForm auth:', auth.value)
    await loginUser({
      email: values.email,
      password: values.password,
    })
    resetForm()
    console.log('Usuario logueado exitosamente:', auth.value)
    alert('Usuario logueado exitosamente.')
  } catch (error) {
    console.log(error)
  }
})
</script>
