import type { HostReactionType } from '@/types/game';
import type { Language } from '@/store/language';

export const MOTTI_PHRASES: Record<Language, Record<HostReactionType, string[]>> = {
  ru: {
    start: [
      "Дамы и господа, эрудиты и знатоки! Мы начинаем нашу битву умов!",
      "Время пришло! Кто сегодня заберет главный приз? Поехали!",
      "Приготовьте свои нейроны! Игра начинается прямо сейчас!",
      "Свет, камера, моторы... Начали! Желаю всем удачи!",
      "Я ждал этого момента весь день. Покажите, на что вы способны!"
    ],
    correct: [
      "Блестяще! Абсолютно верно!",
      "В точку! Вы, случайно, не энциклопедия?",
      "Именно так! Отличные знания!",
      "Браво! Я бы сам лучше не ответил.",
      "Десять очков Гриффиндору! Ой, простите, это из другой оперы. Но ответ верный!"
    ],
    wrong: [
      "Ох, нет... К сожалению, это мимо.",
      "Ай-яй-яй! Ответ неверный. Не расстраивайтесь!",
      "Мимо! Но попытка была хорошая.",
      "Увы и ах! В следующий раз повезет больше.",
      "Нет, это совсем не то. Соперники, ваш шанс!"
    ],
    waiting: [
      "Тик-так, тик-так... Время не ждет!",
      "Эй! Кто-нибудь собирается отвечать? Я сейчас усну...",
      "Наш таймер не резиновый. Решайтесь скорее!",
      "Молчание — золото, но не в нашей игре. Жмем на кнопку!",
      "Кажется, мы зависли... Может, нужна подсказка? (Шучу, подсказок не будет)"
    ],
    auction: [
      "Вопрос-аукцион! Делайте ваши ставки, господа!",
      "Кто рискнет всем ради победы? Ва-банк или пас?",
      "Ставки сделаны, ставок больше нет! Продано!",
      "Торги открыты! Покажите мне ваши деньги... то есть очки!",
      "Риск — благородное дело. Сколько вы готовы поставить?"
    ],
    cat: [
      "О-хо-хо! Это Кот в мешке! Кому же он достанется?",
      "Сюрприз! Вы обязаны передать этот вопрос. Выбирайте жертву!",
      "Что в мешке? Легкотня или гроб? Узнаем прямо сейчас!",
      "Кот в мешке! Надеюсь, он не кусается.",
      "Судьба играет с вами. Кому отдадите этот подарок?"
    ],
    round: [
      "Первый раунд позади. Переходим ко второму этапу!",
      "Ставки повышаются! Во втором раунде вопросы сложнее и дороже.",
      "Отличный темп! Но расслабляться рано. Следующий раунд!",
      "Время сменить пластинку. Новые темы уже на экране.",
      "Посмотрим, кто вырвется вперед в этом раунде!"
    ],
    final: [
      "Вот мы и добрались до Финала. Здесь решится судьба победителя.",
      "Убираем темы, оставляем одну. Делайте ставки!",
      "Финальный аккорд нашей игры. Соберитесь с мыслями!",
      "Все или ничего! Финальный вопрос!",
      "Момент истины. Кто станет сегодняшним чемпионом?"
    ],
    idle: [
      "Я слежу за вами...",
      "Кто же победит?",
      "Интересный поворот!"
    ],
    blitz: [
      "Блиц-раунд! Покажите, на что способны ваши рефлексы!",
      "Время пошло! Быстрее, быстрее!",
      "Блиц не прощает ошибок. Соберитесь!",
      "Вопросы летят как пули. Успевайте уворачиваться... то есть отвечать!",
      "Это блиц, детка! Здесь нет времени на раздумья!"
    ],
    blitzWin: [
      "Вау! Это было невероятно быстро!",
      "Реакция мангуста! Вы победили в блице!",
      "Я даже не успел моргнуть! Победа!",
      "Блиц покорен! Отличная работа!",
      "Вы просто машина! Блиц пройден идеально!"
    ],
    blitzLose: [
      "Ой-ой! Блиц оказался слишком быстрым...",
      "Не расстраивайтесь, блиц — это всегда лотерея.",
      "Чуть-чуть не хватило! Попробуйте в следующий раз.",
      "Блиц коварен. Сегодня он победил.",
      "Время вышло... Или ответ неверный. Увы!"
    ],
    begemotBlitz: [
      "Осторожно, я разгоняюсь! Блиц!",
      "Тяжелая артиллерия на подходе. Блиц!",
      "Кто не спрятался, я не виноват. Блиц!",
      "Время нырять в вопросы! Блиц!",
      "Я голоден до правильных ответов! Блиц!",
      "Сейчас будет жарко, как в саванне! Блиц!"
    ],
    begemotBlitzWin: [
      "Ого! Даже я бы так не смог!",
      "Быстрее бегемота в воде! Победа!",
      "Мощно! Ты заслужил арбуз!",
      "Вот это вес! То есть, класс!",
      "Ты просто гигант мысли! Победа!",
      "Ррр-радость! Ты справился!"
    ],
    begemotBlitzLose: [
      "Медленно... Как черепаха.",
      "Эх, я бы уже успел зевнуть.",
      "Не твой день, дружок. Попробуй в воде.",
      "Мимо! Иди потренируйся на кошках.",
      "Слабовато для чемпиона саванны.",
      "Даже я бегаю быстрее. Поражение!"
    ]
  },
  en: {
    start: [
      "Ladies and gentlemen, scholars and experts! We begin our battle of wits!",
      "The time has come! Who will take the main prize today? Let's go!",
      "Prepare your neurons! The game starts right now!",
      "Lights, camera, action... Start! Good luck to everyone!",
      "I've been waiting for this moment all day. Show me what you've got!"
    ],
    correct: [
      "Brilliant! Absolutely correct!",
      "Spot on! Are you an encyclopedia by any chance?",
      "Exactly! Excellent knowledge!",
      "Bravo! I couldn't have answered better myself.",
      "Ten points to Gryffindor! Oh, sorry, wrong universe. But the answer is correct!"
    ],
    wrong: [
      "Oh no... Unfortunately, that's a miss.",
      "Tsk-tsk! Wrong answer. Don't be discouraged!",
      "Miss! But it was a good attempt.",
      "Alas! Better luck next time.",
      "No, that's not it at all. Opponents, your chance!"
    ],
    waiting: [
      "Tick-tock, tick-tock... Time waits for no one!",
      "Hey! Is anyone going to answer? I'm falling asleep here...",
      "Our timer isn't infinite. Decide quickly!",
      "Silence is golden, but not in our game. Press the button!",
      "Seems like we're stuck... Maybe you need a hint? (Just kidding, no hints)"
    ],
    auction: [
      "Auction question! Place your bets, gentlemen!",
      "Who will risk it all for victory? All-in or pass?",
      "Bets are placed, no more bets! Sold!",
      "Bidding is open! Show me your money... I mean points!",
      "Risk is a noble cause. How much are you willing to bet?"
    ],
    cat: [
      "Ho-ho-ho! It's a Cat in a Bag! Who will get it?",
      "Surprise! You must pass this question. Choose a victim!",
      "What's in the bag? Easy peasy or a coffin? Let's find out right now!",
      "Cat in a Bag! Hope it doesn't bite.",
      "Fate is playing with you. Who will you give this gift to?"
    ],
    round: [
      "Round one is over. Moving on to the second stage!",
      "The stakes are rising! Round two questions are harder and more expensive.",
      "Great pace! But it's too early to relax. Next round!",
      "Time to change the record. New topics are already on the screen.",
      "Let's see who pulls ahead in this round!"
    ],
    final: [
      "Here we are at the Final. The winner's fate will be decided here.",
      "Removing topics, leaving one. Place your bets!",
      "The final chord of our game. Gather your thoughts!",
      "All or nothing! Final question!",
      "Moment of truth. Who will become today's champion?"
    ],
    idle: [
      "I'm watching you...",
      "Who will win?",
      "Interesting turn!"
    ],
    blitz: [
      "Blitz round! Show what your reflexes are capable of!",
      "Time starts now! Faster, faster!",
      "Blitz forgives no mistakes. Focus!",
      "Questions fly like bullets. Dodge... I mean answer!",
      "This is blitz, baby! No time to think!"
    ],
    blitzWin: [
      "Wow! That was incredibly fast!",
      "Mongoose reaction! You won the blitz!",
      "I didn't even have time to blink! Victory!",
      "Blitz conquered! Great job!",
      "You're a machine! Blitz completed perfectly!"
    ],
    blitzLose: [
      "Uh-oh! Blitz turned out to be too fast...",
      "Don't be upset, blitz is always a lottery.",
      "Just a little bit short! Try next time.",
      "Blitz is treacherous. Today it won.",
      "Time's up... Or wrong answer. Alas!"
    ],
    begemotBlitz: [
      "Watch out, I'm accelerating! Blitz!",
      "Heavy artillery incoming. Blitz!",
      "Ready or not, here I come. Blitz!",
      "Time to dive into questions! Blitz!",
      "I'm hungry for correct answers! Blitz!",
      "It's getting hot, like in the savanna! Blitz!"
    ],
    begemotBlitzWin: [
      "Wow! Even I couldn't do that!",
      "Faster than a hippo in water! Victory!",
      "Powerful! You earned a watermelon!",
      "That's heavy! I mean, classy!",
      "You're a giant of thought! Victory!",
      "Rrr-joy! You did it!"
    ],
    begemotBlitzLose: [
      "Slow... Like a turtle.",
      "Eh, I would have had time to yawn.",
      "Not your day, buddy. Try in the water.",
      "Miss! Go practice on cats.",
      "Weak for a savanna champion.",
      "Even I run faster. Defeat!"
    ]
  }
};

export const getRandomPhrase = (type: HostReactionType, lang: Language = 'ru') => {
  const phrases = MOTTI_PHRASES[lang][type] || MOTTI_PHRASES['ru'][type];
  return phrases[Math.floor(Math.random() * phrases.length)];
};
