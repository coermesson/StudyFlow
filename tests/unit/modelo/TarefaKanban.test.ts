import { describe, expect, it } from "vitest";
import {
  PrioridadeTarefa,
  StatusTarefa,
} from "../../../src/dto/TarefaKanban.dto";
import { QuadroKanban } from "../../../src/modelo/QuadroKanban";
import { TarefaKanban } from "../../../src/modelo/TarefaKanban";

describe("TarefaKanban", () => {
  describe("build", () => {
    it("deve retornar uma instância de TarefaKanban", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa).toBeInstanceOf(TarefaKanban);
    });

    it("deve gerar um UUID v4 válido", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
    });

    it("deve gerar identificadores diferentes para tarefas distintas", () => {
      const tarefa1 = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      const tarefa2 = TarefaKanban.build({
        titulo: "Revisar",
        descricao: "Capítulo 2",
        status: StatusTarefa.A_FAZER,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa1.id).not.toBe(tarefa2.id);
    });

    it("deve preservar o título recebido", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.titulo).toBe("Estudar");
    });

    it("deve preservar a descrição recebida", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.descricao).toBe("Capítulo 1");
    });

    it("deve preservar o status recebido", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.status).toBe(StatusTarefa.FAZENDO);
    });

    it("deve preservar a prioridade recebida", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.prioridade).toBe(PrioridadeTarefa.ALTA);
    });

    it("deve preservar o quadroId recebido", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.quadroId).toBe("q1");
    });

    it("deve manter o quadro associado como undefined em build", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.quadro).toBeUndefined();
    });

    it("deve armazenar as propriedades recebidas sem quadro e datas", () => {
      const tarefa = TarefaKanban.build({
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.props).toEqual({
        id: tarefa.id,
        titulo: "Estudar",
        descricao: "Capítulo 1",
        status: StatusTarefa.FAZENDO,
        prioridade: PrioridadeTarefa.ALTA,
        quadroId: "q1",
      });

      expect(tarefa.props.created_at).toBeUndefined();
      expect(tarefa.props.updated_at).toBeUndefined();
    });
  });

  describe("assemble", () => {
    it("deve retornar uma instância de TarefaKanban", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa).toBeInstanceOf(TarefaKanban);
    });

    it("deve preservar o ID recebido", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.id).toBe("t1");
    });

    it("deve preservar o título recebido", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.titulo).toBe("Prova");
    });

    it("deve preservar a descrição recebida", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.descricao).toBe("Revisar");
    });

    it("deve preservar o status recebido", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.status).toBe(StatusTarefa.FEITO);
    });

    it("deve preservar a prioridade recebida", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.prioridade).toBe(PrioridadeTarefa.MEDIA);
    });

    it("deve preservar o quadroId recebido", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.quadroId).toBe("q1");
    });

    it("deve preservar o quadro associado recebido", () => {
      const quadro = QuadroKanban.build({
        nome: "Kanban",
        materiaId: "m1",
      });

      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
        quadro,
      });

      expect(tarefa.quadro).toBe(quadro);
    });

    it("deve preservar a data de criação recebida", () => {
      const created_at = new Date("2026-04-01T00:00:00Z");

      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
        created_at,
      });

      expect(tarefa.props.created_at).toBe(created_at);
    });

    it("deve preservar a data de atualização recebida", () => {
      const updated_at = new Date("2026-04-02T00:00:00Z");

      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
        updated_at,
      });

      expect(tarefa.props.updated_at).toBe(updated_at);
    });

    it("deve permitir montar a tarefa sem quadro e datas opcionais", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      expect(tarefa.quadro).toBeUndefined();
      expect(tarefa.props.created_at).toBeUndefined();
      expect(tarefa.props.updated_at).toBeUndefined();
    });

    it("deve preservar todas as propriedades recebidas", () => {
      const quadro = QuadroKanban.build({
        nome: "Kanban",
        materiaId: "m1",
      });

      const created_at = new Date("2026-04-01T00:00:00Z");
      const updated_at = new Date("2026-04-02T00:00:00Z");

      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
        quadro,
        created_at,
        updated_at,
      });

      expect(tarefa.props).toEqual({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
        quadro,
        created_at,
        updated_at,
      });
    });
  });

  describe("getters", () => {
    it("deve refletir alterações feitas diretamente nas propriedades", () => {
      const tarefa = TarefaKanban.assemble({
        id: "t1",
        titulo: "Prova",
        descricao: "Revisar",
        status: StatusTarefa.FEITO,
        prioridade: PrioridadeTarefa.MEDIA,
        quadroId: "q1",
      });

      tarefa.props.id = "t2";
      tarefa.props.titulo = "Trabalho";
      tarefa.props.descricao = "Entregar atividade";
      tarefa.props.status = StatusTarefa.FAZENDO;
      tarefa.props.prioridade = PrioridadeTarefa.ALTA;
      tarefa.props.quadroId = "q2";

      expect(tarefa.id).toBe("t2");
      expect(tarefa.titulo).toBe("Trabalho");
      expect(tarefa.descricao).toBe("Entregar atividade");
      expect(tarefa.status).toBe(StatusTarefa.FAZENDO);
      expect(tarefa.prioridade).toBe(PrioridadeTarefa.ALTA);
      expect(tarefa.quadroId).toBe("q2");
    });
  });
});