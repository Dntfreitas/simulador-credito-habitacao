// Simulador de Crédito Habitação - Lógica e Cálculos

// Seleção de Elementos DOM
const inputValorImovel = document.getElementById('valorImovel');
const inputValorEntrada = document.getElementById('valorEntrada');
const inputPercentagemEntrada = document.getElementById('percentagemEntradaInput');
const labelPercentagemEntrada = document.getElementById('percentagemEntradaLabel');
const inputPrazoAnos = document.getElementById('prazoAnos');
const btnTaxaVariavel = document.getElementById('btnTaxaVariavel');
const btnTaxaFixa = document.getElementById('btnTaxaFixa');
const btnTaxaMista = document.getElementById('btnTaxaMista');

const camposTaxaVariavel = document.getElementById('camposTaxaVariavel');
const camposTaxaFixa = document.getElementById('camposTaxaFixa');
const camposTaxaMista = document.getElementById('camposTaxaMista');

const selectTipoEuribor = document.getElementById('tipoEuribor');
const inputTaxaEuribor = document.getElementById('taxaEuribor');
const inputTaxaSpread = document.getElementById('taxaSpread');
const inputTaegVariavel = document.getElementById('taegVariavel');
const inputTaxaBaseFixa = document.getElementById('taxaBaseFixa');
const inputSpreadBaseFixa = document.getElementById('spreadBaseFixa');
const inputTanFixa = document.getElementById('tanFixa');
const inputTaegFixa = document.getElementById('taegFixa');
const inputPrazoFixoMisto = document.getElementById('prazoFixoMisto');
const inputTaxaBaseMista = document.getElementById('taxaBaseMista');
const inputSpreadBaseMista = document.getElementById('spreadBaseMista');
const inputTanMista = document.getElementById('tanMista');
const inputTaegMista = document.getElementById('taegMista');
const inputEuriborMisto = document.getElementById('euriborMisto');
const inputSpreadMisto = document.getElementById('spreadMisto');
const inputRendimentoMensal = document.getElementById('rendimentoMensal');
const inputOutrasPrestacoes = document.getElementById('outrasPrestacoes');
const inputIsencaoJovem = document.getElementById('isencaoJovem');
const containerIsencaoJovem = document.getElementById('containerIsencaoJovem');
const inputIdadeProponente = document.getElementById('idadeProponente');
const alertaLimitesBanco = document.getElementById('alertaLimitesBanco');
const alertaLimitesTexto = document.getElementById('alertaLimitesTexto');
const btnSalvarCenario = document.getElementById('btnSalvarCenario');
const corpoTabelaCenarios = document.getElementById('corpoTabelaCenarios');

// Botões de Tipo de Habitação
const btnHPP = document.getElementById('btnHPP');
const btnHSec = document.getElementById('btnHSec');

// Resultados KPI
const resMensalidadeTotal = document.getElementById('mensalidadeTotal');
const valPrestacaoBase = document.getElementById('valPrestacaoBase');
const valSegurosBase = document.getElementById('valSegurosBase');
const resTaxaEsforco = document.getElementById('taxaEsforco');
const resBadgeEsforco = document.getElementById('badgeEsforco');
const resBarraEsforco = document.getElementById('barraEsforco');
const resCustosIniciaisTotal = document.getElementById('custosIniciaisTotal');
const valEntradaRes = document.getElementById('valEntradaRes');
const valImpostosRes = document.getElementById('valImpostosRes');
const resValorFinanciado = document.getElementById('valorFinanciado');
const displayTAN = document.getElementById('displayTAN');
const displayTAEG = document.getElementById('displayTAEG');

// KPI Gráficos / Resumo
const resCapital = document.getElementById('resCapital');
const resJuros = document.getElementById('resJuros');
const resTotalPago = document.getElementById('resTotalPago');

// Detalhes de Impostos
const imtValor = document.getElementById('imtValor');
const impostoSeloAquisicao = document.getElementById('impostoSeloAquisicao');
const impostoSeloCredito = document.getElementById('impostoSeloCredito');
const escrituraValor = document.getElementById('escrituraValor');
const alertIsencaoJovem = document.getElementById('alertIsencaoJovem');
const poupancaJovem = document.getElementById('poupancaJovem');

// Tabela de Amortização
const corpoTabelaAmortizacao = document.getElementById('corpoTabelaAmortizacao');

// Botões de Abas (Tabs)
const tabGraficoBtn = document.getElementById('tabGraficoBtn');
const tabImpostosBtn = document.getElementById('tabImpostosBtn');
const tabPlanoBtn = document.getElementById('tabPlanoBtn');

const tabGrafico = document.getElementById('tabGrafico');
const tabImpostos = document.getElementById('tabImpostos');
const tabPlano = document.getElementById('tabPlano');

// Estado da Aplicação
let tipoHabitacao = 'HPP'; // HPP = Habitação Própria Permanente, HSec = Habitação Secundária
let regimeTaxa = 'variavel'; // 'variavel', 'fixa', 'mista'
let chartInstance = null;

// Formatação Monetária e Numérica
const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value);
};

const formatPercent = (value) => {
    return new Intl.NumberFormat('pt-PT', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value) + ' %';
};

// Sincronização de Entrada (Valores e Percentagens)
function syncEntrada(source) {
    const valorImovel = parseFloat(inputValorImovel.value) || 0;
    
    if (source === 'percent') {
        const percent = parseFloat(inputPercentagemEntrada.value) || 0;
        const valor = (percent / 100) * valorImovel;
        inputValorEntrada.value = Math.round(valor);
    } else if (source === 'value') {
        const valor = parseFloat(inputValorEntrada.value) || 0;
        const percent = valorImovel > 0 ? (valor / valorImovel) * 100 : 0;
        inputPercentagemEntrada.value = parseFloat(percent.toFixed(1));
    } else if (source === 'imovel') {
        // Quando o valor do imóvel muda, mantém a percentagem e recalcula o valor da entrada
        const percent = parseFloat(inputPercentagemEntrada.value) || 10;
        const valor = (percent / 100) * valorImovel;
        inputValorEntrada.value = Math.round(valor);
    }

    // Atualiza a label
    const currentPercent = parseFloat(inputPercentagemEntrada.value) || 0;
    labelPercentagemEntrada.textContent = `${currentPercent.toFixed(1)}%`;

    // Validação de limite mínimo conforme o tipo de habitação
    const minPercent = tipoHabitacao === 'HPP' ? 10 : 20;
    if (currentPercent < minPercent) {
        inputPercentagemEntrada.classList.add('border-rose-500', 'bg-rose-50');
        inputValorEntrada.classList.add('border-rose-500', 'bg-rose-50');
    } else {
        inputPercentagemEntrada.classList.remove('border-rose-500', 'bg-rose-50');
        inputValorEntrada.classList.remove('border-rose-500', 'bg-rose-50');
    }

    calcularTudo();
}

// Cálculo do IMT (Tabelas do Continente para 2025/2026)
function calcularIMT(valor, tipo) {
    let taxa = 0;
    let parcelaDeducao = 0;

    if (tipo === 'HPP') {
        if (valor <= 104259) {
            taxa = 0.00;
            parcelaDeducao = 0;
        } else if (valor <= 142618) {
            taxa = 0.02;
            parcelaDeducao = 2085.18;
        } else if (valor <= 194458) {
            taxa = 0.05;
            parcelaDeducao = 6363.72;
        } else if (valor <= 324058) {
            taxa = 0.07;
            parcelaDeducao = 10252.88;
        } else if (valor <= 621501) {
            taxa = 0.08;
            parcelaDeducao = 13493.46;
        } else if (valor <= 1128287) {
            taxa = 0.06;
            parcelaDeducao = 0;
        } else {
            taxa = 0.075;
            parcelaDeducao = 0;
        }
    } else { // Habitação Secundária
        if (valor <= 104259) {
            taxa = 0.01;
            parcelaDeducao = 0;
        } else if (valor <= 142618) {
            taxa = 0.02;
            parcelaDeducao = 1042.59;
        } else if (valor <= 194458) {
            taxa = 0.05;
            parcelaDeducao = 5321.13;
        } else if (valor <= 324058) {
            taxa = 0.07;
            parcelaDeducao = 9210.29;
        } else if (valor <= 621501) {
            taxa = 0.08;
            parcelaDeducao = 12450.87;
        } else if (valor <= 1128287) {
            taxa = 0.06;
            parcelaDeducao = 0;
        } else {
            taxa = 0.075;
            parcelaDeducao = 0;
        }
    }

    let imt = (valor * taxa) - parcelaDeducao;
    return Math.max(0, imt);
}

// Execução dos Cálculos Globais
function calcularTudo() {
    const valorImovel = parseFloat(inputValorImovel.value) || 0;
    const valorEntrada = parseFloat(inputValorEntrada.value) || 0;
    const prazoAnos = parseInt(inputPrazoAnos.value) || 30;
    const rendimentoMensal = parseFloat(inputRendimentoMensal.value) || 0;
    const outrasPrestacoes = parseFloat(inputOutrasPrestacoes.value) || 0;
    const idadeProponente = parseInt(inputIdadeProponente.value) || 30;

    // Ajustar Isenção Jovem com base na idade
    if (idadeProponente > 35) {
        inputIsencaoJovem.checked = false;
        containerIsencaoJovem.classList.add('opacity-40', 'pointer-events-none');
    } else if (tipoHabitacao === 'HPP') {
        containerIsencaoJovem.classList.remove('opacity-40', 'pointer-events-none');
    }

    const isencaoJovemAtiva = inputIsencaoJovem.checked && tipoHabitacao === 'HPP';

    // Validar limites recomendados pelo Banco de Portugal e limites de mercado
    let limitePrazoRecomendado = 35;
    if (idadeProponente <= 30) {
        limitePrazoRecomendado = 40;
    } else if (idadeProponente <= 35) {
        limitePrazoRecomendado = 37;
    }

    const erros = [];
    if (prazoAnos > limitePrazoRecomendado) {
        erros.push(`O prazo máximo recomendado pelo Banco de Portugal para a sua idade (${idadeProponente} anos) é de <strong>${limitePrazoRecomendado} anos</strong>.`);
    }

    const idadeFimContrato = idadeProponente + prazoAnos;
    if (idadeFimContrato > 75) {
        erros.push(`A sua idade no final do empréstimo (${idadeFimContrato} anos) ultrapassa o limite de <strong>75 anos</strong> de idade, habitual no mercado bancário português.`);
    }

    if (erros.length > 0) {
        alertaLimitesTexto.innerHTML = erros.join('<br class="my-1">');
        alertaLimitesBanco.classList.remove('hidden');
    } else {
        alertaLimitesBanco.classList.add('hidden');
    }

    // Financiamento solicitado
    const valorFinanciado = Math.max(0, valorImovel - valorEntrada);
    resValorFinanciado.textContent = formatCurrency(valorFinanciado);

    // Prestação Mensal Base (Sistema de Amortização Francês) dependendo do Regime de Taxa
    const totalMeses = prazoAnos * 12;
    let prestacaoBase = 0;
    let taxaJuroMensalInicial = 0;

    let taxaJuroAnualFixa = 0;
    let taxaJuroAnualVariavel = 0;
    let anosFixos = 0;
    let mesesFixos = 0;

    if (regimeTaxa === 'fixa') {
        const taxaJuroAnual = parseFloat(inputTanFixa.value) || 0;
        taxaJuroMensalInicial = (taxaJuroAnual / 100) / 12;
        if (valorFinanciado > 0) {
            if (taxaJuroMensalInicial > 0) {
                prestacaoBase = valorFinanciado * (taxaJuroMensalInicial * Math.pow(1 + taxaJuroMensalInicial, totalMeses)) / (Math.pow(1 + taxaJuroMensalInicial, totalMeses) - 1);
            } else {
                prestacaoBase = valorFinanciado / totalMeses;
            }
        }
    } else if (regimeTaxa === 'variavel') {
        const euribor = parseFloat(inputTaxaEuribor.value) || 0;
        const spread = parseFloat(inputTaxaSpread.value) || 0;
        const taxaJuroAnual = euribor + spread;
        taxaJuroMensalInicial = (taxaJuroAnual / 100) / 12;
        if (valorFinanciado > 0) {
            if (taxaJuroMensalInicial > 0) {
                prestacaoBase = valorFinanciado * (taxaJuroMensalInicial * Math.pow(1 + taxaJuroMensalInicial, totalMeses)) / (Math.pow(1 + taxaJuroMensalInicial, totalMeses) - 1);
            } else {
                prestacaoBase = valorFinanciado / totalMeses;
            }
        }
    } else if (regimeTaxa === 'mista') {
        anosFixos = parseInt(inputPrazoFixoMisto.value) || 5;
        mesesFixos = Math.min(totalMeses, anosFixos * 12);
        taxaJuroAnualFixa = parseFloat(inputTanMista.value) || 0;
        
        const euriborM = parseFloat(inputEuriborMisto.value) || 0;
        const spreadM = parseFloat(inputSpreadMisto.value) || 0;
        taxaJuroAnualVariavel = euriborM + spreadM;

        taxaJuroMensalInicial = (taxaJuroAnualFixa / 100) / 12;
        if (valorFinanciado > 0) {
            if (taxaJuroMensalInicial > 0) {
                prestacaoBase = valorFinanciado * (taxaJuroMensalInicial * Math.pow(1 + taxaJuroMensalInicial, totalMeses)) / (Math.pow(1 + taxaJuroMensalInicial, totalMeses) - 1);
            } else {
                prestacaoBase = valorFinanciado / totalMeses;
            }
        }
    }

    // Atualização da TAN e TAEG no cabeçalho dos resultados
    let activeTAN = 0;
    let activeTAEG = 0;

    if (regimeTaxa === 'fixa') {
        activeTAN = parseFloat(inputTanFixa.value) || 0;
        activeTAEG = parseFloat(inputTaegFixa.value) || 0;
    } else if (regimeTaxa === 'variavel') {
        const euribor = parseFloat(inputTaxaEuribor.value) || 0;
        const spread = parseFloat(inputTaxaSpread.value) || 0;
        activeTAN = euribor + spread;
        activeTAEG = parseFloat(inputTaegVariavel.value) || 0;
    } else if (regimeTaxa === 'mista') {
        activeTAN = parseFloat(inputTanMista.value) || 0;
        activeTAEG = parseFloat(inputTaegMista.value) || 0;
    }

    displayTAN.textContent = `${activeTAN.toFixed(3)}%`;
    displayTAEG.textContent = `${activeTAEG.toFixed(1)}%`;

    // Seguros Iniciais Estimados
    // Seguro Multirriscos: ~0.08% ao ano do valor da habitação
    const seguroMultirriscosMensal = (valorImovel * 0.0008) / 12;
    // Seguro de Vida: ~0.15% ao ano do valor em dívida (inicial)
    const seguroVidaMensalInicial = (valorFinanciado * 0.0015) / 12;
    const segurosMensaisIniciais = seguroMultirriscosMensal + seguroVidaMensalInicial;

    // Mensalidade Total Inicial
    const mensalidadeTotalInicial = prestacaoBase + segurosMensaisIniciais;

    // Atualização dos KPI de Mensalidade
    resMensalidadeTotal.textContent = formatCurrency(mensalidadeTotalInicial);
    valPrestacaoBase.textContent = formatCurrency(prestacaoBase);
    valSegurosBase.textContent = formatCurrency(segurosMensaisIniciais);

    // Taxa de Esforço
    let esforcoPercent = 0;
    if (rendimentoMensal > 0) {
        esforcoPercent = ((prestacaoBase + outrasPrestacoes) / rendimentoMensal) * 100;
    }
    resTaxaEsforco.textContent = formatPercent(esforcoPercent);

    // Visual da Taxa de Esforço
    resBarraEsforco.style.width = `${Math.min(100, esforcoPercent)}%`;
    if (esforcoPercent <= 35) {
        resBadgeEsforco.textContent = "Saudável";
        resBadgeEsforco.className = "px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200";
        resBarraEsforco.className = "bg-emerald-500 h-1.5 rounded-full";
    } else if (esforcoPercent <= 50) {
        resBadgeEsforco.textContent = "Elevada";
        resBadgeEsforco.className = "px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200";
        resBarraEsforco.className = "bg-amber-500 h-1.5 rounded-full";
    } else {
        resBadgeEsforco.textContent = "Excessiva";
        resBadgeEsforco.className = "px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200";
        resBarraEsforco.className = "bg-rose-500 h-1.5 rounded-full";
    }

    // Impostos e Escritura
    const imtBase = calcularIMT(valorImovel, tipoHabitacao);
    const seloAquisicaoBase = valorImovel * 0.008;
    const seloCredito = valorFinanciado * 0.006; // 0.6% sobre financiamento
    const custoEscritura = 800; // Estimado

    let imtAPagar = imtBase;
    let seloAquisicaoAPagar = seloAquisicaoBase;
    let totalPoupancaJovem = 0;

    if (isencaoJovemAtiva) {
        // Regras IMT Jovem (2025/2026):
        // Até ao 4º escalão de IMT (324.058€), isenção total de IMT e Selo de Aquisição
        if (valorImovel <= 324058) {
            imtAPagar = 0;
            seloAquisicaoAPagar = 0;
            totalPoupancaJovem = imtBase + seloAquisicaoBase;
        } 
        // Entre 324.058€ e 621.501€, isenção sobre a parcela correspondente aos primeiros 324.058€
        else if (valorImovel <= 621501) {
            const imtMaxIsento = calcularIMT(324058, 'HPP');
            const seloMaxIsento = 324058 * 0.008;

            imtAPagar = Math.max(0, imtBase - imtMaxIsento);
            seloAquisicaoAPagar = Math.max(0, seloAquisicaoBase - seloMaxIsento);
            totalPoupancaJovem = imtMaxIsento + seloMaxIsento;
        }
        // Acima de 621.501€ não existe qualquer benefício jovem
    }

    const totalCustosImpostos = imtAPagar + seloAquisicaoAPagar + seloCredito + custoEscritura;
    const custosIniciaisTudo = valorEntrada + totalCustosImpostos;

    // Atualiza KPIs e Detalhe de Impostos
    resCustosIniciaisTotal.textContent = formatCurrency(custosIniciaisTudo);
    valEntradaRes.textContent = formatCurrency(valorEntrada);
    valImpostosRes.textContent = formatCurrency(totalCustosImpostos);

    imtValor.textContent = formatCurrency(imtAPagar);
    impostoSeloAquisicao.textContent = formatCurrency(seloAquisicaoAPagar);
    impostoSeloCredito.textContent = formatCurrency(seloCredito);
    escrituraValor.textContent = formatCurrency(custoEscritura);

    if (isencaoJovemAtiva && totalPoupancaJovem > 0) {
        alertIsencaoJovem.classList.remove('hidden');
        poupancaJovem.textContent = formatCurrency(totalPoupancaJovem);
    } else {
        alertIsencaoJovem.classList.add('hidden');
    }

    // Geração do Plano de Amortização Detalhado
    let capitalDevedor = valorFinanciado;
    let totalJuros = 0;
    let totalSeguros = 0;
    let principalPago = 0;

    const yearlyDetails = [];
    
    // Variáveis acumuladoras anuais
    let acumuladoPrestacaoAno = 0;
    let acumuladoAmortizacaoAno = 0;
    let acumuladoJurosAno = 0;
    let acumuladoSegurosAno = 0;

    let prestacaoAtual = prestacaoBase;
    let taxaJuroMensalAtual = taxaJuroMensalInicial;

    for (let mes = 1; mes <= totalMeses; mes++) {
        // Para taxa mista, ao fim do período fixo, recalcula a taxa e prestação para o período variável restante
        if (regimeTaxa === 'mista' && mes === mesesFixos + 1) {
            const taxaJuroMensalVariavel = (taxaJuroAnualVariavel / 100) / 12;
            taxaJuroMensalAtual = taxaJuroMensalVariavel;
            const mesesRestantes = totalMeses - mesesFixos;
            if (capitalDevedor > 0 && mesesRestantes > 0) {
                if (taxaJuroMensalVariavel > 0) {
                    prestacaoAtual = capitalDevedor * (taxaJuroMensalVariavel * Math.pow(1 + taxaJuroMensalVariavel, mesesRestantes)) / (Math.pow(1 + taxaJuroMensalVariavel, mesesRestantes) - 1);
                } else {
                    prestacaoAtual = capitalDevedor / mesesRestantes;
                }
            }
        }

        const juroMes = capitalDevedor * taxaJuroMensalAtual;
        const amortizacaoMes = Math.min(capitalDevedor, prestacaoAtual - juroMes);
        
        // Seguros decrescentes conforme o capital devedor
        const seguroVidaMes = (capitalDevedor * 0.0015) / 12;
        const seguroMultirriscoMes = seguroMultirriscosMensal;
        const seguroTotalMes = seguroVidaMes + seguroMultirriscoMes;

        acumuladoPrestacaoAno += amortizacaoMes + juroMes;
        acumuladoAmortizacaoAno += amortizacaoMes;
        acumuladoJurosAno += juroMes;
        acumuladoSegurosAno += seguroTotalMes;

        capitalDevedor -= amortizacaoMes;
        totalJuros += juroMes;
        totalSeguros += seguroTotalMes;
        principalPago += amortizacaoMes;

        // Ao fim de cada ano, ou no último mês, guarda agregação
        if (mes % 12 === 0 || mes === totalMeses || capitalDevedor <= 0) {
            const anoIndice = Math.ceil(mes / 12);
            yearlyDetails.push({
                ano: anoIndice,
                prestacao: acumuladoPrestacaoAno,
                amortizacao: acumuladoAmortizacaoAno,
                juros: acumuladoJurosAno,
                seguros: acumuladoSegurosAno,
                saldoDevedor: Math.max(0, capitalDevedor)
            });

            // Faz reset dos acumuladores anuais
            acumuladoPrestacaoAno = 0;
            acumuladoAmortizacaoAno = 0;
            acumuladoJurosAno = 0;
            acumuladoSegurosAno = 0;
        }

        if (capitalDevedor <= 0) break;
    }

    // Atualiza Resumo Financeiro Geral
    resCapital.textContent = formatCurrency(valorFinanciado);
    resJuros.textContent = formatCurrency(totalJuros);
    resTotalPago.textContent = formatCurrency(valorFinanciado + totalJuros + totalSeguros);

    // Preenche a Tabela do Plano de Amortização
    corpoTabelaAmortizacao.innerHTML = '';
    yearlyDetails.forEach(item => {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50 transition-all";
        tr.innerHTML = `
            <td class="px-4 py-2.5 text-slate-900 font-bold">${item.ano}º Ano</td>
            <td class="px-4 py-2.5 text-right font-semibold text-slate-800">${formatCurrency(item.prestacao / 12)}/mês</td>
            <td class="px-4 py-2.5 text-right text-emerald-600 font-semibold">${formatCurrency(item.amortizacao)}</td>
            <td class="px-4 py-2.5 text-right text-rose-600 font-semibold">${formatCurrency(item.juros)}</td>
            <td class="px-4 py-2.5 text-right text-slate-500 font-medium">${formatCurrency(item.seguros)}</td>
            <td class="px-4 py-2.5 text-right text-slate-900 font-bold">${formatCurrency(item.saldoDevedor)}</td>
        `;
        corpoTabelaAmortizacao.appendChild(tr);
    });

    // Atualiza o Gráfico Interativo com os novos dados
    atualizarGrafico(yearlyDetails, valorFinanciado);
}

// Configuração e Atualização do Gráfico
function atualizarGrafico(dadosAnuais, valorFinanciado) {
    const labels = ["Ano 0", ...dadosAnuais.map(item => `Ano ${item.ano}`)];
    const dadosDivida = [Math.round(valorFinanciado), ...dadosAnuais.map(item => Math.round(item.saldoDevedor))];
    const dadosAmortizadoAcumulado = [0, ...dadosAnuais.map((item, index) => {
        let soma = 0;
        for (let i = 0; i <= index; i++) {
            soma += dadosAnuais[i].amortizacao;
        }
        return Math.round(soma);
    })];

    if (chartInstance) {
        chartInstance.destroy();
    }

    const ctx = document.getElementById('chartAmortizacao').getContext('2d');
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Capital em Dívida (€)',
                    data: dadosDivida,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.05)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.1,
                    pointRadius: 2,
                    pointHoverRadius: 6
                },
                {
                    label: 'Total Amortizado (€)',
                    data: dadosAmortizadoAcumulado,
                    borderColor: '#10b981',
                    backgroundColor: 'transparent',
                    borderWidth: 2.5,
                    borderDash: [5, 5],
                    fill: false,
                    tension: 0.1,
                    pointRadius: 1,
                    pointHoverRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        boxWidth: 12,
                        font: { size: 11, weight: 'bold' },
                        color: '#475569'
                    }
                },
                tooltip: {
                    padding: 10,
                    cornerRadius: 8,
                    bodyFont: { size: 12 },
                    titleFont: { size: 12, weight: 'bold' },
                    callbacks: {
                        label: function (context) {
                            return ` ${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#f1f5f9' },
                    ticks: {
                        font: { size: 10, weight: 'medium' },
                        color: '#64748b',
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        font: { size: 10, weight: 'medium' },
                        color: '#64748b'
                    }
                }
            }
        }
    });
}

// Navegação entre Abas (Tabs)
function setupTabs() {
    const tabs = [
        { btn: tabGraficoBtn, el: tabGrafico },
        { btn: tabImpostosBtn, el: tabImpostos },
        { btn: tabPlanoBtn, el: tabPlano }
    ];

    tabs.forEach(tab => {
        tab.btn.addEventListener('click', () => {
            tabs.forEach(t => {
                t.btn.classList.remove('bg-slate-100', 'text-slate-900');
                t.btn.classList.add('text-slate-600', 'hover:text-slate-900', 'hover:bg-slate-50');
                t.el.classList.add('hidden');
                t.el.classList.remove('block');
            });
            tab.btn.classList.add('bg-slate-100', 'text-slate-900');
            tab.btn.classList.remove('text-slate-600', 'hover:text-slate-900', 'hover:bg-slate-50');
            tab.el.classList.remove('hidden');
            tab.el.classList.add('block');
        });
    });
}

// Configuração do Regime de Taxa
function setupRegimeTaxa() {
    const activeClass = "px-2 py-1.5 text-xs font-bold rounded-lg bg-white text-blue-700 shadow-sm transition-all";
    const inactiveClass = "px-2 py-1.5 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white/50 transition-all";

    btnTaxaVariavel.addEventListener('click', () => {
        regimeTaxa = 'variavel';
        btnTaxaVariavel.className = activeClass;
        btnTaxaFixa.className = inactiveClass;
        btnTaxaMista.className = inactiveClass;
        camposTaxaVariavel.classList.remove('hidden');
        camposTaxaFixa.classList.add('hidden');
        camposTaxaMista.classList.add('hidden');
        calcularTudo();
    });

    btnTaxaFixa.addEventListener('click', () => {
        regimeTaxa = 'fixa';
        btnTaxaFixa.className = activeClass;
        btnTaxaVariavel.className = inactiveClass;
        btnTaxaMista.className = inactiveClass;
        camposTaxaFixa.classList.remove('hidden');
        camposTaxaVariavel.classList.add('hidden');
        camposTaxaMista.classList.add('hidden');
        calcularTudo();
    });

    btnTaxaMista.addEventListener('click', () => {
        regimeTaxa = 'mista';
        btnTaxaMista.className = activeClass;
        btnTaxaVariavel.className = inactiveClass;
        btnTaxaFixa.className = inactiveClass;
        camposTaxaMista.classList.remove('hidden');
        camposTaxaVariavel.classList.add('hidden');
        camposTaxaFixa.classList.add('hidden');
        calcularTudo();
    });
}

// Alterar Tipo de Habitação
function setupTipoHabitacao() {
    btnHPP.addEventListener('click', () => {
        tipoHabitacao = 'HPP';
        btnHPP.className = "px-3 py-2 text-xs font-bold border border-blue-600 bg-blue-50 text-blue-700 rounded-xl transition-all shadow-sm";
        btnHSec.className = "px-3 py-2 text-xs font-bold border border-slate-200 bg-white text-slate-600 rounded-xl hover:bg-slate-50 transition-all";
        containerIsencaoJovem.classList.remove('opacity-40', 'pointer-events-none');
        calcularTudo();
    });

    btnHSec.addEventListener('click', () => {
        tipoHabitacao = 'HSec';
        btnHSec.className = "px-3 py-2 text-xs font-bold border border-blue-600 bg-blue-50 text-blue-700 rounded-xl transition-all shadow-sm";
        btnHPP.className = "px-3 py-2 text-xs font-bold border border-slate-200 bg-white text-slate-600 rounded-xl hover:bg-slate-50 transition-all";
        containerIsencaoJovem.classList.add('opacity-40', 'pointer-events-none');
        // Desativa checkbox quando habitação é secundária (isenção jovem não é aplicável)
        inputIsencaoJovem.checked = false;
        calcularTudo();
    });
}

// Ouvintes de Eventos para Inputs
function setupInputs() {
    inputValorImovel.addEventListener('input', () => syncEntrada('imovel'));
    inputValorEntrada.addEventListener('input', () => syncEntrada('value'));
    inputPercentagemEntrada.addEventListener('input', () => syncEntrada('percent'));
    
    // Ajuste automático do valor da Euribor ao mudar de indexante
    selectTipoEuribor.addEventListener('change', () => {
        const val = selectTipoEuribor.value;
        if (val === '6M') {
            inputTaxaEuribor.value = "2.536";
        } else if (val === '12M') {
            inputTaxaEuribor.value = "2.90";
        } else if (val === '3M') {
            inputTaxaEuribor.value = "3.10";
        }
        calcularTudo();
    });

    // Sincronização automática da TAN Fixa
    const handleTaxaBaseFixaInput = () => {
        const taxaBase = parseFloat(inputTaxaBaseFixa.value) || 0;
        const spread = parseFloat(inputSpreadBaseFixa.value) || 0;
        inputTanFixa.value = parseFloat((taxaBase + spread).toFixed(3));
        calcularTudo();
    };

    inputTaxaBaseFixa.addEventListener('input', handleTaxaBaseFixaInput);
    inputSpreadBaseFixa.addEventListener('input', handleTaxaBaseFixaInput);

    // Sincronização automática da TAN Mista
    const handleTaxaBaseMistaInput = () => {
        const taxaBase = parseFloat(inputTaxaBaseMista.value) || 0;
        const spread = parseFloat(inputSpreadBaseMista.value) || 0;
        inputTanMista.value = parseFloat((taxaBase + spread).toFixed(3));
        calcularTudo();
    };

    inputTaxaBaseMista.addEventListener('input', handleTaxaBaseMistaInput);
    inputSpreadBaseMista.addEventListener('input', handleTaxaBaseMistaInput);

    // Outros controlos recalculam automaticamente ao mudar de valor
    [
        inputPrazoAnos, inputTaxaEuribor, inputTaxaSpread, inputTaegVariavel, inputTanFixa, inputTaegFixa,
        inputPrazoFixoMisto, inputTaxaBaseMista, inputSpreadBaseMista, inputTanMista, inputTaegMista,
        inputEuriborMisto, inputSpreadMisto, inputRendimentoMensal, inputOutrasPrestacoes, 
        inputIsencaoJovem, inputIdadeProponente
    ].forEach(input => {
        input.addEventListener('input', calcularTudo);
    });

    // Guardar cenário para comparação de taxa de esforço
    btnSalvarCenario.addEventListener('click', salvarCenario);
}

const savedScenarios = [];

function salvarCenario() {
    let nomeCenario = "";
    let detalhes = "";

    const activeTANVal = parseFloat(displayTAN.textContent) || 0;

    if (regimeTaxa === 'fixa') {
        nomeCenario = "Taxa Fixa";
        detalhes = `TAN ${activeTANVal.toFixed(3)}% (Base ${parseFloat(inputTaxaBaseFixa.value).toFixed(3)}% + Spread ${parseFloat(inputSpreadBaseFixa.value).toFixed(3)}%)`;
    } else if (regimeTaxa === 'variavel') {
        nomeCenario = "Taxa Variável";
        const termo = selectTipoEuribor.options[selectTipoEuribor.selectedIndex].text;
        detalhes = `${termo} (${parseFloat(inputTaxaEuribor.value).toFixed(3)}%) + Spread ${parseFloat(inputTaxaSpread.value).toFixed(2)}%`;
    } else if (regimeTaxa === 'mista') {
        nomeCenario = "Taxa Mista";
        detalhes = `${inputPrazoFixoMisto.value}a Fixos (TAN ${activeTANVal.toFixed(3)}%) + Fase Variável`;
    }

    const mensalidade = resMensalidadeTotal.textContent;
    const taxaEsforco = resTaxaEsforco.textContent;
    const badgeText = resBadgeEsforco.textContent;
    let badgeClass = "";

    if (badgeText === "Saudável") {
        badgeClass = "bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold";
    } else if (badgeText === "Elevada") {
        badgeClass = "bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-bold";
    } else {
        badgeClass = "bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded text-[10px] font-bold";
    }

    const cenario = {
        id: Date.now(),
        nome: nomeCenario,
        detalhes: detalhes,
        mensalidade: mensalidade,
        taxaEsforco: taxaEsforco,
        badgeText: badgeText,
        badgeClass: badgeClass
    };

    savedScenarios.push(cenario);
    renderizarCenarios();
}

function removerCenario(id) {
    const index = savedScenarios.findIndex(item => item.id === id);
    if (index !== -1) {
        savedScenarios.splice(index, 1);
        renderizarCenarios();
    }
}

// Expõe removerCenario ao escopo global (inline onclick em HTML)
window.removerCenario = removerCenario;

function renderizarCenarios() {
    const linhaVazia = document.getElementById('linhaVaziaCenarios');
    
    // Remove as linhas dinâmicas antigas
    const rows = corpoTabelaCenarios.querySelectorAll('.linha-cenario-dinamica');
    rows.forEach(r => r.remove());

    if (savedScenarios.length === 0) {
        if (linhaVazia) {
            linhaVazia.classList.remove('hidden');
        }
    } else {
        if (linhaVazia) {
            linhaVazia.classList.add('hidden');
        }

        savedScenarios.forEach(item => {
            const tr = document.createElement('tr');
            tr.className = "hover:bg-slate-50 transition-all linha-cenario-dinamica";
            tr.innerHTML = `
                <td class="px-3 py-2.5 text-left">
                    <span class="font-bold text-slate-900 block">${item.nome}</span>
                    <span class="text-[10px] text-slate-400 font-medium block mt-0.5">${item.detalhes}</span>
                </td>
                <td class="px-3 py-2.5 text-right text-slate-800 font-bold">${item.mensalidade}</td>
                <td class="px-3 py-2.5 text-right text-blue-600 font-black">${item.taxaEsforco}</td>
                <td class="px-3 py-2.5 text-center">
                    <span class="${item.badgeClass}">${item.badgeText}</span>
                </td>
                <td class="px-3 py-2.5 text-center">
                    <button type="button" onclick="removerCenario(${item.id})" class="text-rose-500 hover:text-rose-700 p-1 rounded hover:bg-rose-50 transition-all">
                        <i data-lucide="trash-2" class="w-4 h-4 inline"></i>
                    </button>
                </td>
            `;
            corpoTabelaCenarios.appendChild(tr);
        });

        // Re-inicializa ícones Lucide para as novas linhas dinâmicas
        lucide.createIcons();
    }
}

// Inicialização da Aplicação
window.addEventListener('DOMContentLoaded', () => {
    // Carregar ícones do Lucide
    lucide.createIcons();

    // Inicializar Abas, Botões e Eventos
    setupTabs();
    setupTipoHabitacao();
    setupRegimeTaxa();
    setupInputs();

    // Primeira Sincronização e Cálculo
    syncEntrada('percent');
});