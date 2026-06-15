# Reference: sensibilidade a phrasing (o que é real e o que é folclore)

Como o fraseado afeta a saída e o que NÃO confiar. Carregue ao escrever/ajustar prompt, sobretudo se tentado a seguir uma "receita" de fraseado.

## O efeito é real e é comportamento

Reformular semanticamente a MESMA instrução muda muito a resposta — efeito na camada de **comportamento/geração**, não tokenização nem busca. Evidência replicada:
- ProSA (EMNLP 2024, `PromptSensiScore`): isola comportamento medindo discrepância entre variantes semânticas da mesma instância.
- Sclar et al. (ICLR 2024): formato que preserva significado muda acurácia em até ~76 pts no LLaMA-2-13B; não some com mais escala/few-shot/instruction-tuning.
- Su et al. (Meta FAIR): trocar 1 caractere delimitador move o MMLU 18-29% em 3 famílias de modelo.
- Mecanismo (arXiv 2410.14516): reformular muda a representação interna da instrução (dimensão ligada a seguir-ou-não a instrução).

## NÃO existe receita sintática universal

"Imperativo + frase curta + verbo na frente + voz ativa = melhor" é **refutado como lei universal** (Leidinger et al., "The language of prompting", EMNLP 2023 — prompts paralelos variando 1 dimensão por vez):
- Modo verbal: nenhum vence consistente (só o declarativo tende a ser o mais fraco).
- Ativa vs passiva: sem preferência consistente; às vezes passiva ganha.
- Comprimento: curto não bate longo de forma confiável (o sinal troca entre datasets).
- O melhor prompt **transfere mal** entre datasets e entre modelos.

"Verbo direto/imperativo" vale como heurística de CLAREZA humana (ver `.claude/rules/no-vague-terms-rule.md`), não como ganho sintático provado.

## O que fazer

Trate phrasing como variável a **testar** no seu modelo/tarefa (ver `.claude/rules/validate-by-command-rule.md`), não como receita. O ganho existe, mas não é previsível pela sintaxe.

## Ressalvas (não exagere o efeito)

- Parte do swing é **artefato de avaliação**: scoring rígido infla; com log-likelihood / LLM-as-judge o desvio colapsa ("Flaw or Artifact?", arXiv 2509.01790). Números grandes são teto, não piso.
- Tokenização e comportamento nem sempre separam limpo (whitespace pode dominar em alguns casos).
- Tom/polidez: efeito real mas pequeno, dependente de modelo/domínio, direção **contestada** (às vezes rude > muito polido). Não confie na direção.
- PT / línguas morfologicamente ricas: lacuna. Ninguém mediu imperativo/verbo-na-frente/ativa em PT (só CAPITU, que mede instruction-following, não phrasing). Pergunta de pesquisa aberta.

## Resumo acionável

- Phrasing muda muito a saída (comportamento), mas não há receita sintática universal — teste variantes no seu modelo/tarefa.
- "Imperativo curto/ativo" = heurística de clareza, não lei.
- Cuidado: scoring rígido infla o efeito; tom é pequeno/contestado; PT não medido.
