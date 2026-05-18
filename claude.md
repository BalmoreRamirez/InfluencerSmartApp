# Plataforma de Influencer Marketing LATAM

## Documento funcional + lógica de negocio + arquitectura inicial

------------------------------------------------------------------------

# 1. Resumen del negocio

Esta plataforma conecta empresas con influencers en Latinoamérica.

Centraliza:

-   búsqueda de influencers
-   campañas publicitarias
-   briefs
-   negociación
-   chat interno
-   entregas
-   métricas

Es un marketplace + workspace.

------------------------------------------------------------------------

# 2. Modelo de monetización

La plataforma monetiza de dos formas.

## Empresas: compra de créditos

Las empresas no pagan suscripción mensual.

Compran créditos dentro de la plataforma.

Ejemplo:

-   paquete básico = \$100 créditos
-   paquete pro = \$300 créditos
-   paquete enterprise = \$1000 créditos

Uso:

Los créditos se consumen en acciones como:

-   crear campañas premium
-   invitar influencers
-   desbloquear contactos
-   campañas destacadas
-   analytics premium

Ejemplo:

Empresa compra: 100 créditos

Campaña consume: - crear campaña: 10 - invitar influencer: 5 - destacar
campaña: 15

Saldo restante: 70 créditos

Ventajas: - modelo prepago - flujo de caja inmediato - evita churn
mensual empresas

------------------------------------------------------------------------

## Influencers: suscripción mensual

Influencers pagan membresía para usar plataforma.

Ejemplo:

-   mensual = \$50

Beneficios:

-   recibir invitaciones ilimitadas
-   aplicar a campañas premium
-   analytics avanzados
-   perfil destacado
-   badge verificado
-   prioridad en matching

Sin suscripción:

-   acceso limitado
-   campañas restringidas

Ventaja: ingreso recurrente mensual.

------------------------------------------------------------------------

# 3. Actores

## Empresa

Puede:

-   crear campañas
-   crear briefs
-   invitar influencers
-   negociar
-   aprobar contenido
-   pagar

------------------------------------------------------------------------

## Influencer

Puede:

-   crear perfil
-   negociar
-   enviar contenido
-   publicar
-   recibir pagos

------------------------------------------------------------------------

# 4. Flujo empresa

## Registro

Campos: - nombre - email - password - industria

------------------------------------------------------------------------

## Compra créditos

Empresa compra créditos.

Ejemplo: \$100 = 100 créditos

Se crea wallet.

Campos: - balance - transactions

------------------------------------------------------------------------

## Crear campaña

Consume créditos.

Ejemplo: crear campaña = 10 créditos

------------------------------------------------------------------------

## Crear brief

Incluye:

-   target
-   CTA
-   hashtags
-   deliverables
-   restricciones

------------------------------------------------------------------------

## Invitar influencers

Cada invitación consume créditos.

Ejemplo: invitar = 5 créditos

Sistema crea: - campaign_influencer - conversation

------------------------------------------------------------------------

## Negociación

Chat contextual.

Estados: - pending - negotiating - accepted

------------------------------------------------------------------------

## Revisión

Empresa:

-   approve
-   request changes

------------------------------------------------------------------------

## Publicación

Estado: published

------------------------------------------------------------------------

## Métricas

Dashboard: - clicks - reach - conversions

------------------------------------------------------------------------

## Pago

Finaliza campaña.

Estado: completed

------------------------------------------------------------------------

# 5. Flujo influencer

## Registro

Campos: - nombre - email - password

------------------------------------------------------------------------

## Suscripción

Debe pagar mensualidad.

Ejemplo: \$50 mensual

Estados: - active - expired - cancelled

Sin suscripción: funcionalidad limitada.

------------------------------------------------------------------------

## Perfil

Completa: - followers - engagement - nicho - media kit

------------------------------------------------------------------------

## Recibir invitaciones

Puede: - aceptar - rechazar - negociar

------------------------------------------------------------------------

## Chat

Contextual por campaña.

------------------------------------------------------------------------

## Producción

Crear contenido.

------------------------------------------------------------------------

## Submission

Subir contenido.

------------------------------------------------------------------------

## Revisión

Corregir cambios.

------------------------------------------------------------------------

## Publicación

------------------------------------------------------------------------

## Cobro

------------------------------------------------------------------------

# 6. Chat interno

Cada campaign_influencer crea:

1 conversation

No hay chat global.

Relación:

Campaign → Campaign Influencer → Conversation → Messages

Tipos: - text - file - image - system

------------------------------------------------------------------------

# 7. Lifecycle

pending → negotiating → accepted → draft_submitted → changes_requested →
approved → published → completed

------------------------------------------------------------------------

# 8. Base de datos (DBML)

``` dbml
Project influencer_marketing_platform {
  database_type: "PostgreSQL"
}

// --- SECCIÓN: EMPRESAS Y WALLET ---

Table companies {
  id uuid [pk]
  name varchar
  email varchar [unique]
  password varchar
  industry varchar
  created_at timestamp [default: `now()`]
}

Table company_wallets {
  id uuid [pk]
  company_id uuid [unique]
  balance int [default: 0]
  updated_at timestamp
}

Table wallet_transactions {
  id uuid [pk]
  wallet_id uuid
  amount int // Valores positivos (compra) o negativos (consumo)
  transaction_type varchar // 'purchase', 'create_campaign', 'invite_influencer', etc.
  created_at timestamp [default: `now()`]
}

// --- SECCIÓN: INFLUENCERS Y SUSCRIPCIONES ---

Table influencers {
  id uuid [pk]
  full_name varchar
  email varchar [unique]
  password varchar
  followers int [default: 0]
  engagement_rate decimal
  niche varchar
  media_kit_url varchar
  created_at timestamp [default: `now()`]
}

Table influencer_subscriptions {
  id uuid [pk]
  influencer_id uuid
  plan_name varchar
  price decimal
  status varchar // 'active', 'expired', 'cancelled'
  expires_at timestamp
  created_at timestamp [default: `now()`]
}

// --- SECCIÓN: CAMPAÑAS Y BRIEFS ---

Table campaigns {
  id uuid [pk]
  company_id uuid
  title varchar
  objective varchar
  budget decimal
  credits_used int
  status varchar // 'draft', 'active', 'completed'
  created_at timestamp [default: `now()`]
}

Table campaign_briefs {
  id uuid [pk]
  campaign_id uuid [unique]
  target text
  key_message text
  call_to_action text
  hashtags varchar
  deliverables_description text
  restrictions text
}

// --- SECCIÓN: RELACIÓN Y LIFECYCLE (CONTRATOS) ---

Table campaign_influencers {
  id uuid [pk]
  campaign_id uuid
  influencer_id uuid
  status varchar // 'pending', 'negotiating', 'accepted', 'draft_submitted', etc.
  created_at timestamp [default: `now()`]
  updated_at timestamp
}

// --- SECCIÓN: ENTREGABLES Y MÉTRICAS (NUEVO) ---

Table content_submissions {
  id uuid [pk]
  campaign_influencer_id uuid
  content_url varchar // Link al borrador (Drive, Frame.io, etc.)
  status varchar // 'pending_review', 'changes_requested', 'approved'
  feedback text // Para las correcciones de la empresa
  created_at timestamp [default: `now()`]
}

Table performance_metrics {
  id uuid [pk]
  campaign_influencer_id uuid [unique]
  clicks int [default: 0]
  reach int [default: 0]
  conversions int [default: 0]
  updated_at timestamp
}

// --- SECCIÓN: CHAT INTERNO ---

Table conversations {
  id uuid [pk]
  campaign_influencer_id uuid [unique]
  created_at timestamp [default: `now()`]
}

Table messages {
  id uuid [pk]
  conversation_id uuid
  sender_id uuid // Puede ser ID de company o influencer
  sender_type varchar // 'company' o 'influencer' para resolver la polimorfia
  message_type varchar // 'text', 'file', 'image', 'system'
  content text
  created_at timestamp [default: `now()`]
}

// --- RELACIONES (REFS) ---

Ref: company_wallets.company_id > companies.id
Ref: wallet_transactions.wallet_id > company_wallets.id
Ref: influencer_subscriptions.influencer_id > influencers.id
Ref: campaigns.company_id > companies.id
Ref: campaign_briefs.campaign_id > campaigns.id
Ref: campaign_influencers.campaign_id > campaigns.id
Ref: campaign_influencers.influencer_id > influencers.id

Ref: content_submissions.campaign_influencer_id > campaign_influencers.id
Ref: performance_metrics.campaign_influencer_id > campaign_influencers.id

Ref: conversations.campaign_influencer_id > campaign_influencers.id
Ref: messages.conversation_id > conversations.id
```

------------------------------------------------------------------------

# 9. Arquitectura mental

Empresa: compra créditos → crea campaña → brief → invita influencers →
negocia → aprueba → analiza métricas

Influencer: suscripción mensual → recibe invitaciones → negocia →
produce contenido → publica → cobra

------------------------------------------------------------------------

# 10. Regla principal

Empresa usa créditos. Influencer usa suscripción.

Todo gira alrededor de:

Campaign + Brief + Chat