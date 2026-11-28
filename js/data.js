/* ==========================================================================
   Cofe Break — Dados do Cardápio (com ficha técnica), Galeria e Depoimentos
   ========================================================================== */

window.COFE_BREAK_DATA = {
  categories: [
    { id: "quentes", label: "Cafés quentes" },
    { id: "gelados", label: "Cafés gelados" },
    { id: "doces", label: "Doces e bolos" },
    { id: "salgados", label: "Salgados" }
  ],

  menu: {
    quentes: [
      {
        name: "Espresso da Casa",
        price: "R$ 9,00",
        tag: "Torra média",
        desc: "Extração encorpada de grãos 100% arábica com notas de chocolate amargo e castanha.",
        img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=720&q=80",
        alt: "Xícara de café espresso artesanal com crema dourada",
        details: {
          portion: "50 ml",
          ingredients: "Grãos 100% Arábica (Sul de Minas, torra média artesanal) e água filtrada.",
          allergens: "Não contém glúten. Não contém lactose. Vegano.",
          prep: "Moído na hora e extraído sob pressão de 9 bar por 28 segundos para crema aveludada."
        }
      },
      {
        name: "Cappuccino Cremoso",
        price: "R$ 15,00",
        tag: "Mais pedido",
        desc: "Espresso duplo, leite vaporizado aveludado e um toque sutil de cacau brasileiro.",
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=720&q=80",
        alt: "Cappuccino artesanal com latte art em folha servido em xícara de cerâmica",
        details: {
          portion: "220 ml",
          ingredients: "Espresso duplo 100% arábica, leite integral vaporizado e cacau 100% polvilhado.",
          allergens: "Contém leite (opção com leite de aveia ou amêndoas disponível sob pedido). Não contém glúten.",
          prep: "Leite vaporizado a 65 °C para doçura natural sem açúcar adicionado, finalizado com latte art."
        }
      },
      {
        name: "Coado na Hora (V60)",
        price: "R$ 14,00",
        tag: "Grão especial",
        desc: "Passado na mesa em método V60, destacando doçura natural e acidez cítrica equilibrada.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=80",
        alt: "Café coado artesanal servido em xícara sobre mesa de madeira",
        details: {
          portion: "250 ml",
          ingredients: "Microlote especial 100% Arábica (Caparaó - ES, torra média clara) e água mineral a 92 °C.",
          allergens: "Não contém glúten. Não contém lactose. Vegano.",
          prep: "Filtragem manual em cone V60 com pré-infusão de 40 segundos para máxima clareza aromática."
        }
      }
    ],
    gelados: [
      {
        name: "Cold Brew 18h",
        price: "R$ 16,00",
        tag: "Refrescante",
        desc: "Infusão lenta a frio por 18 horas, resultando em uma bebida suave, doce e marcante.",
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=720&q=80",
        alt: "Copo alto de café cold brew com gelo e gotas de condensação",
        details: {
          portion: "300 ml",
          ingredients: "Café especial em moagem grossa, água filtrada e cubos de gelo cristalino.",
          allergens: "Não contém glúten. Não contém lactose. Vegano e sem açúcar.",
          prep: "Extração a frio durante 18 horas, reduzindo em até 60% a acidez natural do café."
        }
      },
      {
        name: "Iced Caramel Latte",
        price: "R$ 18,00",
        tag: "Clássico",
        desc: "Espresso fresco sobre gelo, leite cremoso e calda artesanal de caramelo salgado.",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=720&q=80",
        alt: "Café gelado com leite e calda de caramelo em copo de vidro",
        details: {
          portion: "300 ml",
          ingredients: "Espresso da casa, leite gelado, gelo e calda artesanal de caramelo com flor de sal.",
          allergens: "Contém leite (pode ser feito com leite vegetal). Não contém glúten.",
          prep: "Montado em camadas no copo gelado para equilibrar o amargor do café com o doce do caramelo."
        }
      },
      {
        name: "Espresso Tônica Cítrica",
        price: "R$ 17,00",
        tag: "Autoral",
        desc: "Dose de espresso especial sobre água tônica gelada e fatia de laranja Bahia.",
        img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=720&q=80",
        alt: "Drink gelado de espresso tônica com fatia de laranja",
        details: {
          portion: "300 ml",
          ingredients: "Espresso 100% arábica, água tônica artesanal, gelo e fatia fresca de laranja Bahia.",
          allergens: "Não contém glúten. Não contém lactose. Vegano.",
          prep: "Servido bem gelado com o espresso despejado lentamente para criar efeito degradê."
        }
      }
    ],
    doces: [
      {
        name: "Bolo de Cenoura com Brigadeiro",
        price: "R$ 15,00",
        tag: "Fornada do dia",
        desc: "Massa fofinha feita na casa com cobertura generosa de brigadeiro meio amargo.",
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=720&q=80",
        alt: "Fatia de bolo artesanal com cobertura cremosa de chocolate",
        details: {
          portion: "Fatia de 140 g",
          ingredients: "Cenoura fresca, farinha de trigo, ovos caipiras, açúcar, óleo vegetal, leite condensado e chocolate 50% cacau.",
          allergens: "Contém glúten, ovos e leite.",
          prep: "Assado diariamente pela manhã e finalizado com brigadeiro cremoso de panela."
        }
      },
      {
        name: "Cheesecake de Frutas Vermelhas",
        price: "R$ 19,00",
        tag: "Artesanal",
        desc: "Base crocante de biscoito amanteigado, creme leve e geleia caseira de frutas vermelhas.",
        img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=720&q=80",
        alt: "Fatia de cheesecake com calda de frutas vermelhas no prato",
        details: {
          portion: "Fatia de 130 g",
          ingredients: "Cream cheese, creme de leite fresco, ovos, baunilha natural, biscoito amanteigado, morango, amora e framboesa.",
          allergens: "Contém glúten, leite e ovos.",
          prep: "Assado em banho-maria lento e refrigerado por 12 horas para textura ultracremosa."
        }
      },
      {
        name: "Croissant de Amêndoas",
        price: "R$ 16,00",
        tag: "Fermentação natural",
        desc: "Folhado leve e amanteigado, recheado com creme de amêndoas e lâminas tostadas.",
        img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=720&q=80",
        alt: "Croissant artesanal dourado e folhado recém-saído do forno",
        details: {
          portion: "Unidade de 110 g",
          ingredients: "Farinha francesa, manteiga extra sem sal, fermento natural, ovos, creme frangipane e amêndoas laminadas.",
          allergens: "Contém glúten, leite, ovos e oleaginosas (amêndoas).",
          prep: "Massa folhada com 48 horas de fermentação lenta, assada até ficar crocante por fora e macia por dentro."
        }
      }
    ],
    salgados: [
      {
        name: "Quiche de Alho-Poró e Queijo Minas",
        price: "R$ 21,00",
        tag: "Feito na casa",
        desc: "Massa podre dourada que derrete na boca com recheio cremoso de alho-poró refogado e queijo Minas.",
        img: "assets/images/quiche-alho-poro.jpg",
        alt: "Fatia de quiche artesanal de alho-poró e queijo Minas com massa dourada e recheio cremoso",
        details: {
          portion: "Fatia generosa de 160 g",
          ingredients: "Farinha de trigo, manteiga sem sal, alho-poró fresco refogado na manteiga, queijo Minas padrão, creme de leite fresco, ovos e noz-moscada.",
          allergens: "Contém glúten, leite e ovos. Vegetariano.",
          prep: "Massa pré-assada para manter a crocância e servida aquecida na hora no forno."
        }
      },
      {
        name: "Pão de Queijo da Canastra (4 un.)",
        price: "R$ 14,00",
        tag: "Quentinho",
        desc: "Casquinha crocante e interior macio, feito com queijo meia-cura legítimo da Serra da Canastra.",
        img: "https://images.unsplash.com/photo-1598142982901-df6cec10ae35?auto=format&fit=crop&w=720&q=80",
        alt: "Porção de pães de queijo dourados e assados na hora",
        details: {
          portion: "4 unidades (aprox. 160 g)",
          ingredients: "Polvilho azedo, polvilho doce, queijo artesanal da Serra da Canastra meia-cura, leite integral, ovos caipiras e sal.",
          allergens: "Não contém glúten. Contém leite e ovos.",
          prep: "Fornadas contínuas ao longo do dia para sair sempre quente e elástico."
        }
      },
      {
        name: "Tostex no Pão de Fermentação Natural",
        price: "R$ 23,00",
        tag: "Sourdough",
        desc: "Fatias tostadas na manteiga de ervas com queijo gruyère derretido e tomate confit.",
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=720&q=80",
        alt: "Sanduíche tostado de pão artesanal cortado ao meio com queijo derretido",
        details: {
          portion: "1 sanduíche (aprox. 210 g)",
          ingredients: "Pão sourdough artesanal, queijo gruyère, tomate confit com tomilho e manteiga de ervas da casa.",
          allergens: "Contém glúten e leite. Vegetariano.",
          prep: "Prensado lentamente na chapa até o pão dourar e o queijo derreter por completo."
        }
      }
    ]
  },

  gallery: [
    {
      img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80",
      alt: "Barista finalizando latte art no balcão da cafeteria",
      caption: "Latte art preparada na hora pelos nossos baristas"
    },
    {
      img: "assets/images/quiche-alho-poro.jpg",
      alt: "Fatia de quiche de alho-poró e queijo Minas recém-assada",
      caption: "Quiche de alho-poró e queijo Minas — fornada da manhã"
    },
    {
      img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
      alt: "Salão interno acolhedor com mesas de madeira e luz natural",
      caption: "Nosso salão principal com iluminação natural"
    },
    {
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      alt: "Pães artesanais de fermentação natural na bancada",
      caption: "Padaria artesanal de fermentação lenta"
    },
    {
      img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80",
      alt: "Xícaras de café especial sobre mesa rústica",
      caption: "Seleção de grãos especiais com torra semanal"
    },
    {
      img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
      alt: "Ambiente interno da cafeteria com decoração quente e plantas",
      caption: "Um refúgio tranquilo para trabalhar ou conversar"
    }
  ],

  testimonials: [
    {
      initials: "MC",
      name: "Mariana Costa",
      role: "Cliente frequente",
      quote: "O melhor cappuccino da região! A quiche de alho-poró chegou quentinha e o ambiente tem uma calma rara no meio do dia."
    },
    {
      initials: "RA",
      name: "Rafael Almeida",
      role: "Designer",
      quote: "Venho trabalhar aqui duas vezes por semana. Wi-Fi estável, tomadas perto das mesas e o coado V60 é sempre impecável."
    },
    {
      initials: "LP",
      name: "Luciana Pereira",
      role: "Vizinha do bairro",
      quote: "Atendimento super acolhedor e padaria fresquinha de verdade. O cartão fidelidade do Clube Cofe Break já me rendeu vários cafés!"
    }
  ]
};