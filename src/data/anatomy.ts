export interface Organ {
  id: string;
  name: string;
  location: string;
  function: string;
  characteristics: string[];
  imageUrl: string;
  diseases: { name: string; description: string }[];
  systemId: string;
}

export interface System {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  functions: string[];
  curiosities: string[];
  organs: Organ[];
}

export const systems: System[] = [
  {
    id: 'esqueletico',
    name: 'Sistema Esquelético',
    description: 'O sistema esquelético é constituído por ossos e cartilagens, além dos ligamentos e tendões. Ele é responsável por sustentar e dar forma ao corpo, além de proteger os órgãos internos.',
    imageUrl: 'https://images.unsplash.com/photo-1530213786676-412bd67151a6?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Sustentação do organismo',
      'Proteção de órgãos internos',
      'Base mecânica para o movimento',
      'Armazenamento de sais minerais',
      'Produção de células sanguíneas'
    ],
    curiosities: [
      'Um adulto possui 206 ossos, enquanto um recém-nascido tem cerca de 300.',
      'O fêmur é o osso mais longo e forte do corpo humano.',
      'O menor osso do corpo humano é o estribo, localizado no ouvido médio.'
    ],
    organs: [
      {
        id: 'cranio',
        name: 'Crânio',
        location: 'Cabeça',
        function: 'Proteger o encéfalo e abrigar os órgãos dos sentidos.',
        characteristics: ['Formado por 22 ossos', 'Apresenta articulações imóveis (suturas)'],
        imageUrl: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Craniossinostose', description: 'Fechamento prematuro das suturas cranianas.' }
        ],
        systemId: 'esqueletico'
      },
      {
        id: 'femur',
        name: 'Fêmur',
        location: 'Coxa',
        function: 'Suportar o peso do corpo e permitir a locomoção.',
        characteristics: ['Osso longo', 'Articula-se com o osso do quadril e com a tíbia'],
        imageUrl: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Osteoporose', description: 'Diminuição da massa óssea, tornando os ossos frágeis.' }
        ],
        systemId: 'esqueletico'
      }
    ]
  },
  {
    id: 'circulatorio',
    name: 'Sistema Circulatório',
    description: 'O sistema circulatório é responsável pelo transporte de sangue, oxigênio, nutrientes e hormônios para as células do corpo, além de remover os resíduos metabólicos.',
    imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Transporte de oxigênio e nutrientes',
      'Remoção de gás carbônico e excretas',
      'Defesa do organismo',
      'Regulação da temperatura corporal'
    ],
    curiosities: [
      'O coração bate cerca de 100.000 vezes por dia.',
      'Se todos os vasos sanguíneos de um adulto fossem alinhados, dariam duas voltas e meia na Terra.'
    ],
    organs: [
      {
        id: 'coracao',
        name: 'Coração',
        location: 'Caixa torácica, entre os pulmões',
        function: 'Bombear o sangue para todo o corpo.',
        characteristics: ['Órgão muscular oco', 'Possui 4 cavidades (2 átrios e 2 ventrículos)'],
        imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Infarto do Miocárdio', description: 'Morte de parte do músculo cardíaco devido à falta de irrigação sanguínea.' },
          { name: 'Arritmia', description: 'Alteração no ritmo dos batimentos cardíacos.' }
        ],
        systemId: 'circulatorio'
      }
    ]
  },
  {
    id: 'respiratorio',
    name: 'Sistema Respiratório',
    description: 'O sistema respiratório é responsável por garantir a captação do oxigênio presente no ar e a eliminação do gás carbônico do nosso corpo.',
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Trocas gasosas (hematose)',
      'Filtração, aquecimento e umidificação do ar',
      'Produção de sons (fonação)',
      'Olfato'
    ],
    curiosities: [
      'O pulmão direito é ligeiramente maior que o esquerdo.',
      'Uma pessoa em repouso respira cerca de 12 a 20 vezes por minuto.'
    ],
    organs: [
      {
        id: 'pulmao',
        name: 'Pulmão',
        location: 'Caixa torácica',
        function: 'Realizar as trocas gasosas entre o ar e o sangue.',
        characteristics: ['Órgãos esponjosos', 'Envolvidos pela pleura'],
        imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Asma', description: 'Inflamação crônica das vias aéreas.' },
          { name: 'Pneumonia', description: 'Infecção que inflama os sacos de ar em um ou ambos os pulmões.' }
        ],
        systemId: 'respiratorio'
      }
    ]
  },
  {
    id: 'nervoso',
    name: 'Sistema Nervoso',
    description: 'O sistema nervoso é a rede de comunicações do organismo. Ele é formado por um conjunto de órgãos do corpo humano que possuem a função de captar as mensagens, estímulos do ambiente, interpretá-los e arquivá-los.',
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Controle das funções corporais',
      'Percepção sensorial',
      'Processamento de informações',
      'Memória e aprendizado'
    ],
    curiosities: [
      'O cérebro humano contém cerca de 86 bilhões de neurônios.',
      'Os impulsos nervosos podem viajar a velocidades de até 120 metros por segundo.'
    ],
    organs: [
      {
        id: 'cerebro',
        name: 'Cérebro',
        location: 'Caixa craniana',
        function: 'Centro de controle do corpo, responsável pelo pensamento, memória, emoções e movimentos voluntários.',
        characteristics: ['Maior parte do encéfalo', 'Dividido em dois hemisférios'],
        imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Alzheimer', description: 'Doença neurodegenerativa que causa perda de memória e declínio cognitivo.' }
        ],
        systemId: 'nervoso'
      }
    ]
  },
  {
    id: 'digestorio',
    name: 'Sistema Digestório',
    description: 'O sistema digestório é responsável pela quebra dos alimentos em moléculas menores para que possam ser absorvidas e utilizadas pelas células.',
    imageUrl: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Ingestão de alimentos',
      'Digestão mecânica e química',
      'Absorção de nutrientes',
      'Eliminação de resíduos'
    ],
    curiosities: [
      'O intestino delgado de um adulto mede cerca de 6 a 7 metros.',
      'O estômago produz um ácido tão forte que poderia dissolver metal.'
    ],
    organs: [
      {
        id: 'estomago',
        name: 'Estômago',
        location: 'Abdômen, abaixo do diafragma',
        function: 'Armazenar e misturar os alimentos com o suco gástrico para a digestão química.',
        characteristics: ['Formato de bolsa', 'Revestimento interno mucoso'],
        imageUrl: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Gastrite', description: 'Inflamação da mucosa do estômago.' },
          { name: 'Úlcera', description: 'Ferida na parede do estômago.' }
        ],
        systemId: 'digestorio'
      }
    ]
  },
  {
    id: 'muscular',
    name: 'Sistema Muscular',
    description: 'O sistema muscular é composto por músculos que, junto com os ossos e articulações, permitem a movimentação do corpo, além de garantir a postura e a produção de calor.',
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Movimentação do corpo',
      'Manutenção da postura',
      'Produção de calor',
      'Movimentação de substâncias no corpo (ex: sangue, alimentos)'
    ],
    curiosities: [
      'O corpo humano tem mais de 600 músculos.',
      'O músculo mais forte do corpo humano é o masseter, responsável pela mastigação.',
      'Para dar um passo, usamos cerca de 200 músculos.'
    ],
    organs: [
      {
        id: 'biceps',
        name: 'Bíceps Braquial',
        location: 'Braço (parte anterior)',
        function: 'Flexão do cotovelo e supinação do antebraço.',
        characteristics: ['Músculo estriado esquelético', 'Possui duas cabeças de origem'],
        imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Tendinite', description: 'Inflamação do tendão que liga o músculo ao osso.' }
        ],
        systemId: 'muscular'
      }
    ]
  },
  {
    id: 'endocrino',
    name: 'Sistema Endócrino',
    description: 'O sistema endócrino é formado por glândulas que produzem e secretam hormônios, substâncias químicas que regulam diversas funções do organismo, como crescimento, metabolismo e reprodução.',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Regulação do metabolismo',
      'Controle do crescimento e desenvolvimento',
      'Regulação das funções reprodutivas',
      'Manutenção da homeostase'
    ],
    curiosities: [
      'A glândula pineal, localizada no cérebro, é responsável por produzir a melatonina, o hormônio do sono.',
      'A tireoide tem o formato de uma borboleta.'
    ],
    organs: [
      {
        id: 'tireoide',
        name: 'Tireoide',
        location: 'Pescoço, abaixo do Pomo de Adão',
        function: 'Produzir hormônios (T3 e T4) que regulam o metabolismo do corpo.',
        characteristics: ['Glândula endócrina', 'Formato de borboleta'],
        imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Hipotireoidismo', description: 'Produção insuficiente de hormônios tireoidianos.' },
          { name: 'Hipertireoidismo', description: 'Produção excessiva de hormônios tireoidianos.' }
        ],
        systemId: 'endocrino'
      }
    ]
  },
  {
    id: 'urinario',
    name: 'Sistema Urinário',
    description: 'O sistema urinário é responsável pela produção, armazenamento e eliminação da urina, filtrando o sangue e removendo substâncias tóxicas do organismo.',
    imageUrl: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Filtração do sangue',
      'Eliminação de excretas tóxicas',
      'Regulação do volume e da pressão sanguínea',
      'Controle do pH do sangue'
    ],
    curiosities: [
      'Os rins filtram cerca de 180 litros de sangue por dia.',
      'A bexiga pode armazenar até 500ml de urina confortavelmente.'
    ],
    organs: [
      {
        id: 'rim',
        name: 'Rim',
        location: 'Parte posterior do abdômen',
        function: 'Filtrar o sangue para remover resíduos e excesso de água, formando a urina.',
        characteristics: ['Formato de feijão', 'Possui milhões de néfrons (unidades filtradoras)'],
        imageUrl: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Cálculo Renal', description: 'Formação de pedras nos rins devido ao acúmulo de minerais.' },
          { name: 'Insuficiência Renal', description: 'Perda da capacidade dos rins de filtrar o sangue.' }
        ],
        systemId: 'urinario'
      }
    ]
  },
  {
    id: 'tegumentar',
    name: 'Sistema Tegumentar',
    description: 'O sistema tegumentar é formado pela pele e seus anexos (pelos, unhas e glândulas). É o maior órgão do corpo humano e atua como a primeira linha de defesa contra o ambiente externo.',
    imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
    functions: [
      'Proteção contra agentes externos',
      'Regulação da temperatura corporal',
      'Percepção sensorial (tato, dor, temperatura)',
      'Síntese de vitamina D'
    ],
    curiosities: [
      'A pele compõe cerca de 15% do peso corporal total.',
      'A pele se renova completamente a cada 28 dias aproximadamente.'
    ],
    organs: [
      {
        id: 'pele',
        name: 'Pele',
        location: 'Revestimento externo de todo o corpo',
        function: 'Proteger o corpo, regular a temperatura e atuar como órgão sensorial.',
        characteristics: ['Maior órgão do corpo', 'Composta por epiderme, derme e hipoderme'],
        imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
        diseases: [
          { name: 'Câncer de Pele', description: 'Crescimento anormal das células da pele, frequentemente causado por exposição excessiva ao sol.' },
          { name: 'Acne', description: 'Inflamação das glândulas sebáceas e folículos pilosos.' }
        ],
        systemId: 'tegumentar'
      }
    ]
  }
];

export const allOrgans = systems.flatMap(s => s.organs);
