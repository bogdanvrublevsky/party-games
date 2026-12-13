// Слова для игры «Назови песню со словом».
// lvl: 1 — лёгкое (1 балл), 2 — среднее (2 балла), 3 — сложное (3 балла).
// songs: три песни-подсказки [название, исполнитель], в которых встречается слово
// (иногда в другой форме: «зимой», «сердца» и т. п.).
// Русские слова лежат в words.ru.js.

import { RU } from './words.ru.js';

export const WORDS = {
  ru: RU,

  en: [
    // ---- Easy ----
    { w: 'love', lvl: 1, songs: [
      ['Love Me Tender', 'Elvis Presley'],
      ['Crazy in Love', 'Beyoncé'],
      ['All You Need Is Love', 'The Beatles'],
    ] },
    { w: 'night', lvl: 1, songs: [
      ['Last Friday Night', 'Katy Perry'],
      ['Night Fever', 'Bee Gees'],
      ["A Hard Day's Night", 'The Beatles'],
    ] },
    { w: 'girl', lvl: 1, songs: [
      ['Girls Just Want to Have Fun', 'Cyndi Lauper'],
      ['Material Girl', 'Madonna'],
      ['Barbie Girl', 'Aqua'],
    ] },
    { w: 'heart', lvl: 1, songs: [
      ['Total Eclipse of the Heart', 'Bonnie Tyler'],
      ['My Heart Will Go On', 'Celine Dion'],
      ['Heart of Glass', 'Blondie'],
    ] },
    { w: 'dance', lvl: 1, songs: [
      ['Dancing Queen', 'ABBA'],
      ['Just Dance', 'Lady Gaga'],
      ['Dance Monkey', 'Tones and I'],
    ] },
    { w: 'baby', lvl: 1, songs: [
      ['Baby', 'Justin Bieber'],
      ['...Baby One More Time', 'Britney Spears'],
      ['Ice Ice Baby', 'Vanilla Ice'],
    ] },
    { w: 'star', lvl: 1, songs: [
      ['All Star', 'Smash Mouth'],
      ['A Sky Full of Stars', 'Coldplay'],
      ['Twinkle, Twinkle, Little Star', 'traditional'],
    ] },
    { w: 'rain', lvl: 1, songs: [
      ['Purple Rain', 'Prince'],
      ['Rain on Me', 'Lady Gaga & Ariana Grande'],
      ['November Rain', "Guns N' Roses"],
    ] },
    { w: 'sun', lvl: 1, songs: [
      ['Here Comes the Sun', 'The Beatles'],
      ['House of the Rising Sun', 'The Animals'],
      ['Walking on Sunshine', 'Katrina and the Waves'],
    ] },
    { w: 'world', lvl: 1, songs: [
      ['We Are the World', 'USA for Africa'],
      ['What a Wonderful World', 'Louis Armstrong'],
      ['Heal the World', 'Michael Jackson'],
    ] },
    { w: 'time', lvl: 1, songs: [
      ['Time After Time', 'Cyndi Lauper'],
      ["(I've Had) The Time of My Life", 'Bill Medley & Jennifer Warnes'],
      ['Time', 'Pink Floyd'],
    ] },
    { w: 'friend', lvl: 1, songs: [
      ["You've Got a Friend in Me", 'Randy Newman'],
      ['With a Little Help from My Friends', 'The Beatles'],
      ["That's What Friends Are For", 'Dionne Warwick & Friends'],
    ] },

    // ---- Medium ----
    { w: 'money', lvl: 2, songs: [
      ['Money, Money, Money', 'ABBA'],
      ['Money', 'Pink Floyd'],
      ['Money for Nothing', 'Dire Straits'],
    ] },
    { w: 'queen', lvl: 2, songs: [
      ['Dancing Queen', 'ABBA'],
      ['Killer Queen', 'Queen'],
      ['God Save the Queen', 'Sex Pistols'],
    ] },
    { w: 'yellow', lvl: 2, songs: [
      ['Yellow', 'Coldplay'],
      ['Yellow Submarine', 'The Beatles'],
      ['Mellow Yellow', 'Donovan'],
    ] },
    { w: 'blue', lvl: 2, songs: [
      ['Blue (Da Ba Dee)', 'Eiffel 65'],
      ['Blue Suede Shoes', 'Elvis Presley'],
      ['Behind Blue Eyes', 'The Who'],
    ] },
    { w: 'fire', lvl: 2, songs: [
      ['Girl on Fire', 'Alicia Keys'],
      ['Great Balls of Fire', 'Jerry Lee Lewis'],
      ['Light My Fire', 'The Doors'],
    ] },
    { w: 'moon', lvl: 2, songs: [
      ['Moon River', 'Audrey Hepburn'],
      ['Fly Me to the Moon', 'Frank Sinatra'],
      ['Bad Moon Rising', 'Creedence Clearwater Revival'],
    ] },
    { w: 'river', lvl: 2, songs: [
      ['Cry Me a River', 'Justin Timberlake'],
      ['Moon River', 'Audrey Hepburn'],
      ['River Deep – Mountain High', 'Ike & Tina Turner'],
    ] },
    { w: 'road', lvl: 2, songs: [
      ['Hit the Road Jack', 'Ray Charles'],
      ['Take Me Home, Country Roads', 'John Denver'],
      ['Road to Nowhere', 'Talking Heads'],
    ] },
    { w: 'diamond', lvl: 2, songs: [
      ['Diamonds', 'Rihanna'],
      ['Lucy in the Sky with Diamonds', 'The Beatles'],
      ["Diamonds Are a Girl's Best Friend", 'Marilyn Monroe'],
    ] },
    { w: 'summer', lvl: 2, songs: [
      ["Summer of '69", 'Bryan Adams'],
      ['Summertime Sadness', 'Lana Del Rey'],
      ['Cruel Summer', 'Bananarama'],
    ] },
    { w: 'rock', lvl: 2, songs: [
      ['Rock Around the Clock', 'Bill Haley & His Comets'],
      ['Jailhouse Rock', 'Elvis Presley'],
      ['We Will Rock You', 'Queen'],
    ] },
    { w: 'Christmas', lvl: 2, songs: [
      ['All I Want for Christmas Is You', 'Mariah Carey'],
      ['Last Christmas', 'Wham!'],
      ['Merry Christmas Everyone', 'Shakin\' Stevens'],
    ] },

    // ---- Hard ----
    { w: 'hotel', lvl: 3, songs: [
      ['Hotel California', 'Eagles'],
      ['Heartbreak Hotel', 'Elvis Presley'],
      ['Hotel Room Service', 'Pitbull'],
    ] },
    { w: 'train', lvl: 3, songs: [
      ['Love Train', "The O'Jays"],
      ['Midnight Train to Georgia', 'Gladys Knight & the Pips'],
      ['Crazy Train', 'Ozzy Osbourne'],
    ] },
    { w: 'radio', lvl: 3, songs: [
      ['Video Killed the Radio Star', 'The Buggles'],
      ['Radio Ga Ga', 'Queen'],
      ['On the Radio', 'Donna Summer'],
    ] },
    { w: 'paradise', lvl: 3, songs: [
      ['Paradise City', "Guns N' Roses"],
      ["Gangsta's Paradise", 'Coolio'],
      ['Paradise', 'Coldplay'],
    ] },
    { w: 'California', lvl: 3, songs: [
      ['Hotel California', 'Eagles'],
      ['Californication', 'Red Hot Chili Peppers'],
      ["California Dreamin'", 'The Mamas & the Papas'],
    ] },
    { w: 'thunder', lvl: 3, songs: [
      ['Thunderstruck', 'AC/DC'],
      ['Thunder', 'Imagine Dragons'],
      ['Bohemian Rhapsody', 'Queen'],
    ] },
  ],
};
