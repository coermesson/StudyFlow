# Matriz de auditoria: Models e DTOs

Escopo inspecionado: `src/modelo/*.ts`, `src/dto/*.dto.ts`, Vitest em `vitest.config.ts`, e testes atuais em `tests/unit/modelo` e `tests/unit/dto`. Os DTOs usam `validateSync` diretamente: sem mocks, persistência, transformações ou banco. Os testes não foram executados nesta revisão.

## Models

| Classe | Método/atributos | Caminhos e cenários cobertos | Testes correspondentes | Não coberto / justificativa |
|---|---|---|---|
| `Usuario` | construtor privado, `build`, `assemble`, `id`, `nome`, `email`, `senhaHash`, `props` | `build` vazio/espaços, UUID; assemble posicional; null/undefined/vazio repassados; mutação refletida pelos getters; `TypeError` em build nullish. | `Usuario.test.ts`; linhas parametrizadas de `ContratoModelos.test.ts`. | Construtor privado não é API pública; sem setters, condições ou tratamento próprio de exceções. |
| `Curso` | construtor privado, `build`, `assemble`, getters e `props` | campos e associação; conteúdo incompleto/permissivo; mutabilidade e erros de destructuring. | `Curso.test.ts`; `ContratoModelos.test.ts`. | Idem. |
| `Materia` | construtor privado, `build`, `assemble`, getters e `props` | nome/curso, UUID, espaços/vazio, null/undefined e mutação. | `Materia.test.ts`; `ContratoModelos.test.ts`. | Idem. |
| `Arquivo` | construtor privado, `build`, `assemble`, getters e `_props`/`props` | campos/UUID; assemble com null/undefined e strings; objeto retornado por props mutável. | `Arquivo.test.ts`; `ContratoModelos.test.ts`. | Não há setter dedicado; construtor privado não é API pública. |
| `ListaToDo` | construtor privado, `build`, `assemble`, getters, `itens`, datas opcionais | itens ausentes/`[]`; datas presentes/ausentes; vazios; erros de destructuring. | `ListaToDo.test.ts`; `ContratoModelos.test.ts`. | Array não tem regra de cópia/validação. |
| `ItemToDo` | construtor privado, `build`, `assemble`, getters, associação e datas | `feito=false`; lista ausente/presente; datas; incompletude, erro de destructuring e mutação. | `ItemToDo.test.ts`; `ContratoModelos.test.ts`. | Sem setters/defaults/lógica de associação. |
| `QuadroKanban` | construtor privado, `build`, `assemble`, getters e datas | UUID, datas omitidas/presentes, valores permissivos e erro de destructuring. | `QuadroKanban.test.ts`; `ContratoModelos.test.ts`. | Sem condições adicionais. |
| `TarefaKanban` | construtor privado, `build`, `assemble`, getters, enums, associação e datas | enum, quadro omitido/presente, datas, conteúdo permissivo e mutabilidade. | `TarefaKanban.test.ts`; `ContratoModelos.test.ts`. | Sem validação no Model; a validação declarada está no DTO. |

`build` em todas as classes desestrutura o argumento: objeto válido/incompleto é aceito sem validação; `null` e `undefined` são erros reais de runtime. `assemble` de `ListaToDo`, `ItemToDo`, `QuadroKanban` e `TarefaKanban` também desestrutura objeto e lança com argumento nulo. As demais `assemble` são posicionais e apenas armazenam valores. Os construtores privados não são caminhos chamáveis pelo consumidor TypeScript. Não há branches condicionais, setters, defaults ou tratamento interno de exceções nos Models.

## DTOs: regras e cenários exercitados

| Classe | Campos e validadores declarados | Cenários isolados na suíte | Teste correspondente |
|---|---|---|
| `UsuarioDtoCreate` | `nome` (NotEmpty/String), `email` (NotEmpty/Email), `senha` (NotEmpty/String) | ausente/undefined/null/vazio, espaços, números, booleano, objeto/array; email válido/inválido; constraints individuais. | `Contratos.dto.test.ts`, seções criação/login de usuário. |
| `UsuarioDtoUpdate` | nome/senha (ValidateIf undefined, String/NotEmpty); email (ValidateIf undefined, Email) | ausente/undefined ignorados; null/vazio validados; texto/espaços; email inválido rejeitado. | `Contratos.dto.test.ts`, seção atualização de usuário. |
| `UsuarioDtoLogin` | email (NotEmpty/Email), senha (NotEmpty/String) | credenciais válidas; ausência, null, vazio, espaços e tipos inválidos. | `Contratos.dto.test.ts`, seção usuário. |
| `CursoDtoCreate` | nome (NotEmpty/String); usuarioId (NotEmpty/UUID) | valores obrigatórios, tipos, vazio/espaços e UUID. | `Contratos.dto.test.ts`, loop curso/criação. |
| `CursoDtoUpdate` | nome (ValidateIf undefined, String/NotEmpty) | ausente/undefined ignorados; null, vazio e tipo inválido; espaços aceitos. | `Contratos.dto.test.ts`, loop curso/atualização. |
| `MateriaDtoCreate` | nome (NotEmpty/String); cursoId (NotEmpty/UUID) | valores obrigatórios e cada constraint; UUID válido/malformado. | `Contratos.dto.test.ts`, loop matéria/criação. |
| `MateriaDtoUpdate` | nome (ValidateIf undefined, String/NotEmpty); cursoId (ValidateIf undefined, NotEmpty/UUID) | campos ausentes/undefined, null, vazio, tipo inválido e UUID. | `Contratos.dto.test.ts`, loop matéria/atualização. |
| `ArquivoDtoCreate` | nome (NotEmpty/String/MaxLength 255); materiaId (NotEmpty/UUID) | constraints, espaços, limite 255/256, UUID válido/inválido. | `Contratos.dto.test.ts`, loop arquivo/criação e limite. |
| `ArquivoDtoUpdate` | nome (ValidateIf undefined, String/NotEmpty/MaxLength 255); materiaId (ValidateIf undefined, NotEmpty/UUID) | campo opcional, null/vazio/tipo, comprimento e UUID. | `Contratos.dto.test.ts`, loop arquivo/atualização e limite. |
| `ListaToDoDtoCreate` | nome (NotEmpty/String); materiaId (NotEmpty/UUID) | ausente/undefined/null/vazio/tipos, espaços e UUID. | `Contratos.dto.test.ts`, loop lista/criação. |
| `ListaToDoDtoUpdate` | nome (ValidateIf undefined, String/NotEmpty); materiaId (ValidateIf undefined, NotEmpty/UUID) | campo opcional, null/vazio/tipo e UUID válido/inválido. | `Contratos.dto.test.ts`, loop lista/atualização. |
| `ItemToDoDtoCreate` | descricao (NotEmpty/String); feito (NotEmpty/Boolean); listaId (NotEmpty/UUID) | descrição, false/true, 0/texto, obrigatoriedade e UUID. | `Contratos.dto.test.ts`, seção itens/criação. |
| `ItemToDoDtoUpdate` | descricao (ValidateIf undefined, String/NotEmpty); feito (ValidateIf undefined, Boolean); listaId (ValidateIf undefined, NotEmpty/UUID) | undefined ignorado; null e inválidos rejeitados; false/true aceitos; UUID. | `Contratos.dto.test.ts`, seção itens/atualização. |
| `QuadroKanbanDtoCreate` | nome (NotEmpty/String); materiaId (NotEmpty/UUID) | constraints de nome e UUID. | `Contratos.dto.test.ts`, loop quadro/criação. |
| `QuadroKanbanDtoUpdate` | nome (ValidateIf undefined, String/NotEmpty); materiaId (ValidateIf undefined, NotEmpty/UUID) | ausência/undefined, null, vazio e valores inválidos. | `Contratos.dto.test.ts`, loop quadro/atualização. |
| `TarefaKanbanDtoCreate` | titulo/descricao (NotEmpty/String); status/prioridade (NotEmpty/Enum); quadroId (NotEmpty/UUID) | cada enum válido, desconhecido, vazio/nulo/ausente e UUID. | `Contratos.dto.test.ts`, seção tarefa/criação. |
| `TarefaKanbanDtoUpdate` | campos acima condicionais a `!== undefined` | campos ausentes/undefined pulam validação; null, vazio, enums inválidos e UUID inválido testados. | `Contratos.dto.test.ts`, seção tarefa/atualização. |

Em campos de atualização, `ValidateIf(valor !== undefined)` significa que propriedades ausentes e explicitamente `undefined` pulam os validadores; `null` segue para validação. `IsNotEmpty` não rejeita strings compostas apenas por espaços nem o booleano `false`; os testes registram esse comportamento atual em vez de impor regra adicional.

Os oito `*ListarDto` são aliases de tipos, não classes. Não possuem construtor, decorators ou comportamento executável; portanto não há teste de runtime aplicável. Tipos genéricos do TypeScript são apagados na execução.

## Cobertura estrutural e limites

Os Models não contêm ramificações (`if`/`switch`/ternário); para funções públicas, a matriz cobre a criação bem-sucedida e os erros de destructuring onde existentes. DTOs são declarações de metadados de decorators; a cobertura é por constraint e por classes de entradas relevantes, não por linhas tradicionais de branches. `validateSync` só observa decorators, não faz transformação/conversão de tipo nem valida campos não decorados. Mensagens dos decorators permanecem definidas em produção, mas os testes priorizam constraint key e aceitação/rejeição, não todas as cópias textuais das mensagens.

Cobertura percentual de statements/linhas/functions/branches não foi coletada porque isso exigiria executar o runner de testes, o que foi expressamente solicitado que não fosse feito. Não existe branch de produção adicional identificado sem cenário correspondente; falhas internas de `crypto.randomUUID` não são simuladas porque isso exigiria stub/mock e não há tratamento de erro no Model.
