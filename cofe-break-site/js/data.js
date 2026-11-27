/* ==========================================================================
   Cofe Break — Dados do Cardápio, Galeria e Depoimentos
   Nota: Itens fictícios marcados com [SUBSTITUIR] para fácil personalização.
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
        alt: "Xícara de café espresso artesanal com crema dourada"
      },
      {
        name: "Cappuccino Cremoso",
        price: "R$ 15,00",
        tag: "Mais pedido",
        desc: "Espresso duplo, leite vaporizado aveludado e um toque sutil de cacau brasileiro.",
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=720&q=80",
        alt: "Cappuccino artesanal com latte art em folha servido em xícara de cerâmica"
      },
      {
        name: "Coado na Hora (V60)",
        price: "R$ 14,00",
        tag: "Grão especial",
        desc: "Passado na mesa em método V60, destacando doçura natural e acidez cítrica equilibrada.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=80",
        alt: "Café coado artesanal servido em xícara sobre mesa de madeira"
      }
    ],
    gelados: [
      {
        name: "Cold Brew 18h",
        price: "R$ 16,00",
        tag: "Refrescante",
        desc: "Infusão lenta a frio por 18 horas, resultando em uma bebida suave, doce e marcante.",
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=720&q=80",
        alt: "Copo alto de café cold brew com gelo e gotas de condensação"
      },
      {
        name: "Iced Caramel Latte",
        price: "R$ 18,00",
        tag: "Clássico",
        desc: "Espresso fresco sobre gelo, leite cremoso e calda artesanal de caramelo salgado.",
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=720&q=80",
        alt: "Café gelado com leite e calda de caramelo em copo de vidro"
      },
      {
        name: "Espresso Tônica Cítrica",
        price: "R$ 17,00",
        tag: "Autoral",
        desc: "Dose de espresso especial sobre água tônica gelada e fatia de laranja Bahia.",
        img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=720&q=80",
        alt: "Drink gelado de espresso tônica com fatia de laranja"
      }
    ],
    doces: [
      {
        name: "Bolo de Cenoura com Brigadeiro",
        price: "R$ 15,00",
        tag: "Fornada do dia",
        desc: "Massa fofinha feita na casa com cobertura generosa de brigadeiro meio amargo.",
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=720&q=80",
        alt: "Fatia de bolo artesanal com cobertura cremosa de chocolate"
      },
      {
        name: "Cheesecake de Frutas Vermelhas",
        price: "R$ 19,00",
        tag: "Artesanal",
        desc: "Base crocante de biscoito amanteigado, creme leve e geleia caseira de frutas vermelhas.",
        img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=720&q=80",
        alt: "Fatia de cheesecake com calda de frutas vermelhas no prato"
      },
      {
        name: "Croissant de Amêndoas",
        price: "R$ 16,00",
        tag: "Fermentação natural",
        desc: "Folhado leve e amanteigado, recheado com creme de amêndoas e lâminas tostadas.",
        img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=720&q=80",
        alt: "Croissant artesanal dourado e folhado recém-saído do forno"
      }
    ],
    salgados: [
      {
        name: "Quiche de Alho-Poró e Queijo Minas",
        price: "R$ 21,00",
        tag: "Feito na casa",
        desc: "Massa podre dourada que derrete na boca com recheio cremoso de alho-poró refogado e queijo Minas.",
        img: "assets/images/quiche-alho-poro.jpg",
        alt: "Fatia de quiche artesanal de alho-poró e queijo Minas com massa dourada e recheio cremoso"
      },
      {
        name: "Pão de Queijo da Canastra (4 un.)",
        price: "R$ 14,00",
        tag: "Quentinho",
        desc: "Casquinha crocante e interior macio, feito com queijo meia-cura legítimo da Serra da Canastra.",
        img: "https://images.unsplash.com/photo-1598142982901-df6cec10ae35?auto=format&fit=crop&w=720&q=80",
        alt: "Porção de pães de queijo dourados e assados na hora"
      },
      {
        name: "Tostex no Pão de Fermentação Natural",
        price: "R$ 23,00",
        tag: "Sourdough",
        desc: "Fatias tostadas na manteiga de ervas com queijo gruyère derretido e tomate confit.",
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=720&q=80",
        alt: "Sanduíche tostado de pão artesanal cortado ao meio com queijo derretido"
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
      role: "Cliente frequente [SUBSTITUIR]",
      quote: "O melhor cappuccino da região! A quiche de alho-poró chegou quentinha e o ambiente tem uma calma rara no meio do dia."
    },
    {
      initials: "RA",
      name: "Rafael Almeida",
      role: "Designer [SUBSTITUIR]",
      quote: "Venho trabalhar aqui duas vezes por semana. Wi-Fi estável, tomadas perto das mesas e o coado V60 é sempre impecável."
    },
    {
      initials: "LP",
      name: "Luciana Pereira",
      role: "Vizinha do bairro [SUBSTITUIR]",
      quote: "Atendimento super acolhedor e padaria fresquinha de verdade. O cartão fidelidade do Clube Cofe Break já me rendeu vários cafés!"
    }
  ]
};
