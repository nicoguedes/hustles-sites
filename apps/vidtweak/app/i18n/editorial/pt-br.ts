import type { ToolEditorial } from '../dictionaries';

const editorial: Record<string, ToolEditorial> = {
  compress: {
    howItWorks: 'Como funciona a compressão de vídeo online no VidTweak',
    howItWorksContent:
      'Ao clicar em comprimir, o VidTweak recodifica o seu vídeo com o codec H.264, o mesmo usado pela maioria dos celulares e plataformas de streaming. O nível de compressão é controlado pelo CRF (Constant Rate Factor): a opção “Arquivo Menor” usa CRF 35, “Equilibrado” usa CRF 28 e “Alta Qualidade” usa CRF 23. Quanto maior o número, mais informação visual redundante é descartada e menor fica o arquivo. O áudio é convertido para AAC a 128 kbps, que mantém voz e música com boa clareza. O resultado sai sempre em MP4, e a tela mostra o tamanho original ao lado do tamanho final para você comparar na hora.',
    whyItMatters: 'Por que diminuir o tamanho de um vídeo faz diferença',
    whyItMattersContent:
      'Vídeos gravados em celular, principalmente em 4K ou 60 fps, ocupam centenas de megabytes em poucos minutos. Isso esbarra em limites do dia a dia: o Gmail aceita anexos de até 25 MB, sistemas de faculdade e de RH costumam recusar arquivos grandes e, em conexões móveis com franquia limitada, cada megabyte enviado pesa no plano de dados. Um vídeo mais leve sobe mais rápido para redes sociais, ocupa menos espaço na galeria e na nuvem e carrega mais depressa quando incorporado em um site. Diminuir o tamanho do vídeo é, muitas vezes, a diferença entre conseguir enviar o arquivo ou desistir no meio do caminho.',
    privacyTitle: 'Compressão de vídeo sem upload: seu arquivo fica no seu aparelho',
    privacyContent:
      'Para comprimir, a maioria dos serviços online exige que você envie o vídeo inteiro para um servidor desconhecido. No VidTweak, o FFmpeg roda dentro do próprio navegador via WebAssembly: o motor é baixado uma vez e toda a recodificação acontece na memória do seu computador ou celular. Isso é especialmente importante para gravações de reuniões, aulas particulares, vídeos de família ou provas para processos, que não deveriam circular por terceiros. Nenhum cadastro é pedido, nada é armazenado e, quando você fecha a aba, os dados temporários desaparecem junto com ela.',
    useCases: 'Quando vale a pena comprimir um vídeo',
    useCasesContent:
      'Professores reduzem videoaulas antes de publicá-las no ambiente virtual da escola. Quem trabalha com vendas encolhe vídeos de produtos para mandar a clientes pelo WhatsApp ou por e-mail sem estourar o limite do anexo. Candidatos a vagas comprimem vídeos de apresentação exigidos em processos seletivos que impõem tamanho máximo. Criadores de conteúdo geram versões leves de gravações de tela para tutoriais, e muita gente simplesmente libera espaço no celular comprimindo vídeos antigos antes de fazer backup. Em todos esses casos, o objetivo é o mesmo: manter o vídeo assistível ocupando bem menos espaço.',
    tips: 'Dicas para comprimir vídeo sem perder qualidade visível',
    tipsContent:
      'Comece pelo modo “Equilibrado”: na maioria das gravações de celular ele reduz bastante o tamanho sem diferença perceptível em uma tela de smartphone. Use “Arquivo Menor” quando o objetivo for caber em um limite rígido, como o de anexos de e-mail, e aceite alguma perda em cenas com muito movimento. Reserve “Alta Qualidade” para material que ainda será editado ou arquivado. Se o vídeo também é longo demais, corte os trechos desnecessários antes de comprimir, porque duração menor significa arquivo menor. E se a resolução for 4K, redimensionar para 1080p ou 720p costuma render uma economia ainda maior que a compressão sozinha.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Quanto o meu vídeo vai diminuir?',
        a: 'Depende de como ele foi gravado. Vídeos de celular com taxa de bits alta costumam encolher bastante, muitas vezes mais da metade. Já arquivos que foram comprimidos antes, como os baixados de redes sociais, têm pouca gordura para cortar e podem reduzir pouco.',
      },
      {
        q: 'O vídeo comprimido pode ficar maior que o original?',
        a: 'Pode acontecer quando o original já está muito otimizado e você escolhe “Alta Qualidade”. Para priorizar velocidade no navegador, o VidTweak usa o modo mais rápido do codificador H.264. Se o resultado não diminuir, tente o modo “Arquivo Menor” ou reduza também a resolução.',
      },
      {
        q: 'Em qual formato o vídeo comprimido é salvo?',
        a: 'Sempre em MP4 com vídeo H.264 e áudio AAC. É a combinação mais compatível que existe: abre no WhatsApp, no iPhone, no Android, no Windows, no Mac, em smart TVs e em praticamente qualquer rede social sem precisar de outra conversão.',
      },
      {
        q: 'Existe limite de tamanho para o arquivo?',
        a: 'Não há limite imposto por nós, mas o processamento usa a memória do seu aparelho. Em computadores, vídeos de algumas centenas de megabytes funcionam bem. Em celulares, arquivos muito grandes podem travar a aba; nesse caso, corte o vídeo em partes antes.',
      },
      {
        q: 'Preciso instalar algum programa?',
        a: 'Não. Basta abrir a página no Chrome, Edge, Firefox ou Safari. Na primeira vez o navegador baixa o motor de vídeo, o que pode levar alguns segundos; depois disso, a compressão acontece localmente sem nenhum aplicativo extra.',
      },
    ],
  },

  convert: {
    howItWorks: 'Como funciona o conversor de vídeo online',
    howItWorksContent:
      'O conversor do VidTweak aceita arquivos MP4, WebM, MOV, AVI e MKV e gera a saída em um de quatro formatos: MP4, WebM, MOV ou AVI. Ao escolher o destino, o FFmpeg lê o vídeo original, decodifica imagem e som e codifica tudo de novo usando os codecs padrão do formato escolhido. Em MP4 e MOV isso normalmente significa vídeo H.264 com áudio AAC; o WebM usa codecs abertos do projeto WebM, como VP8 ou VP9; e o AVI usa codecs mais antigos, compatíveis com aparelhos legados. O arquivo convertido recebe o prefixo “converted_” e mantém o nome original para facilitar a organização.',
    whyItMatters: 'Por que converter o formato do vídeo',
    whyItMattersContent:
      'Nem todo aparelho ou site aceita qualquer formato. Vídeos gravados no iPhone saem em MOV, que alguns programas no Windows e certos sistemas de envio rejeitam. Gravações de tela feitas no navegador costumam vir em WebM, que nem todo editor abre. TVs antigas, DVD players com entrada USB e centrais multimídia de carro às vezes só reconhecem AVI. Converter resolve esse tipo de incompatibilidade em poucos cliques e evita a frustração de mandar um arquivo que o destinatário não consegue reproduzir. Também é útil para padronizar uma pasta de vídeos de origens diferentes antes de editá-los juntos.',
    privacyTitle: 'Conversão de formato feita localmente, sem enviar o vídeo',
    privacyContent:
      'Conversores tradicionais na internet pedem upload do arquivo, deixam você esperando numa fila e só então liberam o download, com o seu vídeo guardado em algum servidor pelo caminho. Aqui, a conversão acontece inteira no navegador, usando o FFmpeg compilado em WebAssembly. O arquivo é lido do seu disco direto para a memória da aba e o resultado é gerado ali mesmo. Isso vale tanto para um vídeo pessoal quanto para material de cliente protegido por contrato de confidencialidade: ninguém além de você tem acesso, e não há conta, e-mail ou cadastro envolvidos.',
    useCases: 'Situações comuns para converter vídeo: MOV para MP4, WebM para MP4 e mais',
    useCasesContent:
      'O caso mais frequente é transformar MOV do iPhone em MP4 para enviar a quem usa Windows ou Android. Outro é converter WebM de gravações de tela ou de reuniões para MP4, aceito por editores como CapCut e por plataformas de cursos. Desenvolvedores web fazem o caminho inverso, gerando WebM para usar em páginas com a tag de vídeo do HTML5. Quem precisa reproduzir conteúdo em aparelhos mais antigos converte para AVI. E editores que recebem materiais de várias câmeras convertem tudo para o mesmo formato antes de juntar os clipes em um único vídeo.',
    tips: 'Dicas para escolher o formato de saída certo',
    tipsContent:
      'Na dúvida, escolha MP4: é o formato mais aceito por celulares, redes sociais, navegadores e TVs. Prefira WebM apenas quando o destino for a web e você souber que ele é suportado; vale saber que a codificação WebM é bem mais lenta no navegador, então tenha paciência com vídeos longos. Use MOV se o arquivo for para o ecossistema da Apple ou para editores que preferem esse contêiner. Deixe o AVI para aparelhos antigos que não reconhecem os demais. Como toda conversão recodifica o vídeo, evite converter o mesmo arquivo várias vezes seguidas para não acumular perdas.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Converter de MOV para MP4 diminui a qualidade?',
        a: 'A conversão recodifica o vídeo, então há uma pequena perda teórica, mas em H.264 ela costuma ser imperceptível. Na prática, o MP4 gerado muitas vezes fica até menor que o MOV original, porque gravações de iPhone usam taxas de bits altas.',
      },
      {
        q: 'Quais formatos posso converter?',
        a: 'Você pode enviar MP4, WebM, MOV, AVI ou MKV e escolher como saída MP4, WebM, MOV ou AVI. Arquivos MKV, por exemplo, podem ser convertidos para MP4 para tocar em aparelhos que não reconhecem o contêiner Matroska.',
      },
      {
        q: 'Por que a conversão para WebM demora mais?',
        a: 'Os codecs do WebM exigem mais cálculo para codificar, e o motor roda dentro do navegador usando um único núcleo do processador. Por isso, um vídeo que vira MP4 em segundos pode levar alguns minutos em WebM. É normal e o resultado vale a espera.',
      },
      {
        q: 'Dá para converter vídeo para MP3 aqui?',
        a: 'Este conversor trabalha apenas com formatos de vídeo. Para tirar só o som, use a ferramenta Vídeo para MP3 ou a de Extrair Áudio, que geram arquivos de áudio em MP3, WAV ou AAC a partir do mesmo vídeo.',
      },
      {
        q: 'O conversor funciona no celular?',
        a: 'Sim, funciona em navegadores modernos de Android e iPhone. Como o processamento usa o próprio aparelho, vídeos curtos convertem rapidamente; para arquivos longos ou em alta resolução, um computador costuma ser mais rápido e estável.',
      },
    ],
  },

  merge: {
    howItWorks: 'Como juntar vídeos online no VidTweak',
    howItWorksContent:
      'Você seleciona dois ou mais arquivos de uma vez, ou vai adicionando aos poucos, e eles aparecem numa lista. Com as setas para cima e para baixo é possível definir a ordem exata em que os clipes vão aparecer, e o botão de remover tira da lista o que entrou por engano. Ao processar, o FFmpeg usa o método de concatenação com cópia direta dos fluxos: em vez de recodificar, ele simplesmente encadeia os dados de vídeo e áudio um depois do outro. O resultado é um único arquivo MP4 chamado merged_video.mp4, com a mesma qualidade dos originais.',
    whyItMatters: 'Por que unir vídeos em um único arquivo',
    whyItMattersContent:
      'Celulares costumam dividir gravações longas em vários arquivos, e quem filma uma festa, um culto ou uma palestra acaba com dezenas de pedaços soltos. Mandar tudo separado confunde quem recebe e bagunça a ordem. Um único vídeo é mais fácil de compartilhar, de assistir do começo ao fim e de arquivar. Como a junção não recodifica nada, você não perde qualidade e o processo é rápido mesmo com arquivos grandes, algo que muitos editores completos não oferecem sem uma configuração trabalhosa.',
    privacyTitle: 'Juntar vídeos sem enviar seus clipes para a internet',
    privacyContent:
      'Juntar vídeos online normalmente significa subir todos os clipes, um a um, para o servidor de outra empresa. Com vários arquivos, isso multiplica o tempo de espera e a exposição dos seus dados. No VidTweak, cada clipe é lido diretamente do seu aparelho para a memória do navegador, a concatenação acontece ali e o arquivo final é entregue para download sem passar por nenhum servidor. Gravações de câmeras de segurança, filmagens de eventos privados ou reuniões internas podem ser unidas sem que ninguém mais tenha acesso a elas.',
    useCases: 'Exemplos de uso para juntar vídeos',
    useCasesContent:
      'Pais juntam os trechos da apresentação de fim de ano da escola gravados em sequência no celular. Igrejas e grupos unem as partes de uma transmissão que foi interrompida. Quem tem câmera veicular ou de segurança costuma lidar com arquivos de poucos minutos cada e precisa de um vídeo contínuo para mostrar um ocorrido. Professores reúnem módulos curtos de uma aula num único arquivo para a plataforma de ensino. E criadores que gravam stories em sequência juntam tudo para publicar como um vídeo só no YouTube ou no Facebook.',
    tips: 'Dicas para a junção dar certo de primeira',
    tipsContent:
      'Como os vídeos são encadeados sem recodificação, todos precisam ter as mesmas características técnicas: mesmo codec, mesma resolução, mesma taxa de quadros e mesmo tipo de áudio. Clipes gravados no mesmo celular, com as mesmas configurações, funcionam perfeitamente. Se você misturar fontes diferentes, como um MOV do iPhone e um WebM de gravação de tela, a junção pode falhar ou gerar trechos com defeito. Nesse caso, padronize antes: converta todos para MP4 e, se necessário, redimensione para a mesma resolução. Confira a ordem na lista antes de clicar em juntar.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Quantos vídeos posso juntar de uma vez?',
        a: 'O mínimo é dois e não há um máximo fixo. O limite real é a memória do seu aparelho, já que todos os arquivos e o resultado ficam carregados no navegador ao mesmo tempo. Em computadores, juntar vários clipes de celular costuma funcionar sem problemas.',
      },
      {
        q: 'A qualidade dos vídeos muda depois de unir?',
        a: 'Não. A junção copia os fluxos de vídeo e áudio exatamente como estão, sem compressão adicional. Por isso o processo é rápido e o arquivo final tem praticamente a soma dos tamanhos dos clipes originais.',
      },
      {
        q: 'Por que deu erro ao juntar meus vídeos?',
        a: 'O motivo mais comum é misturar arquivos com codecs, resoluções ou taxas de quadros diferentes. Converta todos para MP4 e deixe-os na mesma resolução usando as outras ferramentas do VidTweak, depois tente juntar novamente.',
      },
      {
        q: 'Consigo mudar a ordem dos vídeos?',
        a: 'Sim. Depois de adicionar os arquivos, use as setas ao lado de cada item para subir ou descer na lista. O vídeo do topo será o primeiro a aparecer no resultado, e você pode remover qualquer clipe antes de processar.',
      },
      {
        q: 'Posso adicionar transições entre os clipes?',
        a: 'Não. A ferramenta faz uma emenda direta, com um vídeo começando logo após o outro. Essa escolha é justamente o que permite juntar sem recodificar e sem perder qualidade. Para transições elaboradas, use um editor de vídeo completo.',
      },
    ],
  },

  trim: {
    howItWorks: 'Como cortar um vídeo online pelo tempo de início e fim',
    howItWorksContent:
      'Para cortar, você informa o tempo de início e o tempo de fim do trecho que quer manter, no formato minutos e segundos, como 1:15 e 2:40. Vídeos com mais de uma hora também aceitam horas, como 1:05:30. O VidTweak tenta primeiro o caminho rápido: copia os dados do trecho escolhido sem recodificar, o que leva poucos segundos e preserva a qualidade original. Se o formato de origem não puder ser gravado em MP4 dessa forma, como acontece com alguns arquivos WebM, a ferramenta recodifica automaticamente em H.264 com áudio AAC. O resultado sai sempre em MP4.',
    whyItMatters: 'Por que cortar vídeos antes de compartilhar',
    whyItMattersContent:
      'Quase toda gravação tem sobras: o começo em que a câmera ainda está sendo ajustada, o final em que alguém esquece de parar de filmar, a longa espera até o momento importante acontecer. Cortar esses trechos deixa o vídeo mais objetivo e respeita o tempo de quem assiste. Além disso, duração menor significa arquivo menor, o que facilita o envio por mensagens e e-mail. Muitas plataformas também têm limites de duração para publicações curtas, e um corte preciso garante que o melhor momento caiba dentro do tempo permitido.',
    privacyTitle: 'Cortar vídeo com privacidade: nada sai do seu navegador',
    privacyContent:
      'Muitas vezes o trecho que você quer cortar faz parte de um vídeo maior e mais íntimo, como uma chamada de vídeo, a gravação de uma consulta ou um momento em família. Enviar o arquivo completo para um site só para tirar alguns segundos expõe tudo o que você não pretendia mostrar. No VidTweak, o corte é feito pelo FFmpeg rodando localmente na aba do navegador. O vídeo inteiro permanece no seu aparelho, apenas o trecho escolhido é salvo, e nenhuma cópia é enviada ou guardada em servidores.',
    useCases: 'Para que serve cortar um vídeo no dia a dia',
    useCasesContent:
      'Torcedores separam o lance do gol de uma transmissão gravada para mandar no grupo da família. Quem grava lives tira a abertura e o encerramento antes de repostar o conteúdo. Estudantes recortam o trecho exato de uma videoaula que explica determinado assunto para revisar depois. Pequenos negócios pegam os melhores segundos de um vídeo de produto para usar como Reels ou Status do WhatsApp. E profissionais de RH extraem a parte relevante de uma reunião gravada para compartilhar com quem não participou.',
    tips: 'Dicas para um corte de vídeo preciso',
    tipsContent:
      'Assista ao vídeo no seu player preferido e anote os tempos exatos antes de preenchê-los. Como o modo rápido copia os dados sem recodificar, o corte se alinha aos quadros-chave do vídeo, então o início pode ficar uma fração de segundo antes do ponto digitado. Por isso, deixe uma pequena margem de um ou dois segundos em vez de cortar colado na ação. Confira também se o tempo de fim é maior que o de início e não ultrapassa a duração total. Se precisar de vários trechos, faça um corte de cada vez e depois una os resultados com a ferramenta de juntar vídeos.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Cortar o vídeo reduz a qualidade?',
        a: 'Na maioria dos casos, não. Vídeos MP4 e MOV são cortados por cópia direta, sem recodificação, mantendo a qualidade original. Só quando o formato de origem exige conversão é que o trecho é recodificado em H.264, ainda assim com boa qualidade.',
      },
      {
        q: 'Em que formato devo digitar os tempos?',
        a: 'Use minutos e segundos separados por dois-pontos, como 0:45 ou 12:30. Para vídeos com mais de uma hora, inclua as horas, como 1:02:15. O padrão da ferramenta é cortar do início até 0:30, então ajuste os dois campos antes de processar.',
      },
      {
        q: 'Por que o corte começou um pouco antes do tempo que digitei?',
        a: 'No modo rápido, o corte acontece no quadro-chave mais próximo, porque é ali que o vídeo pode começar sem ser recodificado. A diferença costuma ser de frações de segundo a poucos segundos, dependendo de como o celular ou a câmera gravou o arquivo.',
      },
      {
        q: 'Consigo remover um trecho do meio do vídeo?',
        a: 'Não diretamente, porque a ferramenta mantém um intervalo contínuo. Para eliminar uma parte do meio, faça dois cortes, um com o trecho anterior e outro com o posterior, e depois junte os dois arquivos com a ferramenta Juntar Vídeos.',
      },
      {
        q: 'Posso cortar vídeos longos, como uma live de duas horas?',
        a: 'Sim, desde que o aparelho tenha memória suficiente para carregar o arquivo no navegador. Como o modo rápido não recodifica, o corte em si é ágil; o que mais pesa é a leitura do arquivo. Em computadores, isso funciona bem mesmo com vídeos grandes.',
      },
    ],
  },

  resize: {
    howItWorks: 'Como funciona o redimensionamento de vídeo e a mudança de resolução',
    howItWorksContent:
      'O VidTweak oferece três predefinições, 480p, 720p e 1080p, além da opção Personalizado. Nas predefinições, o número indica o lado menor do vídeo, e a proporção original é sempre mantida: um vídeo horizontal em 720p fica com 1280×720, enquanto um vídeo vertical de celular vira 720×1280, sem ser esticado. No modo Personalizado você digita largura e altura em pixels; se deixar um dos campos vazio, o outro é calculado automaticamente para preservar a proporção. As medidas são arredondadas para números pares, exigência do codec H.264, e o resultado é recodificado e salvo em MP4.',
    whyItMatters: 'Por que mudar a resolução de um vídeo',
    whyItMattersContent:
      'Os celulares atuais gravam em 4K por padrão, mas quase ninguém assiste a vídeos nessa resolução na tela do telefone. Esse excesso de pixels gera arquivos enormes, demora para enviar e pesa em aparelhos mais simples na hora de reproduzir. Reduzir a resolução para 1080p ou 720p diminui drasticamente o tamanho sem perda perceptível na maioria das telas. Também há o caso inverso de compatibilidade: alguns sistemas, projetores e plataformas exigem uma resolução específica, e redimensionar é a forma mais direta de atender a esse requisito.',
    privacyTitle: 'Redimensionar vídeo sem enviar o arquivo para servidores',
    privacyContent:
      'Vídeos em alta resolução são justamente os mais pesados, e enviá-los para redimensionar em um serviço online significa esperar o upload de centenas de megabytes e confiar o conteúdo a terceiros. No VidTweak, a mudança de resolução é calculada pelo FFmpeg dentro do seu navegador, usando o processador do seu aparelho. Você economiza o tempo do envio e mantém o controle total sobre o arquivo, seja um vídeo de casamento em 4K, a gravação de um treinamento interno ou imagens de um imóvel ainda não anunciado.',
    useCases: 'Quando redimensionar um vídeo é a melhor solução',
    useCasesContent:
      'Quem grava em 4K reduz para 1080p antes de publicar no YouTube ou em plataformas de cursos, economizando tempo de upload. Corretores e lojistas baixam vídeos de imóveis e produtos para 720p para que carreguem rápido em sites e anúncios. Professores ajustam gravações para 480p para alunos que assistem pelo celular com internet limitada. Desenvolvedores definem uma largura exata no modo Personalizado para encaixar um vídeo em um banner ou página. E muita gente redimensiona antes de juntar clipes, garantindo que todos tenham a mesma resolução.',
    tips: 'Dicas para escolher a resolução ideal',
    tipsContent:
      'Para compartilhar em aplicativos de mensagem, 720p é um ótimo equilíbrio entre nitidez e tamanho. Para YouTube e telas grandes, prefira 1080p. Use 480p quando o tamanho do arquivo for mais importante que os detalhes. No modo Personalizado, preencha só a largura ou só a altura para não distorcer a imagem; se você informar as duas medidas com uma proporção diferente da original, o vídeo será esticado ou achatado. Evite aumentar a resolução de um vídeo pequeno: o arquivo cresce, mas os detalhes que não foram gravados não aparecem.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Redimensionar um vídeo vertical deixa ele deitado?',
        a: 'Não. As predefinições ajustam o lado menor do vídeo e mantêm a proporção original. Um vídeo vertical de 1080×1920, por exemplo, vira 720×1280 ao escolher 720p, continuando vertical e sem distorção.',
      },
      {
        q: 'Reduzir a resolução diminui o tamanho do arquivo?',
        a: 'Sim, normalmente bastante. Ir de 4K para 1080p reduz para um quarto a quantidade de pixels por quadro, e o arquivo final costuma encolher na mesma linha. Para economizar ainda mais, aplique depois a ferramenta de comprimir vídeo.',
      },
      {
        q: 'Posso aumentar a resolução de um vídeo antigo?',
        a: 'É possível escolher uma resolução maior, mas isso apenas amplia os pixels existentes. O vídeo não ganha nitidez real, e o arquivo fica mais pesado. Aumentar a resolução só faz sentido quando uma plataforma exige um tamanho mínimo.',
      },
      {
        q: 'Por que a largura que digitei mudou um pouco?',
        a: 'O codec H.264 exige dimensões pares. Se você digitar um número ímpar, como 853, a ferramenta arredonda para o par mais próximo. A diferença de um pixel não é perceptível e evita que a codificação falhe.',
      },
      {
        q: 'Em que formato o vídeo redimensionado é salvo?',
        a: 'O resultado é sempre um arquivo MP4, independentemente do formato de entrada. Você pode enviar MP4, MOV, WebM, AVI ou MKV, e o arquivo final é compatível com celulares, computadores e redes sociais.',
      },
    ],
  },

  crop: {
    howItWorks: 'Como recortar a área de um vídeo online',
    howItWorksContent:
      'Recortar é diferente de cortar: em vez de remover tempo, você remove partes da imagem. No VidTweak, você define quatro números em pixels. Largura e altura indicam o tamanho do quadro que vai sobrar; o deslocamento X diz a quantos pixels da borda esquerda o recorte começa, e o deslocamento Y, a quantos pixels do topo. O ponto 0,0 é o canto superior esquerdo do vídeo. Com esses valores, o filtro de recorte do FFmpeg descarta tudo o que está fora da área escolhida em todos os quadros, e o resultado é recodificado e salvo em MP4, mantendo o áudio original.',
    whyItMatters: 'Por que recortar o enquadramento de um vídeo',
    whyItMattersContent:
      'Nem sempre o enquadramento da gravação é o ideal para onde o vídeo vai ser publicado. Um vídeo horizontal não ocupa bem a tela de um celular em pé, faixas pretas de gravações antigas desperdiçam espaço e, às vezes, aparece no canto algo que não deveria estar ali, como uma placa de carro, um documento ou uma pessoa que não autorizou a filmagem. Recortar resolve tudo isso de uma vez: você direciona o olhar de quem assiste para o que importa, adapta o formato à plataforma e elimina distrações das bordas.',
    privacyTitle: 'Recorte de vídeo privado, feito no seu próprio aparelho',
    privacyContent:
      'Muita gente recorta um vídeo justamente para esconder algo: o rosto de alguém, o endereço que aparece no fundo, a tela de um computador com informações sensíveis. Seria contraditório enviar o vídeo original, com tudo isso visível, para o servidor de um site desconhecido. No VidTweak, o recorte acontece dentro do navegador, com o FFmpeg rodando em WebAssembly. A versão completa nunca sai do seu aparelho, e só você decide para onde vai o arquivo já recortado.',
    useCases: 'Usos práticos do recorte: 9:16 para TikTok, quadrado para o feed e mais',
    useCasesContent:
      'O uso mais popular é transformar um vídeo horizontal em vertical 9:16 para TikTok, Reels e Shorts, mantendo apenas a faixa central da cena. Também é comum gerar um quadrado 1:1 para o feed do Instagram ou para anúncios. Quem grava a tela do computador recorta só a janela relevante, deixando de fora barras de tarefas e notificações. Gravações antigas digitalizadas perdem as faixas pretas laterais. E vídeos de câmeras de segurança podem ser recortados para destacar o portão ou a vaga de garagem onde algo aconteceu.',
    tips: 'Dicas e contas para recortar com precisão',
    tipsContent:
      'Descubra primeiro a resolução do vídeo nas propriedades do arquivo. Para tirar um 9:16 do centro de um vídeo 1920×1080, use altura 1080, largura 608 e deslocamento X 656, que é a metade da sobra horizontal; Y fica em 0. Para um quadrado central do mesmo vídeo, use 1080×1080 com X igual a 420. Não se preocupe com números ímpares: a ferramenta arredonda largura e altura para baixo até o par mais próximo, como o codec H.264 exige, e ajusta a área para que ela caiba dentro do quadro caso os valores passem das bordas.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Qual a diferença entre cortar e recortar vídeo?',
        a: 'Cortar remove tempo, ou seja, trechos do início, do fim ou do meio. Recortar remove espaço, ou seja, partes da imagem ao redor da área que você quer manter. Para encurtar a duração, use a ferramenta Cortar Vídeo.',
      },
      {
        q: 'Como transformo um vídeo horizontal em vertical para Reels?',
        a: 'Recorte uma área com proporção 9:16. Em um vídeo 1920×1080, por exemplo, use largura 608, altura 1080, X 656 e Y 0 para pegar o centro. Se o assunto principal estiver mais à esquerda ou à direita, ajuste o valor de X.',
      },
      {
        q: 'Por que o recorte saiu diferente do que eu esperava?',
        a: 'Se a área informada passar das bordas do vídeo, a ferramenta a ajusta automaticamente para caber no quadro, o que muda o resultado. Os valores padrão, 640×480 a partir do canto, servem só como ponto de partida: confira a resolução real do arquivo antes de definir as medidas.',
      },
      {
        q: 'O recorte diminui a qualidade do vídeo?',
        a: 'A parte que fica mantém a mesma nitidez original, pixel por pixel, mas o vídeo é recodificado em H.264 para gerar o MP4. Essa recodificação é feita com boa qualidade, e o arquivo costuma ficar menor porque há menos pixels por quadro.',
      },
      {
        q: 'O áudio é mantido depois do recorte?',
        a: 'Sim. O recorte afeta apenas a imagem; o som do vídeo continua presente no arquivo final. Se quiser um vídeo sem áudio, use depois a ferramenta Remover Áudio, que tira todas as faixas de som sem mexer na imagem.',
      },
    ],
  },

  speed: {
    howItWorks: 'Como acelerar ou deixar o vídeo em câmera lenta online',
    howItWorksContent:
      'O VidTweak oferece seis velocidades: 0,5x e 0,75x para desacelerar, e 1,25x, 1,5x, 2x e 3x para acelerar. Na imagem, o FFmpeg recalcula o momento em que cada quadro deve ser exibido, encurtando ou alongando a duração total na proporção escolhida. No som, é usado o filtro atempo, que muda o ritmo sem alterar o tom: a voz fica mais rápida ou mais lenta, mas não soa fina como de desenho animado nem grave demais. Para 3x, o filtro é aplicado em etapas encadeadas. Se o vídeo não tiver áudio, só a imagem é processada. O resultado sai em MP4.',
    whyItMatters: 'Por que alterar a velocidade de um vídeo',
    whyItMattersContent:
      'Mudar a velocidade é uma das formas mais simples de transformar um vídeo comum em algo mais interessante. Acelerar condensa processos longos em poucos segundos, prende a atenção em redes sociais e ajuda a caber em limites de duração. Desacelerar destaca um movimento rápido que passaria despercebido, como um salto, um drible ou uma gota caindo. Também há o lado prático: aulas e palestras gravadas podem ser assistidas em 1,25x ou 1,5x por quem quer revisar o conteúdo mais rápido, sem depender de um player com controle de velocidade.',
    privacyTitle: 'Mudar a velocidade do vídeo sem upload e sem cadastro',
    privacyContent:
      'Ajustar a velocidade exige recodificar o vídeo inteiro, o que em serviços online significa enviar o arquivo completo e esperar o processamento em um servidor de terceiros. No VidTweak, todo esse trabalho é feito pelo seu próprio navegador, com o FFmpeg em WebAssembly. O vídeo original não é transmitido, não é armazenado e não fica disponível para ninguém. Isso permite acelerar com tranquilidade vídeos de crianças, gravações do trabalho ou qualquer material que você prefere manter fora da internet até decidir publicá-lo.',
    useCases: 'Ideias de uso: timelapse, câmera lenta e aulas aceleradas',
    useCasesContent:
      'Confeiteiras e cozinheiros aceleram o preparo de uma receita em 2x ou 3x para mostrar o passo a passo em um Reels. Quem faz reforma ou pintura cria um efeito parecido com timelapse acelerando a gravação da obra. Atletas e técnicos usam 0,5x para analisar o movimento de um chute, de uma braçada ou de um golpe. Estudantes aceleram videoaulas longas em 1,25x ou 1,5x para revisar antes da prova. E criadores usam câmera lenta em trechos curtos para dar um toque dramático a um momento especial.',
    tips: 'Dicas para escolher a velocidade certa',
    tipsContent:
      'Para conteúdo falado, não passe de 1,5x: acima disso, a fala começa a ficar difícil de acompanhar. O 2x e o 3x funcionam melhor em vídeos sem fala, com música de fundo ou só imagem. Na câmera lenta, lembre que a taxa de quadros do vídeo continua a mesma, então a ferramenta repete quadros para preencher o tempo; vídeos gravados em 60 fps ou mais ficam bem mais suaves em 0,5x do que os de 30 fps. Se só uma parte precisa mudar de ritmo, corte esse trecho primeiro, ajuste a velocidade e depois junte as partes.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'O som fica com voz de esquilo ao acelerar?',
        a: 'Não. O áudio passa pelo filtro atempo, que muda a velocidade sem alterar o tom. A voz fica mais rápida, mas mantém o timbre natural. O mesmo vale para a câmera lenta: a fala desacelera sem ficar grave ou distorcida.',
      },
      {
        q: 'Quais velocidades estão disponíveis?',
        a: 'São seis opções: 0,5x, 0,75x, 1,25x, 1,5x, 2x e 3x. A opção 2x vem selecionada por padrão. Para um ajuste mais extremo, é possível processar o resultado novamente, por exemplo aplicando 2x duas vezes para chegar a 4x.',
      },
      {
        q: 'A câmera lenta fica suave como a do celular?',
        a: 'Depende do vídeo original. A ferramenta estica o tempo, mas não cria quadros intermediários. Vídeos gravados no modo câmera lenta do celular ou em 60 fps ficam fluidos; vídeos em 30 fps podem parecer um pouco travados em 0,5x.',
      },
      {
        q: 'E se o meu vídeo não tiver som?',
        a: 'Sem problema. A ferramenta tenta processar imagem e áudio juntos e, se não encontrar uma faixa de som, refaz o processo só com a imagem. O vídeo final sai na nova velocidade normalmente, também sem áudio.',
      },
      {
        q: 'Alterar a velocidade muda o tamanho do arquivo?',
        a: 'Em geral, sim. Acelerar encurta a duração e costuma gerar um arquivo menor; desacelerar aumenta a duração e tende a deixar o arquivo maior. O vídeo também é recodificado em MP4, o que pode alterar um pouco o tamanho final.',
      },
    ],
  },

  rotate: {
    howItWorks: 'Como girar e espelhar um vídeo online',
    howItWorksContent:
      'A ferramenta oferece cinco opções: girar 90° no sentido horário, girar 180°, girar 90° no sentido anti-horário, espelhar na horizontal e espelhar na vertical. A rotação é aplicada pelo FFmpeg diretamente nos pixels de cada quadro, e não apenas como uma marcação nos metadados do arquivo. Isso faz diferença: alguns programas ignoram essa marcação e continuam mostrando o vídeo de lado, mas um vídeo girado de verdade aparece na orientação correta em qualquer lugar. Depois da transformação, o vídeo é recodificado e salvo em MP4, com o áudio preservado.',
    whyItMatters: 'Por que corrigir a orientação de um vídeo',
    whyItMattersContent:
      'Quem nunca gravou um vídeo com o celular na posição errada, ou viu um arquivo abrir deitado no computador? A orientação incorreta obriga quem assiste a virar a cabeça ou o aparelho, e passa uma impressão de descuido, especialmente em vídeos profissionais ou enviados a clientes. Corrigir a rotação deixa o vídeo pronto para qualquer tela. O espelhamento, por sua vez, resolve o efeito de imagem invertida das câmeras frontais, que deixa textos e logotipos ao contrário, e também serve como recurso criativo.',
    privacyTitle: 'Girar vídeo no navegador, sem enviar suas gravações',
    privacyContent:
      'Vídeos que precisam ser girados geralmente saem direto da câmera do celular: momentos pessoais, gravações espontâneas, registros de família. Não faz sentido entregar esse material a um servidor qualquer só para corrigir a orientação. No VidTweak, o arquivo é lido e transformado dentro da aba do navegador, usando o FFmpeg em WebAssembly, e o resultado é baixado direto para o seu aparelho. Não existe upload, fila de processamento ou cópia armazenada em outro lugar.',
    useCases: 'Situações comuns para girar ou espelhar vídeos',
    useCasesContent:
      'O caso clássico é o vídeo gravado com o celular deitado que deveria estar em pé, ou o contrário, e que precisa de um giro de 90°. Vídeos gravados com a câmera de cabeça para baixo, comum em suportes de carro e de bicicleta, se resolvem com 180°. Quem grava com a câmera frontal espelha na horizontal para que camisetas, placas e textos fiquem legíveis. Professores que filmam o quadro por cima corrigem a orientação antes de mandar para os alunos. E editores usam o espelhamento para criar efeitos de simetria.',
    tips: 'Dicas para escolher a rotação correta',
    tipsContent:
      'Antes de processar, observe para qual lado o topo da imagem está apontando. Se o topo está à esquerda, gire 90° no sentido horário; se está à direita, use o anti-horário; se está embaixo, escolha 180°. Lembre que espelhar não é o mesmo que girar: o espelhamento horizontal inverte esquerda e direita, como um reflexo, e o vertical inverte cima e baixo. Se o vídeo também precisa ser cortado ou redimensionado, faça a rotação primeiro, assim as medidas de largura e altura já correspondem à orientação final.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Meu vídeo aparece de lado só no computador. Isso resolve?',
        a: 'Sim. Celulares às vezes salvam a orientação apenas como uma informação no arquivo, que alguns programas ignoram. Ao girar no VidTweak, a imagem é reescrita na orientação correta, e o vídeo passa a aparecer certo em qualquer player.',
      },
      {
        q: 'Qual a diferença entre girar e espelhar?',
        a: 'Girar muda a orientação do vídeo em 90° ou 180°, como virar uma foto na mão. Espelhar cria um reflexo: o horizontal troca esquerda por direita, e o vertical troca cima por baixo. Textos espelhados ficam ao contrário, enquanto textos girados apenas mudam de posição.',
      },
      {
        q: 'Posso girar em ângulos como 45°?',
        a: 'Não. A ferramenta trabalha com 90° nos dois sentidos, 180° e os espelhamentos horizontal e vertical. Esses são os ajustes que corrigem a orientação sem cortar a imagem nem adicionar bordas, que é o que se precisa na grande maioria dos casos.',
      },
      {
        q: 'O vídeo perde qualidade ao ser girado?',
        a: 'Para aplicar a rotação aos pixels, o vídeo é recodificado em H.264 e salvo como MP4. A qualidade continua muito próxima da original para assistir e compartilhar. Evite apenas girar o mesmo arquivo repetidas vezes; escolha a rotação final de uma só vez.',
      },
      {
        q: 'Funciona com vídeos do iPhone em MOV?',
        a: 'Sim. A ferramenta aceita MOV, MP4, WebM, AVI e MKV. O arquivo girado sai em MP4, o que de quebra facilita abrir o vídeo no Windows, no Android e em plataformas que não lidam bem com o formato MOV.',
      },
    ],
  },

  'video-to-gif': {
    howItWorks: 'Como transformar vídeo em GIF online',
    howItWorksContent:
      'Para criar o GIF, você escolhe duas coisas: a taxa de quadros, entre 10, 15 e 20 quadros por segundo, e a largura, entre 320, 480 e 640 pixels. A altura é calculada automaticamente para manter a proporção do vídeo. O FFmpeg então reduz o número de quadros, redimensiona cada um com o algoritmo Lanczos, que preserva bem os contornos, e monta a animação no formato GIF. O vídeo inteiro é convertido, do primeiro ao último segundo, e o som é descartado, já que GIFs não têm áudio. O arquivo final mantém o nome do vídeo com a extensão .gif.',
    whyItMatters: 'Por que usar GIF em vez de vídeo',
    whyItMattersContent:
      'O GIF continua sendo o formato de animação mais universal da internet. Ele roda sozinho, em loop, sem botão de play, sem som e sem player, e aparece em praticamente qualquer lugar onde uma imagem aparece: e-mails, fóruns, documentações, apresentações e conversas. Isso torna o GIF ideal para mostrar uma ação curta, como um clique em um sistema, uma reação engraçada ou o funcionamento de um produto, sem exigir que a pessoa abra um vídeo. Ele também carrega mesmo em plataformas que bloqueiam vídeos incorporados.',
    privacyTitle: 'Criar GIF a partir de vídeo sem enviar nada para a nuvem',
    privacyContent:
      'Geradores de GIF online costumam exigir o envio do vídeo e, em alguns casos, publicam o resultado em galerias abertas ou mantêm uma cópia no servidor. No VidTweak, a conversão para GIF é feita localmente pelo FFmpeg dentro do seu navegador. O vídeo de origem nunca sai do seu aparelho e o GIF gerado vai direto para a sua pasta de downloads, sem ficar exposto em nenhum endereço público. É uma forma segura de criar animações a partir de telas de sistemas internos ou vídeos pessoais.',
    useCases: 'Onde usar GIFs criados a partir de vídeos',
    useCasesContent:
      'Equipes de suporte e de produto criam GIFs curtos mostrando onde clicar em um sistema e anexam em tutoriais e respostas a clientes. Desenvolvedores colocam GIFs em arquivos README e em tickets para demonstrar um bug ou uma funcionalidade nova. Profissionais de marketing usam animações leves em e-mails promocionais, onde vídeos normalmente não tocam. Professores inserem GIFs em slides para ilustrar um experimento ou movimento. E, claro, muita gente transforma aquele momento engraçado de um vídeo em figurinha animada para mandar nos grupos.',
    tips: 'Dicas para gerar GIFs leves e bonitos',
    tipsContent:
      'GIF é um formato pesado, por isso o segredo é começar com um vídeo curto: corte antes só os poucos segundos que interessam, usando a ferramenta Cortar Vídeo, já que aqui o arquivo inteiro vira animação. Para a maioria dos usos, 480 pixels de largura e 15 quadros por segundo dão um bom equilíbrio. Use 320 pixels e 10 quadros por segundo quando o tamanho for crítico, como em e-mails. Reserve 20 quadros por segundo e 640 pixels para movimentos rápidos que precisam de fluidez. Cenas com cores lisas e pouco degradê ficam mais nítidas, porque o GIF trabalha com no máximo 256 cores.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Posso escolher só um trecho do vídeo para virar GIF?',
        a: 'Nesta ferramenta, o vídeo inteiro é convertido. Para fazer um GIF de um trecho específico, use antes a ferramenta Cortar Vídeo para separar os segundos desejados e, em seguida, transforme o arquivo cortado em GIF.',
      },
      {
        q: 'Por que o GIF ficou maior que o vídeo original?',
        a: 'O GIF é um formato antigo, sem a compressão eficiente dos codecs de vídeo modernos. É normal que alguns segundos de GIF pesem mais que o mesmo trecho em MP4. Reduza a largura, diminua a taxa de quadros ou encurte a duração para obter um arquivo menor.',
      },
      {
        q: 'O GIF tem som?',
        a: 'Não. O formato GIF não suporta áudio, então qualquer som do vídeo é descartado na conversão. Se você precisa de uma animação curta com som, mantenha o arquivo em MP4 e use a ferramenta Cortar Vídeo para deixá-lo curto.',
      },
      {
        q: 'Por que as cores do GIF parecem diferentes?',
        a: 'Cada GIF pode usar no máximo 256 cores, enquanto um vídeo comum exibe milhões. Em cenas com degradês suaves, como céu ou pele, isso pode gerar faixas ou pontilhados. Vídeos com cores mais chapadas, como gravações de tela, ficam praticamente perfeitos.',
      },
      {
        q: 'Quais configurações devo usar para um GIF leve?',
        a: 'Comece com 320 pixels de largura e 10 quadros por segundo, a combinação mais econômica da ferramenta. Se a animação parecer travada, suba para 15 quadros por segundo. E sempre que possível limite o vídeo a poucos segundos antes de converter.',
      },
    ],
  },

  'extract-audio': {
    howItWorks: 'Como extrair o áudio de um vídeo em MP3, WAV ou AAC',
    howItWorksContent:
      'A ferramenta separa a trilha de som do vídeo e descarta a imagem. Você escolhe entre três formatos de saída. O MP3 é gerado pelo codificador LAME em modo de taxa variável de alta qualidade, que ajusta os bits conforme a complexidade do som e costuma ficar perto de 190 kbps. O WAV guarda o áudio sem compressão, em PCM de 16 bits, exatamente como foi decodificado. O AAC é codificado a 192 kbps, um formato eficiente e muito usado em aparelhos da Apple e em streaming. O arquivo final mantém o nome do vídeo, apenas com a nova extensão.',
    whyItMatters: 'Por que extrair o áudio de um vídeo',
    whyItMattersContent:
      'Muitas vezes o que interessa em um vídeo é só o som: uma entrevista, uma palestra, uma música tocada ao vivo, a gravação de um ensaio. Manter tudo como vídeo ocupa muito mais espaço e obriga a deixar a tela ligada para ouvir. Ao extrair o áudio, você obtém um arquivo bem menor, que toca em qualquer player, pode ser ouvido com o celular no bolso e entra direto em programas de edição de som. A escolha do formato permite equilibrar compatibilidade, tamanho e fidelidade para cada situação.',
    privacyTitle: 'Extração de áudio local: suas conversas continuam suas',
    privacyContent:
      'O áudio de um vídeo frequentemente carrega informações sensíveis: falas de uma reunião, depoimentos, entrevistas com fontes, conversas familiares. Enviar esse material a um site de conversão significa entregar o conteúdo de quem está falando a uma empresa que você não conhece. No VidTweak, a separação do áudio é feita pelo FFmpeg dentro do navegador, no seu próprio aparelho. Nem o vídeo nem o áudio extraído passam por servidores, e nenhum registro do conteúdo é mantido.',
    useCases: 'Para que serve extrair o áudio de vídeos',
    useCasesContent:
      'Jornalistas e pesquisadores extraem o áudio de entrevistas gravadas em vídeo para transcrever com mais facilidade. Podcasters aproveitam a gravação em vídeo do episódio para gerar a versão em áudio. Músicos separam o som de um ensaio filmado para analisar a execução ou enviar ao produtor. Estudantes transformam palestras e aulas em arquivos para ouvir no ônibus ou no metrô. E editores de vídeo extraem a trilha em WAV para tratar ruídos em um programa de áudio antes de devolvê-la ao projeto.',
    tips: 'Dicas para escolher o formato de áudio ideal',
    tipsContent:
      'Escolha MP3 quando a prioridade for compatibilidade: ele toca em carros, caixas de som, celulares antigos e qualquer computador. Prefira WAV quando o áudio ainda for editado, mixado ou masterizado, porque ele não adiciona nenhuma perda de compressão, mas lembre que o arquivo fica muito maior, cerca de 10 MB por minuto em estéreo. Use AAC se o destino for iPhone, iTunes ou plataformas que preferem esse formato, já que ele entrega boa qualidade com arquivo compacto. Em nenhum caso o formato melhora o som original: ele apenas preserva o que já está no vídeo.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Qual a diferença entre esta ferramenta e Vídeo para MP3?',
        a: 'Aqui você escolhe o formato, entre MP3, WAV e AAC, com uma configuração de qualidade já otimizada para cada um. Na ferramenta Vídeo para MP3, o formato é fixo e você escolhe a taxa de bits exata, de 128 a 320 kbps.',
      },
      {
        q: 'Qual formato tem a melhor qualidade?',
        a: 'O WAV, porque não aplica compressão nenhuma sobre o áudio decodificado. MP3 e AAC usam compressão com perdas, mas nas configurações usadas aqui a diferença é praticamente impossível de perceber para a maioria das pessoas.',
      },
      {
        q: 'Funciona com vídeos que têm várias faixas de áudio?',
        a: 'A ferramenta extrai a faixa de áudio principal, que o FFmpeg seleciona automaticamente. Em vídeos com várias faixas, como filmes com dublagem e áudio original, normalmente é a primeira faixa ou a de mais canais que vai para o arquivo final.',
      },
      {
        q: 'O arquivo AAC abre em qualquer aparelho?',
        a: 'O AAC é amplamente suportado por iPhone, Android, navegadores e players modernos. Alguns aparelhos mais antigos ou rádios de carro podem não reconhecer o arquivo .aac puro; nesses casos, o MP3 é a escolha mais segura.',
      },
      {
        q: 'E se o vídeo não tiver som?',
        a: 'Se o vídeo não possuir nenhuma faixa de áudio, não há o que extrair e a ferramenta mostrará uma mensagem de erro. Isso é comum em gravações de tela feitas sem microfone e em alguns vídeos baixados de redes sociais.',
      },
    ],
  },

  'remove-audio': {
    howItWorks: 'Como tirar o som de um vídeo online',
    howItWorksContent:
      'A ferramenta cria uma cópia silenciosa do seu vídeo, sem nenhuma faixa de áudio. Sempre que possível, o VidTweak copia o fluxo de imagem exatamente como está, sem recodificar, e apenas deixa o som de fora. Isso torna o processo muito rápido e garante que a qualidade visual seja idêntica à do original. Quando o codec de vídeo de origem não pode ser gravado diretamente em MP4, como acontece com alguns arquivos WebM, a ferramenta recodifica a imagem em H.264 automaticamente. Em ambos os casos, o resultado é um MP4 com o prefixo “muted_” no nome.',
    whyItMatters: 'Por que remover o áudio de um vídeo',
    whyItMattersContent:
      'Nem todo som gravado deve ir junto com o vídeo. Ruído de vento, trânsito, conversas paralelas ou um comentário que escapou podem estragar uma filmagem que, em termos de imagem, ficou ótima. Músicas protegidas por direitos autorais que tocavam no ambiente também podem fazer uma plataforma bloquear ou silenciar a sua publicação. Remover o áudio resolve tudo isso de forma limpa e deixa o vídeo pronto para receber uma nova trilha sonora, uma narração ou simplesmente ser exibido em silêncio, como em telas de vitrines e recepções.',
    privacyTitle: 'Remover o áudio sem expor o que foi dito no vídeo',
    privacyContent:
      'Muitas vezes o motivo para tirar o som é justamente o que está sendo falado: nomes, endereços, valores, opiniões que não deveriam ser publicadas. Seria arriscado mandar o vídeo com esse áudio para um servidor externo só para silenciá-lo. No VidTweak, a faixa de som é descartada dentro do seu navegador, pelo FFmpeg em WebAssembly, e o arquivo original nunca é transmitido. Você baixa a versão muda diretamente no seu aparelho, sem que nenhuma parte da conversa passe pela internet.',
    useCases: 'Quando tirar o som de um vídeo é útil',
    useCasesContent:
      'Lojas e restaurantes silenciam vídeos de produtos para exibir em TVs de vitrine ou de recepção, onde o som atrapalharia o ambiente. Corretores de imóveis removem as conversas gravadas durante a visita antes de publicar o tour pelo apartamento. Criadores tiram músicas de fundo que poderiam gerar bloqueio por direitos autorais antes de postar no YouTube ou no Instagram. Designers usam vídeos sem som como fundo de sites e apresentações. E editores preparam o clipe silencioso para depois adicionar uma trilha nova com a ferramenta Adicionar Música.',
    tips: 'Dicas para silenciar vídeos com o melhor resultado',
    tipsContent:
      'Se o vídeo original já é um MP4 ou MOV gravado em celular, o processo costuma levar poucos segundos, porque a imagem é apenas copiada. Para arquivos WebM, espere um pouco mais, já que pode haver recodificação. Se a sua intenção é trocar o áudio por uma música, não é preciso remover o som antes: a ferramenta Adicionar Música já tem a opção de substituir o áudio original diretamente. Lembre também que o resultado remove todas as faixas de áudio; se o vídeo tinha mais de um idioma ou comentário, todos serão retirados.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Remover o som diminui a qualidade da imagem?',
        a: 'Na maioria dos casos, não. A imagem é copiada sem recodificação, ficando idêntica à original. Só quando o codec do vídeo não é compatível com MP4 a ferramenta recodifica em H.264, mantendo ainda assim uma boa qualidade visual.',
      },
      {
        q: 'O arquivo fica menor depois de remover o áudio?',
        a: 'Fica um pouco menor, já que a faixa de som deixa de existir. A redução costuma ser modesta, porque a imagem ocupa a maior parte do arquivo. Para diminuir bastante o tamanho, combine com a ferramenta de comprimir vídeo.',
      },
      {
        q: 'Dá para remover só uma parte do áudio?',
        a: 'Não. A ferramenta retira todo o som do vídeo, do início ao fim. Para silenciar apenas um trecho, você pode cortar o vídeo em partes, remover o áudio da parte desejada e depois juntar tudo, desde que os arquivos tenham o mesmo formato.',
      },
      {
        q: 'Posso recuperar o som depois?',
        a: 'Não a partir do arquivo silencioso, pois o áudio foi descartado. Mas o seu vídeo original continua intacto no seu aparelho, já que a ferramenta sempre gera uma cópia nova. Guarde o original caso precise do som no futuro.',
      },
      {
        q: 'Quais formatos de vídeo são aceitos?',
        a: 'Você pode enviar MP4, MOV, WebM, AVI ou MKV. Independentemente do formato de entrada, o vídeo sem som é salvo em MP4, que é aceito por redes sociais, aplicativos de mensagem e qualquer player moderno.',
      },
    ],
  },

  'add-music': {
    howItWorks: 'Como colocar música em um vídeo online',
    howItWorksContent:
      'O processo tem duas etapas: primeiro você escolhe o vídeo, em MP4, WebM, MOV, AVI ou MKV, e depois o arquivo de áudio, em MP3, WAV, OGG ou AAC. Com a opção “Substituir o áudio original” marcada, que é o padrão, o som do vídeo é trocado pela música. Desmarcando, as duas faixas são mixadas e tocam juntas. A imagem é copiada sem recodificação, então a qualidade visual não muda, e o áudio final é codificado em AAC. O vídeo resultante termina quando acaba o mais curto entre os dois, e é salvo em MP4.',
    whyItMatters: 'Por que adicionar música ou trilha sonora ao vídeo',
    whyItMattersContent:
      'A trilha sonora muda completamente a forma como um vídeo é percebido. Uma gravação silenciosa ou com barulho de fundo ganha ritmo, emoção e um ar mais profissional quando recebe uma música adequada. Em redes sociais, vídeos com som envolvente prendem mais a atenção nos primeiros segundos. Além de música, a ferramenta serve para inserir uma narração gravada separadamente, um áudio dublado ou uma versão tratada do som original, o que a torna útil tanto para quem cria conteúdo por hobby quanto para pequenos negócios.',
    privacyTitle: 'Juntar vídeo e música no navegador, sem upload',
    privacyContent:
      'Para combinar vídeo e áudio, os editores online pedem o envio dos dois arquivos, o que dobra o tempo de espera e a quantidade de conteúdo pessoal entregue a terceiros. No VidTweak, o vídeo e a música são lidos direto do seu aparelho para o navegador, onde o FFmpeg faz a combinação localmente. Nenhum dos dois arquivos é transmitido ou armazenado. Isso é ideal para vídeos de família, homenagens de aniversário ou narrações com a sua voz, que ficam apenas com você até a hora de compartilhar.',
    useCases: 'Ideias para usar a ferramenta de adicionar música',
    useCasesContent:
      'Famílias montam vídeos de homenagem para aniversários, casamentos e formaturas, colocando a música preferida do homenageado sobre as imagens. Pequenos negócios adicionam uma trilha animada a vídeos de produtos para Reels e Status. Quem grava passeios e viagens troca o barulho do vento por uma música que combine com a paisagem. Professores e palestrantes gravam a narração separada, com mais calma, e depois a aplicam sobre a gravação da tela. E, usando a mixagem, dá para manter a fala original com uma música suave de fundo.',
    tips: 'Dicas para uma trilha sonora bem encaixada',
    tipsContent:
      'Como o vídeo termina quando o arquivo mais curto acaba, escolha uma música com duração igual ou maior que a do vídeo; se a música for mais curta, o vídeo será encurtado junto. Se a música precisar começar em um ponto específico, edite o áudio antes. Ao mixar com o áudio original, saiba que a mixagem equilibra as duas faixas automaticamente, então cada uma pode soar um pouco mais baixa; prefira músicas instrumentais e tranquilas para não competir com vozes. Para publicar em redes sociais, use trilhas livres de direitos autorais ou com licença para evitar bloqueios.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Posso manter o som original e colocar música por cima?',
        a: 'Sim. Basta desmarcar a opção “Substituir o áudio original”. Assim, o som do vídeo e a música são mixados em uma única faixa. Se o vídeo não tiver áudio próprio, a ferramenta simplesmente adiciona a música.',
      },
      {
        q: 'O que acontece se a música for mais longa que o vídeo?',
        a: 'A música é interrompida no momento em que o vídeo termina, sem alterar a duração das imagens. Se for o contrário, com a música mais curta, o arquivo final termina junto com ela, então escolha uma faixa que cubra todo o vídeo.',
      },
      {
        q: 'Quais formatos de áudio posso usar?',
        a: 'A ferramenta aceita MP3, WAV, OGG e AAC, que cobrem a grande maioria das músicas e gravações de voz. Se você tiver a música apenas em um vídeo, use antes a ferramenta Extrair Áudio para obter um arquivo MP3.',
      },
      {
        q: 'A qualidade do vídeo muda ao adicionar música?',
        a: 'Não. A imagem é copiada exatamente como está, sem recodificação. Apenas o áudio é processado e codificado em AAC. Por isso o processo é rápido e o vídeo final tem a mesma nitidez do original.',
      },
      {
        q: 'Posso usar qualquer música no meu vídeo?',
        a: 'Tecnicamente, sim, mas plataformas como YouTube, Instagram e TikTok identificam músicas protegidas e podem silenciar ou bloquear o vídeo. Para publicações públicas, prefira bibliotecas de músicas livres ou faixas que você tenha permissão para usar.',
      },
    ],
  },

  filters: {
    howItWorks: 'Como aplicar filtros e efeitos em vídeos online',
    howItWorksContent:
      'A ferramenta reúne doze filtros prontos: Preto e Branco, Sépia, Desfoque, Nitidez, Mais claro, Mais escuro, Alto Contraste, Baixo Contraste, Vintage, Negativo, Espelhar e Vinheta. Você escolhe um deles e o FFmpeg aplica o efeito em cada quadro do vídeo, usando filtros de mistura de canais de cor, ajuste de brilho e contraste, curvas e desfoque. A imagem é recodificada e salva em MP4, enquanto o áudio é copiado exatamente como estava, sem nenhuma alteração. O arquivo final recebe o prefixo “filtered_” para não ser confundido com o original.',
    whyItMatters: 'Por que usar filtros para editar a aparência do vídeo',
    whyItMattersContent:
      'Um filtro bem escolhido muda o clima de um vídeo em segundos. O preto e branco dá um ar documental e atemporal, o sépia e o vintage lembram filmes antigos e memórias de família, e a vinheta escurece as bordas para concentrar o olhar no centro. Ajustes de brilho e contraste também têm uso prático: salvam gravações feitas em ambientes escuros ou com luz chapada. Tudo isso sem precisar aprender um editor profissional, o que é ótimo para quem quer apenas dar um toque diferente antes de postar.',
    privacyTitle: 'Filtros de vídeo aplicados localmente, com total privacidade',
    privacyContent:
      'Aplicativos de filtros costumam pedir acesso à sua galeria inteira, criar conta ou enviar o vídeo para processamento na nuvem. O VidTweak funciona de outro jeito: o filtro é aplicado pelo FFmpeg rodando dentro da aba do navegador, usando apenas o arquivo que você escolheu. Nada é enviado, nenhum acesso extra é solicitado e não há marca d’água no resultado. Você pode experimentar vários efeitos no mesmo vídeo, quantas vezes quiser, sem deixar rastros em servidores de terceiros.',
    useCases: 'Exemplos de uso dos filtros de vídeo',
    useCasesContent:
      'Casais aplicam sépia ou vintage em trechos do casamento para criar um clima nostálgico na retrospectiva. Quem grava festas à noite usa o filtro Mais claro e o Alto Contraste para recuperar imagens escuras. Criadores de conteúdo usam o preto e branco para destacar um momento dramático em um Reels. O Desfoque transforma um vídeo comum em fundo discreto para apresentações e telas de espera. O Espelhar corrige a inversão da câmera frontal, e o Negativo e a Vinheta rendem efeitos artísticos para videoclipes e projetos escolares.',
    tips: 'Dicas para tirar o melhor dos filtros',
    tipsContent:
      'A ferramenta aplica um filtro por vez, mas você pode combinar efeitos processando o resultado novamente: por exemplo, aplicar Mais claro e, depois, Vinheta. Como cada passagem recodifica o vídeo, limite-se a dois ou três filtros para não acumular perda de qualidade. Se o objetivo é corrigir um vídeo escuro, teste primeiro o filtro Mais claro e só depois o contraste. Para efeitos em apenas uma parte do vídeo, corte o trecho, aplique o filtro e junte as partes. Vídeos curtos processam bem mais rápido, então faça testes com um trecho pequeno antes de aplicar no vídeo inteiro.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Quais filtros estão disponíveis?',
        a: 'São doze: Preto e Branco, Sépia, Desfoque, Nitidez, Mais claro, Mais escuro, Alto Contraste, Baixo Contraste, Vintage, Negativo, Espelhar e Vinheta. Eles cobrem desde correções simples de luz até efeitos estilizados para dar personalidade ao vídeo.',
      },
      {
        q: 'Posso aplicar mais de um filtro ao mesmo tempo?',
        a: 'Não de uma só vez. Para combinar efeitos, baixe o vídeo com o primeiro filtro, carregue esse arquivo novamente e aplique o segundo. Cada etapa recodifica o vídeo, então evite encadear muitos filtros para preservar a qualidade.',
      },
      {
        q: 'O filtro altera o som do vídeo?',
        a: 'Não. Os filtros atuam apenas na imagem, e o áudio é copiado sem nenhuma modificação para o arquivo final. A duração do vídeo também permanece exatamente a mesma.',
      },
      {
        q: 'O filtro de nitidez melhora vídeos borrados?',
        a: 'Ele realça contornos e pode deixar vídeos levemente suaves com aparência mais definida. Porém, não recupera detalhes que a câmera não captou: vídeos muito tremidos ou desfocados continuam com o problema, e o excesso de nitidez pode destacar granulação.',
      },
      {
        q: 'O vídeo final terá marca d’água?',
        a: 'Não. O VidTweak é gratuito e não adiciona marca d’água, logotipo ou qualquer elemento ao seu vídeo. O arquivo baixado contém apenas o seu conteúdo com o filtro escolhido, pronto para publicar ou guardar.',
      },
    ],
  },

  'video-to-mp3': {
    howItWorks: 'Como converter vídeo para MP3 online',
    howItWorksContent:
      'O conversor de vídeo para MP3 retira a trilha de áudio do arquivo e a codifica com o LAME, o codificador de MP3 mais respeitado. Você escolhe a taxa de bits constante entre quatro opções: 128, 192, 256 ou 320 kbps, com 192 kbps selecionado por padrão. A imagem é descartada por completo, então o arquivo final contém apenas o som. O MP3 gerado mantém o nome do vídeo original, só trocando a extensão, o que facilita encontrar o arquivo depois. Vídeos em MP4, MOV, WebM, AVI e MKV podem ser convertidos.',
    whyItMatters: 'Por que transformar vídeo em MP3',
    whyItMattersContent:
      'O MP3 é o formato de áudio mais compatível que existe. Ele toca no som do carro, em caixas Bluetooth, em pendrives, em players antigos e em qualquer celular ou computador. Converter um vídeo para MP3 reduz drasticamente o tamanho do arquivo, porque a imagem costuma ser a maior parte dele, e permite ouvir o conteúdo com a tela desligada, economizando bateria. Para quem consome muito conteúdo falado, como aulas, sermões e palestras, ter a versão em MP3 transforma o tempo no trânsito ou na academia em tempo de aprendizado.',
    privacyTitle: 'Conversão para MP3 feita no seu navegador',
    privacyContent:
      'Conversores de vídeo para MP3 na internet costumam vir cheios de pop-ups, redirecionamentos e exigência de upload do arquivo para um servidor. No VidTweak, a conversão é feita pelo FFmpeg dentro do seu navegador, sem enviar o vídeo para lugar nenhum. Isso significa que gravações pessoais, como mensagens de voz em vídeo, ensaios da banda ou o áudio de uma reunião, permanecem apenas no seu aparelho. O MP3 é gerado localmente e baixado direto para você, sem cadastro e sem cópias armazenadas.',
    useCases: 'Quando converter vídeo para MP3',
    useCasesContent:
      'Estudantes convertem gravações de aulas e cursos para ouvir no ônibus a caminho da faculdade. Igrejas transformam o vídeo do culto em MP3 para distribuir a pregação em grupos de mensagens. Músicos convertem o vídeo de uma apresentação ao vivo para ouvir a própria execução. Quem tem vídeos antigos de família com a voz de parentes guarda o áudio separado como recordação. E profissionais que gravam reuniões em vídeo convertem para MP3 para enviar a quem prefere apenas ouvir, com um arquivo muito menor.',
    tips: 'Dicas para escolher a qualidade do MP3',
    tipsContent:
      'Para voz, como aulas, podcasts e palestras, 128 kbps é suficiente e gera cerca de 1 MB por minuto. Para música, 192 kbps já oferece ótima qualidade para a maioria das pessoas, com aproximadamente 1,4 MB por minuto. As opções de 256 e 320 kbps fazem sentido para quem tem bons fones ou caixas e quer a máxima fidelidade, chegando a uns 2,4 MB por minuto no caso de 320 kbps. Lembre que nenhuma taxa recupera qualidade que o vídeo não tinha: se o áudio original foi gravado com baixa qualidade, escolher 320 kbps só deixa o arquivo maior.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Qual taxa de bits devo escolher?',
        a: 'Para conteúdo falado, 128 kbps é suficiente. Para música, 192 kbps é o melhor custo-benefício e vem selecionado por padrão. Use 256 ou 320 kbps apenas se o áudio original for de alta qualidade e você for ouvir em um bom equipamento.',
      },
      {
        q: 'Escolher 320 kbps deixa o som melhor que o original?',
        a: 'Não. A conversão nunca acrescenta qualidade ao áudio que já está no vídeo. Se a trilha original tem 128 kbps, por exemplo, converter a 320 kbps só aumenta o tamanho do arquivo. A taxa maior apenas evita perdas adicionais na conversão.',
      },
      {
        q: 'Posso baixar o MP3 de vídeos do YouTube aqui?',
        a: 'Não. O VidTweak converte apenas arquivos de vídeo que já estão no seu aparelho; ele não baixa conteúdo de sites. Respeite também os direitos autorais: converta somente vídeos que você gravou ou que tem permissão para usar.',
      },
      {
        q: 'Qual a diferença para a ferramenta Extrair Áudio?',
        a: 'Esta ferramenta gera sempre MP3 e deixa você escolher a taxa de bits exata. A ferramenta Extrair Áudio permite escolher o formato, entre MP3, WAV e AAC, com uma qualidade já configurada para cada um. Para o som sem nenhuma compressão, use a opção WAV de lá.',
      },
      {
        q: 'Quanto tempo leva a conversão?',
        a: 'Como só o áudio é codificado, a conversão costuma ser rápida, levando de alguns segundos a poucos minutos em vídeos longos. Na primeira vez, o navegador também baixa o motor de vídeo, o que acrescenta alguns segundos ao processo.',
      },
    ],
  },
};

export default editorial;
