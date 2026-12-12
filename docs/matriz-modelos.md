# Matriz de modelos e níveis

Os ids reais de modelo e esforço são lidos das contas autenticadas (`codex` → `/model`, `agy models`, Claude `/model`) na T5.
Até lá, a coluna "Modelo confirmado na conta" fica `A CONFIRMAR (T5)`. Nenhuma versão é fixada no escuro.

| Nível | Meta | Uso | Claude Code | Codex (Plus) | Antigravity (gratuito) | Modelo confirmado na conta |
|---|---|---|---|---|---|---|
| LIGHT | 25% | docs, organização, ajustes pequenos | `haiku`, esforço low | modelo leve do Plus, low | `gemini-4-hydrogen` low | A CONFIRMAR (T5) |
| MEDIUM | 50% | CRUD, APIs, front, back, testes | `sonnet`, medium | modelo padrão do Plus, medium | `gemini-4-hydrogen` medium | A CONFIRMAR (T5) |
| HIGH | 20% | arquitetura, segurança, integrações, depuração | `opus`, high | modelo principal, high | `gemini-4-hydrogen` high (fora de segurança) | A CONFIRMAR (T5) |
| EXTRA HIGH | 5% | crítico e excepcional | `opus`, xhigh/max | modelo principal, xhigh | não usar | A CONFIRMAR (T5) |

## Política de economia de tokens
- Nível padrão é **MEDIUM**. Subir só com justificativa registrada (2 tentativas falhas, ou papel/tarefa que exige).
- Conta Claude é **Pro**: `opus` somente em HIGH e EXTRA HIGH, e com justificativa na linha do registro de consumo.
- Preferir **Antigravity (gratuito)** para trabalho LIGHT/MEDIUM compatível (pesquisa, PM, QA, marketing, front simples).
- Em LIGHT no Claude, usar `haiku`.
- Antigravity nunca é o único revisor de segurança, autenticação, pagamento ou infraestrutura.
- Metas de distribuição por sessões abertas: Claude 35%, Codex 35%, Antigravity 30%.
