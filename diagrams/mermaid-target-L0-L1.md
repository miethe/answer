```mermaid
graph LR
  app-frontend["Web & RN Clients"]
  api-gateway["FastAPI"]
  worker["Worker & Orchestrator"]
  data-plane["Postgres + Redis + pgvector"]
  integrations["Runners/Context/Automation"]
  vault["Prompt Vault & Versions"]
  mape["Model-Aware Prompt Engine"]
  runs-api["Runs API + Webhooks"]
  ab-orchestrator["A/B Orchestrator"]
  auth-clerk["Clerk"]
  secrets-iface["Secrets Interface"]

  app-frontend --> api-gateway
  %% http sync internal
  api-gateway --> auth-clerk
  %% http sync external
  api-gateway --> data-plane
  %% psql sync bi
  runs-api --> integrations
  %% webhook async external

```