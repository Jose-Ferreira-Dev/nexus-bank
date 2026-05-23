document.addEventListener('DOMContentLoaded', () => {

    // Atualiza ano do copyright
    const currentYear = document.getElementById('current-year');

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // Menu lateral
    const toggleBtn = document.getElementById('toggleMenu');
    const menu = document.getElementById('menuLateral');

    if (toggleBtn && menu) {
        toggleBtn.addEventListener('click', () => {
            menu.classList.toggle('aberto');
            document.body.classList.toggle('menu-aberto');
        });
    }


    // FAQ (Perguntas frequentes)
    const perguntas = document.querySelectorAll('.pergunta');

    if (perguntas.length > 0) {

        perguntas.forEach(pergunta => {

            pergunta.addEventListener('click', () => {

                // Fecha as outras perguntas
                perguntas.forEach(p => {

                    if (p !== pergunta) {
                        p.classList.remove('ativa');

                        const resposta = p.nextElementSibling;

                        if (resposta) {
                            resposta.style.maxHeight = '0';
                        }
                    }

                });


                // Alterna a atual
                pergunta.classList.toggle('ativa');

                const respostaAtual = pergunta.nextElementSibling;

                if (!respostaAtual) return;


                if (pergunta.classList.contains('ativa')) {
                    respostaAtual.style.maxHeight =
                        `${respostaAtual.scrollHeight}px`;
                } else {
                    respostaAtual.style.maxHeight = '0';
                }

            });

        });

    }

    // Cadastro
    const cadastroForm = document.getElementById('cadastroForm');

    if (cadastroForm) {

        cadastroForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const button = this.querySelector('button[type="submit"]');

            if (!button) return;

            const originalText = button.innerHTML;


            // Estado de envio
            button.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Enviando...';

            button.disabled = true;


            // Simulação de envio
            setTimeout(() => {

                button.innerHTML =
                    '<i class="fas fa-check"></i> Cadastrado!';


                setTimeout(() => {

                    button.innerHTML = originalText;
                    button.disabled = false;

                    this.reset();

                    alert(
                        'Cadastro enviado com sucesso! Nossa equipe entrará em contato em breve.'
                    );

                }, 1500);

            }, 2000);

        });

    }


    // Máscara de telefone
    const telefone = document.getElementById('telefone');

    if (telefone) {

        telefone.addEventListener('input', (e) => {

            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 11) {
                value = value.substring(0, 11);
            }


            if (value.length > 0) {

                // (11) 9...
                value = value.replace(
                    /^(\d{2})(\d)/,
                    '($1) $2'
                );


                // Celular ou fixo
                if (value.length > 10) {

                    value = value.replace(
                        /(\d{5})(\d)/,
                        '$1-$2'
                    );

                } else {

                    value = value.replace(
                        /(\d{4})(\d)/,
                        '$1-$2'
                    );

                }

            }


            e.target.value = value;

        });

    }

    // Formatação de moeda
    const formatarMoeda = (elemento) => {

        if (!elemento) return;

        elemento.addEventListener('blur', function () {

            let valor = this.value.replace(/\D/g, '');


            if (!valor) {
                this.value = '';
                return;
            }


            valor = (Number(valor) / 100).toLocaleString(
                'pt-BR',
                {
                    style: 'currency',
                    currency: 'BRL'
                }
            );


            this.value = valor;

        });

    };


    // Campos monetários
    formatarMoeda(document.getElementById('valor'));
    formatarMoeda(document.getElementById('renda'));


    // Formulário de simulação
    const simulacaoForm =
        document.getElementById('simulacaoForm');


    if (simulacaoForm) {

        simulacaoForm.addEventListener('submit', function (e) {

            e.preventDefault();

            alert(
                'Simulação enviada com sucesso! Nossa equipe entrará em contato em breve.'
            );

            this.reset();

        });

    }

    // Simulador de antecipação

    const calcularBtn =
        document.getElementById('calcular');

    const tipoRecebivel =
        document.getElementById('tipo-recebivel');


    // taxa atual
    let taxaAtual = 0;


    // regras de negócio
    const taxas = {
        cartao: 3.0,
        boleto: 2.5,
        duplicata: 3.5
    };


    // muda taxa automaticamente
    if (tipoRecebivel) {

        tipoRecebivel.addEventListener(
            'change',
            function () {

                taxaAtual =
                    taxas[this.value] || 0;

            }
        );

    }


    // cálculo


    if (calcularBtn) {
        const valorRecebivelInput =
                    document.getElementById(
                        'valor-recebivel'
                    );


                if (valorRecebivelInput) {

                    // formata ao sair do campo
                    valorRecebivelInput.addEventListener(
                        'change',
                        function () {

                            let valor =
                                this.value.replace(
                                    /\D/g,
                                    ''
                                );


                            if (!valor) {

                                this.value = '';

                                return;

                            }


                            this.value =
                                Number(valor)
                                    .toLocaleString(
                                        'pt-BR',
                                        {
                                            style: 'currency',
                                            currency: 'BRL'
                                        }
                                    );

                        }
                    );

                }

        calcularBtn.addEventListener(
            'click',
            () => {

                

                const vencimentoInput =
                    document.getElementById(
                        'vencimento'
                    );


                if (
                    !valorRecebivelInput ||
                    !vencimentoInput ||
                    !tipoRecebivel
                ) {
                    return;
                }


                const valorRecebivel =
                    Number(
                        valorRecebivelInput.value
                            .replace('R$', '')
                            .replace(/\s/g, '')
                            .replace(/\./g, '')
                            .replace(',', '.')
                    ) || 0;

                const vencimento =
                    vencimentoInput.value;


                if (
                    valorRecebivel <= 0 ||
                    taxaAtual <= 0 ||
                    !vencimento ||
                    !tipoRecebivel.value
                ) {

                    alert(
                        'Por favor, preencha todos os campos corretamente.'
                    );

                    return;

                }
                
                if (
                    valorRecebivel < 1000
                ) {

                    alert(
                        'O valor mínimo do Recebível é R$ 1.000,00!'
                    );

                    return;

                }


                // cálculos
                const valorAntecipacao =
                    valorRecebivel *
                    (taxaAtual / 100);

                const valorLiquido =
                    valorRecebivel -
                    valorAntecipacao;


                // data crédito (+1 dia)
                const hoje =
                    new Date();

                const dataCredito =
                    new Date(hoje);

                dataCredito.setDate(
                    hoje.getDate() + 1
                );


                // helpers
                const formatDate =
                    (date) =>
                        date.toLocaleDateString(
                            'pt-BR'
                        );


                const formatCurrency =
                    (value) =>
                        value.toLocaleString(
                            'pt-BR',
                            {
                                style: 'currency',
                                currency: 'BRL'
                            }
                        );


                // resultados
                document.getElementById(
                    'result-valor'
                ).textContent =
                    formatCurrency(
                        valorRecebivel
                    );


                document.getElementById(
                    'result-taxa'
                ).textContent =
                    `${taxaAtual.toFixed(1)}%`;


                document.getElementById(
                    'result-antecipacao'
                ).textContent =
                    formatCurrency(
                        valorAntecipacao
                    );


                document.getElementById(
                    'result-liquido'
                ).textContent =
                    formatCurrency(
                        valorLiquido
                    );


                document.getElementById(
                    'result-data'
                ).textContent =
                    formatDate(
                        dataCredito
                    );

            }
        );

    }

});


// Simulador
function calcularParcela() {

    const tipo = document.getElementById('tipo');
    const valor = document.getElementById('valor');
    const meses = document.getElementById('meses');
    const parcela = document.getElementById('parcela');

    if (!tipo || !valor || !meses || !parcela) {
        return;
    }

    const valorNumerico = parseFloat(valor.value);
    const mesesNumerico = parseInt(meses.value);

    if (isNaN(valorNumerico) || isNaN(mesesNumerico)) {
        parcela.textContent = 'Preencha os campos corretamente';
        return;
    }

    if (mesesNumerico <= 0) {
        parcela.textContent = 'Meses inválidos';
        return;
    }

    let taxa = 0;

    if (tipo.value === 'pessoal') {
        taxa = 0.07;
    } else if (tipo.value === 'consignado') {
        taxa = 0.02;
    } else {
        parcela.textContent = 'Selecione um tipo válido';
        return;
    }

    const resultado =
        (valorNumerico * Math.pow(1 + taxa, mesesNumerico) * taxa) /
        (Math.pow(1 + taxa, mesesNumerico) - 1);

    parcela.textContent =
        `R$ ${resultado.toFixed(2).replace('.', ',')}`;
}

