/* 채은이의 영어 놀이방 — 콘텐츠 데이터
   02 반대말 짝꿍 30쌍 / 03 창작 영어 그림책 5편 / 영어 챈트 3곡
   (모든 문장·이야기·챈트는 이 앱을 위해 새로 쓴 창작 콘텐츠입니다.) */

const OPPOSITE_PAIRS = [
  { id: 'big', a: { en: 'big', ko: '커요', ex: 'The elephant is big.', exKo: '코끼리는 커요.', art: 'big' },
    b: { en: 'small', ko: '작아요', ex: 'The mouse is small.', exKo: '쥐는 작아요.', art: 'small' } },
  { id: 'happy', a: { en: 'happy', ko: '기뻐요', ex: 'Bini is happy.', exKo: '비니는 기뻐요.', art: 'happy' },
    b: { en: 'sad', ko: '슬퍼요', ex: 'Bini is sad.', exKo: '비니는 슬퍼요.', art: 'sad' } },
  { id: 'hot', a: { en: 'hot', ko: '뜨거워요', ex: 'The sun is hot.', exKo: '해님은 뜨거워요.', art: 'hot' },
    b: { en: 'cold', ko: '차가워요', ex: 'The ice is cold.', exKo: '얼음은 차가워요.', art: 'cold' } },
  { id: 'fast', a: { en: 'fast', ko: '빨라요', ex: 'The rabbit is fast.', exKo: '토끼는 빨라요.', art: 'fast' },
    b: { en: 'slow', ko: '느려요', ex: 'The turtle is slow.', exKo: '거북이는 느려요.', art: 'slow' } },
  { id: 'up', a: { en: 'up', ko: '위로', ex: 'The balloon goes up.', exKo: '풍선이 위로 올라가요.', art: 'up' },
    b: { en: 'down', ko: '아래로', ex: 'The ball goes down.', exKo: '공이 아래로 내려가요.', art: 'down' } },
  { id: 'day', a: { en: 'day', ko: '낮', ex: 'It is day.', exKo: '낮이에요.', art: 'day' },
    b: { en: 'night', ko: '밤', ex: 'It is night.', exKo: '밤이에요.', art: 'night' } },
  { id: 'open', a: { en: 'open', ko: '열어요', ex: 'Open the door.', exKo: '문을 열어요.', art: 'open' },
    b: { en: 'close', ko: '닫아요', ex: 'Close the door.', exKo: '문을 닫아요.', art: 'close' } },
  { id: 'tall', a: { en: 'tall', ko: '키가 커요', ex: 'The giraffe is tall.', exKo: '기린은 키가 커요.', art: 'tall' },
    b: { en: 'short', ko: '키가 작아요', ex: 'The bunny is short.', exKo: '토끼는 키가 작아요.', art: 'short' } },
  { id: 'heavy', a: { en: 'heavy', ko: '무거워요', ex: 'The box is heavy.', exKo: '상자는 무거워요.', art: 'heavy' },
    b: { en: 'light', ko: '가벼워요', ex: 'The feather is light.', exKo: '깃털은 가벼워요.', art: 'light' } },
  { id: 'full', a: { en: 'full', ko: '가득해요', ex: 'The cup is full.', exKo: '컵이 가득해요.', art: 'full' },
    b: { en: 'empty', ko: '비었어요', ex: 'The cup is empty.', exKo: '컵이 비었어요.', art: 'empty' } },
  { id: 'clean', a: { en: 'clean', ko: '깨끗해요', ex: 'The bunny is clean.', exKo: '토끼는 깨끗해요.', art: 'clean' },
    b: { en: 'dirty', ko: '더러워요', ex: 'The pig is dirty.', exKo: '돼지는 더러워요.', art: 'dirty' } },
  { id: 'loud', a: { en: 'loud', ko: '시끄러워요', ex: 'The drum is loud.', exKo: '북은 시끄러워요.', art: 'loud' },
    b: { en: 'quiet', ko: '조용해요', ex: 'Shh! Be quiet.', exKo: '쉿! 조용해요.', art: 'quiet' } },
  { id: 'front', a: { en: 'front', ko: '앞', ex: 'Stand in front.', exKo: '앞에 서요.', art: 'front' },
    b: { en: 'back', ko: '뒤', ex: 'Stand in back.', exKo: '뒤에 서요.', art: 'back' } },
  { id: 'in', a: { en: 'in', ko: '안에', ex: 'The bunny is in the box.', exKo: '토끼가 상자 안에 있어요.', art: 'in' },
    b: { en: 'out', ko: '밖에', ex: 'The bunny is out.', exKo: '토끼가 밖에 있어요.', art: 'out' } },
  { id: 'wet', a: { en: 'wet', ko: '젖었어요', ex: 'The towel is wet.', exKo: '수건이 젖었어요.', art: 'wet' },
    b: { en: 'dry', ko: '말랐어요', ex: 'The towel is dry.', exKo: '수건이 말랐어요.', art: 'dry' } },
  { id: 'hard', a: { en: 'hard', ko: '단단해요', ex: 'The rock is hard.', exKo: '돌은 단단해요.', art: 'hard' },
    b: { en: 'soft', ko: '폭신해요', ex: 'The pillow is soft.', exKo: '베개는 폭신해요.', art: 'soft' } },
  { id: 'sweet', a: { en: 'sweet', ko: '달아요', ex: 'The candy is sweet.', exKo: '사탕은 달아요.', art: 'sweet' },
    b: { en: 'sour', ko: '셔요', ex: 'The lemon is sour.', exKo: '레몬은 셔요.', art: 'sour' } },
  { id: 'new', a: { en: 'new', ko: '새것', ex: 'The shoes are new.', exKo: '신발이 새것이에요.', art: 'new' },
    b: { en: 'old', ko: '낡았어요', ex: 'The shoes are old.', exKo: '신발이 낡았어요.', art: 'old-shoe' } },
  { id: 'young', a: { en: 'young', ko: '어려요', ex: 'The baby is young.', exKo: '아기는 어려요.', art: 'young' },
    b: { en: 'old', ko: '나이가 많아요', ex: 'The grandpa is old.', exKo: '할아버지는 나이가 많아요.', art: 'old-man' } },
  { id: 'bright', a: { en: 'bright', ko: '밝아요', ex: 'The sun is bright.', exKo: '해가 밝아요.', art: 'bright' },
    b: { en: 'dark', ko: '어두워요', ex: 'The cave is dark.', exKo: '동굴은 어두워요.', art: 'dark' } },
  { id: 'push', a: { en: 'push', ko: '밀어요', ex: 'Push the door.', exKo: '문을 밀어요.', art: 'push' },
    b: { en: 'pull', ko: '당겨요', ex: 'Pull the wagon.', exKo: '수레를 당겨요.', art: 'pull' } },
  { id: 'laugh', a: { en: 'laugh', ko: '웃어요', ex: 'Bini laughs.', exKo: '비니가 웃어요.', art: 'laugh' },
    b: { en: 'cry', ko: '울어요', ex: 'The baby cries.', exKo: '아기가 울어요.', art: 'cry' } },
  { id: 'awake', a: { en: 'awake', ko: '깨어 있어요', ex: 'The bunny is awake.', exKo: '토끼가 깨어 있어요.', art: 'awake' },
    b: { en: 'asleep', ko: '자고 있어요', ex: 'The bunny is asleep.', exKo: '토끼가 자고 있어요.', art: 'asleep' } },
  { id: 'stand', a: { en: 'stand', ko: '일어서요', ex: 'Bini stands up.', exKo: '비니가 일어서요.', art: 'stand' },
    b: { en: 'sit', ko: '앉아요', ex: 'Bini sits down.', exKo: '비니가 앉아요.', art: 'sit' } },
  { id: 'near', a: { en: 'near', ko: '가까워요', ex: 'The carrot is near.', exKo: '당근이 가까워요.', art: 'near' },
    b: { en: 'far', ko: '멀어요', ex: 'The moon is far.', exKo: '달은 멀어요.', art: 'far' } },
  { id: 'more', a: { en: 'more', ko: '더 많아요', ex: 'More carrots, please!', exKo: '당근 더 주세요!', art: 'more' },
    b: { en: 'less', ko: '더 적어요', ex: 'Less juice, please.', exKo: '주스는 조금만 주세요.', art: 'less' } },
  { id: 'same', a: { en: 'same', ko: '같아요', ex: 'The two bunnies are the same.', exKo: '두 토끼는 같아요.', art: 'same' },
    b: { en: 'different', ko: '달라요', ex: 'The two bunnies are different.', exKo: '두 토끼는 달라요.', art: 'different' } },
  { id: 'early', a: { en: 'early', ko: '일찍', ex: 'Wake up early.', exKo: '일찍 일어나요.', art: 'early' },
    b: { en: 'late', ko: '늦게', ex: "Don't be late.", exKo: '늦지 마세요.', art: 'late' } },
  { id: 'strong', a: { en: 'strong', ko: '힘이 세요', ex: 'The lion is strong.', exKo: '사자는 힘이 세요.', art: 'strong' },
    b: { en: 'weak', ko: '약해요', ex: 'The chick is weak.', exKo: '병아리는 약해요.', art: 'weak' } },
  { id: 'left', a: { en: 'left', ko: '왼쪽', ex: 'Turn left.', exKo: '왼쪽으로 가요.', art: 'left' },
    b: { en: 'right', ko: '오른쪽', ex: 'Turn right.', exKo: '오른쪽으로 가요.', art: 'right' } }
];

const BOOKS = [
  {
    id: 'hat',
    title: "Bini the Bunny's Red Hat",
    koTitle: '비니의 빨간 모자',
    blurb: '바람에 날아간 빨간 모자는 어디로 갔을까요?',
    words: [
      { en: 'hat', ko: '모자' }, { en: 'wind', ko: '바람' }, { en: 'tree', ko: '나무' },
      { en: 'bird', ko: '새' }, { en: 'nest', ko: '둥지' }, { en: 'jump', ko: '뛰다' }
    ],
    pages: [
      { en: 'Bini the bunny has a red hat.', ko: '비니 토끼는 빨간 모자가 있어요.', scene: 'hat-1' },
      { en: 'The wind blows. Whoosh! The red hat flies away.', ko: '바람이 불어요. 쌩! 빨간 모자가 날아가요.', scene: 'hat-2' },
      { en: 'The hat lands on a tree. It looks like a big red apple.', ko: '모자가 나무에 앉았어요. 커다란 빨간 사과 같아요.', scene: 'hat-3' },
      { en: "Bini jumps up high. 'I can get it!'", ko: "비니는 높이 뛰어올라요. '내가 잡을 수 있어!'", scene: 'hat-4' },
      { en: "A little bird wears the hat as a nest. 'Tweet tweet! Thank you, Bini!'", ko: "아기 새가 모자를 둥지로 써요. '짹짹! 고마워, 비니!'", scene: 'hat-5' },
      { en: "Bini smiles. 'The red hat is a cozy home now.'", ko: "비니는 웃어요. '이제 빨간 모자는 아늑한 집이야.'", scene: 'hat-6' }
    ]
  },
  {
    id: 'two',
    title: 'Two Little Rabbits',
    koTitle: '작은 토끼 두 마리',
    blurb: '룰루와 모모는 그네 하나를 두고 어떻게 했을까요?',
    words: [
      { en: 'rabbit', ko: '토끼' }, { en: 'swing', ko: '그네' }, { en: 'mine', ko: '내 것' },
      { en: 'together', ko: '함께' }, { en: 'share', ko: '나누다' }, { en: 'hooray', ko: '만세' }
    ],
    pages: [
      { en: 'Two little rabbits live in a carrot house.', ko: '작은 토끼 두 마리가 당근 집에 살아요.', scene: 'two-1' },
      { en: 'Lulu likes red. Momo likes blue.', ko: '룰루는 빨간색을 좋아해요. 모모는 파란색을 좋아해요.', scene: 'two-2' },
      { en: 'One day, they both want the same swing.', ko: '어느 날, 둘 다 같은 그네를 갖고 싶어 해요.', scene: 'two-3' },
      { en: "'It's mine!' says Lulu. 'It's mine!' says Momo.", ko: "'내 거야!' 룰루가 말해요. '내 거야!' 모모가 말해요.", scene: 'two-4' },
      { en: 'Then they find a big box. They push it together.', ko: '그러다 커다란 상자를 찾아요. 둘이 함께 밀어요.', scene: 'two-5' },
      { en: "Hooray! Now they have two swings. 'Let's share!'", ko: "만세! 이제 그네가 두 개예요. '같이 타자!'", scene: 'two-6' }
    ]
  },
  {
    id: 'carrot',
    title: 'Where Is the Carrot?',
    koTitle: '당근은 어디 있지?',
    blurb: '비니의 당근을 함께 찾아볼까요?',
    words: [
      { en: 'carrot', ko: '당근' }, { en: 'under', ko: '아래에' }, { en: 'behind', ko: '뒤에' },
      { en: 'basket', ko: '바구니' }, { en: 'cat', ko: '고양이' }, { en: 'tummy', ko: '배' }
    ],
    pages: [
      { en: "Bini looks for his carrot. 'Where is my carrot?'", ko: "비니는 당근을 찾아요. '내 당근 어디 있지?'", scene: 'carrot-1' },
      { en: 'Is it under the bed? No, it is not.', ko: '침대 아래에 있나요? 아니요, 없어요.', scene: 'carrot-2' },
      { en: 'Is it behind the tree? No, it is not.', ko: '나무 뒤에 있나요? 아니요, 없어요.', scene: 'carrot-3' },
      { en: 'Is it in the basket? Look! A fluffy tail.', ko: '바구니 안에 있나요? 봐요! 복슬복슬한 꼬리!', scene: 'carrot-4' },
      { en: 'It is not a carrot. It is a sleeping cat!', ko: '당근이 아니에요. 자고 있는 고양이예요!', scene: 'carrot-5' },
      { en: "Then, 'Crunch!' Where is the carrot? In Bini's own tummy!", ko: "그러다 '아삭!' 당근은 어디에 있나요? 바로 비니의 배 속!", scene: 'carrot-6' }
    ]
  },
  {
    id: 'rain',
    title: 'Rainy Day Picnic',
    koTitle: '비 오는 날 소풍',
    blurb: '비가 와도 친구들과 함께면 즐거워요!',
    words: [
      { en: 'rain', ko: '비' }, { en: 'umbrella', ko: '우산' }, { en: 'boots', ko: '장화' },
      { en: 'picnic', ko: '소풍' }, { en: 'friend', ko: '친구' }, { en: 'rainbow', ko: '무지개' }
    ],
    pages: [
      { en: 'Bini wants a picnic. But look at the sky.', ko: '비니는 소풍을 가고 싶어요. 그런데 하늘을 봐요.', scene: 'rain-1' },
      { en: 'Drip, drop! It is raining.', ko: '뚝, 뚝! 비가 와요.', scene: 'rain-2' },
      { en: 'Bini puts on his yellow boots.', ko: '비니는 노란 장화를 신어요.', scene: 'rain-3' },
      { en: 'Friends come with a big umbrella.', ko: '친구들이 큰 우산을 들고 와요.', scene: 'rain-4' },
      { en: 'They have a picnic under the umbrella. Crunch, munch!', ko: '우산 아래에서 소풍을 해요. 아삭아삭 냠냠!', scene: 'rain-5' },
      { en: 'The rain stops. A rainbow smiles in the sky.', ko: '비가 그쳐요. 하늘에 무지개가 웃어요.', scene: 'rain-6' }
    ]
  },
  {
    id: 'good',
    title: 'Goodnight, Little Bunny',
    koTitle: '잘 자, 아기 토끼',
    blurb: '달님과 별님에게 인사하고 포근하게 잠들어요.',
    words: [
      { en: 'goodnight', ko: '잘 자' }, { en: 'moon', ko: '달' }, { en: 'sleep', ko: '자다' },
      { en: 'pillow', ko: '베개' }, { en: 'song', ko: '노래' }, { en: 'dream', ko: '꿈' }
    ],
    pages: [
      { en: 'The sun goes down. The moon comes up.', ko: '해가 지고 달이 떠올라요.', scene: 'good-1' },
      { en: "Bini says, 'Goodnight, little bird.'", ko: "비니가 말해요. '잘 자, 아기 새야.'", scene: 'good-2' },
      { en: "'Goodnight, little fish. Sleep tight.'", ko: "'잘 자, 아기 물고기야. 꿀잠 자렴.'", scene: 'good-3' },
      { en: 'Bini yawns. He hugs his soft pillow.', ko: '비니가 하품해요. 폭신한 베개를 안아요.', scene: 'good-4' },
      { en: "Mommy sings a sweet song. 'Twinkle, twinkle...'", ko: "엄마가 달콤한 노래를 불러요. '반짝반짝...'", scene: 'good-5' },
      { en: 'Goodnight, little bunny. Sweet dreams!', ko: '잘 자, 아기 토끼야. 좋은 꿈 꿔!', scene: 'good-6' }
    ]
  }
];

/* 멜로디: [MIDI 번호(0=쉼표), 박자] — C 장조 펜타토닉 중심의 단순한 반주 */
const CHANTS = [
  {
    id: 'hop',
    title: 'Hop, Hop, Little Bunny',
    koTitle: '깡충깡충 아기 토끼',
    mood: '신나게 폴짝폴짝',
    bpm: 112,
    notes: [[72, .5], [72, .5], [76, .5], [72, .5], [74, 1], [72, .5], [69, .5], [67, 1],
            [69, .5], [69, .5], [72, .5], [69, .5], [67, 1], [64, .5], [62, .5], [60, 1.5]],
    lines: [
      { en: 'Hop, hop, little bunny, hop, hop, hop!', ko: '깡충깡충 아기 토끼, 폴짝폴짝!' },
      { en: 'Nibble, nibble, carrot, crunch, crunch, crunch!', ko: '아삭아삭 당근을 냠냠냠!' },
      { en: 'Flop, flop, long ears, wiggle, wiggle, wiggle!', ko: '쫑긋쫑긋 긴 귀를 흔들흔들!' },
      { en: 'Goodnight, little bunny, sleep, sleep, sleep!', ko: '잘 자, 아기 토끼, 쿨쿨쿨!' }
    ]
  },
  {
    id: 'hat',
    title: 'Red Hat, Red Hat',
    koTitle: '빨간 모자야, 훨훨',
    mood: '바람처럼 쌩쌩',
    bpm: 120,
    notes: [[67, .5], [69, .5], [71, .5], [72, .5], [74, 1], [72, .5], [71, .5], [69, 1],
            [64, .5], [67, .5], [69, .5], [71, .5], [72, 1], [69, .5], [67, .5], [64, 1.5]],
    lines: [
      { en: 'Red hat, red hat, fly, fly away!', ko: '빨간 모자야, 훨훨 날아가요!' },
      { en: 'Wind, wind, blow, blow, whoosh!', ko: '바람아 불어라, 쌩쌩!' },
      { en: 'Yellow boots, puddle jump, splash, splash, splash!', ko: '노란 장화로 물웅덩이 첨벙첨벙!' },
      { en: 'Rainbow, rainbow, smile so bright!', ko: '무지개야, 환하게 웃어라!' }
    ]
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Goodnight',
    koTitle: '반짝반짝 잘 자',
    mood: '포근한 자장가',
    bpm: 92,
    notes: [[60, 1], [60, 1], [67, 1], [67, 1], [69, 1], [69, 1], [67, 2],
            [65, 1], [65, 1], [64, 1], [64, 1], [62, 1], [62, 1], [60, 2],
            [67, 1], [67, 1], [65, 1], [65, 1], [64, 1], [64, 1], [62, 2],
            [67, 1], [67, 1], [65, 1], [65, 1], [64, 1], [64, 1], [62, 2],
            [60, 1], [60, 1], [67, 1], [67, 1], [69, 1], [69, 1], [67, 2],
            [65, 1], [65, 1], [64, 1], [64, 1], [62, 1], [62, 1], [60, 2]],
    lines: [
      { en: 'Twinkle, twinkle, little star, how I wonder what you are.', ko: '반짝반짝 작은 별, 아름답게 빛나요.' },
      { en: 'Goodnight bunny, goodnight moon, sweet dreams come to you so soon.', ko: '잘 자 토끼, 잘 자 달님, 좋은 꿈을 꾸렴.' },
      { en: 'Close your eyes, rest your head, cozy, cozy, time for bed.', ko: '눈을 감고 머리 대고, 폭신폭신 자는 시간.' },
      { en: 'Twinkle, twinkle, little star, how I wonder what you are.', ko: '반짝반짝 작은 별, 아름답게 빛나요.' }
    ]
  }
];

if (typeof window !== 'undefined') {
  window.OPPOSITE_PAIRS = OPPOSITE_PAIRS;
  window.BOOKS = BOOKS;
  window.CHANTS = CHANTS;
}
