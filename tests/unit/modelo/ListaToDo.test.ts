
import { describe, expect, it } from "vitest";
import { ItemToDo } from "../../../src/modelo/ItemToDo";
import { ListaToDo } from "../../../src/modelo/ListaToDo";

describe("ItemToDo", () => {
  describe("build", () => {
    it("deve retornar uma instância de ItemToDo", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item).toBeInstanceOf(ItemToDo);
    });

    it("deve gerar um UUID v4 válido", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para itens distintos", () => {
      const item1 = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      const item2 = ItemToDo.build({
        descricao: "Resolver exercícios",
        feito: true,
        listaId: "l1",
      });

      expect(item1.id).not.toBe(item2.id);
    });

    it("deve preservar a descrição recebida", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item.descricao).toBe("Ler capítulo");
    });

    it("deve preservar feito como false", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item.feito).toBe(false);
    });

    it("deve preservar feito como true", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: true,
        listaId: "l1",
      });

      expect(item.feito).toBe(true);
    });

    it("deve preservar o listaId recebido", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item.listaId).toBe("l1");
    });

    it("deve deixar a associação lista indefinida", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item.lista).toBeUndefined();
    });

    it("não deve adicionar datas nem associação em props", () => {
      const item = ItemToDo.build({
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });

      expect(item.props).toEqual({
        id: item.id,
        descricao: "Ler capítulo",
        feito: false,
        listaId: "l1",
      });
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de ItemToDo", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
      });

      expect(item).toBeInstanceOf(ItemToDo);
    });

    it("deve preservar o ID recebido", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
      });

      expect(item.id).toBe("i1");
    });

    it("deve preservar a descrição recebida", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
      });

      expect(item.descricao).toBe("Exercícios");
    });

    it("deve preservar feito como false", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      expect(item.feito).toBe(false);
    });

    it("deve preservar feito como true", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
      });

      expect(item.feito).toBe(true);
    });

    it("deve preservar o listaId recebido", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
      });

      expect(item.listaId).toBe("l1");
    });

    it("deve preservar a associação lista recebida", () => {
      const lista = ListaToDo.build({
        nome: "Estudos",
        materiaId: "m1",
      });

      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
        lista,
      });

      expect(item.lista).toBe(lista);
    });

    it("deve preservar created_at e updated_at", () => {
      const created_at = new Date("2026-02-01T00:00:00Z");
      const updated_at = new Date("2026-02-02T00:00:00Z");

      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
        created_at,
        updated_at,
      });

      expect(item.props.created_at).toBe(created_at);
      expect(item.props.updated_at).toBe(updated_at);
    });

    it("deve permitir associação e datas ausentes", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      expect(item.lista).toBeUndefined();
      expect(item.props.created_at).toBeUndefined();
      expect(item.props.updated_at).toBeUndefined();
    });

    it("deve preservar todas as propriedades recebidas", () => {
      const lista = ListaToDo.build({
        nome: "Estudos",
        materiaId: "m1",
      });

      const created_at = new Date("2026-02-01T00:00:00Z");
      const updated_at = new Date("2026-02-02T00:00:00Z");

      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
        lista,
        created_at,
        updated_at,
      });

      expect(item.props).toEqual({
        id: "i1",
        descricao: "Exercícios",
        feito: true,
        listaId: "l1",
        lista,
        created_at,
        updated_at,
      });
    });
  });

  describe("getters e props", () => {
    it("deve retornar a referência interna de props", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      expect(item.props).toBe(item.props);
    });

    it("deve refletir alterações de props no getter id", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      item.props.id = "i2";

      expect(item.id).toBe("i2");
    });

    it("deve refletir alterações de props no getter descricao", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      item.props.descricao = "Nova descrição";

      expect(item.descricao).toBe("Nova descrição");
    });

    it("deve refletir alterações de props no getter feito", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      item.props.feito = true;

      expect(item.feito).toBe(true);
    });

    it("deve refletir alterações de props no getter listaId", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      item.props.listaId = "l2";

      expect(item.listaId).toBe("l2");
    });

    it("deve refletir alterações de props no getter lista", () => {
      const item = ItemToDo.assemble({
        id: "i1",
        descricao: "Exercícios",
        feito: false,
        listaId: "l1",
      });

      const lista = ListaToDo.build({
        nome: "Estudos",
        materiaId: "m1",
      });

      item.props.lista = lista;

      expect(item.lista).toBe(lista);
    });
  });
});
