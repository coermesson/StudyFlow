import { describe, expect, it } from "vitest";
import { QuadroKanban } from "../../../src/modelo/QuadroKanban";

describe("QuadroKanban", () => {
  describe("build", () => {
    it("deve retornar uma instância de QuadroKanban", () => {
      const quadro = QuadroKanban.build({
        nome: "Sprint",
        materiaId: "m1",
      });

      expect(quadro).toBeInstanceOf(QuadroKanban);
    });

    it("deve gerar um UUID v4 válido", () => {
      const quadro = QuadroKanban.build({
        nome: "Sprint",
        materiaId: "m1",
      });

      expect(quadro.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para quadros distintos", () => {
      const quadro1 = QuadroKanban.build({
        nome: "Sprint",
        materiaId: "m1",
      });

      const quadro2 = QuadroKanban.build({
        nome: "Projeto",
        materiaId: "m1",
      });

      expect(quadro1.id).not.toBe(quadro2.id);
    });

    it("deve disponibilizar corretamente o nome", () => {
      const quadro = QuadroKanban.build({
        nome: "Sprint",
        materiaId: "m1",
      });

      expect(quadro.nome).toBe("Sprint");
    });

    it("deve disponibilizar corretamente a matéria", () => {
      const quadro = QuadroKanban.build({
        nome: "Sprint",
        materiaId: "m1",
      });

      expect(quadro.materiaId).toBe("m1");
    });

    it("deve armazenar as propriedades sem datas", () => {
      const quadro = QuadroKanban.build({
        nome: "Sprint",
        materiaId: "m1",
      });

      expect(quadro.props).toEqual({
        id: quadro.id,
        nome: "Sprint",
        materiaId: "m1",
      });

      expect(quadro.props.created_at).toBeUndefined();
      expect(quadro.props.updated_at).toBeUndefined();
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de QuadroKanban", () => {
      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
      });

      expect(quadro).toBeInstanceOf(QuadroKanban);
    });

    it("deve preservar o ID recebido", () => {
      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
      });

      expect(quadro.id).toBe("q1");
    });

    it("deve preservar o nome recebido", () => {
      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
      });

      expect(quadro.nome).toBe("Projeto");
    });

    it("deve preservar a matéria recebida", () => {
      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
      });

      expect(quadro.materiaId).toBe("m2");
    });

    it("deve preservar a data de criação recebida", () => {
      const created_at = new Date("2026-03-01T00:00:00Z");

      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
        created_at,
      });

      expect(quadro.props.created_at).toBe(created_at);
    });

    it("deve preservar a data de atualização recebida", () => {
      const updated_at = new Date("2026-03-02T00:00:00Z");

      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
        updated_at,
      });

      expect(quadro.props.updated_at).toBe(updated_at);
    });

    it("deve permitir montar o quadro sem as datas opcionais", () => {
      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
      });

      expect(quadro.props.created_at).toBeUndefined();
      expect(quadro.props.updated_at).toBeUndefined();
    });

    it("deve preservar todas as propriedades recebidas", () => {
      const created_at = new Date("2026-03-01T00:00:00Z");
      const updated_at = new Date("2026-03-02T00:00:00Z");

      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
        created_at,
        updated_at,
      });

      expect(quadro.props).toEqual({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
        created_at,
        updated_at,
      });
    });
  });

  describe("getters", () => {
    it("deve refletir alterações feitas diretamente nas propriedades", () => {
      const quadro = QuadroKanban.assemble({
        id: "q1",
        nome: "Projeto",
        materiaId: "m2",
      });

      quadro.props.id = "q2";
      quadro.props.nome = "Novo projeto";
      quadro.props.materiaId = "m3";

      expect(quadro.id).toBe("q2");
      expect(quadro.nome).toBe("Novo projeto");
      expect(quadro.materiaId).toBe("m3");
    });
  });
});