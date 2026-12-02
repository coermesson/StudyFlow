import { describe, expect, it } from "vitest";
import { Usuario } from "../../../src/modelo/Usuario";

describe("Usuario", () => {
  describe("build", () => {
    it("deve retornar uma instância de Usuario", () => {
      const usuario = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });

      expect(usuario).toBeInstanceOf(Usuario);
    });

    it("deve gerar um UUID v4 válido", () => {
      const usuario = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });

      expect(usuario.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para usuários distintos", () => {
      const usuario1 = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash1",
      });

      const usuario2 = Usuario.build({
        nome: "Bia",
        email: "bia@example.com",
        senhaHash: "hash2",
      });

      expect(usuario1.id).not.toBe(usuario2.id);
    });

    it("deve preservar o nome recebido", () => {
      const usuario = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });

      expect(usuario.nome).toBe("Ana");
    });

    it("deve preservar o email recebido", () => {
      const usuario = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });

      expect(usuario.email).toBe("ana@example.com");
    });

    it("deve preservar o senhaHash recebido", () => {
      const usuario = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });

      expect(usuario.senhaHash).toBe("hash");
    });

    it("deve armazenar corretamente todas as propriedades em props", () => {
      const usuario = Usuario.build({
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });

      expect(usuario.props).toEqual({
        id: usuario.id,
        nome: "Ana",
        email: "ana@example.com",
        senhaHash: "hash",
      });
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de Usuario", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      expect(usuario).toBeInstanceOf(Usuario);
    });

    it("deve preservar o identificador recebido", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      expect(usuario.id).toBe("u-1");
    });

    it("deve preservar o nome recebido", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      expect(usuario.nome).toBe("Bia");
    });

    it("deve preservar o email recebido", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      expect(usuario.email).toBe("bia@example.com");
    });

    it("deve preservar o senhaHash recebido", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      expect(usuario.senhaHash).toBe("h2");
    });

    it("deve preservar todas as propriedades em props", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      expect(usuario.props).toEqual({
        id: "u-1",
        nome: "Bia",
        email: "bia@example.com",
        senhaHash: "h2",
      });
    });
  });

  describe("getters", () => {
    it("deve refletir alterações feitas diretamente nas propriedades", () => {
      const usuario = Usuario.assemble(
        "u-1",
        "Bia",
        "bia@example.com",
        "h2"
      );

      usuario.props.id = "u-2";
      usuario.props.nome = "Ana";
      usuario.props.email = "ana@example.com";
      usuario.props.senhaHash = "h3";

      expect(usuario.id).toBe("u-2");
      expect(usuario.nome).toBe("Ana");
      expect(usuario.email).toBe("ana@example.com");
      expect(usuario.senhaHash).toBe("h3");
    });
  });
});