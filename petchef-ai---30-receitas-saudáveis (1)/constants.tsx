
import { Recipe, Testimonial } from './types';

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'Biscoitos de Abóbora e Aveia',
    description: 'Um snack crocante rico em fibras para ajudar na digestão.',
    ingredients: ['1 xícara de purê de abóbora', '2 ovos', '2 ½ xícaras de farinha de aveia'],
    instructions: ['Misture tudo', 'Corte em formatos divertidos', 'Asse por 20 min a 180°C'],
    benefit: 'Melhora a digestão e o brilho do pelo.',
    category: 'Snack'
  },
  {
    id: '2',
    name: 'Gelatina de Caldo de Ossos',
    description: 'Refrescante e cheio de colágeno para as articulações.',
    ingredients: ['Caldo de ossos caseiro', 'Gelatina incolor sem sabor'],
    instructions: ['Dissolva a gelatina no caldo morno', 'Coloque em formas de gelo', 'Leve à geladeira'],
    benefit: 'Fortalece articulações e hidrata.',
    category: 'Snack'
  },
  {
    id: '3',
    name: 'Muffins de Frango e Cenoura',
    description: 'Proteína e vitaminas em uma mordida macia.',
    ingredients: ['Frango desfiado', 'Cenoura ralada', 'Ovos', 'Farinha de arroz'],
    instructions: ['Misture os ingredientes', 'Coloque em mini formas de muffin', 'Asse por 15 min'],
    benefit: 'Excelente fonte de vitamina A e proteína.',
    category: 'Refeição'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Mariana Silva',
    petName: 'Bento (Golden Retriever)',
    content: 'O Bento amou as receitas! Ele tinha muita alergia com petiscos industriais e agora está super bem.',
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: 2,
    name: 'Ricardo Oliveira',
    petName: 'Luna (Shih Tzu)',
    content: 'Receitas fáceis e rápidas. Finalmente sei exatamente o que minha cachorra está comendo.',
    avatar: 'https://picsum.photos/id/91/100/100'
  }
];
