
import { LevelType, LevelData, ResourceLevel } from './types';

export const LEVELS: Record<LevelType, LevelData> = {
  [LevelType.FORMIGA]: {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    image: 'https://i.ibb.co/GfkLqyGP/ant.png',
    accentColor: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    secondaryColor: 'bg-emerald-600',
    anagrams: [
      // Gastronomia
      { category: 'Gastronomia', solution: 'TOMATA', hint: 'Vermella i es posa al pa.' },
      { category: 'Gastronomia', solution: 'XOCOLATA', hint: 'Dolça, marró i feta de cacau.' },
      { category: 'Gastronomia', solution: 'ESCUDELLA', hint: 'Plat calent de brou amb carn d’olla i galets.' },
      // Monuments
      { category: 'Monuments', solution: 'SAGRADA FAMÍLIA', hint: 'El temple més famós de Gaudí.' },
      { category: 'Monuments', solution: 'PARC GÜELL', hint: 'Un parc ple de mosaics i dracs.' },
      { category: 'Monuments', solution: 'CASTELL', hint: 'Edifici fortificat amb torres.' },
      // Tradicions
      { category: 'Tradicions', solution: 'CORREFOCS', hint: 'Gent que corre amb espurnes i diables.' },
      { category: 'Tradicions', solution: 'CASTANYADA', hint: 'Festa on mengem panellets i castanyes.' },
      { category: 'Tradicions', solution: 'CAVALCADA', hint: 'Desfilada dels Reis d’Orient.' },
      // Capitals
      { category: 'Capitals', solution: 'BARCELONA', hint: 'La ciutat comtal.' },
      { category: 'Capitals', solution: 'GIRONA', hint: 'Ciutat amb houses sobre l’Onyar.' },
      { category: 'Capitals', solution: 'LLEIDA', hint: 'La capital de Ponent.' },
      // Típiques
      { category: 'Típiques', solution: 'CALÇOT', hint: 'Ceba llarga que es menja amb salsa.' },
      { category: 'Típiques', solution: 'FESTA MAJOR', hint: 'La celebració més gran del poble.' },
      { category: 'Típiques', solution: 'SARDANA', hint: 'Dansa que es balla en rotllana.' }
    ]
  },
  [LevelType.LLOP]: {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🇪🇺',
    theme: 'Europa',
    image: 'https://i.ibb.co/JjHpM5ym/wolf.png',
    accentColor: 'text-indigo-700',
    bgColor: 'bg-indigo-50',
    secondaryColor: 'bg-indigo-700',
    anagrams: [
      // Ciutats
      { category: 'Ciutats', solution: 'BORDÈU', hint: 'Ciutat francesa famosa pel vi.' },
      { category: 'Ciutats', solution: 'LONDRES', hint: 'La ciutat del Tàmesi.' },
      { category: 'Ciutats', solution: 'PARÍS', hint: 'La ciutat de la llum.' },
      { category: 'Ciutats', solution: 'ROMA', hint: 'La ciutat eterna.' },
      { category: 'Ciutats', solution: 'VIENA', hint: 'Capital de la música clàssica.' },
      // Monuments
      { category: 'Monuments', solution: 'TORRE EIFFEL', hint: 'Gran monument de ferro a París.' },
      { category: 'Monuments', solution: 'COLOSSEU', hint: 'Amfiteatre romà gegant.' },
      { category: 'Monuments', solution: 'BIG BEN', hint: 'El rellotge més famós del món.' },
      { category: 'Monuments', solution: 'ACRÒPOLIS', hint: 'Temple antic dalt d’un turó a Atenes.' },
      { category: 'Monuments', solution: 'SAGRADA FAMÍLIA', hint: 'L’obra mestra inacabada de Gaudí.' },
      // Climes
      { category: 'Climes', solution: 'TUNDRA', hint: 'Paisatge sense arbres d’indrets freds.' },
      { category: 'Climes', solution: 'MEDITERRANI', hint: 'Clima suau i assolellat.' },
      { category: 'Climes', solution: 'ESTEPA', hint: 'Gran plana seca amb poca vegetació.' },
      { category: 'Climes', solution: 'ALPÍ', hint: 'Clima de les muntanyes més altes.' },
      { category: 'Climes', solution: 'OCEÀNIC', hint: 'Clima plujós i humit prop de l’Atlàntic.' },
      // Gastronomia
      { category: 'Gastronomia', solution: 'PAELLA', hint: 'Plat d’arròs groc molt famós.' },
      { category: 'Gastronomia', solution: 'MOUSSE', hint: 'Postres espumoses i flonges.' },
      { category: 'Gastronomia', solution: 'TAPES', hint: 'Petits tastets de menjar.' },
      { category: 'Gastronomia', solution: 'PASTÍS', hint: 'Dolç que mengem per l’aniversari.' },
      { category: 'Gastronomia', solution: 'BRATWURST', hint: 'Salsitxa alemanya típica.' },
      // Capitals
      { category: 'Capitals', solution: 'MADRID', hint: 'Situada al centre de la península.' },
      { category: 'Capitals', solution: 'BERLÍN', hint: 'Ciutat que va estar dividida per un mur.' },
      { category: 'Capitals', solution: 'LISBOA', hint: 'Capital atlàntica amb tramvies grocs.' },
      { category: 'Capitals', solution: 'AMSTERDAM', hint: 'Ciutat plena de canals i bicicletes.' },
      { category: 'Capitals', solution: 'OSLO', hint: 'Capital de Noruega.' }
    ]
  },
  [LevelType.DRAC]: {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🌎',
    theme: 'El Món',
    image: 'https://i.ibb.co/Z6SmVzRq/dragon.png',
    accentColor: 'text-rose-600',
    bgColor: 'bg-rose-50',
    secondaryColor: 'bg-rose-600',
    anagrams: [
      // Gastronomia
      { category: 'Gastronomia', solution: 'SUSHI', hint: 'Arròs i peix cru del Japó.' },
      { category: 'Gastronomia', solution: 'PAELLA', hint: 'El nostre plat d’arròs més internacional.' },
      { category: 'Gastronomia', solution: 'XOCOLATA', hint: 'El menjar dels déus asteques.' },
      { category: 'Gastronomia', solution: 'PASTA CARBONARA', hint: 'Feta amb ou, formatge i cansalada.' },
      { category: 'Gastronomia', solution: 'CROISSANT', hint: 'Pasta en forma de lluna creixent.' },
      { category: 'Gastronomia', solution: 'TACO', hint: 'Truita de blat de moro farcida, de Mèxic.' },
      { category: 'Gastronomia', solution: 'CURRY', hint: 'Mescla d’espècies molt aromàtica de l’Índia.' },
      { category: 'Gastronomia', solution: 'DIM SUM', hint: 'Petits farcells cuinats al vapor o fregits.' },
      // Monuments
      { category: 'Monuments', solution: 'TAJ MAHAL', hint: 'Palau de marbre blanc a l’Índia.' },
      { category: 'Monuments', solution: 'PIRÀMIDE DE GIZA', hint: 'Gran construcció funerària d’Egipte.' },
      { category: 'Monuments', solution: 'ESTÀTUA DE LA LLIBERTAT', hint: 'Símbol de Nova York al port.' },
      { category: 'Monuments', solution: 'TORRE EIFFEL', hint: 'L’emblema de ferro europeu.' },
      { category: 'Monuments', solution: 'COLOSSEU', hint: 'L’arena dels gladiadors.' },
      { category: 'Monuments', solution: 'BIG BEN', hint: 'El gran rellotge de Londres.' },
      { category: 'Monuments', solution: 'MACHU PICCHU', hint: 'Ciutat perduda dels inques als Andes.' },
      { category: 'Monuments', solution: 'PETRA', hint: 'Ciutat excavada a la roca a Jordània.' },
      // Capitals
      { category: 'Capitals', solution: 'TÒQUIO', hint: 'La ciutat més gran del món.' },
      { category: 'Capitals', solution: 'WASHINGTON D.C.', hint: 'On es troba la Casa Blanca.' },
      { category: 'Capitals', solution: 'PARÍS', hint: 'Referent mundial de la moda i l’art.' },
      { category: 'Capitals', solution: 'LONDRES', hint: 'Capital de l’antic imperi britànic.' },
      { category: 'Capitals', solution: 'BERLÍN', hint: 'Cor de la política europea.' },
      { category: 'Capitals', solution: 'CAIRO', hint: 'Porta d’accés al Nil i les piràmides.' },
      { category: 'Capitals', solution: 'CIUTAT DE MÈXIC', hint: 'Construïda sobre l’antiga Tenochtitlán.' },
      { category: 'Capitals', solution: 'CANBERRA', hint: 'La capital d’Austràlia.' },
      // Invents i Tecnologia Mundial
      { category: 'Invents i Tecnologia Mundial', solution: 'TELESCOPI', hint: 'Instrument per observar les estrelles i planetes.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'INTERNET', hint: 'La gran xarxa global de comunicació.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'AUTOMÒBIL', hint: 'Vehicle de quatre rodes amb motor.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'AVIONS', hint: 'Màquines pesades que volen pels núvols.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'ORDINADOR', hint: 'Aparell electrònic per treballar i jugar.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'SATÈL·LIT', hint: 'Aparell enviat a l’espai per enviar senyals.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'ROBÒTICA', hint: 'Disseny i construcció de màquines intel·ligents.' },
      { category: 'Invents i Tecnologia Mundial', solution: 'ENERGIA', hint: 'La força necessària per fer funcionar el món.' },
      // Esdeveniments Històrics i Culturals
      { category: 'Esdeveniments Històrics i Culturals', solution: 'REVOLUCIÓ', hint: 'Un canvi total i radical en la societat.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'GUERRA', hint: 'Un gran conflicte entre exèrcits.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'INDEPENDÈNCIA', hint: 'Quan un poble decideix autogestionar-se.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'CONFERÈNCIA', hint: 'Gran reunió per parlar de temes globals.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'MUR', hint: 'Construcció que separa barris o països.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'DESCUBRIMENT', hint: 'Trobar alguna cosa per primer cop.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'OLIMPÍADES', hint: 'La festa mundial de l’esport cada 4 anys.' },
      { category: 'Esdeveniments Històrics i Culturals', solution: 'INDUSTRIAL', hint: 'Època de grans canvis amb les màquines de vapor.' }
    ]
  }
};

export const SUDOKU_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    links: [
      {
        title: 'Sudoku Gastronomia Catalana',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=f5b7c9df&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1lGYVoLCeGbrc6kpzB6RddK8z9j9eTlA4/view'
      },
      {
        title: 'Sudoku Monuments Catalans',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=0b1964ce&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1lDfm5Ck7ZFv8ht70XaW8liiK1CkEj67X/view'
      },
      {
        title: 'Sudoku Tradicions Catalanes',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=d760dc24&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1lo8ElNsAMzUGOdA6cFp71nQZkwX0c3YT/view'
      },
      {
        title: 'Sudoku Capitals Catalanes',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=d737fb85&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/12qIuKBT5SbmreOIE0nnDi-BYGlKJJ0fX/view'
      },
      {
        title: 'Sudoku Paraules Típiques Catalanes',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=2ae42eb9&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1NW06D2vjAtRDmhmE2XFr1-aZHwvtNwK9/view'
      }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🇪🇺',
    theme: 'Europa',
    links: [
      {
        title: 'Sudoku Gastronomia Europea',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=c60f049b&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1yeGSVJFqKSieAdstMiici9ePRfeIdrp1/view?usp=share_link'
      },
      {
        title: 'Sudoku Monuments Europeus',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=0f77f950&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1dcCJ1B5tvGWKk1P9FfraVCjQNOEBgBDb/view?usp=share_link'
      },
      {
        title: 'Sudoku Tradicions Europees',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=c44d5a30&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1thFFYbbFvjfeHK7oodY01jg3l2T5GWQ_/view?usp=share_link'
      },
      {
        title: 'Sudoku Capitals Europees',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=1d09849c&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1YRwcLbO8nB9NPe9x7LZ0mrecggHjwjb9/view?usp=share_link'
      },
      {
        title: 'Sudoku Salutacions Europees',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=f1dc0182&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/15wSmurimdkEppzpU6EyvIM6yj7PUB0OR/view?usp=share_link'
      }
    ]
  },
  {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🌎',
    theme: 'El Món',
    links: [
      {
        title: 'Sudoku Gastronomia Mundial',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=fa7304f5&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1p9f6nmg-XAX8IIsw8HqwA3Bt5nfvfa_E/view?usp=share_link'
      },
      {
        title: 'Sudoku Monuments Mundials',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=45b0bddc&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1DeA_i4_8OERXkn0URtsQnxEpfnLNNv4-/view?usp=share_link'
      },
      {
        title: 'Sudoku Tradicions Mundials',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=9c0ee2ef&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1aN8szy37J_mYL7tZ-T5RE3EpXIPbKpzK/view?usp=share_link'
      },
      {
        title: 'Sudoku Capitals Mundials',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=c4f70eb3&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1QAi3JsptocOMy1slqPn84073cpxlTK5C/view?usp=share_link'
      },
      {
        title: 'Sudoku Salutacions Mundials',
        digital: 'https://puzzleme.amuselabs.com/pmm/sudoku?id=eeb2f44f&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29',
        imprimible: 'https://drive.google.com/file/d/1Ys-JKhWh3jFCHDaBFwsyGJadZNaPlLOm/view?usp=sharing'
      }
    ]
  }
];

export const SOPA_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    links: [
      {
        title: 'Elements i símbols culturals',
        url: 'https://es.educaplay.com/recursos-educativos/27551616-word_search_elements_culturals_i_simbols_de_catalunya.html'
      },
      {
        title: 'Espais urbans',
        url: 'https://www.educaplay.com/learning-resources/27551494-word_search_poblacio_i_formes_de_vida.html'
      },
      {
        title: 'Rius de Catalunya',
        url: 'https://es.educaplay.com/recursos-educativos/27551850-rius_de_catalunya_sopa_de_lletres.html'
      },
      {
        title: 'Activitats econòmiques',
        url: 'https://es.educaplay.com/recursos-educativos/27551942-word_search_activitats_economiques.html'
      },
      {
        title: 'Elements del paisatge natural',
        url: 'https://www.educaplay.com/learning-resources/27550001-cerca_de_paraules_espais_naturals.html'
      }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🇪🇺',
    theme: 'Europa',
    links: [
      {
        title: 'Ciutats europees',
        url: 'https://es.educaplay.com/recursos-educativos/27569346-ciutats_europees.html'
      },
      {
        title: 'Monuments emblemàtics d’Europa',
        url: 'https://es.educaplay.com/recursos-educativos/27568478-monuments_emblematics_d_europa.html'
      },
      {
        title: 'Climes i paisatges europeus',
        url: 'https://es.educaplay.com/recursos-educativos/27570672-clima_i_paisatges_europeus.html'
      },
      {
        title: 'Grans illes d’Europa',
        url: 'https://es.educaplay.com/recursos-educativos/27578883-grans_illes_d_europa.html'
      },
      {
        title: 'Transports a Europa',
        url: 'https://www.educaplay.com/learning-resources/27579352-diferenst_tipus_de_transports.html'
      }
    ]
  },
  {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🌎',
    theme: 'El Món',
    links: [
      {
        title: 'Sopa de lletres de països del món',
        url: 'https://es.educaplay.com/recursos-educativos/27668740-paisos_del_mon.html'
      },
      {
        title: 'Sopa de lletres de fenòmens naturals',
        url: 'https://es.educaplay.com/recursos-educativos/27685829-fenomens_naturals.html'
      },
      {
        title: 'Sopa de lletres de diferents tipus de paisatges',
        url: 'https://es.educaplay.com/recursos-educativos/27685195-paisatges_del_mon.html'
      },
      {
        title: 'Sopa de lletres d’animals del món',
        url: 'https://es.educaplay.com/recursos-educativos/27688253-animals_del_mon.html'
      },
      {
        title: 'Sopa de lletres de ciutats del món',
        url: 'https://es.educaplay.com/recursos-educativos/27689092-ciutats_del_mon.html'
      }
    ]
  }
];

export const DIFERENCIES_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    links: [
      { title: 'Buscar diferències GASTRONOMIA', imprimible: 'https://drive.google.com/file/d/119dldiOvRt7k30qACDk04unOmgol5Ze1/view?usp=share_link' },
      { title: 'Buscar diferències MONUMENTS CATALANS', imprimible: 'https://drive.google.com/file/d/1hUog0R55_3siWc0F0MMv7qSHUL2al6uC/view?usp=share_link' },
      { title: 'Buscar diferències LLEGENDES CATALANES', imprimible: 'https://drive.google.com/file/d/12829XLSs7Rwm4he8jTHS86_RU1G36oYw/view?usp=share_link' },
      { title: 'Buscar diferències FAUNA CATALANA', imprimible: 'https://drive.google.com/file/d/19MriRpAlH3z6WnPM7q6xP9apk-rohgX_/view?usp=share_link' },
      { title: 'Buscar diferències FESTES TRADICIONALS', imprimible: 'https://drive.google.com/file/d/1wuT_d4ef_v72Y4JaAeHcYBZc8A5E4SNs/view?usp=share_link' }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🇪🇺',
    theme: 'Europa',
    links: [
      { title: 'Buscar diferències GASTRONOMIA', imprimible: 'https://drive.google.com/file/d/1Q5TiInxxRVLMxuNfzbfXeidsuBW4Hd9-/view?usp=share_link' },
      { title: 'Buscar diferències MONUMENTS EUROPEUS', imprimible: 'https://drive.google.com/file/d/1QpWRXgoYC-zhVkYbHxHOgK2AuT0fltG3/view?usp=share_link' },
      { title: 'Buscar diferències LLEGENDES EUROPEES', imprimible: 'https://drive.google.com/file/d/1dr0Ls5I1gWqEo37BkA1uYDU8VA726na_/view?usp=share_link' },
      { title: 'Buscar diferències FAUNA EUROPEA', imprimible: 'https://drive.google.com/file/d/17huM8JQQVrxFt8A-YJRcUIEeQJOSmzs4/view?usp=share_link' },
      { title: 'Buscar diferències FESTES EUROPEES', imprimible: 'https://drive.google.com/file/d/1BhR6wYc3_zMlXfuTgJUaPKy-lmr81YmC/view?usp=share_link' }
    ]
  },
  {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🌎',
    theme: 'El Món',
    links: [
      { title: 'Buscar diferències GASTRONOMIA', imprimible: 'https://drive.google.com/file/d/1TLttZBCscrd8gSOQ0s0Yk_HRJzHq39E_/view?usp=share_link' },
      { title: 'Buscar diferències MONUMENTS MUNDIALS', imprimible: 'https://drive.google.com/file/d/1mMPNrMhxgt-NIJ8cjkLsNYakIIfKMU3U/view?usp=share_link' },
      { title: 'Buscar diferències LLEGENDES MUNDIALS', imprimible: 'https://drive.google.com/file/d/1sP_ozkwNtsy2Z7NypdzKZYb9LG-Pf1LF/view?usp=share_link' },
      { title: 'Buscar diferències FAUNA MUNDIAL', imprimible: 'https://drive.google.com/file/d/1LgddH_bVAyUvT-bMgBAqdkGkEPOfFXDF/view?usp=share_link' },
      { title: 'Buscar diferències FESTES MUNDIALS', imprimible: 'https://drive.google.com/file/d/1ubGdO6mKt851rOaf2qKiFhekoPugh8mD/view?usp=share_link' }
    ]
  }
];

export const LABERINTS_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    links: [
      { title: 'Laberints de les Terres de l’Ebre', url: 'https://es.ohmydots.com/play/elw7ctm6/terres-de-l-ebre' },
      { title: 'Laberints d’un paisatge emblemàtic', url: 'https://es.ohmydots.com/play/qg50dx19/paisatge-emblematic' },
      { title: 'Laberints de la Garrotxa', url: 'https://es.ohmydots.com/play/qoe7y01a/la-garrotxa' },
      { title: 'Laberints del monument català', url: 'https://es.ohmydots.com/play/eu6l7oig/descobreix-el-monument-ocult' },
      { title: 'Laberints d’una festa catalana', url: 'https://es.ohmydots.com/play/smso2rw3/descobreix-la-festa-que-s-hi-amaga' }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🇪🇺',
    theme: 'Europa',
    links: [
      { title: 'Laberints descobreix la font', url: 'https://es.ohmydots.com/play/whswscx8' },
      { title: 'Laberint Europa 2' },
      { title: 'Laberint Europa 3' },
      { title: 'Laberint Europa 4' },
      { title: 'Laberint Europa 5' }
    ]
  },
  {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🌎',
    theme: 'El Món',
    links: [
      { title: 'Laberints per descobrir la construcció', url: 'https://es.ohmydots.com/play/pwg6d9n9/descobreix-la-construccio' },
      { title: 'Laberint Món 2' },
      { title: 'Laberint Món 3' },
      { title: 'Laberint Món 4' },
      { title: 'Laberint Món 5' }
    ]
  }
];

export const MOTS_ENCREUATS_RESOURCES: ResourceLevel[] = [
  {
    id: LevelType.FORMIGA,
    name: 'FORMIGA EXPLORADORA',
    symbol: '🌱',
    theme: 'Catalunya',
    links: [
      { title: 'Mots Encreuats Gastronomia Catalana', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=8802387d&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/14epvsDcDo7y4z0JaOOoZIOxuHlekzKPd/view?usp=sharing' },
      { title: 'Mots Encreuats Monuments Catalans', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=888b39af&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1FAlQ0tIqSCFgbdwIaUqFGyjb0PbH-S8E/view?usp=sharing' },
      { title: 'Mots Encreuats Tradicions Catalanes', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=56da41ae&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1t9AVuLrD20Yk1Xctw4s91JP4Ap2UqSQg/view?usp=sharing' },
      { title: 'Mots Encreuats Capitals Catalanes', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=5b503a35&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1YODq7paua9fxCAsVFtUzHbHgJWyKZexW/view?usp=sharing' },
      { title: 'Mots Encreuats Salutacions Catalanes', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=0e057249&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1cNCVheVIzZChz5vR-MVRn3ToRuu_gMBV/view?usp=sharing' }
    ]
  },
  {
    id: LevelType.LLOP,
    name: 'LLOP CONQUERIDOR',
    symbol: '🇪🇺',
    theme: 'Europa',
    links: [
      { title: 'Mots Encreuats Gastronomia Europea', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=7996d587&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1SxRFO4-ZP93EA97R9dt_2RE4GXsZFUBW/view?usp=share_link' },
      { title: 'Mots Encreuats Monuments Europeus', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=f5b9019e&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/10mpGnz0nvzdtjAPIZUCH0eGaokcuSxRT/view?usp=sharing' },
      { title: 'Mots Encreuats Tradicions Europees', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=f3637236&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1qzPKWjJvyQgypb7lhYc_GIhLg2pjeWOh/view?usp=sharing' },
      { title: 'Mots Encreuats Capitals Europees', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=60ac5695&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1hshYH9ewS9xJHczIeqspOOUH7vqucoqA/view?usp=sharing' },
      { title: 'Mots Encreuats Idiomes Europeus', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=5e5dd396&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/14CpCvvxvMAHIP9-TwriQibrhcwT2K94C/view?usp=sharing' }
    ]
  },
  {
    id: LevelType.DRAC,
    name: 'DRAC EMPERADOR',
    symbol: '🌎',
    theme: 'El Món',
    links: [
      { title: 'Mots Encreuats Gastronomia Mundial', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=4ed4cdeb&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1Xj6nhFA1kFWx-Sb9I3quQraNpYO5p4wy/view?usp=sharing' },
      { title: 'Mots Encreuats Monuments Mundials', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=3593a32b&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1snKlL2yguV_oKelYOxeSsJdzKqlTRjwV/view?usp=sharing' },
      { title: 'Mots Encreuats Transports Mundials', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=de063daf&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1tczaXjWTtRBomA0UUIbjvwPkA2FkPRZa/view?usp=sharing' },
      { title: 'Mots Encreuats Capitals Mundials', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=1b20965c&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1XqI1k46N-ctrerdoP8a9A364_DSpxRXy/view?usp=sharing' },
      { title: 'Mots Encreuats Idiomes Mundials', digital: 'https://puzzleme.amuselabs.com/pmm/crossword?id=785595cd&set=d177a8694d15591d9ea6226abb84adaad4de059916fb3c5b78b26b47fb49fd29', imprimible: 'https://drive.google.com/file/d/1uEJv4CrUI9Zt4vJlJsz6OogaB3h_9PnW/view?usp=share_link' }
    ]
  }
];
