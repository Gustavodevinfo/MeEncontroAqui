const { createApp } = Vue;

createApp({
    data() {
        return {
            diasPorMes: {janeiro: 31, fevereiro:  28, março:  31, abril:  30, maio:  31, junho:  30,
        julho:  31, agosto:  31, setembro:  30, outubro:  31, novembro:  30, dezembro:  31 },

            meses: [
                { nome: "janeiro", label: "Janeiro" },
                { nome: "fevereiro", label: "Fevereiro" },
                { nome: "março", label: "Março" },
                { nome: "abril", label: "Abril" },
                { nome: "maio", label: "Maio" },
                { nome: "junho", label: "Junho" },
                { nome: "julho", label: "Julho" },
                { nome: "agosto", label: "Agosto" },
                { nome: "setembro", label: "Setembro" },
                { nome: "outubro", label: "Outubro" },
                { nome: "novembro", label: "Novembro" },
                { nome: "dezembro", label: "Dezembro" }
            ],

            mesAtual: "janeiro",
            tarefas: JSON.parse(localStorage.getItem("tarefasCalendario")) || {},
            novoTitulo: {},
            novaDescricao: {}
        };
    },

    computed: {
        totalDias() {
            return this.diasPorMes[this.mesAtual];
        },

        mesAtualLabel() {
            const mes = this.meses.find(m => m.nome === this.mesAtual);
            return mes ? mes.label : "";
        }
    },

    methods: {
        trocarConteudo(mes) {
            this.mesAtual = mes;
        },

       chaveDoDia(dia) {
    return `${this.mesAtual}-${dia}`;
},

        pegarTarefasDoDia(dia) {
            const chave = this.chaveDoDia(dia);
            const lista = this.tarefas[chave] || [];

            lista.forEach(tarefa => {
                if (tarefa.concluida === undefined) {
                    tarefa.concluida = false;
                }

                if (tarefa.editando === undefined) {
                    tarefa.editando = false;
                }

                if (tarefa.tituloTemp === undefined) {
                    tarefa.tituloTemp = "";
                }

                if (tarefa.descricaoTemp === undefined) {
                    tarefa.descricaoTemp = "";
                }
            });

            return lista;
        },

        adicionarTarefa(dia) {
            const titulo = (this.novoTitulo[dia] || "").trim();
            const descricao = (this.novaDescricao[dia] || "").trim();

            if (!titulo) {
                alert("Digite um título para a tarefa.");
                return;
            }

            const chave = this.chaveDoDia(dia);

            if (!this.tarefas[chave]) {
                this.tarefas[chave] = [];
            }

            this.tarefas[chave].push({
                titulo: titulo.slice(0, 25),
                descricao: descricao,
                concluida: false,
                editando: false,
                tituloTemp: "",
                descricaoTemp: ""
            });

            this.salvarLocalStorage();

            this.novoTitulo[dia] = "";
            this.novaDescricao[dia] = "";
        },

        removerTarefa(dia, index) {
            const chave = this.chaveDoDia(dia);

            if (this.tarefas[chave]) {
                this.tarefas[chave].splice(index, 1);

                if (this.tarefas[chave].length === 0) {
                    delete this.tarefas[chave];
                }

                this.salvarLocalStorage();
            }
        },

        editarTarefa(dia, index) {
            const tarefa = this.pegarTarefasDoDia(dia)[index];

            tarefa.editando = true;
            tarefa.tituloTemp = tarefa.titulo;
            tarefa.descricaoTemp = tarefa.descricao;
        },

        salvarEdicao(dia, index) {
            const chave = this.chaveDoDia(dia);
            const tarefa = this.tarefas[chave][index];

            if (!tarefa.tituloTemp || tarefa.tituloTemp.trim() === "") {
                alert("Título não pode ser vazio.");
                return;
            }

            tarefa.titulo = tarefa.tituloTemp.trim().slice(0, 25);
            tarefa.descricao = (tarefa.descricaoTemp || "").trim();
            tarefa.editando = false;

            this.salvarLocalStorage();
        },

        cancelarEdicao(dia, index) {
            const tarefa = this.pegarTarefasDoDia(dia)[index];

            tarefa.editando = false;
            tarefa.tituloTemp = "";
            tarefa.descricaoTemp = "";
        },

        salvarLocalStorage() {
            localStorage.setItem("tarefasCalendario", JSON.stringify(this.tarefas));
        }
    }
}).mount("#app");