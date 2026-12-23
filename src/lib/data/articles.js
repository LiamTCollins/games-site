// Long-form articles connected to the daily games. Each article is plain text
// split into sections; every paragraph is a separate string.
import { moreArticles } from './articles-more.js'

export const articles = {
  ...moreArticles,
  'how-capital-cities-were-chosen': {
    title: 'How Capital Cities Were Chosen',
    description: 'Why is the capital of Australia Canberra and not Sydney? A look at how countries pick their capitals, from political compromises to brand-new cities built from scratch.',
    game: { name: 'Capitdle', route: '/capitdle', color: '#10b981' },
    published: '2026-12-13',
    intro: 'Some of the hardest Capitdle puzzles are the ones where the obvious answer is wrong. Ask most people for the capital of Australia and they will say Sydney. Ask about Brazil and you will hear Rio de Janeiro. Nigeria? Lagos. All three are wrong, and the reasons why tell you a lot about how capitals come to be.',
    sections: [
      {
        h: 'The biggest city is not always the capital',
        p: [
          'In many countries the capital is simply the oldest important city: the place where a royal court settled, a trade route crossed a river, or an empire ran its affairs. London, Paris, and Cairo grew into capitals over centuries, and nobody sat down to choose them.',
          'But a surprising number of capitals were picked on purpose, often recently, and often to solve a political problem. When a country is new, or divided, or worried that one region has too much power, the choice of capital becomes a way to send a message. That is why so many capitals are smaller, quieter places than the cities everyone has heard of.'
        ]
      },
      {
        h: 'The compromise capitals',
        p: [
          'Australia is the classic example. When the colonies federated in 1901, Sydney and Melbourne were rivals, and neither would accept the other as capital. The solution was written straight into the Constitution. Section 125 says the seat of government must be in New South Wales, but at least 100 miles from Sydney. Until a new city was ready, Parliament would meet in Melbourne.',
          'The site that became Canberra was chosen, and an international design competition followed. The plan by Walter Burley Griffin and Marion Mahony Griffin was announced as the winner in May 1912. Building a capital from empty grazing land took time, and Parliament did not move from Melbourne to Canberra until 1927.',
          'The United States went through something similar. After independence, Congress moved between several cities. In 1790, Alexander Hamilton wanted the federal government to take over the states\' war debts, and many Southern lawmakers were against it. Over dinner, Hamilton, Thomas Jefferson, and James Madison reached a deal: Southern votes for the debt plan in exchange for a capital on the Potomac River, closer to the South. The Residence Act of 1790 made it official. Philadelphia served as the temporary capital for ten years, and Congress first met in Washington in November 1800.',
          'Canada\'s capital has a related story. The Province of Canada had rotated its seat of government between several cities, including Toronto, Kingston, Montreal, and Quebec City. In 1857 Queen Victoria was asked to settle the matter, and she chose Ottawa, which sat on the border between the English-speaking and French-speaking parts of the province.'
        ]
      },
      {
        h: 'Capitals built to move a country inland',
        p: [
          'Brazil\'s capital was on the coast for most of its history, first in Salvador and then in Rio de Janeiro. For a long time there had been talk of moving it inland to open up the vast interior. President Juscelino Kubitschek finally made it happen. Brasília was built at remarkable speed and inaugurated on 21 April 1960.',
          'The city was planned as a single design. Lúcio Costa drew the urban plan, shaped roughly like an airplane or a bird with its wings spread, and Oscar Niemeyer designed its main public buildings. UNESCO added Brasília to its World Heritage List in 1987, which is unusual for a city that was less than 30 years old at the time.',
          'Kazakhstan made a similar move in 1997, shifting its capital from Almaty, in the far southeast near the mountains, to the city then called Akmola on the northern steppe. The city was renamed Astana in 1998. Myanmar\'s government began moving from Yangon to Naypyidaw, a new city in the middle of the country, in November 2005.'
        ]
      },
      {
        h: 'Capitals chosen to stay neutral',
        p: [
          'Nigeria is a large country with several major ethnic and religious groups, and Lagos sits in the southwest, in the Yoruba heartland. In 1976 the government decided to build a new capital near the center of the country, on land that was not seen as belonging to any one group. That city is Abuja, and it officially replaced Lagos as the capital on 12 December 1991. Lagos is still Nigeria\'s largest city and its business hub.',
          'Sometimes the reason is more personal. Côte d\'Ivoire (Ivory Coast) made Yamoussoukro its capital in 1983. It was the home village of President Félix Houphouët-Boigny, who led the country from independence. Abidjan, the much bigger port city, kept many government functions and is still called the economic capital.',
          'Burundi is a more recent case. In December 2018 the government announced plans to make Gitega, in the center of the country, the political capital, while Bujumbura would remain the economic capital.'
        ]
      },
      {
        h: 'Countries with more than one capital',
        p: [
          'Some countries never picked a single winner. South Africa splits its capital three ways: Pretoria is the executive capital, where the president and government departments are based; Cape Town is the legislative capital, where Parliament sits; and Bloemfontein is the judicial capital.',
          'Bolivia has two. Sucre is the constitutional capital, while La Paz is the seat of government. At about 3,600 meters above sea level, La Paz is the highest seat of government in the world. The Netherlands has a similar split: the Constitution names Amsterdam as the capital, but the government and parliament work in The Hague.',
          'Other examples include Sri Lanka, where Sri Jayawardenepura Kotte is the legislative capital and Colombo handles executive and judicial business, and Benin, where Porto-Novo is the official capital but most government offices are in Cotonou. Eswatini divides its capital roles between Mbabane and Lobamba.',
          'Then there is Nauru, a small island nation with no official capital at all. Its parliament and most government offices are in the Yaren District, which is why Yaren is usually listed as the capital in quizzes like this one.'
        ]
      },
      {
        h: 'Capitals still on the move',
        p: [
          'Choosing a capital is not just history. Indonesia passed a law in 2022 to move its capital from crowded, sinking Jakarta to a new city called Nusantara on the island of Borneo. The move has been slow, and in May 2026 Indonesia\'s Constitutional Court confirmed that Jakarta remains the capital until the president issues a decree to transfer it. For now, the answer in Capitdle is still Jakarta.',
          'Egypt has also been building a large new administrative capital east of Cairo. Projects like these are worth watching, because a capital can change faster than an atlas does.'
        ]
      },
      {
        h: 'What this means when you play',
        p: [
          'When a Capitdle puzzle shows you a country, the first city that comes to mind is often its biggest city or its best-known port. Before you guess, ask a few quick questions. Is this a federation where big rival cities might have forced a compromise? Did the country gain independence in the 20th century and build something new? Is it a large, diverse country that might have picked a central, neutral site?',
          'If the answer to any of those is yes, the capital is probably not the famous city. Canberra, Ottawa, Brasília, Abuja, Astana, and Naypyidaw all follow that pattern. Knowing the story behind a capital also makes it far easier to remember the next time it comes up.'
        ]
      }
    ]
  }
}

export const articleList = Object.entries(articles).map(([slug, a]) => ({ slug, ...a }))
