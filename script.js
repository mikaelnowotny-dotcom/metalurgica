var ativos = [
    {
        codigo: "R-01",
        nome: "Robô Solda Ponto KUKA KR-210",
        setor: "Solda Ponto",
        estado: "FALHA",
        temperatura: 94,
        oee: "61.5%",
        vibracao: "4.2",
        corrente: "48.5 A",
        ciclos: "142.890",
        descricao: "Sobreaquecimento crítico no transformador de solda.",
        fabricante: "KUKA Robotics KR 210 R2700",
        carga: "210 kg / Alcance 2.700 mm",
        controlador: "KR C4 Industrial Ethernet",
        pinca: "Servo-pinça MFDC 1000Hz",
        preventiva: "12/10/2026",
        historico: [
            ["FALHA", "Alarme E-402: Temperatura do transformador excedeu 90°C.", "Hoje, 19:42"],
            ["ATENÇÃO", "Pré-alarme térmico: 82°C detectado durante pico de ciclo.", "Hoje, 18:15"],
            ["OK", "Calibração de eletrodos concluída sem desvios.", "Ontem, 14:10"]
        ]
    },
    {
        codigo: "R-02",
        nome: "Robô Solda MIG ABB IRB-2600",
        setor: "Solda MIG",
        estado: "ATENÇÃO",
        temperatura: 76,
        oee: "83%",
        vibracao: "3.1",
        corrente: "32.4 A",
        ciclos: "98.450",
        descricao: "Oscilação na vazão do gás de proteção e proximidade do limite térmico.",
        fabricante: "ABB IRB-2600",
        carga: "20 kg / Alcance 1.650 mm",
        controlador: "IRC5",
        pinca: "Tocha de solda MIG",
        preventiva: "18/10/2026",
        historico: [
            ["ATENÇÃO", "Temperatura próxima do limite recomendado.", "Hoje, 18:30"],
            ["OK", "Inspeção de rotina concluída.", "Ontem, 14:00"]
        ]
    },
    {
        codigo: "P-04",
        nome: "Prensa Hidráulica Schuler 800T",
        setor: "Estamparia",
        estado: "FALHA",
        temperatura: 88,
        oee: "54%",
        vibracao: "6.8",
        corrente: "56.2 A",
        ciclos: "85.200",
        descricao: "Queda abrupta de pressão no circuito hidráulico.",
        fabricante: "Schuler 800T",
        carga: "800 toneladas",
        controlador: "CLP Industrial",
        pinca: "Sistema hidráulico",
        preventiva: "10/10/2026",
        historico: [
            ["FALHA", "Pressão hidráulica abaixo do limite.", "Hoje, 19:35"],
            ["ATENÇÃO", "Vibração acima do padrão.", "Hoje, 17:20"]
        ]
    },
    {
        codigo: "R-05",
        nome: "Robô Solda Ponto FANUC R-2000iC",
        setor: "Solda Ponto",
        estado: "OK",
        temperatura: 58,
        oee: "94.8%",
        vibracao: "1.4",
        corrente: "28.5 A",
        ciclos: "125.000",
        descricao: "Operando dentro dos parâmetros ideais.",
        fabricante: "FANUC R-2000iC",
        carga: "210 kg",
        controlador: "R-30iB",
        pinca: "Servo-pinça industrial",
        preventiva: "20/10/2026",
        historico: [
            ["OK", "Equipamento operando normalmente.", "Hoje, 19:00"]
        ]
    },
    {
        codigo: "PT-02",
        nome: "Cabine Pintura Eletrostática Dürr",
        setor: "Pintura",
        estado: "OK",
        temperatura: 26,
        oee: "91.5%",
        vibracao: "0.9",
        corrente: "18.2 A",
        ciclos: "75.300",
        descricao: "Pressão positiva de cabine e exaustão estabilizadas.",
        fabricante: "Dürr Industrial",
        carga: "Sistema de pintura",
        controlador: "CLP Industrial",
        pinca: "Pistola eletrostática",
        preventiva: "22/10/2026",
        historico: [
            ["OK", "Sistema de pintura operando normalmente.", "Hoje, 18:50"]
        ]
    },
    {
        codigo: "R-08",
        nome: "Robô Solda MIG Yaskawa Motoman",
        setor: "Solda MIG",
        estado: "ATENÇÃO",
        temperatura: 71,
        oee: "85.4%",
        vibracao: "2.7",
        corrente: "31.8 A",
        ciclos: "110.400",
        descricao: "Contador atingiu 98,6% da vida útil preventiva do redutor do eixo 3.",
        fabricante: "Yaskawa Motoman",
        carga: "20 kg",
        controlador: "YRC1000",
        pinca: "Tocha MIG",
        preventiva: "15/10/2026",
        historico: [
            ["ATENÇÃO", "Redutor próximo da manutenção preventiva.", "Hoje, 18:00"]
        ]
    }
];

// TROCA DE TELAS

function abrirTela(numero) {
    document.querySelectorAll(".tela").forEach(function(tela) {
        tela.hidden = true;
    });

    document.querySelectorAll(".aba").forEach(function(botao) {
        botao.classList.remove("selecionada");
    });

    var telaEscolhida = document.getElementById("tela" + numero);
    var botaoEscolhido = document.querySelector('.aba[data-tela="' + numero + '"]');

    if (telaEscolhida) {
        telaEscolhida.hidden = false;
    }

    if (botaoEscolhido) {
        botaoEscolhido.classList.add("selecionada");
        atualizarEstadoAbas(botaoEscolhido);
    }

    if (telaEscolhida) {
        telaEscolhida.setAttribute("role", "region");
        telaEscolhida.setAttribute("aria-label", botaoEscolhido ? botaoEscolhido.textContent : "Tela da aplicação");
        var tituloTela = telaEscolhida.querySelector("h2");
        if (tituloTela) {
            tituloTela.setAttribute("tabindex", "-1");
            tituloTela.focus();
        }
    }
}

// LIGA OS QUATRO BOTÕES DO MENU

document.querySelectorAll(".aba").forEach(function(botao) {
    botao.addEventListener("click", function() {
        abrirTela(this.dataset.tela);
    });
});

// MOSTRA OS EQUIPAMENTOS

function mostrarAtivos() {
    var grade = document.getElementById("gradeAtivos");
    var busca = document.getElementById("buscaAtivo").value.toLowerCase();
    var setor = document.getElementById("filtroSetor").value;
    var estado = document.querySelector(".filtro-estado.selecionado").dataset.estado;

    grade.innerHTML = "";

    var encontrados = ativos.filter(function(ativo) {
        var texto = (ativo.codigo + " " + ativo.nome).toLowerCase();

        return texto.includes(busca) &&
            (setor == "" || ativo.setor == setor) &&
            (estado == "" || ativo.estado == estado);
    });

    if (encontrados.length == 0) {
        grade.innerHTML = '<div class="vazio">Nenhum ativo encontrado.</div>';
        return;
    }

    encontrados.forEach(function(ativo) {
        var classe = ativo.estado == "FALHA" ? "falha-card" :
            ativo.estado == "ATENÇÃO" ? "atencao-card" : "";

        var estadoClasse = ativo.estado == "FALHA" ? "falha" :
            ativo.estado == "ATENÇÃO" ? "atencao" : "ok";

        var card = document.createElement("article");
        card.className = "ativo " + classe;

        card.innerHTML = `
            <div class="ativo-topo">
                <span class="codigo">${proteger(ativo.codigo)}</span>
                <span class="estado ${estadoClasse}">${proteger(ativo.estado)}</span>
            </div>

            <h3>${proteger(ativo.nome)}</h3>
            <p>Setor: ${proteger(ativo.setor)}</p>

            <p class="descricao">${proteger(ativo.descricao)}</p>

            <div class="dados-ativo">
                <div>TEMP.<strong>${ativo.temperatura}°C</strong></div>
                <div>OEE<strong>${proteger(ativo.oee)}</strong></div>
                <div>VIBRAÇÃO<strong>${proteger(ativo.vibracao)}</strong></div>
            </div>

            <div class="acoes">
                <button class="botao-claro" data-detalhe="${proteger(ativo.codigo)}">ⓘ Detalhes</button>
                <button class="botao-azul" data-os="${proteger(ativo.codigo)}">🔧 Abrir OS</button>
            </div>
        `;

        grade.appendChild(card);
    });
}

// PROTEGE TEXTOS INSERIDOS PELO USUÁRIO

function proteger(texto) {
    return String(texto).replace(/[&<>"']/g, function(letra) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[letra];
    });
}

// FILTROS

document.getElementById("buscaAtivo").addEventListener("input", mostrarAtivos);
document.getElementById("filtroSetor").addEventListener("change", mostrarAtivos);

document.querySelectorAll(".filtro-estado").forEach(function(botao) {
    botao.addEventListener("click", function() {
        document.querySelectorAll(".filtro-estado").forEach(function(item) {
            item.classList.remove("selecionado");
        });

        this.classList.add("selecionada");
        mostrarAtivos();
    });
});

document.getElementById("limparFiltros").addEventListener("click", function() {
    document.getElementById("buscaAtivo").value = "";
    document.getElementById("filtroSetor").value = "";

    document.querySelectorAll(".filtro-estado").forEach(function(botao) {
        botao.classList.remove("selecionado");
    });

    document.querySelector('.filtro-estado[data-estado=""]').classList.add("selecionada");

    mostrarAtivos();
});

// ABRIR DETALHES DO EQUIPAMENTO

function mostrarDetalhes(codigo) {
    var ativo = ativos.find(function(item) {
        return item.codigo == codigo;
    });

    if (!ativo) return;

    document.getElementById("trocarAtivo").value = codigo;

    document.getElementById("detCodigo").textContent = ativo.codigo;
    document.getElementById("detNome").textContent = ativo.nome;
    document.getElementById("detDescricao").textContent = ativo.descricao;

    var estado = document.getElementById("detEstado");
    estado.textContent = ativo.estado;
    estado.className = "estado " + (ativo.estado == "FALHA" ? "falha" :
        ativo.estado == "ATENÇÃO" ? "atencao" : "ok");

    document.getElementById("detTemperatura").textContent = ativo.temperatura + " °C";
    document.getElementById("detCorrente").textContent = ativo.corrente;
    document.getElementById("detCiclos").textContent = ativo.ciclos;
    document.getElementById("detVibracao").textContent = ativo.vibracao + " mm/s";

    document.getElementById("detFabricante").textContent = ativo.fabricante;
    document.getElementById("detCarga").textContent = ativo.carga;
    document.getElementById("detControlador").textContent = ativo.controlador;
    document.getElementById("detPinca").textContent = ativo.pinca;
    document.getElementById("detPreventiva").textContent = ativo.preventiva;

    var historico = document.getElementById("historicoDetalhe");
    historico.innerHTML = "";

    ativo.historico.forEach(function(item) {
        var bloco = document.createElement("div");
        bloco.className = "historico";
        bloco.innerHTML = `
            <strong>${proteger(item[0])} — <small>${proteger(item[2])}</small></strong>
            <p>${proteger(item[1])}</p>
        `;
        historico.appendChild(bloco);
    });
}

document.getElementById("trocarAtivo").addEventListener("change", function() {
    mostrarDetalhes(this.value);
});

// PREENCHE AS LISTAS DE EQUIPAMENTOS

function preencherEquipamentos() {
    var seletores = [
        document.getElementById("trocarAtivo"),
        document.getElementById("osEquipamento")
    ];

    ativos.forEach(function(ativo) {
        seletores.forEach(function(seletor) {
            var opcao = document.createElement("option");
            opcao.value = ativo.codigo;
            opcao.textContent = ativo.codigo + " - " + ativo.nome;
            seletor.appendChild(opcao);
        });
    });
}

// ORDENS DE SERVIÇO

var ordens = JSON.parse(localStorage.getItem("ordensMetalurgica")) || [
    {
        numero: "OS-2026-089",
        equipamento: "P-04",
        prioridade: "Crítica",
        solicitante: "Marcos Oliveira (Mat. 3104)",
        diagnostico: "Vazamento identificado no bloco distribuidor hidráulico B. Necessária substituição de vedação.",
        data: "Hoje, 19:35"
    }
];

function mostrarOrdens() {
    var lista = document.getElementById("listaOS");
    lista.innerHTML = "";

    if (ordens.length == 0) {
        lista.innerHTML = '<div class="vazio">Nenhuma ordem de serviço ativa.</div>';
        return;
    }

    ordens.forEach(function(ordem) {
        var equipamento = ativos.find(function(item) {
            return item.codigo == ordem.equipamento;
        });

        var nome = equipamento ? equipamento.nome : ordem.equipamento;

        var card = document.createElement("div");
        card.className = "ordem";

        card.innerHTML = `
            <span class="estado falha">${proteger(ordem.prioridade)}</span>
            <strong>${proteger(ordem.numero)}</strong>
            <b>${proteger(ordem.equipamento)} - ${proteger(nome)}</b>
            <p>${proteger(ordem.diagnostico)}</p>
            <p>Solicitante: ${proteger(ordem.solicitante)}</p>
            <small>${proteger(ordem.data)}</small>
        `;

        lista.appendChild(card);
    });
}

document.getElementById("formOS").addEventListener("submit", function(event) {
    event.preventDefault();

    var telefone = document.getElementById("osTelefone").value.replace(/\D/g, "");
    var diagnostico = document.getElementById("osDiagnostico").value.trim();

    if (telefone.length < 10) {
        alert("Digite um telefone com pelo menos 10 números.");
        return;
    }

    if (diagnostico.length < 15) {
        alert("O diagnóstico precisa ter pelo menos 15 caracteres.");
        return;
    }

    var novaOrdem = {
        numero: "OS-2026-" + (100 + ordens.length + 1),
        equipamento: document.getElementById("osEquipamento").value,
        prioridade: document.getElementById("osPrioridade").value,
        solicitante: document.getElementById("osSolicitante").value.trim(),
        diagnostico: diagnostico,
        data: new Date().toLocaleString("pt-BR")
    };

    ordens.unshift(novaOrdem);

    localStorage.setItem("ordensMetalurgica", JSON.stringify(ordens));

    mostrarOrdens();
    this.reset();

    alert("Ordem de Serviço emitida com sucesso!");
});

// SALVAR RASCUNHO

document.getElementById("salvarRascunho").addEventListener("click", function() {
    var rascunho = {
        equipamento: document.getElementById("osEquipamento").value,
        prioridade: document.getElementById("osPrioridade").value,
        solicitante: document.getElementById("osSolicitante").value,
        email: document.getElementById("osEmail").value,
        telefone: document.getElementById("osTelefone").value,
        diagnostico: document.getElementById("osDiagnostico").value
    };

    localStorage.setItem("rascunhoMetalurgica", JSON.stringify(rascunho));
    alert("Rascunho salvo neste computador!");
});

function carregarRascunho() {
    var rascunho = JSON.parse(localStorage.getItem("rascunhoMetalurgica"));

    if (!rascunho) return;

    document.getElementById("osEquipamento").value = rascunho.equipamento || "";
    document.getElementById("osPrioridade").value = rascunho.prioridade || "";
    document.getElementById("osSolicitante").value = rascunho.solicitante || "";
    document.getElementById("osEmail").value = rascunho.email || "";
    document.getElementById("osTelefone").value = rascunho.telefone || "";
    document.getElementById("osDiagnostico").value = rascunho.diagnostico || "";
}

// COMUNICADOS

var comunicados = JSON.parse(localStorage.getItem("comunicadosMetalurgica")) || [
    {
        titulo: "Redirecionamento Temporário de Lote — Célula R-01 para R-05",
        categoria: "Decisão de Engenharia",
        responsavel: "Eng. Rodrigo Rabenhorst",
        texto: "Devido ao sobreaquecimento do transformador no Robô R-01, o lote #442 de chassis deve ser absorvido pela célula FANUC R-05 até a conclusão da Ordem de Serviço.",
        data: "Hoje, 19:45"
    },
    {
        titulo: "Inspeção Obrigatória de Cortinas de Luz NR-12 (Estamparia)",
        categoria: "Segurança / NR-12",
        responsavel: "Segurança do Trabalho",
        texto: "Antes de rearmar qualquer prensa hidráulica após manutenção corretiva, validar o teste de intertravamento óptico junto ao líder de turno.",
        data: "Hoje, 14:00"
    }
];

function mostrarComunicados() {
    var lista = document.getElementById("listaComunicados");
    lista.innerHTML = "";

    comunicados.forEach(function(item) {
        var classe = item.categoria == "Segurança / NR-12" ? "seguranca" :
            item.categoria == "Passagem de Turno" ? "turno" : "";

        var card = document.createElement("article");
        card.className = "comunicado";

        card.innerHTML = `
            <span class="categoria ${classe}">${proteger(item.categoria)}</span>
            <small style="float:right;color:#64748b">${proteger(item.data)}</small>
            <h3>${proteger(item.titulo)}</h3>
            <p>${proteger(item.texto)}</p>
            <small>◎ Publicado por: <b>${proteger(item.responsavel)}</b></small>
        `;

        lista.appendChild(card);
    });
}

document.getElementById("formComunicado").addEventListener("submit", function(event) {
    event.preventDefault();

    var novoComunicado = {
        titulo: document.getElementById("comTitulo").value.trim(),
        categoria: document.getElementById("comCategoria").value,
        responsavel: document.getElementById("comResponsavel").value.trim(),
        texto: document.getElementById("comTexto").value.trim(),
        data: new Date().toLocaleString("pt-BR")
    };

    comunicados.unshift(novoComunicado);

    localStorage.setItem("comunicadosMetalurgica", JSON.stringify(comunicados));

    mostrarComunicados();
    this.reset();

    alert("Comunicado publicado no mural!");
});

// ACESSIBILIDADE DA NAVEGAÇÃO
function atualizarEstadoAbas(botaoSelecionado) {
    document.querySelectorAll(".aba").forEach(function(botao) {
        var ativo = botao === botaoSelecionado;
        botao.classList.toggle("selecionada", ativo);
        botao.setAttribute("aria-selected", ativo ? "true" : "false");
    });
}

// ACESSIBILIDADE DOS PERFIS DE MODOS
document.querySelectorAll(".modo").forEach(function(botao) {
    botao.addEventListener("click", function() {
        document.querySelectorAll(".modo").forEach(function(item) {
            item.classList.remove("ativo");
            item.setAttribute("aria-pressed", "false");
        });
        botao.classList.add("ativo");
        botao.setAttribute("aria-pressed", "true");
    });
});

// AÇÕES DOS CARTÕES DE ATIVOS
document.getElementById("gradeAtivos").addEventListener("click", function(event) {
    var botaoDetalhe = event.target.closest("[data-detalhe]");
    var botaoOS = event.target.closest("[data-os]");

    if (botaoDetalhe) {
        mostrarDetalhes(botaoDetalhe.dataset.detalhe);
        abrirTela(2);
    }

    if (botaoOS) {
        document.getElementById("osEquipamento").value = botaoOS.dataset.os;
        abrirTela(3);
    }
});

// INICIAR O SITE

preencherEquipamentos();
mostrarAtivos();
mostrarDetalhes("R-01");
mostrarOrdens();
mostrarComunicados();
carregarRascunho();
abrirTela(1);