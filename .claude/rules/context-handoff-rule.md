# Handoff por arquivo, não /compact

Para continuar uma tarefa numa janela nova, gere um arquivo de handoff com o estado relevante (decisões, arquivos tocados, próximo passo) e comece uma thread limpa. Evite /compact no meio da tarefa.

**Por quê:** /compact gera um resumão que degrada a qualidade e perde detalhe. Um handoff explícito preserva o que importa e parte de uma janela enxuta.

**Como aplicar:**
- Antes de trocar de janela, escreva: objetivo, decisões tomadas, arquivos mexidos, próximo passo, links dos docs principais.
- Abra janela nova com o handoff; não arraste a janela velha poluída.
