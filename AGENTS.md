# AGENTS.md — regras da fábrica (valem para todos os agentes)

Antes de começar qualquer tarefa, **leia `.fabrica/papeis/<PAPEL>.md`**, onde `<PAPEL>` é o valor do campo `PAPEL:` do seu prompt
(`diretor`, `analista`, `pm`, `arquiteto`, `backend`, `frontend`, `mobile`, `auditor`, `qa`, `devops`, `marketing`).

Formato do prompt de worker: `PAPEL: <papel> | NÍVEL: LIGHT|MEDIUM|HIGH|EXTRA_HIGH | TAREFA: <texto>`.

## Regras invioláveis (todos os papéis)
1. **Workers não fazem merge**, não dão push na `main` e não fazem deploy. Trabalhe em branch/worktree próprio e abra PR. Somente o **Diretor** pode fazer merge, nas condições da seção 10 de `.fabrica/papeis/diretor.md` (CI verde e revisão aprovada por agente de outro provedor no último commit). Push direto na `main`, `--admin` e alterar a proteção da `main` continuam proibidos para todos.
2. Não ler nada fora do repositório.
3. Não criar contas.
4. Não usar serviço pago nem chave de API; só login de assinatura ou plano gratuito.
5. Não acessar portas locais que não sejam do projeto.
6. Parar e pedir o dono em: autenticação, gasto ou decisão crítica.
7. Nenhum agente aprova o próprio trabalho. O merge do Diretor só acontece se a proteção do GitHub aceitar; se ela bloquear, o Diretor para e avisa o dono.
8. Nunca gravar segredos, tokens ou senhas em arquivos, commits, logs ou passagens.

## Convenções
- Idioma de documentação e commits: português (Brasil).
- Testes antes de entregar: `npm test` e `npm run build` precisam passar.
- Ao esgotar cota ou ficar em `needs_input` por limite de uso, escreva a passagem em `.fabrica/passagens/<tarefa>.md` (estado do branch, o que falta, próximos passos).
- Consumo: o Diretor registra cada sessão em `.fabrica/registro-consumo.md`.
- Matriz de modelos e níveis: `docs/matriz-modelos.md`.
