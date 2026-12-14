"""Gera as páginas estáticas de políticas e produtos do sw3.tec.br em public/ (o Vite as copia tal qual para dist/).

Uso, da raiz do repositório: python3 scripts/gerar-politicas.py "$PWD". Mudou um texto? Mude aqui e gere de novo.
"""
import os, sys

RAIZ = sys.argv[1]
VIGENCIA = "14 de dezembro de 2026"
EMPRESA = "SW3 Innovations Brasil LTDA"
CNPJ = "64.948.554/0001-06"
ENDERECO = "Rua Abel Costa, 436, Universitário, Campina Grande/PB, CEP 58429-050"
EMAIL = "admin@sw3.tec.br"
RESPONSAVEL = "Allan de Andrade Sales"

PAGINAS = [
    ("politicas/privacidade", "Política de Privacidade"),
    ("politicas/pld-ft", "Política de Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo (PLD-FT)"),
    ("politicas/prevencao-a-fraude", "Política de Prevenção à Fraude"),
    ("politicas/kyc", "Política Conheça seu Cliente (KYC)"),
]


def nav():
    curtos = ["Privacidade", "PLD-FT", "Prevenção à fraude", "KYC"]
    itens = "".join(f'<a href="/{c}/">{n}</a>' for (c, _), n in zip(PAGINAS, curtos))
    return f'<nav aria-label="Políticas">{itens}<a href="/produtos/">Produtos</a></nav>'


def pagina(caminho, titulo, corpo, descricao, com_vigencia=True):
    vig = f'<p class="vigencia">Vigente desde {VIGENCIA}</p>' if com_vigencia else ""
    html = f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{titulo} — SW3 Innovations</title>
<meta name="description" content="{descricao}">
<link rel="canonical" href="https://www.sw3.tec.br/{caminho}/">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="stylesheet" href="/politicas/estilo.css">
</head>
<body>
<header>
  <a class="marca" href="/"><img src="/favicon.png" alt="" width="24" height="24"><span>SW3 Innovations</span></a>
  {nav()}
</header>
<main>
<article>
<h1>{titulo}</h1>
{vig}
{corpo}
</article>
</main>
<footer>
  <p>{EMPRESA} · CNPJ {CNPJ}</p>
  <p>{ENDERECO}</p>
  <p><a href="mailto:{EMAIL}">{EMAIL}</a> · <a href="/">www.sw3.tec.br</a></p>
</footer>
</body>
</html>
"""
    destino = os.path.join(RAIZ, "public", caminho)
    os.makedirs(destino, exist_ok=True)
    with open(os.path.join(destino, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)


def secao(titulo, *paragrafos):
    return f"<section><h2>{titulo}</h2>" + "".join(paragrafos) + "</section>"


def p(t):
    return f"<p>{t}</p>"


def ul(*itens):
    return "<ul>" + "".join(f"<li>{i}</li>" for i in itens) + "</ul>"


QUEM = (f"<strong>{EMPRESA}</strong>, CNPJ {CNPJ}, com sede na {ENDERECO} (&ldquo;SW3&rdquo;), empresa de software "
        "que desenvolve e opera produtos digitais próprios, como o <a href=\"/produtos/\">Navvier</a>, e sistemas sob medida para outras empresas.")

PARCEIRA = ("instituição de pagamento parceira autorizada pelo Banco Central do Brasil (hoje, a <strong>Asaas Gestão Financeira "
            "Instituição de Pagamento S.A.</strong>, CNPJ 19.540.550/0001-21, &ldquo;Serviços financeiros Asaas&rdquo;)")

# ---------------------------------------------------------------- Privacidade
privacidade = "".join([
    secao("1. Quem somos", p(QUEM),
          p("Esta política vale para o site www.sw3.tec.br e para a relação comercial da SW3 com clientes, parceiros e "
            "fornecedores. Cada produto da SW3 tem também a sua própria política, que trata dos dados tratados dentro dele "
            "(a do Navvier está em <a href=\"https://navvier.com/app/privacidade\">navvier.com/app/privacidade</a>).")),
    secao("2. Que dados tratamos",
          ul("de quem nos procura pelo site, WhatsApp ou e-mail: nome, telefone, e-mail, empresa e o que a pessoa nos conta "
             "sobre a necessidade dela;",
             "de clientes e parceiros: razão social, CNPJ, endereço, dados dos representantes, dados de contrato, faturamento e "
             "pagamento;",
             "de empresas que usam serviços de pagamento nos produtos da SW3: os dados de identificação descritos na "
             "<a href=\"/politicas/kyc/\">Política Conheça seu Cliente</a>.")),
    secao("3. O site",
          p("O site não tem formulário, login nem cookies de rastreamento ou de publicidade. As fontes são carregadas do "
            "Google Fonts, o que faz o navegador informar ao Google o endereço IP de quem visita. Os botões de contato abrem o "
            "WhatsApp ou o programa de e-mail da própria pessoa.")),
    secao("4. Para que usamos",
          ul("responder contatos, preparar propostas e prestar os serviços contratados;",
             "cobrar e emitir notas fiscais;",
             "identificar clientes e prevenir fraude, lavagem de dinheiro e financiamento do terrorismo, nos termos das "
             "políticas desta página;",
             "cumprir obrigações legais e regulatórias e exercer direitos em processos."),
          p("Bases legais (art. 7º da LGPD): execução de contrato e procedimentos preliminares (inciso V), cumprimento de "
            "obrigação legal ou regulatória (inciso II), legítimo interesse (inciso IX), proteção do crédito (inciso X) e "
            "exercício regular de direitos (inciso VI)."),
          p("<strong>Não vendemos dados pessoais.</strong>")),
    secao("5. Com quem compartilhamos",
          ul(f"a {PARCEIRA}, quando o cliente usa serviços de pagamento ou paga a SW3 por ela;",
             "provedores de infraestrutura, e-mail e software que usamos para operar (servidores, Google Workspace), sob "
             "contrato e só no necessário;",
             "contador e assessores jurídicos, sob dever de sigilo;",
             "autoridades públicas, quando houver obrigação legal ou ordem judicial."),
          p("Alguns desses provedores processam dados fora do Brasil, nas hipóteses do art. 33 da LGPD.")),
    secao("6. Por quanto tempo guardamos",
          p("Pelo tempo da relação e, depois dela, pelos prazos legais: 5 (cinco) anos para os registros de identificação "
            "de clientes e de operações ligados a serviços de pagamento, e os prazos fiscais e civis aplicáveis aos demais "
            "documentos. Contatos que não viraram relação comercial são apagados em até 12 meses.")),
    secao("7. Segurança",
          p("Acesso restrito a quem precisa, senhas guardadas com hash forte, segredos cifrados, conexões com HTTPS e "
            "registros de acesso. Incidentes que possam causar risco ou dano relevante são comunicados aos titulares e à ANPD.")),
    secao("8. Seus direitos",
          p("Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, eliminação, "
            "informação sobre compartilhamento e revisão de decisões automatizadas (art. 18 da LGPD), além de reclamar à ANPD. "
            "Alguns dados precisam ser mantidos mesmo após o pedido, quando a lei obrigar.")),
    secao("9. Contato e encarregado",
          p(f"Encarregado pelo tratamento de dados pessoais: {RESPONSAVEL} — <a href=\"mailto:{EMAIL}\">{EMAIL}</a>. "
            "Respondemos em até 15 dias.")),
    secao("10. Alterações",
          p("Esta política pode mudar; a data no topo indica a versão em vigor.")),
])

# ---------------------------------------------------------------- PLD-FT
pldft = "".join([
    secao("1. Objetivo e alcance",
          p(QUEM),
          p("Esta política define como a SW3 previne que os seus produtos sejam usados para lavagem de dinheiro, "
            "financiamento do terrorismo e financiamento da proliferação de armas de destruição em massa (PLD-FT). "
            f"Ela vale para todo produto da SW3 que ofereça serviços de pagamento a empresas clientes por meio de {PARCEIRA}, "
            "e para os sócios, colaboradores e prestadores da SW3."),
          p("A SW3 não é instituição financeira nem de pagamento: as contas, os saldos e as transações são da instituição "
            "parceira, que mantém o seu próprio programa de PLD-FT. Esta política complementa o dela e nunca o substitui.")),
    secao("2. Referências",
          ul("Lei nº 9.613/1998 (crimes de lavagem de dinheiro) e Lei nº 13.260/2016 (terrorismo);",
             "Lei nº 13.810/2019 (cumprimento de sanções do Conselho de Segurança das Nações Unidas);",
             "Circular BCB nº 3.978/2020, que rege o programa de PLD-FT das instituições autorizadas pelo Banco Central, "
             "inclusive a instituição de pagamento parceira;",
             "Lei nº 13.709/2018 (LGPD), para o tratamento dos dados envolvidos.")),
    secao("3. Governança",
          ul(f"O responsável pela política e pela comunicação com a instituição parceira é {RESPONSAVEL} "
             f"(<a href=\"mailto:{EMAIL}\">{EMAIL}</a>);",
             "a política é aprovada pela administração da SW3 e revista ao menos uma vez por ano, ou antes quando mudar a "
             "lei, a regulação ou o modelo de negócio;",
             "quem trabalha com clientes e operações de pagamento recebe orientação sobre esta política ao entrar e a cada revisão.")),
    secao("4. Abordagem baseada em risco",
          p("Cada cliente recebe uma classificação de risco (baixo, médio ou alto) na entrada e sempre que o perfil mudar, "
            "considerando: atividade econômica, tempo de existência, porte e faturamento declarado, localização, estrutura "
            "societária, presença de pessoa exposta politicamente (PEP) entre sócios ou representantes, meios de pagamento e "
            "volume esperado. O risco define o nível de diligência na identificação e a intensidade do monitoramento.")),
    secao("5. Conheça seu cliente",
          p("Nenhum cliente acessa serviços de pagamento sem passar pela identificação e qualificação descritas na "
            "<a href=\"/politicas/kyc/\">Política Conheça seu Cliente (KYC)</a>, inclusive a verificação em listas de "
            "sanções e de PEP e a identificação do beneficiário final. A aprovação final é também da instituição parceira.")),
    secao("6. Monitoramento e sinais de alerta",
          p("A SW3 acompanha o uso dos serviços de pagamento nos seus produtos e trata como sinal de alerta, entre outros:"),
          ul("volume ou valor de cobranças incompatível com a atividade, o porte ou o faturamento declarado;",
             "fracionamento de valores para ficar abaixo de limites, ou picos repentinos sem explicação de negócio;",
             "recebimentos de muitos pagadores sem relação aparente com a atividade, ou cobranças a si mesmo;",
             "saques ou transferências imediatos de tudo o que entra, para terceiros sem relação com o negócio;",
             "estornos, contestações (chargebacks) ou reclamações acima do normal;",
             "recusa em fornecer informações, documentos inconsistentes ou mudanças frequentes de dados cadastrais;",
             "relação com pessoas ou entidades sancionadas, ou com países e jurisdições de alto risco segundo o GAFI.")),
    secao("7. Análise, comunicação e medidas",
          ul("o sinal de alerta é analisado e documentado, com a conclusão e a data;",
             "situações suspeitas são comunicadas sem demora à instituição parceira, que é a responsável pela comunicação ao "
             "COAF nos termos da regulação dela; a SW3 coopera com as informações que tiver;",
             "a SW3 pode, de forma cautelar, limitar ou suspender o acesso do cliente aos serviços de pagamento enquanto a "
             "análise acontece, e encerrar a relação quando o risco não for aceitável;",
             "é proibido avisar o cliente ou terceiros de que houve comunicação de suspeita.")),
    secao("8. Sanções",
          p("Antes de aceitar um cliente e periodicamente durante a relação, sócios, beneficiários finais e representantes são "
            "verificados nas listas do Conselho de Segurança das Nações Unidas (Lei nº 13.810/2019) e em outras listas "
            "restritivas usadas pela instituição parceira. Havendo correspondência, o acesso é bloqueado e a instituição "
            "parceira é avisada imediatamente.")),
    secao("9. Guarda de registros",
          p("Os dados de identificação, a classificação de risco, as análises e os registros de operações ficam guardados por "
            "no mínimo 5 (cinco) anos após o fim da relação ou da operação, com acesso restrito, à disposição da instituição "
            "parceira e das autoridades competentes.")),
    secao("10. Contato",
          p(f"Dúvidas, denúncias ou pedidos de autoridades: <a href=\"mailto:{EMAIL}\">{EMAIL}</a>.")),
])

# ---------------------------------------------------------------- Fraude
fraude = "".join([
    secao("1. Objetivo",
          p(QUEM),
          p("Esta política define como a SW3 previne, detecta e responde a fraudes nos seus produtos, em especial nos que "
            f"oferecem serviços de pagamento por meio de {PARCEIRA}: uso de identidade falsa, cobranças enganosas, "
            "contas usadas por terceiros, invasão de contas e abuso dos serviços.")),
    secao("2. Prevenção na entrada",
          ul("identificação e verificação da empresa, dos sócios e do representante, nos termos da "
             "<a href=\"/politicas/kyc/\">Política Conheça seu Cliente</a>;",
             "análise do modelo de negócio e da coerência entre atividade, site, redes e volume esperado;",
             "aprovação também pela instituição parceira antes de liberar os serviços de pagamento;",
             "limites iniciais de uso, ampliados conforme o histórico do cliente.")),
    secao("3. Segurança das contas",
          ul("senhas guardadas com hash forte, bloqueio temporário após tentativas erradas e sessões que expiram;",
             "permissões por papel dentro de cada empresa e registro de auditoria das ações relevantes;",
             "chaves de integração com a instituição parceira guardadas cifradas e nunca expostas no navegador;",
             "conexões cifradas (HTTPS) e servidores com acesso restrito.")),
    secao("4. Detecção",
          p("A SW3 acompanha sinais como: cobranças fora do perfil do cliente, picos repentinos de volume, estornos e "
            "contestações acima do normal, reclamações de pagadores, acessos de origens incomuns, mudança de dados bancários "
            "ou cadastrais seguida de saque, e muitos cadastros parecidos. Os sinais de risco de lavagem de dinheiro seguem a "
            "<a href=\"/politicas/pld-ft/\">Política de PLD-FT</a>.")),
    secao("5. Resposta",
          ul("suspensão cautelar do acesso ou dos serviços de pagamento enquanto o caso é analisado;",
             "pedido de informações e documentos ao cliente;",
             "comunicação imediata à instituição parceira, que pode bloquear valores e contas segundo as regras dela;",
             "encerramento da relação e registro do caso quando a fraude se confirmar;",
             "cooperação com autoridades e com os pagadores prejudicados, nos limites da lei e da LGPD.")),
    secao("6. Responsabilidades",
          p("Cada empresa cliente responde pelas cobranças que emite, pela veracidade das informações que presta e por "
            "proteger os acessos dos seus usuários. A SW3 não se responsabiliza por fraude causada por senha compartilhada ou "
            "descuidada pelo próprio cliente, sem prejuízo do que a lei garantir.")),
    secao("7. Como denunciar",
          p(f"Suspeita de fraude, cobrança indevida ou uso indevido de um produto da SW3: <a href=\"mailto:{EMAIL}\">{EMAIL}</a>, "
            "com o máximo de detalhes. Pagadores também podem falar diretamente com a instituição parceira pelos canais "
            "dela.")),
    secao("8. Revisão",
          p("Esta política é revista ao menos uma vez por ano e sempre que um caso mostrar uma falha a corrigir.")),
])

# ---------------------------------------------------------------- KYC
kyc = "".join([
    secao("1. Objetivo e alcance",
          p(QUEM),
          p("Esta política define como a SW3 identifica, qualifica e classifica as empresas clientes que usam serviços de "
            f"pagamento nos seus produtos, oferecidos por meio de {PARCEIRA}. Ela apoia a "
            "<a href=\"/politicas/pld-ft/\">Política de PLD-FT</a> e a "
            "<a href=\"/politicas/prevencao-a-fraude/\">Política de Prevenção à Fraude</a>.")),
    secao("2. Quem é identificado",
          ul("a empresa cliente (pessoa jurídica);",
             "os sócios e administradores;",
             "o <strong>beneficiário final</strong>: a pessoa natural que, direta ou indiretamente, detém 25% ou mais do "
             "capital ou controla a empresa;",
             "o representante legal ou procurador que abre e usa a conta.")),
    secao("3. O que é pedido",
          ul("da empresa: razão social, nome fantasia, CNPJ, atividade (CNAE), data de abertura, endereço, telefone, e-mail, "
             "site ou redes sociais, descrição do negócio, faturamento mensal estimado e volume esperado de cobranças;",
             "dos sócios, beneficiários finais e representante: nome completo, CPF, data de nascimento, documento de "
             "identidade com foto e, quando pedido, comprovante de endereço;",
             "contrato social ou estatuto e alterações, e procuração quando houver;",
             "se alguma dessas pessoas é pessoa exposta politicamente (PEP) ou tem relação próxima com uma.")),
    secao("4. Verificação",
          ul("consulta da situação do CNPJ e do quadro societário na Receita Federal;",
             "conferência dos documentos e da coerência entre atividade, site, endereço e volume declarado;",
             "verificação em listas de sanções (Conselho de Segurança das Nações Unidas e outras usadas pela instituição "
             "parceira), em bases de PEP e em notícias públicas desabonadoras;",
             "análise e aprovação própria da instituição parceira, que pode pedir mais informações ou recusar."),
          p("Clientes classificados como de risco alto passam por diligência reforçada: mais documentos, explicação da origem "
            "dos recursos e aprovação de quem responde pela Política de PLD-FT.")),
    secao("5. Atividades não aceitas",
          ul("atividades ilegais ou sem autorização exigida por lei;",
             "jogos de azar e apostas não autorizados, pirâmides financeiras e esquemas de &ldquo;renda fácil&rdquo;;",
             "venda de armas, drogas, produtos falsificados ou conteúdo ilícito;",
             "intermediação de pagamentos para terceiros (receber em nome de outras empresas);",
             "qualquer atividade vedada pela instituição parceira.")),
    secao("6. Atualização",
          p("Os dados são atualizados a cada 12 meses para risco alto, a cada 24 meses para risco médio e a cada 36 meses "
            "para risco baixo, e sempre que houver mudança relevante (sócios, atividade, endereço, volume). O cliente deve "
            "avisar a SW3 dessas mudanças.")),
    secao("7. Recusa e encerramento",
          p("A SW3 pode recusar ou encerrar o acesso aos serviços de pagamento quando os dados forem insuficientes, "
            "inconsistentes ou falsos, quando o risco não for aceitável ou quando a instituição parceira recusar.")),
    secao("8. Guarda e proteção dos dados",
          p("Os dados e documentos ficam guardados por no mínimo 5 (cinco) anos após o fim da relação, com acesso restrito, e "
            "são tratados conforme a <a href=\"/politicas/privacidade/\">Política de Privacidade</a> e a LGPD (bases legais: "
            "execução do contrato, exercício regular de direitos, legítimo interesse na prevenção à fraude e cumprimento de "
            "obrigação legal ou regulatória, quando houver).")),
    secao("9. Contato",
          p(f"<a href=\"mailto:{EMAIL}\">{EMAIL}</a>.")),
])

# ---------------------------------------------------------------- Índice de políticas
indice = "".join([
    p(f"As políticas da {EMPRESA} valem para todos os produtos da empresa. Cada produto tem também os seus próprios "
      "termos de uso."),
    ul(*[f'<a href="/{c}/">{t}</a>' for c, t in PAGINAS]),
])

# ---------------------------------------------------------------- Produtos
produtos = "".join([
    p("Produtos digitais da SW3 Innovations. Além deles, a SW3 desenvolve sistemas sob medida para outras empresas "
      "(veja a <a href=\"/\">página inicial</a>)."),
    secao("Navvier",
          p("CRM de vendas e atendimento no WhatsApp oficial, com inteligência artificial: caixa de entrada da equipe, "
            "funil, robôs, campanhas e um copiloto que monta e opera o sistema a pedido da empresa. A SW3 é Tech Provider "
            "oficial da Meta."),
          p("<a href=\"https://navvier.com\">navvier.com</a> · "
            "<a href=\"https://navvier.com/app/termos\">Termos de uso</a> · "
            "<a href=\"https://navvier.com/app/privacidade\">Política de privacidade</a>"),
          p(f"A cobrança dos planos do Navvier é processada pela {PARCEIRA}.")),
])

pagina(PAGINAS[0][0], PAGINAS[0][1], privacidade, "Como a SW3 Innovations trata dados pessoais no site e na relação com clientes.")
pagina(PAGINAS[1][0], PAGINAS[1][1], pldft, "Política de prevenção à lavagem de dinheiro e ao financiamento do terrorismo da SW3 Innovations.")
pagina(PAGINAS[2][0], PAGINAS[2][1], fraude, "Como a SW3 Innovations previne, detecta e responde a fraudes nos seus produtos.")
pagina(PAGINAS[3][0], PAGINAS[3][1], kyc, "Como a SW3 Innovations identifica e qualifica empresas clientes que usam serviços de pagamento.")
pagina("politicas", "Políticas da SW3 Innovations", indice, "Políticas de privacidade, PLD-FT, prevenção à fraude e KYC da SW3 Innovations.", com_vigencia=False)
pagina("produtos", "Produtos", produtos, "Produtos digitais da SW3 Innovations, como o Navvier.", com_vigencia=False)
print("ok")
