# Conteúdo atualizado

Não confie no conhecimento interno do modelo para libs, APIs, versões e datas: o treino tem cerca de um ano de defasagem. Injete documentação atual no contexto quando a tarefa depende de algo recente.

**Por quê:** modelo treinado em 2024/2025 alucina versão/API que mudou. O conhecimento certo precisa vir do contexto, não da memória do modelo.

**Como aplicar:**
- Tarefa sensível a versão: traga o doc/changelog atual antes de pedir o código.
- Desconfie de assinatura de API que o modelo "lembra"; valide contra a fonte.
- Combine com `.claude/rules/validate-by-command-rule.md`: o build/teste pega divergência de versão.
