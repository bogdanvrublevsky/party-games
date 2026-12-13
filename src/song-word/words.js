// Слова для игры «Назови песню со словом».
// lvl: 1 — лёгкое (1 балл), 2 — среднее (2 балла), 3 — сложное (3 балла).
// songs: три песни-подсказки [название, исполнитель], в которых встречается слово
// (иногда в другой форме: «зимой», «сердца» и т. п.).
// ПЕРВАЯ ПАРТИЯ — требует проверки перед игрой.

export const WORDS = {
  ru: [
    // ---- Лёгкие ----
    { w: 'любовь', lvl: 1, songs: [
      ['Любовь, похожая на сон', 'Алла Пугачёва'],
      ['Любовь спасёт мир', 'Вера Брежнева'],
      ['Прости меня, моя любовь', 'Земфира'],
    ] },
    { w: 'ночь', lvl: 1, songs: [
      ['Ночь', 'Андрей Губин'],
      ['Белая ночь', 'Форум'],
      ['Седая ночь', 'Ласковый май'],
    ] },
    { w: 'солнце', lvl: 1, songs: [
      ['Звезда по имени Солнце', 'Кино'],
      ['Пьяное солнце', 'Alekseev'],
      ['Солнце Монако', 'Люся Чеботина'],
    ] },
    { w: 'небо', lvl: 1, songs: [
      ['Небо', 'Дискотека Авария'],
      ['Небо славян', 'Алиса'],
      ['Небо Лондона', 'Земфира и Мумий Тролль'],
    ] },
    { w: 'звезда', lvl: 1, songs: [
      ['Звезда по имени Солнце', 'Кино'],
      ['Две звезды', 'Алла Пугачёва и Владимир Кузьмин'],
      ['Медленная звезда', 'Би-2'],
    ] },
    { w: 'сердце', lvl: 1, songs: [
      ['Сердце («Как много девушек хороших»)', 'Леонид Утёсов'],
      ['Моё сердце', 'Сплин'],
      ['Хочу перемен', 'Кино'],
    ] },
    { w: 'лето', lvl: 1, songs: [
      ['Кончится лето', 'Кино'],
      ['Ах, лето', 'Алла Пугачёва'],
      ['Лето без интернета', 'Мумий Тролль'],
    ] },
    { w: 'зима', lvl: 1, songs: [
      ['Кабы не было зимы', 'м/ф «Зима в Простоквашино»'],
      ['В лесу родилась ёлочка', 'народная детская'],
      ['Маленькой ёлочке холодно зимой', 'детская песня'],
    ] },
    { w: 'город', lvl: 1, songs: [
      ['Город золотой', 'Аквариум'],
      ['Город, которого нет', 'Игорь Корнелюк'],
      ['Лучший город Земли', 'Муслим Магомаев'],
    ] },
    { w: 'мама', lvl: 1, songs: [
      ['Песенка мамонтёнка', 'м/ф «Мама для мамонтёнка»'],
      ['Мама Люба', 'Серебро'],
      ['Мама, я танцую', '#2Маши'],
    ] },
    { w: 'друг', lvl: 1, songs: [
      ['Песня о друге', 'Владимир Высоцкий'],
      ['Если с другом вышел в путь', 'м/ф «Тигрёнок на подсолнухе»'],
      ['Ничего на свете лучше нету', 'м/ф «Бременские музыканты»'],
    ] },
    { w: 'день', lvl: 1, songs: [
      ['Самый лучший день', 'Григорий Лепс'],
      ['Красно-жёлтые дни', 'Кино'],
      ['Песенка крокодила Гены («Пусть бегут неуклюже»)', 'м/ф «Чебурашка»'],
    ] },
    { w: 'белый', lvl: 1, songs: [
      ['Белые розы', 'Ласковый май'],
      ['Белая ночь', 'Форум'],
      ['Три белых коня', 'к/ф «Чародеи»'],
    ] },

    // ---- Средние ----
    { w: 'весна', lvl: 2, songs: [
      ['Актриса весна', 'ДДТ'],
      ['Любовь, комсомол и весна', 'Лев Лещенко'],
      ['31-я весна', 'Ночные Снайперы'],
    ] },
    { w: 'ветер', lvl: 2, songs: [
      ['Позови меня с собой', 'Алла Пугачёва'],
      ['Ветер перемен', 'к/ф «Мэри Поппинс, до свидания»'],
      ['Ветер', 'ДДТ'],
    ] },
    { w: 'роза', lvl: 2, songs: [
      ['Миллион алых роз', 'Алла Пугачёва'],
      ['Белые розы', 'Ласковый май'],
      ['Розовые розы', 'Весёлые ребята'],
    ] },
    { w: 'синий', lvl: 2, songs: [
      ['Цвет настроения синий', 'Филипп Киркоров'],
      ['Синяя птица', 'Машина времени'],
      ['Синий иней', 'Самоцветы'],
    ] },
    { w: 'голубой', lvl: 2, songs: [
      ['Голубой вагон', 'м/ф «Шапокляк»'],
      ['Город золотой («Под небом голубым»)', 'Аквариум'],
      ['Голубая луна', 'Борис Моисеев и Николай Трубач'],
    ] },
    { w: 'зелёный', lvl: 2, songs: [
      ['Зелёный свет', 'Валерий Леонтьев'],
      ['Трава у дома', 'Земляне'],
      ['В лесу родилась ёлочка', 'народная детская'],
    ] },
    { w: 'снег', lvl: 2, songs: [
      ['Тающий снег', 'Ласковый май'],
      ['Снег кружится', 'Пламя'],
      ['Снег', 'Филипп Киркоров'],
    ] },

    // ---- Сложные ----
    { w: 'конь', lvl: 3, songs: [
      ['Конь', 'Любэ'],
      ['Три белых коня', 'к/ф «Чародеи»'],
      ['Кони привередливые', 'Владимир Высоцкий'],
    ] },
    { w: 'крыло', lvl: 3, songs: [
      ['Крылья', 'Наутилус Помпилиус'],
      ['Крылатые качели', 'к/ф «Приключения Электроника»'],
      ['Пачка сигарет', 'Кино'],
    ] },
    { w: 'медведь', lvl: 3, songs: [
      ['Песенка о медведях', 'к/ф «Кавказская пленница»'],
      ['Медведица', 'Мумий Тролль'],
      ['Колыбельная медведицы', 'м/ф «Умка»'],
    ] },
  ],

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
