// More long-form articles. Same shape as articles.js, plus an optional `table`
// on a section: { head: [...], rows: [[...]] }. Figures in the two strategy
// articles were computed from the games' own data and rules in December 2026.
export const moreArticles = {
  'perfect-elemently-strategy': {
    title: 'We Solved Elemently: Any Element in Four Guesses',
    description: 'We had a computer play Elemently against all 118 elements to find the best strategy. Start with 62 and you never need more than four guesses.',
    game: { name: 'Elemently', route: '/elemently', color: '#285b7a' },
    published: '2026-12-22',
    intro: 'Elemently gives you an element and asks for its atomic number. If you know the periodic table by heart, that takes one guess. But what if you know nothing at all? We wrote a small program that plays the game against every one of the 118 elements and looks for the plan that needs the fewest guesses. It turns out that five guesses is more than enough. With the right plan you never need the fifth.',
    sections: [
      {
        h: 'The short version',
        p: [
          'Open with 62. That is samarium, and it is slightly past the middle of the 1 to 118 range. After that, use the temperature hint to pick your next number from the table below. Played perfectly from there, every element falls in four guesses or fewer, and the average is 3.5.',
          'Out of 118 elements, this plan gets one in a single guess, 8 in two, 37 in three, and the other 72 in four. No element takes five.'
        ]
      },
      {
        h: 'What the hints are really telling you',
        p: [
          'After a wrong guess, Elemently says higher or lower and gives a temperature. Very close means you are within 2. Warm means 3 to 10 away. Cool means 11 to 30 away. Cold means more than 30 away. Put the direction and the temperature together and a single guess splits the table into as many as eight pieces, not two.',
          'That is why the game is faster than plain higher or lower. With only a direction to go on, 118 numbers would take up to seven guesses. The temperature does most of the work.'
        ],
        table: {
          head: ['Hint after guessing 62', 'The answer is between', 'Best second guess'],
          rows: [
            ['Cold, go lower', '1 and 31', '12'],
            ['Cool, go lower', '32 and 51', '35'],
            ['Warm, go lower', '52 and 59', '56'],
            ['Very close, go lower', '60 and 61', '60'],
            ['Very close, go higher', '63 and 64', '63'],
            ['Warm, go higher', '65 and 72', '68'],
            ['Cool, go higher', '73 and 92', '79'],
            ['Cold, go higher', '93 and 118', '98']
          ]
        }
      },
      {
        h: 'Why the second guess is not in the middle',
        p: [
          'If the answer is between 1 and 31, the natural next guess is 16. The program prefers 12. The reason is the hint that arrives after your second wrong guess: the game tells you the period, which is the row of the periodic table. That row will cut your options down again for free, so the best guess is the one that works well together with it.',
          'The periods end at 2, 10, 18, 36, 54, 86, and 118. Those seven numbers are the noble gases, from helium to oganesson, and they are the most useful thing you can memorize for this game. If you are told Period 4, the answer has to be from 19 to 36, whatever else you know.'
        ],
        table: {
          head: ['Period', 'Atomic numbers', 'Starts with', 'Ends with'],
          rows: [
            ['1', '1 to 2', 'Hydrogen', 'Helium'],
            ['2', '3 to 10', 'Lithium', 'Neon'],
            ['3', '11 to 18', 'Sodium', 'Argon'],
            ['4', '19 to 36', 'Potassium', 'Krypton'],
            ['5', '37 to 54', 'Rubidium', 'Xenon'],
            ['6', '55 to 86', 'Cesium', 'Radon'],
            ['7', '87 to 118', 'Francium', 'Oganesson']
          ]
        }
      },
      {
        h: 'The third hint nearly gives it away',
        p: [
          'After a third wrong guess you also get the group, which is the column. A row and a column together point at exactly one square, so for most of the table the fourth guess is certain if you can count along the row. In periods 4 and 5 it is easy: add the group number to 18 or to 36. Period 4, group 8 is 18 + 8 = 26, which is iron. Period 5, group 11 is 36 + 11 = 47, silver.',
          'In periods 2 and 3 there is a gap in the middle of the table, so groups 1 and 2 count normally and groups 13 to 18 need a different sum. In period 2, subtract 8 from the group. In period 3, add nothing: group 13 is element 13, group 14 is element 14, and so on up to argon at 18.',
          'Periods 6 and 7 have the lanthanides and actinides squeezed in. For groups 4 to 18, add 68 in period 6 and 100 in period 7. Period 6, group 11 is 79, which is gold.',
          'The hard cases are the lanthanides and actinides themselves, 57 to 71 and 89 to 103. They have no group number in the game, so the third hint only tells you that you are in that strip. This is the reason 62 is a good opening: it lands inside the lanthanides and sorts them out early.'
        ]
      },
      {
        h: 'Does the opening guess matter much?',
        p: [
          'Less than you might think. Opening with 59, right in the middle, averages 3.54 guesses compared with 3.53 for 62. Even opening with 1, which is about as bad as it gets, averages 3.77 if you play perfectly afterward. What you do with the hints matters far more than where you start.',
          'And of course, any real knowledge beats the program. It treats every element as equally likely, because it cannot read the name. You can. If you see gold and know it is somewhere near 80, start there.'
        ]
      }
    ]
  },

  'best-distantle-strategy': {
    title: 'The Best Way to Guess the Distance Between Two Cities',
    description: 'We measured all 3,828 city pairs in Distantle and worked out the best opening guess. Plus some distances that look wrong and are not.',
    game: { name: 'Distantle', route: '/distantle', color: '#f59e0b' },
    published: '2026-12-22',
    intro: 'How far is it from Lagos to Rio de Janeiro? It is hard to even know where to start. Distantle asks a question like that every day. We measured every possible pair among the 88 cities in the game, 3,828 in all, and used them to work out what a good guess looks like when you have nothing to go on.',
    sections: [
      {
        h: 'What a typical distance looks like',
        p: [
          'The average distance between two Distantle cities is about 8,700 kilometers. Half of all pairs are closer than that and half are farther. The nearest pair is Amsterdam and Brussels, 173 kilometers apart. The farthest is Madrid and Wellington at 19,855 kilometers, which is almost as far apart as two places on Earth can be. The limit is about 20,000 kilometers, half the distance around the planet.',
          'Short distances are rarer than people expect. Only about one pair in ten is under 2,500 kilometers.'
        ],
        table: {
          head: ['Distance', 'Share of city pairs'],
          rows: [
            ['Under 1,000 km', '2.6%'],
            ['1,000 to 2,500 km', '8.1%'],
            ['2,500 to 5,000 km', '12.8%'],
            ['5,000 to 7,500 km', '16.7%'],
            ['7,500 to 10,000 km', '22.5%'],
            ['10,000 to 12,500 km', '16.6%'],
            ['12,500 to 15,000 km', '10.2%'],
            ['Over 15,000 km', '10.4%']
          ]
        }
      },
      {
        h: 'The best blind opening',
        p: [
          'If you know nothing about the two cities, guess about 9,250 kilometers. It wins outright about 9 percent of the time, because so many pairs are bunched around that length, and it splits up the rest well. In our test, a program that opened there and then followed the hints solved 99.7 percent of all pairs within five guesses. The average was 2.6 guesses.',
          'The table shows where each hint puts you, and the best second guess.'
        ],
        table: {
          head: ['Hint after guessing 9,250', 'The distance is about', 'Best second guess'],
          rows: [
            ['Cold, too high', 'Under 5,300 km', '2,900 km'],
            ['Cool, too high', '5,300 to 6,850 km', '6,400 km'],
            ['Warm, too high', '6,850 to 8,050 km', '7,600 km'],
            ['Very close, too high', '8,050 to 8,800 km', '8,400 km'],
            ['Very close, too low', '9,750 to 10,900 km', '10,300 km'],
            ['Warm, too low', '10,900 to 14,200 km', '12,300 km'],
            ['Cool, too low', 'Over 14,200 km', '16,250 km']
          ]
        }
      },
      {
        h: 'Why the hints are lopsided',
        p: [
          'Distantle measures your error as a percentage of the true distance, not in kilometers. That has an odd effect. If the real distance is 1,000 kilometers and you guess 2,000, you are 100 percent off. If the real distance is 2,000 and you guess 1,000, you are only 50 percent off, even though the gap is the same.',
          'So a guess that is too low can never look as bad as one that is too high. If the game says Cool and too low, you may still be a very long way short. When you are told to go up, go up by more than feels natural.'
        ]
      },
      {
        h: 'Four distances worth memorizing',
        p: [
          'You will do better than the program if you can compare each puzzle with a few trips you already know. These four cover most of the range, and you can scale from them.'
        ],
        table: {
          head: ['Pair', 'Distance', 'Use it for'],
          rows: [
            ['Paris to London', '344 km', 'Neighbors in Europe'],
            ['Los Angeles to New York', '3,936 km', 'One side of a continent to the other'],
            ['London to New York', '5,570 km', 'Crossing the North Atlantic'],
            ['London to Sydney', '16,994 km', 'Nearly the other side of the world']
          ]
        }
      },
      {
        h: 'Distances that look wrong',
        p: [
          'Lagos to Rio de Janeiro is 6,025 kilometers. The Atlantic is narrow between Africa and Brazil, and the crossing is only a little longer than London to New York. Dakar to Brasília is shorter still, at 4,767 kilometers.',
          'Dakar to Miami is 6,604 kilometers and São Paulo to Miami is 6,566. South America sits farther east than it is easy to picture. Lima, on its western coast, is at almost the same longitude as Washington, D.C.',
          'Reykjavik is closer to London than you might think, at 1,890 kilometers, and about 4,200 from New York. Miami to Bogotá is 2,430 kilometers, well short of Miami to Los Angeles at 3,759.',
          'Perth to Sydney is 3,291 kilometers and Perth to Singapore is 3,914. From Perth, another continent is nearly as close as the other side of its own. Santiago to Sydney is 11,347 kilometers, straight across the bottom of the Pacific, and looks far longer on a map.'
        ]
      },
      {
        h: 'Why flat maps mislead you',
        p: [
          'Most wall maps stretch everything far from the equator. Two cities in Canada or Russia look much farther apart than they are, and two cities near the equator look closer. If both cities are far north, take some off your first instinct. If both are near the equator, add some.',
          'Flat maps also draw the shortest route as a curve. A flight from New York to Tokyo passes near Alaska, not Hawaii, because that is the direct way around a sphere. Distantle always measures along that shortest path. The easiest way to train your eye is to spend a few minutes with a globe, or with a map app zoomed all the way out.'
        ]
      }
    ]
  },

  'how-to-recognize-a-language': {
    title: 'How to Recognize a Language You Cannot Read',
    description: 'A practical guide to telling languages apart by their letters: the alphabets, accents, and short words that give each one away.',
    game: { name: 'Languagle', route: '/languagle', color: '#ec4899' },
    published: '2026-12-22',
    intro: 'You do not need to understand a sentence to know what language it is in. A single letter is often enough. This guide collects the giveaways that work best in Languagle, and they are just as handy when you are looking at a food label or a sign in an airport.',
    sections: [
      {
        h: 'Step one: look at the script',
        p: [
          'Some scripts belong to one language, or nearly so. If you see one of these, you are close to done.'
        ],
        table: {
          head: ['Script', 'What to look for', 'Likely language'],
          rows: [
            ['Hangul', 'Neat blocks made of circles and straight lines: 한국어', 'Korean'],
            ['Kana', 'Simple, curvy characters mixed with dense ones: ひらがな', 'Japanese'],
            ['Georgian', 'Round letters with hooks and no capitals: ქართული', 'Georgian'],
            ['Armenian', 'Many letters shaped like u, n, and l: Հայերեն', 'Armenian'],
            ['Greek', 'Familiar from math class: Ελληνικά', 'Greek'],
            ['Hebrew', 'Square letters, read right to left: עברית', 'Hebrew or Yiddish'],
            ['Thai', 'Small loops at the start of letters: ภาษาไทย', 'Thai'],
            ['Lao', 'Like Thai but rounder: ພາສາລາວ', 'Lao'],
            ['Khmer', 'Letters with a small crest on top: ភាសាខ្មែរ', 'Khmer'],
            ['Burmese', 'Built almost entirely from circles: မြန်မာ', 'Burmese'],
            ['Tamil', 'Boxy shapes, dots on top, no line across: தமிழ்', 'Tamil'],
            ['Ethiopic', 'Letters standing on little legs: አማርኛ', 'Amharic']
          ]
        }
      },
      {
        h: 'The scripts of India',
        p: [
          'Hindi is written in Devanagari, where a line runs along the top and the letters hang from it. Marathi, Nepali, and Sanskrit use the same script. Bengali has a top line as well, but the letters are sharper and more triangular. Gujarati looks like Devanagari with the line removed. Telugu is round, and many of its letters have a small tick on top like a check mark.'
        ]
      },
      {
        h: 'Arabic script: check for extra letters',
        p: [
          'Arabic, Persian, Urdu, and Pashto share an alphabet, but the other three added letters for sounds that Arabic does not have. If you see پ, چ, ژ, or گ, it is probably not Arabic. Urdu often ends words with ے, a long letter that sweeps backward, and has letters with a tiny ط on top, such as ٹ. Pashto has letters with a small ring, such as ړ, and one with a dot above and a dot below: ښ. If you see the extra letters but none of those, think Persian.'
        ]
      },
      {
        h: 'Cyrillic: find the odd letter',
        p: [
          'Russian is the one people guess first, and it is often wrong. Each of its relatives has letters that Russian lacks.'
        ],
        table: {
          head: ['Letters', 'Language'],
          rows: [
            ['ї, є, ґ', 'Ukrainian'],
            ['ў', 'Belarusian'],
            ['ђ, ћ', 'Serbian'],
            ['ѓ, ќ, ѕ', 'Macedonian'],
            ['ө, ү', 'Mongolian (also Kazakh and Kyrgyz)'],
            ['ъ in the middle of many words, no ы', 'Bulgarian'],
            ['ы, э, ё, and none of the letters above', 'Russian']
          ]
        }
      },
      {
        h: 'Latin letters: the accents that matter',
        p: [
          'Most of the languages in Languagle use the same alphabet as English, so accents and unusual letters are your best evidence. These are the strongest single clues.'
        ],
        table: {
          head: ['Letters', 'Language', 'Do not confuse with'],
          rows: [
            ['ő, ű', 'Hungarian', 'ö and ü alone, which many languages have'],
            ['ř, ů', 'Czech', 'Slovak, which has neither'],
            ['ľ, ĺ, ŕ, ô', 'Slovak', 'Czech'],
            ['ł, ą, ę, ż', 'Polish', 'Lithuanian, which has ą and ę but no ł'],
            ['ė, į, ų', 'Lithuanian', 'Latvian'],
            ['ā, ē, ī with ķ, ļ, ņ', 'Latvian', 'Maori, which has long vowels but no marked consonants'],
            ['õ with ä, ö, ü', 'Estonian', 'Finnish, which has no õ or ü of its own'],
            ['ă, ș, ț', 'Romanian', 'Vietnamese, which also has ă'],
            ['ə', 'Azerbaijani', 'Turkish, which is very similar but has no ə'],
            ['ğ, ı, ş', 'Turkish', 'Azerbaijani'],
            ['ħ, ġ, għ', 'Maltese', 'Nothing else looks like it'],
            ['þ, ð', 'Icelandic', 'Faroese, which has ð but no þ'],
            ['ĉ, ĝ, ŭ', 'Esperanto', 'Nothing else common'],
            ['ɓ, ɗ, ƙ', 'Hausa', 'Igbo and Yoruba']
          ]
        }
      },
      {
        h: 'The hard pairs',
        p: [
          'Swedish uses ä and ö. Danish and Norwegian use æ and ø. Telling those last two apart is harder, because the written languages are very close. Look at small words: Danish has af (of) and uden (without) where Norwegian has av and uten. As a rule, Danish has soft letters like b, d, and g in places where Norwegian has p, t, and k.',
          'Finnish has very long words, lots of doubled letters, and almost no b, f, or g. Estonian looks similar but its words are shorter, and it has õ.',
          'Croatian, Bosnian, and Serbian can all be written in Latin letters and are close enough that speakers understand each other. Slovenian is the easiest to separate: it has č, š, and ž but usually no ć or đ.',
          'Irish and Scottish Gaelic both put an h after many consonants. Check the direction of the accents. Irish leans them to the right (á, é), and Scottish Gaelic leans them to the left (à, è).',
          'Vietnamese stacks two marks on one vowel, as in ế or ộ, and nearly every word is one short syllable. Once you have seen it you will not mistake it for anything else.'
        ]
      },
      {
        h: 'When there are no accents at all',
        p: [
          'Some languages use plain letters, so look at the rhythm. Hawaiian has only eight consonants, one of them the ʻokina, which looks like an opening quote mark. Every syllable ends in a vowel. Maori is similar but has wh and ng. Swahili words often start with m, ki, wa, or ku. Indonesian repeats words with a hyphen to make plurals, as in anak-anak for children. Somali doubles its vowels and uses x and c in places that look odd to English readers. Basque is full of k, z, and tz, and many words end in -ak or -en. Welsh uses w and y as vowels and has plenty of dd and ll.',
          'If you are stuck, spot the smallest words. Short words such as "and", "the", and "of" appear in almost every sentence, and they rarely look the same in two languages.'
        ]
      }
    ]
  },

  'when-historical-dates-are-wrong': {
    title: 'Why the October Revolution Happened in November',
    description: 'Famous dates in history often have two versions. How the switch from the Julian to the Gregorian calendar moved revolutions, fires, and birthdays.',
    game: { name: 'Datele', route: '/datele', color: '#eab308' },
    published: '2026-12-22',
    intro: 'Datele asks for the month and year of a historical event, and some answers look wrong. Russia had its October Revolution in November. The first modern Olympics opened on April 6, unless you were in Greece, where they were held. None of these are mistakes. For more than three hundred years, different countries lived on different dates.',
    sections: [
      {
        h: 'A calendar that ran slow',
        p: [
          'Julius Caesar gave Rome a new calendar that started in 45 BC. It had 365 days, with an extra one every fourth year. That makes the average year 365.25 days long. The real year, measured from one spring to the next, is about 11 minutes shorter.',
          'Eleven minutes sounds like nothing, but it adds up to a full day roughly every 128 years. By the 1500s the calendar had slipped about ten days against the seasons, and Easter, which depends on the date of spring, was drifting with it.'
        ]
      },
      {
        h: 'The ten days that never happened',
        p: [
          'Pope Gregory XIII fixed it in 1582. Thursday, October 4 was followed by Friday, October 15. The ten days between them do not exist in the countries that made the change that year, which included Spain, Portugal, Poland, and most of Italy.',
          'To stop the drift, he also dropped some leap years. A year ending in 00 is a leap year only if it divides by 400. So 1600 and 2000 had a February 29, while 1700, 1800, and 1900 did not. Each of those skipped days made the gap between the two calendars one day wider.'
        ],
        table: {
          head: ['Period', 'How far the old calendar was behind'],
          rows: [
            ['October 1582 to February 1700', '10 days'],
            ['March 1700 to February 1800', '11 days'],
            ['March 1800 to February 1900', '12 days'],
            ['March 1900 to February 2100', '13 days']
          ]
        }
      },
      {
        h: 'Everyone switched at a different time',
        p: [
          'The new calendar came from a pope, and Protestant and Orthodox countries were in no hurry to adopt it. Britain and its colonies, including those in America, waited until 1752, when September 2 was followed by September 14. Russia held out until 1918, and Greece until 1923.',
          'Sweden had the strangest time. It planned to change gradually by skipping leap days for forty years, started in 1700, then lost track during a war. To get back to the old calendar it added an extra day in 1712, so that year Sweden had a February 30. It finally switched in one jump in 1753.'
        ],
        table: {
          head: ['Place', 'Last old date', 'Next day'],
          rows: [
            ['Spain, Portugal, Poland, most of Italy', 'October 4, 1582', 'October 15, 1582'],
            ['Britain and its colonies', 'September 2, 1752', 'September 14, 1752'],
            ['Russia', 'January 31, 1918', 'February 14, 1918'],
            ['Greece', 'February 15, 1923', 'March 1, 1923']
          ]
        }
      },
      {
        h: 'Datele answers with two dates',
        p: [
          'Several events in the game fall into this gap. For events in the 1700s and later, historians normally give the modern date. For older ones, they usually keep the date that people used at the time.'
        ],
        table: {
          head: ['Event', 'Modern calendar', 'Local calendar at the time'],
          rows: [
            ['The Bolsheviks take power in Petrograd', 'November 7, 1917', 'October 25, 1917'],
            ['Tsar Nicholas II abdicates', 'March 15, 1917', 'March 2, 1917'],
            ['The first modern Olympics open in Athens', 'April 6, 1896', 'March 25, 1896'],
            ['The English fleet fights the Spanish Armada off Gravelines', 'August 8, 1588', 'July 29, 1588 in England'],
            ['The Great Fire of London begins', 'September 12, 1666', 'September 2, 1666']
          ]
        }
      },
      {
        h: 'Read that last one again',
        p: [
          'The Great Fire of London is always listed as September 2, 1666, which is the old date. The Spanish Armada, 78 years earlier, is usually listed as August 8, which is the new one, because Spain was already using the modern calendar. Both conventions are normal. In Datele the month is what counts, and in both of these the usual date in history books is the one to enter.',
          'Birthdays moved as well. George Washington was born on February 11, 1731 by the calendar on the wall. He is celebrated on February 22, 1732. The day shifted by eleven, and the year changed because, under the old English system, the new year began on March 25, not January 1. A baby born in February was still in the previous year.'
        ]
      },
      {
        h: 'Same date, different days',
        p: [
          'William Shakespeare and Miguel de Cervantes are both recorded as dying on or around April 23, 1616. UNESCO chose April 23 as World Book and Copyright Day partly for this reason. But Spain had changed calendars and England had not, so Shakespeare died about ten days later. Cervantes most likely died on the 22nd, too. The 23rd is the day he was buried.',
          'The gap has never fully closed. Some Orthodox churches, including the Russian one, still follow the old calendar for religious feasts. Their Christmas is December 25 on the old calendar, which currently lands on January 7.'
        ]
      },
      {
        h: 'What this means when you play',
        p: [
          'If the event is Russian and took place before 1918, add about two weeks to the date you learned from its nickname. If the event is British and before 1752, trust the date in the history books, even though it is not quite right by our reckoning. And if your guess is off by exactly one month near the start or end of a month, the calendar may be to blame.'
        ]
      }
    ]
  },

  'why-element-symbols-do-not-match': {
    title: 'Why Gold Is Au and Iron Is Fe',
    description: 'Eleven elements have symbols that do not match their English names. The Latin, Greek, and German words behind them, and other stories from the periodic table.',
    game: { name: 'Elemently', route: '/elemently', color: '#285b7a' },
    published: '2026-12-22',
    intro: 'Most chemical symbols are easy. Oxygen is O and helium is He. Then there is gold, which is Au, and tungsten, which is W. Eleven elements have a symbol that does not come from the name used in English, and each has a reason.',
    sections: [
      {
        h: 'The eleven that do not match',
        p: [
          'The one- and two-letter system was introduced by the Swedish chemist Jöns Jacob Berzelius in the 1810s. He based his symbols on Latin names, because Latin was the shared language of science. For metals known since ancient times, the Latin name was the old Roman word.'
        ],
        table: {
          head: ['Element', 'Symbol', 'Number', 'From'],
          rows: [
            ['Sodium', 'Na', '11', 'natrium, linked to natron, a natural salt used in ancient Egypt'],
            ['Potassium', 'K', '19', 'kalium, from an Arabic word for plant ashes'],
            ['Iron', 'Fe', '26', 'ferrum'],
            ['Copper', 'Cu', '29', 'cuprum, after the island of Cyprus'],
            ['Silver', 'Ag', '47', 'argentum'],
            ['Tin', 'Sn', '50', 'stannum'],
            ['Antimony', 'Sb', '51', 'stibium, a black eye makeup'],
            ['Tungsten', 'W', '74', 'wolfram, from German'],
            ['Gold', 'Au', '79', 'aurum'],
            ['Mercury', 'Hg', '80', 'hydrargyrum, from Greek for water-silver'],
            ['Lead', 'Pb', '82', 'plumbum']
          ]
        }
      },
      {
        h: 'You already know some of these words',
        p: [
          'The Latin names survive in ordinary English. A plumber is named after plumbum, because Roman pipes were made of lead. Argentina takes its name from argentum, after the silver that Europeans hoped to find there. In French, argent still means both silver and money. The alkali in chemistry class and the K for potassium go back to the same Arabic word for ashes.'
        ]
      },
      {
        h: 'The odd case of tungsten',
        p: [
          'Tungsten is Swedish for heavy stone, yet in Swedish the element is called volfram. The symbol W comes from the German name, Wolfram. It is often explained as wolf froth, or wolf cream: tin miners disliked the ore because it ate up their tin during smelting, the way a wolf eats sheep.'
        ]
      },
      {
        h: 'Four elements, one village',
        p: [
          'Ytterby is a small village on an island near Stockholm. A quarry there produced a heavy black rock that kept turning out to contain something new. Four elements are named directly after the village: yttrium (39), terbium (65), erbium (68), and ytterbium (70). No other place comes close.',
          'Other elements carry the names of countries and regions. Germanium, francium, polonium, and nihonium are for Germany, France, Poland, and Japan, which is Nihon in Japanese. Gallium is from Gallia, the Latin name for France. Ruthenium comes from a Latin name for the region around Russia. Americium was named to match europium, which sits just above it in the table.'
        ]
      },
      {
        h: 'Named after people',
        p: [
          'Curium honors Marie and Pierre Curie. Einsteinium, fermium, mendelevium, nobelium, lawrencium, rutherfordium, bohrium, meitnerium, roentgenium, copernicium, and flerovium also honor scientists, although flerovium officially takes its name from a laboratory that was itself named after one.',
          'Officially, only two elements have been given the name of a living person. Seaborgium (106) was named for Glenn Seaborg, who helped discover ten elements. Oganesson (118) is for Yuri Oganessian, and it was announced in 2016.'
        ]
      },
      {
        h: 'The missing letter',
        p: [
          'J appears nowhere on the English periodic table, in a name or in a symbol. Q is missing today as well, but it used to turn up in temporary names such as ununquadium, the placeholder for element 114 before it became flerovium in 2012.'
        ]
      },
      {
        h: 'Using this in Elemently',
        p: [
          'Elemently shows you the name and symbol and asks for the atomic number. A symbol that does not match the name is a useful hint: it means an element that has been known for a long time, and all eleven are at 82 or below. If the name ends in -ium and honors a scientist, look above 95, with gadolinium (64) as the main exception. Names from places are scattered, but the four from Ytterby are all between 39 and 70.'
        ]
      }
    ]
  }
}
