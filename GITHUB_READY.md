# GitHub ready

Projeto preparado pelo Agent Nexus para subir ao GitHub.

## Projeto

- Nome: API tarefas Supabase
- ID: proj_api-tarefas-supabase_a5bee8f0
- Visibilidade sugerida: public

## Segurança

- `.env`, `.env.*`, `node_modules`, builds e logs estao ignorados no Git.
- Use `.env.example` como referencia.
- Nao suba chaves reais em commits.

## Comandos manuais

```bash
git init
git add .
git commit -m "Initial Agent Nexus project"
gh repo create api-tarefas-supabase --public --source . --remote origin --push
```
