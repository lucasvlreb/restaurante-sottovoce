export const restaurant = {
  name: 'Sottovoce',
  tagline: 'A Itália, em voz baixa.',
  address: 'Rua das Oliveiras, 118 · Jardins, São Paulo — SP',
  hours: ['Terça a quinta · 19h–23h', 'Sexta e sábado · 19h–00h', 'Domingo · 12h–16h'],
  phone: '(11) 3333-1818',
  instagram: '@sottovoce.cucina',
}

export const photos = {
  hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=88',
  pasta: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=85',
  table: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=85',
  room: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
  chef: 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=1400&q=85',
  wine: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85',
  plate: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1000&q=85',
}

export const menu = {
  'Antipasti': [
    { name: 'Focaccia della casa', description: 'Focaccia de fermentação longa, azeite extravirgem da casa e alecrim fresco.', price: 'R$ 28' },
    { name: 'Burrata e pomodori', description: 'Burrata cremosa, tomates assados lentamente, manjericão e azeite extravirgem.', price: 'R$ 48' },
    { name: 'Carpaccio di manzo', description: 'Filé bovino laminado à mão, rúcula, grana padano e limão siciliano.', price: 'R$ 56' },
    { name: 'Polenta al tartufo', description: 'Polenta de milho crioulo, fonduta de parmesão curado e trufa negra fresca.', price: 'R$ 52', image: photos.plate },
  ],
  'Primi piatti': [
    { name: 'Tagliatelle al ragù', description: 'Massa fresca aberta todos os dias, ragù de longa cocção e parmesão de 24 meses.', price: 'R$ 84', image: photos.pasta },
    { name: 'Risotto ai funghi', description: 'Arroz carnaroli mexido lentamente, cogumelos da estação, vinho branco e tomilho.', price: 'R$ 92' },
    { name: 'Ravioli di ricotta', description: 'Ravioli feito à mão, ricota artesanal, manteiga noisette, sálvia e raspas de limão.', price: 'R$ 78' },
    { name: 'Orecchiette alle cime di rapa', description: 'Massa de sêmola, folhas verdes da estação, alho dourado e peperoncino.', price: 'R$ 82' },
  ],
  'Secondi piatti': [
    { name: 'Branzino al forno', description: 'Robalo assado com ervas frescas, batatas ao murro e molho delicado de alcaparras.', price: 'R$ 118' },
    { name: 'Ossobuco alla milanese', description: 'Vitela braseada por horas, gremolata de limão e risotto cremoso de açafrão.', price: 'R$ 132', image: photos.table },
    { name: 'Pollo arrosto', description: 'Frango caipira assado lentamente, limão, alho confitado e legumes da estação.', price: 'R$ 96' },
    { name: 'Melanzane alla parmigiana', description: 'Berinjela assada em camadas, molho de tomate da casa, manjericão e parmesão.', price: 'R$ 78' },
  ],
  'Dolci': [
    { name: 'Tiramisù della casa', description: 'Mascarpone batido na casa, café de origem, biscoito delicado e cacau amargo.', price: 'R$ 36' },
    { name: 'Panna cotta', description: 'Creme de baunilha do cerrado, textura leve e frutas vermelhas frescas.', price: 'R$ 32' },
    { name: 'Torta al cioccolato', description: 'Chocolate 70%, azeite extravirgem frutado e um toque de flor de sal.', price: 'R$ 38' },
    { name: 'Cannoli siciliani', description: 'Casquinha crocante recheada na hora com ricota doce e pistache.', price: 'R$ 34' },
  ],
  'Vini & bevande': [
    { name: 'Vinho da casa', description: 'Taça de uma seleção rotativa de pequenos produtores italianos, escolhida pela equipe.', price: 'R$ 42' },
    { name: 'Negroni classico', description: 'Gin, vermute rosso e bitter italiano, servido com casca de laranja.', price: 'R$ 44' },
    { name: 'Acqua frizzante', description: 'Água mineral com ou sem gás, servida em garrafa de 750 ml.', price: 'R$ 18' },
    { name: 'Espresso', description: 'Café de torra média, encorpado e extraído na hora.', price: 'R$ 12' },
  ],
}
