import { describe, expect, it } from "vitest";
import { Arquivo } from "../../../src/modelo/Arquivo";
import { Curso } from "../../../src/modelo/Curso";
import { ItemToDo } from "../../../src/modelo/ItemToDo";
import { ListaToDo } from "../../../src/modelo/ListaToDo";
import { Materia } from "../../../src/modelo/Materia";
import { QuadroKanban } from "../../../src/modelo/QuadroKanban";
import { TarefaKanban } from "../../../src/modelo/TarefaKanban";
import { Usuario } from "../../../src/modelo/Usuario";
import { PrioridadeTarefa, StatusTarefa } from "../../../src/dto/TarefaKanban.dto";

const nomes = ["Usuario", "Curso", "Materia", "Arquivo", "ListaToDo", "ItemToDo", "QuadroKanban", "TarefaKanban"] as const;
const builds: ((valor: unknown) => { id: string; props: object })[] = [
  valor => Usuario.build(valor as never),
  valor => Curso.build(valor as never),
  valor => Materia.build(valor as never),
  valor => Arquivo.build(valor as never),
  valor => ListaToDo.build(valor as never),
  valor => ItemToDo.build(valor as never),
  valor => QuadroKanban.build(valor as never),
  valor => TarefaKanban.build(valor as never),
];
const valoresBuild = [
  { nome: "", email: " ", senhaHash: "" }, { nome: "", usuarioId: " " },
  { nome: "", cursoId: " " }, { nome: "", materiaId: " " },
  { nome: "", materiaId: " " }, { descricao: "", feito: false, listaId: " " },
  { nome: "", materiaId: " " },
  { titulo: "", descricao: "", status: StatusTarefa.A_FAZER, prioridade: PrioridadeTarefa.BAIXA, quadroId: " " },
];

describe("Contrato compartilhado dos Models", () => {
  it.each(nomes.map((nome, indice) => ({ nome, build: builds[indice], valores: valoresBuild[indice] })))("$nome não aplica validações de conteúdo em build", ({ build, valores }) => {
    const modelo = build(valores);
    expect(modelo.id).toMatch(/^[0-9a-f-]{36}$/i);
    const conteudo = Object.values(modelo.props).filter(valor => typeof valor !== "string" || !/^[0-9a-f-]{36}$/i.test(valor));
    expect(conteudo).toContain("");
    expect(conteudo).toContain(" ");
  });

  it.each(nomes.map((nome, indice) => ({ nome, build: builds[indice], valores: valoresBuild[indice] })))("$nome expõe props mutáveis e getters refletem mutações", ({ build, valores }) => {
    const modelo = build(valores);
    const campoTexto = Object.keys(modelo.props).find(campo => campo !== "id")!;
    (modelo.props as unknown as Record<string, unknown>)[campoTexto] = "alterado";
    expect((modelo as unknown as Record<string, unknown>)[campoTexto]).toBe("alterado");
    (modelo.props as unknown as Record<string, unknown>)[campoTexto] = null;
    expect((modelo as unknown as Record<string, unknown>)[campoTexto]).toBeNull();
  });

  it.each(nomes.map((nome, indice) => ({ nome, build: builds[indice] })))("$nome mantém propriedades de entrada ausentes como undefined", ({ build }) => {
    const modelo = build({});
    expect(Object.values(modelo.props)).toContain(undefined);
  });

  it.each(nomes.map((nome, indice) => ({ nome, build: builds[indice], chaves: Object.keys(valoresBuild[indice]) })))("$nome não valida valores null nos campos de entrada", ({ build, chaves }) => {
    const modelo = build(Object.fromEntries(chaves.map(chave => [chave, null])));
    expect(Object.values(modelo.props)).toContain(null);
    expect(modelo.id).toMatch(/^[0-9a-f-]{36}$/i);
  });

  it.each(nomes.flatMap((nome, indice) => [
    { nome, build: builds[indice], entrada: null },
    { nome, build: builds[indice], entrada: undefined },
  ]))("$nome.build lança TypeError com entrada $entrada", ({ build, entrada }) => {
    expect(() => build(entrada)).toThrow(TypeError);
  });

  it("ListaToDo.assemble preserva lista de itens vazia", () => {
    const lista = ListaToDo.assemble({ id: "l", nome: "L", materiaId: "m", itens: [] });
    expect(lista.itens).toEqual([]);
  });

  it("ItemToDo.assemble preserva feito=false e lista ausente", () => {
    const item = ItemToDo.assemble({ id: "i", descricao: "d", feito: false, listaId: "l" });
    expect(item.feito).toBe(false);
    expect(item.lista).toBeUndefined();
  });

  it.each([
    { nome: "ListaToDo", props: () => ListaToDo.assemble({ id: "l", nome: "L", materiaId: "m" }).props },
    { nome: "ItemToDo", props: () => ItemToDo.assemble({ id: "i", descricao: "d", feito: false, listaId: "l" }).props },
    { nome: "QuadroKanban", props: () => QuadroKanban.assemble({ id: "q", nome: "Q", materiaId: "m" }).props },
    { nome: "TarefaKanban", props: () => TarefaKanban.assemble({ id: "t", titulo: "T", descricao: "D", status: StatusTarefa.A_FAZER, prioridade: PrioridadeTarefa.BAIXA, quadroId: "q" }).props },
  ])("$nome.assemble deixa created_at e updated_at indefinidos quando omitidos", ({ props }) => {
    expect(props().created_at).toBeUndefined();
    expect(props().updated_at).toBeUndefined();
  });

  it.each([
    { nome: "ListaToDo", props: () => ListaToDo.assemble({} as never).props },
    { nome: "ItemToDo", props: () => ItemToDo.assemble({} as never).props },
    { nome: "QuadroKanban", props: () => QuadroKanban.assemble({} as never).props },
    { nome: "TarefaKanban", props: () => TarefaKanban.assemble({} as never).props },
  ])("$nome.assemble recebe objeto incompleto e deixa os campos ausentes indefinidos", ({ props }) => {
    expect(Object.values(props())).toContain(undefined);
  });

  it("ListaToDo.assemble preserva itens e datas null", () => {
    const lista = ListaToDo.assemble({ id: "l", nome: "L", materiaId: "m", itens: null as never, created_at: null as never, updated_at: null as never });
    expect(lista.itens).toBeNull();
    expect(lista.props.created_at).toBeNull();
    expect(lista.props.updated_at).toBeNull();
  });

  it("ItemToDo.assemble preserva associação e datas null", () => {
    const item = ItemToDo.assemble({ id: "i", descricao: "D", feito: false, listaId: "l", lista: null as never, created_at: null as never, updated_at: null as never });
    expect(item.lista).toBeNull();
    expect(item.props.created_at).toBeNull();
    expect(item.props.updated_at).toBeNull();
  });

  it("QuadroKanban.assemble preserva datas null", () => {
    const quadro = QuadroKanban.assemble({ id: "q", nome: "Q", materiaId: "m", created_at: null as never, updated_at: null as never });
    expect(quadro.props.created_at).toBeNull();
    expect(quadro.props.updated_at).toBeNull();
  });

  it("TarefaKanban.assemble preserva associação e datas null", () => {
    const tarefa = TarefaKanban.assemble({ id: "t", titulo: "T", descricao: "D", status: StatusTarefa.A_FAZER, prioridade: PrioridadeTarefa.BAIXA, quadroId: "q", quadro: null as never, created_at: null as never, updated_at: null as never });
    expect(tarefa.quadro).toBeNull();
    expect(tarefa.props.created_at).toBeNull();
    expect(tarefa.props.updated_at).toBeNull();
  });

  it.each([
    { nome: "ListaToDo", assemble: (entrada: unknown) => ListaToDo.assemble(entrada as never) },
    { nome: "ItemToDo", assemble: (entrada: unknown) => ItemToDo.assemble(entrada as never) },
    { nome: "QuadroKanban", assemble: (entrada: unknown) => QuadroKanban.assemble(entrada as never) },
    { nome: "TarefaKanban", assemble: (entrada: unknown) => TarefaKanban.assemble(entrada as never) },
  ].flatMap(caso => [
    { ...caso, entrada: null },
    { ...caso, entrada: undefined },
  ]))("$nome.assemble lança TypeError com entrada $entrada", ({ assemble, entrada }) => {
    expect(() => assemble(entrada)).toThrow(TypeError);
  });

  it("Usuario.assemble preserva null e strings vazias", () => {
    const usuario = Usuario.assemble(null as never, "", undefined as never, " ");
    expect(usuario.props).toEqual({ id: null, nome: "", email: undefined, senhaHash: " " });
  });

  it("Curso.assemble preserva null, undefined e strings vazias", () => {
    const curso = Curso.assemble("", null as never, undefined as never);
    expect(curso.props).toEqual({ id: "", nome: null, usuarioId: undefined });
  });

  it("Materia.assemble preserva null e string vazia", () => {
    const materia = Materia.assemble("m", "", null as never);
    expect(materia.props).toEqual({ id: "m", nome: "", cursoId: null });
  });

  it("Arquivo.assemble preserva undefined, null e string vazia", () => {
    const arquivo = Arquivo.assemble(undefined as never, " ", null as never);
    expect(arquivo.props).toEqual({ id: undefined, nome: " ", materiaId: null });
  });
});
