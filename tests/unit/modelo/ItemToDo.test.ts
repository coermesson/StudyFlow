import { describe, expect, it } from "vitest";
import { ItemToDo } from "../../../src/modelo/ItemToDo";
import { ListaToDo } from "../../../src/modelo/ListaToDo";

describe("ItemToDo", () => {
  it("build gera UUID e disponibiliza os dados sem lista associada", () => {
    const item = ItemToDo.build({ descricao: "Ler capítulo", feito: false, listaId: "l1" });
    expect(item.id).toMatch(/^[0-9a-f-]{36}$/i);
    expect([item.descricao, item.feito, item.listaId, item.lista]).toEqual(["Ler capítulo", false, "l1", undefined]);
  });
  it("assemble preserva associação opcional, datas e os demais valores", () => {
    const lista = ListaToDo.build({ nome: "Estudos", materiaId: "m1" });
    const created_at = new Date("2026-02-01T00:00:00Z");
    const updated_at = new Date("2026-02-02T00:00:00Z");
    const item = ItemToDo.assemble({ id: "i1", descricao: "Exercícios", feito: true, listaId: "l1", lista, created_at, updated_at });
    expect(item.props).toEqual({ id: "i1", descricao: "Exercícios", feito: true, listaId: "l1", lista, created_at, updated_at });
    expect(item.lista).toBe(lista);
  });
});
