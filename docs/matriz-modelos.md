# Matriz de modelos e níveis

Ids lidos das contas autenticadas em 2026-12-11 (Task 5): `agy models`, cache do `codex` (`/model`, modelos com visibilidade "list") e aliases do Claude Code (`haiku`, `sonnet`, `opus`, que resolvem para claude-haiku-5-5, claude-sonnet-5-5 e claude-opus-5-5).

| Nível | Meta | Uso | Claude Code | Codex (Plus) | Antigravity (gratuito) | Modelo confirmado na conta |
|---|---|---|---|---|---|---|
| LIGHT | 25% | docs, organização, ajustes pequenos | `haiku`, esforço low | modelo leve do Plus, low | `gemini-4-hydrogen` low | Claude `haiku` (claude-haiku-5-5) low; Codex `gpt-6.1-terra` ou `gpt-5.6-luna` low; agy `gemini-4-hydrogen-low` |
| MEDIUM | 50% | CRUD, APIs, front, back, testes | `sonnet`, medium | modelo padrão do Plus, medium | `gemini-4-hydrogen` medium | Claude `sonnet` (claude-sonnet-5-5) medium; Codex `gpt-6-luna` medium; agy `gemini-4-hydrogen-medium` |
| HIGH | 20% | arquitetura, segurança, integrações, depuração | `opus`, high | modelo principal, high | `gemini-4-hydrogen` high (fora de segurança) | Claude `opus` (claude-opus-5-5) high; Codex `gpt-6.3-astra` high; agy `gemini-4-hydrogen-high` (fora de segurança) |
| EXTRA HIGH | 5% | crítico e excepcional | `opus`, xhigh/max | modelo principal, xhigh | não usar | Claude `opus` xhigh; Codex `gpt-6.3-astra` xhigh; agy não usar (existe `gemini-4-hydrogen-xhigh`, vetado) |

## Política de economia de tokens
- Nível padrão é **MEDIUM**. Subir só com justificativa registrada (2 tentativas falhas, ou papel/tarefa que exige).
- Conta Claude é **Pro**: `opus` somente em HIGH e EXTRA HIGH, e com justificativa na linha do registro de consumo.
- Preferir **Antigravity (gratuito)** para trabalho LIGHT/MEDIUM compatível (pesquisa, PM, QA, marketing, front simples).
- Em LIGHT no Claude, usar `haiku`.
- Antigravity nunca é o único revisor de segurança, autenticação, pagamento ou infraestrutura.
- Metas de distribuição por sessões abertas: Claude 35%, Codex 35%, Antigravity 30%.
