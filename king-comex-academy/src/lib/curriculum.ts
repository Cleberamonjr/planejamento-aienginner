import type { QuizQuestion } from "./progress";

export interface Lesson { id: string; title: string; body: string[] }
export interface Module { id: string; n: number; title: string; hours: number; summary: string; lessons: Lesson[]; quiz: QuizQuestion[] }

const q = (text: string, options: string[], correct: number, explain: string): QuizQuestion => ({ q: text, options, correct, explain });
const V = "Confirme sempre o texto vigente na fonte oficial antes de aplicar na prática.";

type Raw = [title: string, hours: number, summary: string, lessons: [string, string[]][], quiz: QuizQuestion[]];

const RAW: Raw[] = [
  ["Legislação aduaneira essencial", 3, "Como as normas se organizam e onde consultá-las.", [
    ["Hierarquia das normas", ["O comércio exterior brasileiro é regido por leis, decretos, instruções normativas e portarias. Leis e decretos são publicados no Planalto; instruções normativas da Receita Federal ficam no portal normativo da Receita.", "Normas infralegais detalham procedimentos e mudam com frequência. Por isso este curso nunca afirma a redação atual: ele ensina onde e como verificar.", V]],
    ["Órgãos envolvidos", ["A Receita Federal administra o controle aduaneiro e os tributos federais na importação. O Portal Siscomex concentra sistemas e notícias operacionais.", "Órgãos anuentes podem exigir licenças conforme o produto. Identificar quem controla seu produto é parte do planejamento."]],
  ], [
    q("Onde se consultam leis e decretos federais?", ["Portal do Planalto", "Redes sociais de despachantes", "Site do fornecedor", "Marketplace"], 0, "O Planalto publica a legislação federal consolidada."),
    q("Por que o curso não afirma a redação atual das normas?", ["Porque normas mudam e devem ser verificadas na fonte", "Porque normas não importam", "Porque o fornecedor decide", "Porque é proibido ler normas"], 0, "Normas infralegais são alteradas com frequência."),
    q("Qual órgão administra o controle aduaneiro?", ["Receita Federal", "Banco do fornecedor", "Correios da China", "Prefeitura"], 0, "A Receita Federal exerce o controle aduaneiro."),
    q("O que são órgãos anuentes?", ["Órgãos que podem exigir licenças para certos produtos", "Transportadoras", "Bancos de câmbio", "Fornecedores chineses"], 0, "Anuentes controlam produtos específicos."),
  ]],
  ["Estrutura da empresa importadora", 4, "Requisitos societários, CNAE e organização interna.", [
    ["Empresa e objeto social", ["A empresa precisa ter atividade compatível com a importação pretendida. O CNAE e o objeto social devem refletir revenda ou uso dos bens importados.", "O regime tributário da empresa influencia créditos e custo final. Isso deve ser validado com contador."]],
    ["Organização documental", ["Mantenha pastas por operação: proforma, contrato, invoice, packing list, conhecimento de transporte, comprovantes de câmbio e declarações.", "Rastreabilidade reduz retrabalho em conferências e auditorias simuladas ou reais."]],
  ], [
    q("O objeto social deve ser...", ["Compatível com a atividade de importação", "Irrelevante", "Igual ao do fornecedor", "Definido pelo frete"], 0, "Compatibilidade evita bloqueios cadastrais."),
    q("Quem deve validar o regime tributário?", ["Contador habilitado", "Fornecedor", "Transportadora", "Ninguém"], 0, "Decisões tributárias exigem profissional."),
    q("Por que organizar pastas por operação?", ["Rastreabilidade e conferência", "Estética", "Exigência do fornecedor", "Reduzir frete"], 0, "Documentos vinculados facilitam conferências."),
    q("O regime tributário afeta...", ["Créditos e custo final", "Somente a cor da embalagem", "O peso da carga", "O Incoterm"], 0, "Créditos alteram o custo líquido."),
  ]],
  ["RADAR, habilitação e regimes", 4, "Habilitação no Siscomex, modalidades e regimes aduaneiros.", [
    ["Habilitação (RADAR)", ["Para operar no Siscomex a empresa precisa de habilitação. Existem modalidades com limites diferentes de operação.", "Os critérios e limites atuais devem ser consultados nas normas da Receita Federal — nada aqui substitui essa verificação.", V]],
    ["Regimes aduaneiros", ["Além do regime comum de importação, existem regimes especiais (por exemplo, suspensão de tributos sob condições).", "Cada regime tem requisitos próprios; o simulador apenas apresenta conceitos."]],
    ["Representação", ["A empresa pode atuar diretamente ou por representante legal/despachante credenciado. A representação precisa estar formalmente cadastrada.", "No módulo Autonomia você registra o que pretende fazer sozinho e o que delegar."]],
  ], [
    q("Para que serve a habilitação no Siscomex?", ["Permitir que a empresa opere em comércio exterior", "Escolher o frete", "Emitir invoice", "Definir NCM"], 0, "Sem habilitação a empresa não registra declarações."),
    q("Onde verificar limites atuais de habilitação?", ["Normas da Receita Federal", "Neste simulador", "Fornecedor", "Fórum anônimo"], 0, "O simulador não substitui a norma."),
    q("Regimes especiais...", ["Têm requisitos próprios", "Valem para qualquer produto automaticamente", "Dispensam documentos", "São escolhidos pelo fornecedor"], 0, "Cada regime exige condições."),
    q("Um despachante atua como...", ["Representante formalmente cadastrado", "Fornecedor", "Banco", "Fiscal"], 0, "A representação precisa de cadastro formal."),
  ]],
  ["Modalidades de importação", 3, "Direta, por conta e ordem e por encomenda.", [
    ["Importação direta", ["A empresa importa em nome próprio, com recursos próprios, e revende ou utiliza os bens.", "É o modelo do laboratório deste curso."]],
    ["Conta e ordem / encomenda", ["Na conta e ordem uma trading opera com recursos do adquirente; na encomenda a trading usa recursos próprios para revenda a encomendante predeterminado.", "Cada modalidade tem efeitos fiscais e exigências cadastrais distintas — valide antes."]],
  ], [
    q("Na importação direta, quem é o importador?", ["A própria empresa", "O fornecedor", "A transportadora", "O banco"], 0, "Ela importa em nome próprio."),
    q("Na conta e ordem, os recursos são...", ["Do adquirente", "Da trading", "Do fornecedor", "Do governo"], 0, "A trading opera com recursos do adquirente."),
    q("Na encomenda, a trading usa...", ["Recursos próprios", "Recursos do fornecedor", "Nenhum recurso", "Recursos do despachante"], 0, "Por isso ela revende ao encomendante."),
    q("Antes de escolher a modalidade, deve-se...", ["Validar efeitos fiscais e cadastrais", "Escolher a mais barata sem análise", "Perguntar ao fornecedor", "Ignorar"], 0, "Modalidades têm consequências distintas."),
  ]],
  ["Incoterms", 3, "Divisão de custos e riscos entre comprador e vendedor.", [
    ["O que define um Incoterm", ["Incoterms definem onde passa o risco e quem paga cada trecho. Não definem a transferência de propriedade nem o preço.", "A versão usada (ex.: Incoterms 2020) deve constar no contrato."]],
    ["EXW, FOB, CFR, CIF", ["Em EXW o comprador assume quase tudo desde a fábrica. Em FOB o vendedor entrega a bordo no porto de origem. CFR e CIF incluem frete; CIF inclui seguro mínimo.", "O Incoterm afeta quais valores você soma para chegar ao valor aduaneiro na calculadora."]],
  ], [
    q("Incoterms definem...", ["Custos e riscos entre as partes", "A alíquota de II", "A NCM", "A propriedade"], 0, "Riscos e custos, não propriedade."),
    q("Em FOB, o frete internacional é pago por...", ["Comprador", "Vendedor", "Governo", "Banco"], 0, "Em FOB o comprador contrata o frete principal."),
    q("Qual inclui seguro?", ["CIF", "CFR", "FOB", "EXW"], 0, "CIF = custo, seguro e frete."),
    q("A versão dos Incoterms deve...", ["Constar no contrato", "Ser presumida", "Ser escolhida pela alfândega", "Ser omitida"], 0, "Evita ambiguidade."),
  ]],
  ["Documentação com fornecedor da China", 4, "Proforma, invoice, packing list e verificação do fornecedor.", [
    ["Proforma e contrato", ["A proforma formaliza a proposta: produto, quantidade, preço unitário, moeda, Incoterm, prazo e pagamento.", "Confira dados da empresa exportadora em fontes públicas e, quando aplicável, registros junto à GACC (alfândega chinesa)."]],
    ["Invoice e packing list", ["A commercial invoice traz valores; o packing list traz volumes e pesos. Quantidades, descrições, moeda e referências devem bater entre si.", "No laboratório você edita ambos e o sistema faz validação cruzada."]],
  ], [
    q("O packing list informa principalmente...", ["Volumes e pesos", "Alíquotas", "Câmbio", "Margem"], 0, "Pesos e embalagens."),
    q("Quantidade na invoice e no packing list devem...", ["Coincidir", "Ser diferentes", "Ser estimadas", "Ser omitidas"], 0, "Divergência gera conferência."),
    q("A proforma deve conter...", ["Preço, moeda, Incoterm e quantidade", "Somente fotos", "Apenas o frete", "Nada"], 0, "É a base da negociação."),
    q("GACC é...", ["A administração aduaneira da China", "Um banco brasileiro", "Um Incoterm", "Uma taxa"], 0, "General Administration of Customs of China."),
  ]],
  ["Frete e seguro internacional", 3, "Modais, cotação e composição do valor aduaneiro.", [
    ["Modais", ["Marítimo (FCL/LCL), aéreo e courier têm custos, prazos e tratamentos diferentes. Para cargas pequenas como 11 kg, aéreo/courier costuma ser avaliado.", "Cote com mais de um agente e compare custo total, não só frete."]],
    ["Seguro", ["O seguro protege a carga e, conforme a regra aplicável, compõe o valor aduaneiro.", "Na calculadora, frete e seguro são rateados por valor entre os itens."]],
  ], [
    q("LCL significa...", ["Carga consolidada", "Contêiner exclusivo", "Aéreo expresso", "Seguro"], 0, "Less than Container Load."),
    q("Ao comparar cotações, compare...", ["Custo total", "Só o frete base", "Só o prazo", "A cor do contêiner"], 0, "Taxas adicionais mudam a conta."),
    q("Na calculadora, o frete é rateado...", ["Proporcionalmente ao valor FOB", "Igualmente por linha", "Pelo nome", "Não é rateado"], 0, "Rateio por valor."),
    q("Para 11 kg, costuma-se avaliar...", ["Aéreo/courier", "Contêiner exclusivo", "Navio graneleiro", "Ferrovia"], 0, "Volume pequeno."),
  ]],
  ["Classificação fiscal (NCM)", 5, "Estrutura da NCM, regras gerais e riscos de erro.", [
    ["Estrutura da NCM", ["A NCM tem 8 dígitos baseados no Sistema Harmonizado. A classificação define tratamento tributário e administrativo.", "Relógios e bijuterias pertencem a capítulos distintos; o material (latão, cobre) e o banho (ouro, ródio) influenciam a análise."]],
    ["Regras gerais interpretativas", ["A classificação segue regras gerais de interpretação, notas de seção e de capítulo — nunca apenas a descrição comercial.", "Em caso de dúvida, consulte profissional ou utilize o instrumento formal de consulta disponível."]],
    ["Riscos", ["Classificação incorreta altera tributos e licenças. No simulador as consequências são apenas ilustrativas.", V]],
  ], [
    q("Quantos dígitos tem a NCM?", ["8", "4", "6", "10"], 0, "Oito dígitos."),
    q("A classificação se baseia em...", ["Regras gerais e notas", "Nome comercial", "Preço", "Cor"], 0, "Regras interpretativas e notas."),
    q("Para semijoias, influencia a análise...", ["Material e banho", "Nome da loja", "Moeda", "Incoterm"], 0, "Composição importa."),
    q("A NCM define...", ["Tratamento tributário e administrativo", "O frete", "O câmbio", "A margem"], 0, "Por isso é crítica."),
  ]],
  ["Valoração aduaneira", 3, "Valor de transação e ajustes.", [
    ["Valor de transação", ["O método principal usa o preço efetivamente pago ou a pagar, com ajustes previstos no Acordo de Valoração.", "Descontos, comissões e royalties podem exigir análise."]],
    ["Composição na prática", ["No simulador: valor aduaneiro = (FOB + frete + seguro) × câmbio, conforme hipótese do aluno.", "Confirme na norma quais elementos compõem o valor no seu caso."]],
  ], [
    q("O método principal de valoração é...", ["Valor de transação", "Preço de varejo no Brasil", "Peso", "Volume"], 0, "Preço pago ou a pagar."),
    q("No simulador, o valor aduaneiro inclui...", ["FOB, frete e seguro", "Só FOB", "Só frete", "Margem"], 0, "Hipótese didática."),
    q("Royalties podem...", ["Exigir análise de ajuste", "Ser sempre ignorados", "Substituir o frete", "Definir NCM"], 0, "Podem integrar o valor."),
    q("O câmbio converte...", ["Valores em moeda estrangeira para BRL", "Peso em volume", "NCM", "Incoterm"], 0, "Conversão de moeda."),
  ]],
  ["Tributos na importação", 6, "II, IPI, PIS, COFINS, ICMS e bases de cálculo.", [
    ["Tributos federais", ["II incide sobre o valor aduaneiro. IPI incide, em regra didática, sobre valor aduaneiro + II. PIS e COFINS-importação possuem regras próprias de base.", "As alíquotas dependem da NCM e de normas vigentes. Aqui todas são HIPOTÉTICAS."]],
    ["ICMS por dentro", ["O ICMS integra a própria base: base = (soma dos componentes) ÷ (1 − alíquota).", "Exemplo: componentes R$ 665 e alíquota hipotética 20% → base R$ 831,25 e ICMS R$ 166,25."]],
    ["Créditos e custo", ["Dependendo do regime, alguns tributos geram crédito e não são custo final. Valide com contador.", V]],
  ], [
    q("No cálculo didático, o IPI incide sobre...", ["Valor aduaneiro + II", "Só o frete", "A margem", "O peso"], 0, "Base didática."),
    q("ICMS por dentro significa...", ["O imposto integra sua própria base", "Não há ICMS", "ICMS sobre o frete apenas", "ICMS fixo"], 0, "Base ÷ (1 − alíquota)."),
    q("Componentes R$ 665, alíquota 20%: base?", ["R$ 831,25", "R$ 798,00", "R$ 665,00", "R$ 700,00"], 0, "665 ÷ 0,8 = 831,25."),
    q("As alíquotas do simulador são...", ["Hipotéticas", "Oficiais vigentes", "Definidas pelo fornecedor", "Fixas para sempre"], 0, "Sempre validar oficialmente."),
  ]],
  ["Catálogo de produtos e LPCO", 4, "Cadastro de produtos e licenças, permissões, certificados e outros.", [
    ["Catálogo de produtos", ["No novo processo de importação, produtos são cadastrados em catálogo com atributos e NCM, reutilizados nas declarações.", "Descrições precisas reduzem exigências."]],
    ["LPCO", ["LPCO reúne licenças, permissões, certificados e outros documentos exigidos por anuentes, conforme o produto.", "Verifique no Portal Siscomex se seu produto exige LPCO."]],
  ], [
    q("O catálogo de produtos serve para...", ["Cadastrar produtos e atributos reutilizáveis", "Vender ao consumidor", "Cotar frete", "Pagar câmbio"], 0, "Reuso nas declarações."),
    q("LPCO significa...", ["Licenças, Permissões, Certificados e Outros", "Lista de Preços", "Logística Portuária", "Lote de Produção"], 0, "Documentos de anuentes."),
    q("Quem exige LPCO?", ["Órgãos anuentes conforme o produto", "O fornecedor", "O banco", "Ninguém"], 0, "Depende do controle."),
    q("Onde verificar exigência de LPCO?", ["Portal Siscomex", "Rede social", "Proforma", "Packing list"], 0, "Fonte oficial."),
  ]],
  ["DUIMP e DI", 5, "Declarações de importação e transição.", [
    ["DI", ["A Declaração de Importação foi historicamente o documento-base do despacho.", "Consulte o Portal Siscomex para saber quais operações ainda usam DI."]],
    ["DUIMP", ["A Declaração Única de Importação integra catálogo, LPCO e cálculo de tributos em um fluxo único.", "A abrangência evolui por etapas; verifique o cronograma oficial."]],
    ["Simulação", ["Este app NÃO transmite nenhuma declaração. Todo registro aqui é fictício e serve apenas para estudo."]],
  ], [
    q("Este app transmite DUIMP?", ["Não, é totalmente fictício", "Sim", "Às vezes", "Só DI"], 0, "Sem transmissão oficial."),
    q("A DUIMP integra...", ["Catálogo, LPCO e tributos", "Somente frete", "Somente câmbio", "Marketing"], 0, "Fluxo único."),
    q("Onde ver o cronograma da DUIMP?", ["Portal Siscomex", "Fornecedor", "Marketplace", "Calculadora"], 0, "Fonte oficial."),
    q("A DI foi historicamente...", ["Documento-base do despacho", "Um Incoterm", "Uma taxa", "Uma NCM"], 0, "Documento-base."),
  ]],
  ["Despacho aduaneiro", 5, "Registro, parametrização, conferência e desembaraço.", [
    ["Fluxo", ["Após o registro, a declaração passa por seleção para conferência, que pode ser documental, física ou dispensada, conforme gerenciamento de risco.", "Os canais e critérios atuais devem ser verificados na norma."]],
    ["Exigências", ["Divergências podem gerar exigências que precisam ser atendidas para prosseguir.", "No laboratório, ao prosseguir com erro você vê consequências SIMULADAS, sem valores de multa."]],
    ["Desembaraço", ["Concluída a conferência e recolhidos os tributos, ocorre o desembaraço e a entrega da carga.", "Atrasos geram custos de armazenagem — inclua em despesas."]],
  ], [
    q("A seleção para conferência se baseia em...", ["Gerenciamento de risco", "Sorte do fornecedor", "Cor da caixa", "Incoterm"], 0, "Análise de risco."),
    q("Uma exigência deve ser...", ["Atendida para prosseguir", "Ignorada", "Enviada ao fornecedor", "Paga em espécie"], 0, "Bloqueia o fluxo."),
    q("Atrasos no despacho geram...", ["Custos de armazenagem", "Desconto", "Crédito automático", "Nada"], 0, "Inclua nas despesas."),
    q("No laboratório, multas aparecem com valores?", ["Não, consequências são apenas descritivas", "Sim, valores oficiais", "Sim, inventados", "Sempre"], 0, "Não inventamos multas."),
  ]],
  ["NF-e de entrada e recebimento", 3, "Nota fiscal de importação e conferência física.", [
    ["NF-e de entrada", ["Após o desembaraço, emite-se NF-e de entrada com dados da declaração, valores e tributos.", "Parametrize com o contador."]],
    ["Recebimento", ["Confira volumes, quantidades e avarias contra packing list e NF-e. Registre divergências com fotos.", "Atualize o custo real na calculadora."]],
  ], [
    q("A NF-e de entrada usa dados...", ["Da declaração de importação", "Do anúncio", "Do marketplace", "Do frete apenas"], 0, "Vincula ao despacho."),
    q("No recebimento, confira contra...", ["Packing list e NF-e", "Instagram", "Proforma apenas", "Nada"], 0, "Conferência cruzada."),
    q("Divergências devem ser...", ["Registradas com evidências", "Ignoradas", "Escondidas", "Revendidas"], 0, "Evidências protegem."),
    q("Após receber, deve-se...", ["Atualizar o custo real", "Apagar documentos", "Trocar NCM", "Mudar Incoterm"], 0, "Custo real substitui estimativa."),
  ]],
  ["Operação final integrada", 5, "Planejamento ponta a ponta da primeira importação.", [
    ["Checklist", ["Empresa e habilitação validadas; NCM analisada; fornecedor verificado; documentos conferidos; custo simulado em cenários; margem preliminar aceitável.", "Use o laboratório e a calculadora juntos."]],
    ["Decisão por etapa", ["Para cada etapa, decida autonomia: fazer sozinho, com apoio ou terceirizar, com custo editável.", "Representação e habilitação continuam como 'a validar' até confirmação oficial."]],
    ["Próximos passos", ["Valide fontes na Biblioteca, registre versões e só então avance para uma operação real com profissionais habilitados.", V]],
  ], [
    q("Antes da primeira operação real, deve-se...", ["Validar fontes oficiais e profissionais", "Confiar só no simulador", "Pular a NCM", "Ignorar custos"], 0, "O simulador é educativo."),
    q("Comparar cenários serve para...", ["Avaliar riscos de custo e margem", "Escolher a cor", "Definir NCM", "Transmitir DUIMP"], 0, "Sensibilidade de custo."),
    q("Status de representação neste app é...", ["A validar até confirmação oficial", "Oficial", "Aprovado", "Irrelevante"], 0, "Nada é oficial aqui."),
    q("A margem calculada é...", ["Preliminar", "Garantida", "Oficial", "Final"], 0, "Depende de dados reais."),
  ]],
];

// Rotaciona alternativas de forma determinística para a resposta certa não ficar sempre na mesma posição.
function rotate(qq: QuizQuestion, k: number): QuizQuestion {
  const n = qq.options.length;
  const options = qq.options.map((_, idx) => qq.options[(idx + k) % n] ?? "");
  return { ...qq, options, correct: (qq.correct - k + n) % n };
}

const applied = [
["Uma norma foi alterada após a elaboração da aula. Qual fonte prevalece?","Texto oficial vigente aplicável à operação","Material antigo do curso"],
["A empresa mudou de atividade. O que revisar?","Compatibilidade cadastral, fiscal e operacional","Somente a marca comercial"],
["O representante mudou. O que conferir?","Credenciamento e poderes aplicáveis","Apenas o endereço do fornecedor"],
["A carga é comercial. O que define o procedimento?","Requisitos da modalidade e características da operação","Somente o peso"],
["O contrato indica FOB em transporte aéreo. O que revisar?","Adequação do Incoterm ao modal e contrato","Somente a moeda"],
["O fornecedor alterou quantidades. Qual ação?","Reconciliar documentos antes do embarque","Manter os totais antigos"],
["O peso bruto aumentou. Qual ação?","Revisar embalagem, cotação e documentos","Ignorar o peso"],
["Dois relógios têm materiais diferentes. O que fazer?","Analisar características e regras de classificação de cada produto","Usar o mesmo código automaticamente"],
["Há custo adicional relacionado à venda. Qual ação?","Analisar inclusão na valoração conforme regras aplicáveis","Excluir automaticamente"],
["A alíquota simulada mudou. Qual ação?","Recalcular e validar fonte oficial e vigência","Manter o resultado anterior"],
["Um atributo obrigatório está ausente. Qual ação?","Obter especificação técnica e completar cadastro","Inventar atributo"],
["O cronograma de migração mudou. Qual ação?","Consultar abrangência oficial antes do registro","Repetir o procedimento anterior"],
["Há exigência documental. Qual ação?","Responder com evidências e correções rastreáveis","Ignorar a exigência"],
["A quantidade recebida diverge. Qual ação?","Registrar e reconciliar estoque e documentos","Apagar a divergência"],
["A margem ficou negativa. Qual ação?","Reavaliar custos, preço e viabilidade antes de contratar","Prosseguir sem revisão"]
];
function additional(i:number):QuizQuestion[]{
 const [question,correct,wrong]=applied[i];
 return [
 q(question,[correct,wrong,"Escolher aleatoriamente","Ignorar a situação"],0,correct),
 q("Qual evidência sustenta a decisão neste módulo?",["Documentação verificável e fonte aplicável","Palpite","Mensagem sem contexto","Preço isolado"],0,"A decisão precisa ser rastreável."),
 q("Se faltar informação essencial, como agir?",["Identificar a lacuna e obter evidência","Inventar dados","Assumir aprovação","Ocultar a lacuna"],0,"Não presumir dados essenciais."),
 q("Como tratar uma hipótese usada no exercício?",["Identificá-la como hipótese e validar antes do uso real","Apresentá-la como regra oficial","Apagá-la","Aplicá-la universalmente"],0,"Simulação não equivale a validação oficial."),
 q("Qual registro facilita uma revisão posterior?",["Decisão, justificativa, fonte e data","Somente resultado","Nenhum registro","Somente nome do produto"],0,"Preserve a trilha de auditoria."),
 q("Se a verificação contradiz a decisão inicial, o que fazer?",["Revisar a decisão e documentar a correção","Manter por conveniência","Ocultar evidência","Excluir histórico"],0,"Corrigir com rastreabilidade.")
 ];
}

export const MODULES: Module[] = RAW.map(([title, hours, summary, lessons, quiz], i) => {
  const id = `m${String(i + 1).padStart(2, "0")}`;
  return { id, n: i + 1, title, hours, summary, quiz: [...quiz,...additional(i)].map((qq, j) => rotate(qq, (i + j * 3) % qq.options.length)), lessons: lessons.map(([t, body], j) => ({ id: `${id}-l${j + 1}`, title: t, body })) };
});

export const TOTAL_HOURS = MODULES.reduce((s, m) => s + m.hours, 0);
export const getModule = (id: string) => MODULES.find((m) => m.id === id);
