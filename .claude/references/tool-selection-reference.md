# Reference: critérios para escolher a ferramenta de IA

Checklist de prontidão para avaliar uma ferramenta (Cursor, Claude Code, Copilot) ou o quão pronto um projeto está para um fluxo IA-first. Carregue ao escolher ferramenta ou auditar o ambiente.

## Critérios

- **Modos de interação:** plan / agente / pergunta (read-only). O modo pergunta é importante para investigar sem alterar código.
- **Config de modelo:** seleção de modelo e nível de esforço de raciocínio; modelo forte para planejar + barato para implementar (ver `.claude/rules/model-strategy-rule.md`).
- **Janela e custo:** suporte a janela grande (Max Mode) para casos pontuais; cache de tokens.
- **Primitivos:** suporte a Rules, Skills, Subagents, Commands, Tools/MCPs, Hooks.
- **Plugins:** loja de pacotes curados (Skills/Subagents/Commands prontos). Prefira instalar um pacote curado e avaliado a montar peça por peça quando ele cobre a necessidade.
- **Descoberta de arquivo:** indexação vetorial do codebase (ex: Cursor) vs grep (ex: Claude Code). Com grep, nomear e estruturar arquivos de forma descobrível importa mais.
- **Portabilidade:** AGENTS.md/CLAUDE.md e Skills lidos igualmente por várias ferramentas é argumento de contexto neutro.

## Ressalva temporal

Nomes de ferramentas, modelos e preços mudam rápido. Avalie pelos critérios estáveis acima, não pelo nome do modelo da moda.

## Resumo acionável

- Cheque: modos (incl. read-only), config de modelo/esforço, cache/Max Mode, os 6 primitivos, plugins, vetor vs grep, portabilidade.
- Decida por critério estável, não por nome de modelo (envelhece).
