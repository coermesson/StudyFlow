import { describe, expect, it } from "vitest";
import { Curso } from "../../../src/modelo/Curso";

describe("Curso", () => {
  describe("build", () => {
    it("deve retornar uma instância de Curso", () => {
      const curso = Curso.build({
        nome: "História",
        usuarioId: "u1",
      });

      expect(curso).toBeInstanceOf(Curso);
    });

    it("deve gerar um UUID v4 válido", () => {
      const curso = Curso.build({
        nome: "História",
        usuarioId: "u1",
      });

      expect(curso.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para cursos distintos", () => {
      const curso1 = Curso.build({
        nome: "História",
        usuarioId: "u1",
      });

      const curso2 = Curso.build({
        nome: "Física",
        usuarioId: "u1",
      });

      expect(curso1.id).not.toBe(curso2.id);
    });

    it("deve disponibilizar corretamente o nome e o usuário", () => {
      const curso = Curso.build({
        nome: "História",
        usuarioId: "u1",
      });

      expect(curso.nome).toBe("História");
      expect(curso.usuarioId).toBe("u1");
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de Curso", () => {
      const curso = Curso.assemble("c1", "Física", "u2");

      expect(curso).toBeInstanceOf(Curso);
    });

    it("deve preservar o ID recebido", () => {
      const curso = Curso.assemble("c1", "Física", "u2");

      expect(curso.id).toBe("c1");
    });

    it("deve preservar o nome recebido", () => {
      const curso = Curso.assemble("c1", "Física", "u2");

      expect(curso.nome).toBe("Física");
    });

    it("deve preservar o usuário recebido", () => {
      const curso = Curso.assemble("c1", "Física", "u2");

      expect(curso.usuarioId).toBe("u2");
    });

    it("deve preservar todas as propriedades em props", () => {
      const curso = Curso.assemble("c1", "Física", "u2");

      expect(curso.props).toEqual({
        id: "c1",
        nome: "Física",
        usuarioId: "u2",
      });
    });
  });
});