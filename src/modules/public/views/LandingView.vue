<template>
  <DefaultLayout>
    <div class="relative overflow-hidden">
      <div class="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl"></div>
      <div class="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-primary/10 blur-3xl"></div>
      <div class="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-12">
      <header class="flex flex-col gap-10">
        <nav class="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-brand-mist/60 bg-white/80 px-6 py-4 shadow-sm backdrop-blur">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-2xl bg-brand-primary"></div>
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">
                Influencer Smart App
              </p>
              <p class="text-sm text-slate-500">Plataforma de influencer marketing en Latam</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-4 text-sm font-medium text-slate-600">
            <a class="hover:text-brand-primary" href="#como-funciona">Como funciona</a>
            <a class="hover:text-brand-primary" href="#modelo">Modelo</a>
            <a class="hover:text-brand-primary" href="#roles">Roles</a>
            <RouterLink class="hover:text-brand-primary" to="/login">Login</RouterLink>
            <RouterLink class="hover:text-brand-primary" to="/register">Registro</RouterLink>
          </div>
        </nav>

        <div class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div class="space-y-6">
            <span
              class="inline-flex items-center gap-2 rounded-full border border-brand-sky/40 bg-brand-sky/15 px-4 py-1 text-xs font-semibold uppercase text-brand-primary"
            >
              Beta en construccion
            </span>
            <h1 class="text-4xl font-semibold text-brand-ink md:text-5xl">
              Conecta empresas con influencers en Latinoamerica, sin fricciones.
            </h1>
            <p class="text-base text-slate-600 md:text-lg">
              Descubre, filtra y negocia campañas de marketing en un solo lugar. La plataforma
              centraliza el proceso y permite cerrar acuerdos fuera del sistema en esta fase
              inicial, con total control del flujo comercial.
            </p>
            <div class="flex flex-wrap gap-4">
              <RouterLink
                class="rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20"
                to="/register?role=company"
              >
                Soy empresa
              </RouterLink>
              <RouterLink
                class="rounded-full border border-brand-primary px-6 py-3 text-sm font-semibold text-brand-primary"
                to="/register?role=influencer"
              >
                Soy influencer
              </RouterLink>
            </div>
            <div class="flex flex-wrap gap-6 text-sm text-slate-500">
              <div>
                <p class="text-xl font-semibold text-brand-ink">+10 nichos</p>
                <p>Segmentacion avanzada</p>
              </div>
              <div>
                <p class="text-xl font-semibold text-brand-ink">Chat en tiempo real</p>
                <p>Negociacion estructurada</p>
              </div>
              <div>
                <p class="text-xl font-semibold text-brand-ink">Pagos externos</p>
                <p>Flexibilidad para el deal</p>
              </div>
            </div>
          </div>

          <div class="rounded-3xl border border-brand-mist bg-white p-8 shadow-xl shadow-brand-ink/5">
            <p class="text-sm font-semibold uppercase text-slate-500">Flujo principal</p>
            <ol class="mt-6 space-y-5 text-sm text-slate-600">
              <li class="flex gap-4">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-primary"></span>
                Registro y onboarding por rol (obligatorio para operar).
              </li>
              <li class="flex gap-4">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-primary"></span>
                Discovery con filtros por nicho, seguidores y ubicacion.
              </li>
              <li class="flex gap-4">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-primary"></span>
                Apertura de chat y propuesta formal dentro de la conversacion.
              </li>
              <li class="flex gap-4">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-primary"></span>
                Cierre del deal fuera de la plataforma en esta V1.
              </li>
            </ol>
          </div>
        </div>
      </header>

      <section id="como-funciona" class="grid gap-6 lg:grid-cols-3">
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-brand-ink">Discovery inteligente</h3>
          <p class="mt-3 text-sm text-slate-600">
            Filtra por nicho, engagement, ubicacion y seguidores para encontrar el match perfecto.
          </p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-brand-ink">Chat + propuesta formal</h3>
          <p class="mt-3 text-sm text-slate-600">
            Conversaciones en tiempo real con un componente de propuesta estructurada (tarifas,
            entregables y fechas).
          </p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-brand-ink">Control por creditos</h3>
          <p class="mt-3 text-sm text-slate-600">
            Sistema de creditos y umbral minimo para asegurar recurrencia y evitar fugas.
          </p>
        </div>
      </section>

      <section id="modelo" class="rounded-3xl border border-brand-mist bg-white p-8 shadow-sm">
        <div class="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 class="text-2xl font-semibold text-brand-ink">Modelo hibrido: Suscripcion + Creditos</h2>
            <p class="mt-4 text-sm text-slate-600">
              Las empresas mantienen acceso con una suscripcion mensual y consumen creditos para
              iniciar conversaciones. Los influencers acceden via suscripcion con un primer mes
              de prueba.
            </p>
            <ul class="mt-6 space-y-3 text-sm text-slate-600">
              <li class="flex gap-3">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-success"></span>
                Bono de bienvenida: $10 en creditos para empresas.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-warn"></span>
                Umbral minimo de $5 para mantener chats activos.
              </li>
              <li class="flex gap-3">
                <span class="mt-1 h-2 w-2 rounded-full bg-brand-accent"></span>
                Recargas inmediatas reactivan el acceso completo.
              </li>
            </ul>
          </div>
          <div class="rounded-2xl border border-brand-sky/40 bg-brand-sky/10 p-6">
            <p class="text-sm font-semibold uppercase text-brand-primary">Pagos</p>
            <p class="mt-4 text-sm text-slate-600">
              Stripe Billing para suscripciones y Stripe Checkout para compra de creditos, con
              webhooks sincronizando el saldo en tiempo real.
            </p>
          </div>
        </div>
      </section>

      <section id="roles" class="grid gap-6 lg:grid-cols-3">
        <div class="rounded-2xl border border-brand-mist bg-white p-6">
          <h3 class="text-lg font-semibold text-brand-ink">Empresa</h3>
          <p class="mt-3 text-sm text-slate-600">
            Gestiona propuestas, busca influenciadores y negocia campanias con herramientas
            avanzadas.
          </p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6">
          <h3 class="text-lg font-semibold text-brand-ink">Influencer</h3>
          <p class="mt-3 text-sm text-slate-600">
            Crea un perfil profesional, recibe propuestas y define tarifas base por contenido.
          </p>
        </div>
        <div class="rounded-2xl border border-brand-mist bg-white p-6">
          <h3 class="text-lg font-semibold text-brand-ink">Admin</h3>
          <p class="mt-3 text-sm text-slate-600">
            Controla parametros economicos, usuarios y reglas globales de la plataforma.
          </p>
        </div>
      </section>

      <section id="cta" class="rounded-3xl bg-brand-ink px-8 py-10 text-white shadow-xl shadow-brand-ink/20">
        <div class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 class="text-3xl font-semibold">Listo para centralizar tu influencer marketing?</h2>
            <p class="mt-4 text-sm text-white/70">
              Sumate a la beta y recibe acceso prioritario a la plataforma cuando lancemos la V1.
            </p>
          </div>
          <div class="flex flex-wrap gap-4 lg:justify-end">
            <RouterLink
              class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-ink"
              to="/register"
            >
              Solicitar demo
            </RouterLink>
            <RouterLink
              class="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white"
              to="/login"
            >
              Contactar equipo
            </RouterLink>
          </div>
        </div>
      </section>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
import DefaultLayout from "../../../layouts/DefaultLayout.vue";
</script>

