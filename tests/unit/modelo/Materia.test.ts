import { describe, expect, it } from "vitest";
import { Materia } from "../../../src/modelo/Materia";

describe("Materia", () => {
  describe("build", () => {
    it("deve retornar uma instância de Materia", () => {
      const materia = Materia.build({ nome: "Cálculo", cursoId: "c1" });

      expect(materia).toBeInstanceOf(Materia);
    });

    it("deve gerar um UUID v4 válido", () => {
      const materia = Materia.build({ nome: "Cálculo", cursoId: "c1" });

      expect(materia.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para matérias distintas", () => {
      const materia1 = Materia.build({ nome: "Cálculo", cursoId: "c1" });
      const materia2 = Materia.build({ nome: "Biologia", cursoId: "c1" });

      expect(materia1.id).not.toBe(materia2.id);
    });

    it("deve disponibilizar corretamente o nome", () => {
      const materia = Materia.build({ nome: "Cálculo", cursoId: "c1" });

      expect(materia.nome).toBe("Cálculo");
    });

    it("deve disponibilizar corretamente o cursoId", () => {
      const materia = Materia.build({ nome: "Cálculo", cursoId: "c1" });

      expect(materia.cursoId).toBe("c1");
    });

    it("deve armazenar corretamente as propriedades em props", () => {
      const materia = Materia.build({ nome: "Cálculo", cursoId: "c1" });

      expect(materia.props).toEqual({
        id: materia.id,
        nome: "Cálculo",
        cursoId: "c1",
      });
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de Materia", () => {
      const materia = Materia.assemble("m1", "Biologia", "c2");

      expect(materia).toBeInstanceOf(Materia);
    });

    it("deve preservar o ID recebido", () => {
      const materia = Materia.assemble("m1", "Biologia", "c2");

      expect(materia.id).toBe("m1");
    });

    it("deve preservar o nome recebido", () => {
      const materia = Materia.assemble("m1", "Biologia", "c2");

      expect(materia.nome).toBe("Biologia");
    });

    it("deve preservar o cursoId recebido", () => {
      const materia = Materia.assemble("m1", "Biologia", "c2");

      expect(materia.cursoId).toBe("c2");
    });

    it("deve preservar todas as propriedades em props", () => {
      const materia = Materia.assemble("m1", "Biologia", "c2");

      expect(materia.props).toEqual({
        id: "m1",
        nome: "Biologia",
        cursoId: "c2",
      });
    });
  });

  describe("getters", () => {
    it("deve refletir alterações feitas diretamente nas propriedades", () => {
      const materia = Materia.assemble("m1", "Biologia", "c2");

      materia.props.id = "m2";
      materia.props.nome = "Química";
      materia.props.cursoId = "c3";

      expect(materia.id).toBe("m2");
      expect(materia.nome).toBe("Química");
      expect(materia.cursoId).toBe("c3");
    });
  });
});