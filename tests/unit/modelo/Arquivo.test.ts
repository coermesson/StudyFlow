
import { describe, expect, it } from "vitest";
import { Arquivo } from "../../../src/modelo/Arquivo";

describe("Arquivo", () => {
  describe("build", () => {
    it("deve retornar uma instância de Arquivo", () => {
      const arquivo = Arquivo.build({
        nome: "aula.pdf",
        materiaId: "m1",
      });

      expect(arquivo).toBeInstanceOf(Arquivo);
    });

    it("deve gerar um UUID v4 válido", () => {
      const arquivo = Arquivo.build({
        nome: "aula.pdf",
        materiaId: "m1",
      });

      expect(arquivo.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para arquivos distintos", () => {
      const arquivo1 = Arquivo.build({
        nome: "aula.pdf",
        materiaId: "m1",
      });

      const arquivo2 = Arquivo.build({
        nome: "notas.pdf",
        materiaId: "m1",
      });

      expect(arquivo1.id).not.toBe(arquivo2.id);
    });

    it("deve preservar o nome recebido", () => {
      const arquivo = Arquivo.build({
        nome: "aula.pdf",
        materiaId: "m1",
      });

      expect(arquivo.nome).toBe("aula.pdf");
    });

    it("deve preservar o materiaId recebido", () => {
      const arquivo = Arquivo.build({
        nome: "aula.pdf",
        materiaId: "m1",
      });

      expect(arquivo.materiaId).toBe("m1");
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de Arquivo", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo).toBeInstanceOf(Arquivo);
    });

    it("deve preservar o ID recebido", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.id).toBe("a1");
    });

    it("deve preservar o nome recebido", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.nome).toBe("notas.txt");
    });

    it("deve preservar o materiaId recebido", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.materiaId).toBe("m2");
    });
  });

  describe("getters", () => {
    it("deve retornar o ID armazenado", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.id).toBe("a1");
    });

    it("deve retornar o nome armazenado", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.nome).toBe("notas.txt");
    });

    it("deve retornar o materiaId armazenado", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.materiaId).toBe("m2");
    });

    it("deve retornar todas as propriedades em props", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.props).toEqual({
        id: "a1",
        nome: "notas.txt",
        materiaId: "m2",
      });
    });

    it("deve disponibilizar a referência interna de propriedades", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      expect(arquivo.props).toBe(arquivo.props);
    });

    it("deve refletir alterações feitas diretamente em props nos getters", () => {
      const arquivo = Arquivo.assemble("a1", "notas.txt", "m2");

      arquivo.props.nome = "novo-nome.pdf";

      expect(arquivo.nome).toBe("novo-nome.pdf");
    });
  });
});
