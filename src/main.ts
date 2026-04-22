import './style.css'

type DialogueLine = {
  speaker: string
  text: string
  image: string
  color: string
}

type QuizConfig = {
  badge: string
  question: string
  options: Array<{
    label: string
    correct: boolean
  }>
}

const CHARACTERS = {
  marta: {
    speaker: 'Marta',
    image: '/marta.png',
    color: '#185b86',
  },
  isabelle: {
    speaker: 'Isabelle',
    image: '/isabelle.png',
    color: '#e8872f',
  },
  blathers: {
    speaker: 'Blathers',
    image: '/blathers.webp',
    color: '#6f5642',
  },
  tomNook: {
    speaker: 'Tom Nook',
    image: '/tomnook.webp',
    color: '#5f8f48',
  },
  timmyTommy: {
    speaker: 'Timmy & Tommy',
    image: '/timmytommy.webp',
    color: '#8a6b3f',
  },
  kk: {
    speaker: 'K.K. Slider',
    image: '/kkslider.webp',
    color: '#4f6f8f',
  },
  mariona: {
    speaker: 'Mariona',
    image: '/mariona.png',
    color: '#b15f7c',
  },
  marc: {
    speaker: 'Marc',
    image: '/marc.png',
    color: '#4f7f98',
  },
  villager: {
    speaker: 'Villager',
    image: '/villager.webp',
    color: '#7d8d4a',
  },
} satisfies Record<string, Omit<DialogueLine, 'text'>>

const DIALOGUE_LINES = [
  {
    ...CHARACTERS.marta,
    text: 'Have you noticed how everything feels more expensive lately?',
  },
  {
    ...CHARACTERS.marta,
    text: 'Like... the same things cost more than they used to.',
  },
  {
    ...CHARACTERS.isabelle,
    text: "You're not imagining it.",
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Prices do increase over time.',
  },
  {
    ...CHARACTERS.marta,
    text: 'But why does that happen?',
  },
  {
    ...CHARACTERS.isabelle,
    text: "It's something called inflation.",
  },
  {
    ...CHARACTERS.isabelle,
    text: 'And it affects everyone... whether they realize it or not.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So even if nothing changes for me...',
  },
  {
    ...CHARACTERS.marta,
    text: 'Things still get more expensive?',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'And that has consequences.',
  },
]

const THEORY_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'Welcome.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is where we focus on understanding the theory behind what you observe.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Out there, you experience things.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Here, we explain why they happen.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Throughout this journey, you will be asked questions to test your understanding.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Each correct answer will earn you coins.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'You can track your progress in the counter at the top of the screen.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Think carefully. Precision matters.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Let us begin with a fundamental concept: inflation.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Inflation refers to the general increase in prices over time.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'As prices rise...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Each unit of currency buys fewer goods and services.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is what we define as a decrease in purchasing power.',
  },
  {
    ...CHARACTERS.marta,
    text: "So the amount of money doesn't change...",
  },
  {
    ...CHARACTERS.marta,
    text: 'But what it can buy does?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Even if the nominal value remains constant...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'The real value declines in an inflationary environment.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Understanding this distinction is essential before making any financial decision.',
  },
]

const COIN_COUNTER_REVEAL_INDEX = THEORY_LINES.findIndex((line) =>
  line.text.includes('counter at the top of the screen'),
)

const NOOK_LINES = [
  {
    ...CHARACTERS.tomNook,
    text: 'Prices have been going up again...',
  },
  {
    ...CHARACTERS.marta,
    text: "Yeah... I've noticed that.",
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Let me ask you something.',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'If something grows by 2%...',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'But prices grow by 3%...',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Are you actually better off?',
  },
  {
    ...CHARACTERS.marta,
    text: "...I mean, it's still growing... right?",
  },
  {
    ...CHARACTERS.tomNook,
    text: "That's the mistake most people make.",
  },
  {
    ...CHARACTERS.tomNook,
    text: 'They focus on the number...',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'And ignore what that number can actually do.',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Growth without context can be misleading.',
  },
]

const REAL_RETURN_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'What you observed is the distinction between nominal and real values.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Nominal value refers to the raw number.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Real value adjusts that number for inflation.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'To understand actual economic gain...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'We must consider real return.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Real return is calculated as the nominal return minus inflation.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So even if something increases...',
  },
  {
    ...CHARACTERS.marta,
    text: 'It might still be losing value?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'If inflation exceeds your return...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Your purchasing power declines.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is why evaluating performance in real terms is essential.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const SHOP_LINES = [
  {
    ...CHARACTERS.timmyTommy,
    text: "We've got new items in today!",
  },
  {
    ...CHARACTERS.marta,
    text: 'Everything looks great...',
  },
  {
    ...CHARACTERS.marta,
    text: "But I'll just wait. No rush.",
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Waiting is always an option...',
  },
  {
    ...CHARACTERS.tomNook,
    text: "But it's never free.",
  },
  {
    ...CHARACTERS.marta,
    text: 'What do you mean?',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Every time you choose not to act...',
  },
  {
    ...CHARACTERS.tomNook,
    text: "You're choosing something else instead.",
  },
  {
    ...CHARACTERS.tomNook,
    text: 'The value you could have gained...',
  },
  {
    ...CHARACTERS.tomNook,
    text: "That's what you give up.",
  },
  {
    ...CHARACTERS.marta,
    text: '...so even doing nothing is a decision?',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'And in finance...',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'That decision has a cost.',
  },
  {
    ...CHARACTERS.tomNook,
    text: 'Understand why.',
  },
]

const OPPORTUNITY_COST_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'What you observed is known as opportunity cost.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Opportunity cost is the value of the best alternative you do not choose.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'In financial terms...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It often refers to the return you could have earned but did not.',
  },
  {
    ...CHARACTERS.marta,
    text: "So if I don't invest...",
  },
  {
    ...CHARACTERS.marta,
    text: "I'm missing out on potential growth?",
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Choosing to hold cash...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Means forgoing potential returns from investments.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'And when combined with inflation...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This cost becomes even more significant.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Doing nothing is not neutral.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It carries an implicit cost.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const WALL_STREET_LINES = [
  {
    ...CHARACTERS.kk,
    text: 'Funny place, right?',
  },
  {
    ...CHARACTERS.kk,
    text: 'All this noise... all these numbers moving...',
  },
  {
    ...CHARACTERS.marta,
    text: 'Yeah... it feels intense.',
  },
  {
    ...CHARACTERS.kk,
    text: "That's because nothing here is guaranteed.",
  },
  {
    ...CHARACTERS.kk,
    text: 'Every opportunity you see...',
  },
  {
    ...CHARACTERS.kk,
    text: 'Comes with uncertainty.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So the higher the reward...',
  },
  {
    ...CHARACTERS.marta,
    text: 'The bigger the risk?',
  },
  {
    ...CHARACTERS.kk,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.kk,
    text: "You don't get returns for free.",
  },
  {
    ...CHARACTERS.kk,
    text: 'You get paid for taking risk.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So if something promises high returns with no risk...',
  },
  {
    ...CHARACTERS.kk,
    text: 'Then you should question it.',
  },
  {
    ...CHARACTERS.kk,
    text: 'Understanding risk is what separates guessing from investing.',
  },
  {
    ...CHARACTERS.kk,
    text: 'Understand why.',
  },
]

const RISK_RETURN_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'This concept is known as the risk-return tradeoff.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'In finance...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Risk and expected return are directly related.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Assets with higher expected returns...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Require accepting greater uncertainty.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So safer investments usually give lower returns?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Correct.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Low-risk assets typically provide lower expected returns...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'While higher-risk assets offer the potential for higher returns.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'But it is critical to understand...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Higher return is never guaranteed.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It is only expected.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This principle is fundamental to all investment decisions.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const MARKET_LINES = [
  {
    ...CHARACTERS.villager,
    text: 'See all these shops?',
  },
  {
    ...CHARACTERS.marta,
    text: 'Yeah... each one is different.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Imagine putting everything into just one of them.',
  },
  {
    ...CHARACTERS.marta,
    text: 'That sounds risky...',
  },
  {
    ...CHARACTERS.villager,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.villager,
    text: 'If that one fails...',
  },
  {
    ...CHARACTERS.villager,
    text: 'You lose everything.',
  },
  {
    ...CHARACTERS.villager,
    text: 'But if you spread across many...',
  },
  {
    ...CHARACTERS.marta,
    text: "You're safer?",
  },
  {
    ...CHARACTERS.villager,
    text: 'Much safer.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Relying on a single company exposes you to unnecessary risk.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Understand why.',
  },
]

const IDIOSYNCRATIC_RISK_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'What you observed is known as idiosyncratic risk.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Also referred to as company-specific risk.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This type of risk affects a single company...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Rather than the entire market.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So if I invest in just one company...',
  },
  {
    ...CHARACTERS.blathers,
    text: "You are fully exposed to that company's outcomes.",
  },
  {
    ...CHARACTERS.blathers,
    text: 'If it performs well, you benefit.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'If it fails, you bear the full loss.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is why concentration increases vulnerability.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const ORCHARD_LINES = [
  {
    ...CHARACTERS.villager,
    text: 'See this orchard?',
  },
  {
    ...CHARACTERS.marta,
    text: 'Yeah... there are lots of trees.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Now imagine depending on just one.',
  },
  {
    ...CHARACTERS.marta,
    text: 'If that one got sick or stopped producing...',
  },
  {
    ...CHARACTERS.marta,
    text: 'It would be a problem.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.villager,
    text: 'But when you have many trees...',
  },
  {
    ...CHARACTERS.villager,
    text: "One bad result doesn't ruin everything.",
  },
  {
    ...CHARACTERS.marta,
    text: 'So spreading things out makes the whole group safer?',
  },
  {
    ...CHARACTERS.villager,
    text: 'Right.',
  },
  {
    ...CHARACTERS.villager,
    text: "That's the idea behind diversification.",
  },
  {
    ...CHARACTERS.villager,
    text: 'Understand why.',
  },
]

const DIVERSIFICATION_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'The principle you observed is called diversification.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Diversification means spreading an investment across multiple assets...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'So that no single position can determine the entire outcome.',
  },
  {
    ...CHARACTERS.marta,
    text: "So it's a way of reducing risk?",
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'More specifically...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It reduces unsystematic risk...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Also known as company-specific risk.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'But note carefully...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It does not eliminate all risk.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It reduces the risk that comes from relying too heavily on one asset.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is one of the foundational principles of long-term investing.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const MUSEUM_HALL_LINES = [
  {
    ...CHARACTERS.isabelle,
    text: 'Observe this hall carefully.',
  },
  {
    ...CHARACTERS.marta,
    text: "It's full of different exhibits.",
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Now imagine trying to understand the entire museum...',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'By looking at only one object.',
  },
  {
    ...CHARACTERS.marta,
    text: "That wouldn't tell you much.",
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'To understand the whole...',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'You need a representative group.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So instead of looking at one company...',
  },
  {
    ...CHARACTERS.marta,
    text: 'You look at a collection?',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'That is the intuition behind an index.',
  },
  {
    ...CHARACTERS.isabelle,
    text: 'Understand why.',
  },
]

const INDEX_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'An index is a structured group of assets used to represent a market or a segment of it.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It is not a single company.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It is a collection.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So an index gives you a way to observe many companies at once?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Correct.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'For example...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'An index may track large companies, a national market, or even a global market.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It acts as a benchmark...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Allowing us to measure how that group performs over time.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So the index is like a model of part of the market?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Understanding the index is essential before understanding the index fund.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const OFFICE_LINES = [
  {
    ...CHARACTERS.villager,
    text: 'So now you know what an index is...',
  },
  {
    ...CHARACTERS.marta,
    text: 'A group of companies that represents part of the market.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.villager,
    text: 'But knowing what an index is...',
  },
  {
    ...CHARACTERS.villager,
    text: 'Is not the same as owning it.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So how do you actually invest in one?',
  },
  {
    ...CHARACTERS.villager,
    text: "That's where an index fund comes in.",
  },
  {
    ...CHARACTERS.villager,
    text: "It's a fund designed to follow an index...",
  },
  {
    ...CHARACTERS.villager,
    text: 'Instead of trying to beat it.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So instead of picking companies one by one...',
  },
  {
    ...CHARACTERS.marta,
    text: 'I can invest in the whole group through one product?',
  },
  {
    ...CHARACTERS.villager,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.villager,
    text: 'An index fund is the simplest way to access diversification.',
  },
  {
    ...CHARACTERS.villager,
    text: 'Understand why.',
  },
]

const INDEX_FUND_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'An index fund is an investment fund designed to replicate the performance of a specific index.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It does not attempt to outperform the market...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It simply tracks it.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So it follows the index automatically?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This approach is known as passive investing.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Instead of selecting individual companies...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'The fund holds all or most of the components of the index.',
  },
  {
    ...CHARACTERS.marta,
    text: 'What kind of indexes are we talking about?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Two of the most commonly referenced are:',
  },
  {
    ...CHARACTERS.blathers,
    text: 'The S&P 500...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Which represents approximately 500 of the largest companies in the United States.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'And the MSCI World...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Which represents large and mid-sized companies across developed markets globally.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So one focuses on the U.S...',
  },
  {
    ...CHARACTERS.marta,
    text: 'And the other covers the world?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Correct.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Index funds provide broad market exposure through a single investment.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const SUNSET_BEACH_LINES = [
  {
    ...CHARACTERS.kk,
    text: 'Funny thing about time...',
  },
  {
    ...CHARACTERS.kk,
    text: "It doesn't look like much at first.",
  },
  {
    ...CHARACTERS.marta,
    text: 'What do you mean?',
  },
  {
    ...CHARACTERS.kk,
    text: 'Small changes... repeated over and over...',
  },
  {
    ...CHARACTERS.kk,
    text: 'Start to add up.',
  },
  {
    ...CHARACTERS.marta,
    text: "So growth isn't instant?",
  },
  {
    ...CHARACTERS.kk,
    text: 'Exactly.',
  },
  {
    ...CHARACTERS.kk,
    text: "At first, it's slow...",
  },
  {
    ...CHARACTERS.kk,
    text: 'But then something interesting happens...',
  },
  {
    ...CHARACTERS.marta,
    text: 'What?',
  },
  {
    ...CHARACTERS.kk,
    text: 'Your growth... starts creating more growth.',
  },
  {
    ...CHARACTERS.marta,
    text: '...so it builds on itself?',
  },
  {
    ...CHARACTERS.kk,
    text: 'Yeah.',
  },
  {
    ...CHARACTERS.kk,
    text: 'That is when things really start to change.',
  },
  {
    ...CHARACTERS.kk,
    text: 'Understand why.',
  },
]

const COMPOUND_INTEREST_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'The phenomenon you observed is called compound interest.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It occurs when returns are reinvested...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'So that they generate additional returns over time.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So it is not just the original amount growing...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Correct.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Both the initial investment...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'And the accumulated returns...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Continue to generate new returns.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So growth builds on previous growth?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Precisely.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This creates exponential growth over time.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Which becomes more significant the longer the time horizon.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is one of the most powerful forces in long-term investing.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const FINAL_REFLECTION_LINES = [
  {
    ...CHARACTERS.kk,
    text: "You've come a long way...",
  },
  {
    ...CHARACTERS.marta,
    text: "Yeah... I didn't expect to understand all of this.",
  },
  {
    ...CHARACTERS.kk,
    text: "Most people don't.",
  },
  {
    ...CHARACTERS.kk,
    text: 'They either never learn...',
  },
  {
    ...CHARACTERS.kk,
    text: 'Or they learn too late.',
  },
  {
    ...CHARACTERS.marta,
    text: 'So what matters most now?',
  },
  {
    ...CHARACTERS.kk,
    text: 'Not predicting the future...',
  },
  {
    ...CHARACTERS.kk,
    text: 'But being consistent with what you know.',
  },
  {
    ...CHARACTERS.marta,
    text: "So it's not about timing everything perfectly?",
  },
  {
    ...CHARACTERS.kk,
    text: 'No.',
  },
  {
    ...CHARACTERS.kk,
    text: "It's about staying in the game.",
  },
  {
    ...CHARACTERS.kk,
    text: 'The real difference comes from what you do over time.',
  },
  {
    ...CHARACTERS.kk,
    text: 'Understand the strategy.',
  },
]

const FINAL_STRATEGY_LINES = [
  {
    ...CHARACTERS.blathers,
    text: 'You have now encountered the key principles of investing.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Inflation...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Risk and return...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Diversification...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Indexes...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Compound growth...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'These lead to a consistent conclusion.',
  },
  {
    ...CHARACTERS.marta,
    text: 'And that is?',
  },
  {
    ...CHARACTERS.blathers,
    text: 'A long-term, disciplined approach.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Investing regularly...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'Maintaining diversification...',
  },
  {
    ...CHARACTERS.blathers,
    text: 'And allowing time to work in your favor.',
  },
  {
    ...CHARACTERS.marta,
    text: "So it's not about short-term decisions...",
  },
  {
    ...CHARACTERS.blathers,
    text: 'Correct.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'It is about consistency over time.',
  },
  {
    ...CHARACTERS.blathers,
    text: 'This is the foundation of sustainable wealth building.',
  },
  {
    ...CHARACTERS.blathers,
    text: "Let's test this.",
  },
]

const FINAL_EMOTIONAL_LINES = [
  {
    ...CHARACTERS.marta,
    text: 'So... this is what it all leads to.',
  },
  {
    ...CHARACTERS.kk,
    text: "This isn't just about what you learned...",
  },
  {
    ...CHARACTERS.kk,
    text: "It's about what you do next.",
  },
]

const COINS_TO_EUROS_LINES = [
  {
    ...CHARACTERS.mariona,
    text: "Marta... you've been earning coins through everything you've learned.",
  },
  {
    ...CHARACTERS.marc,
    text: "But these aren't just game points anymore.",
  },
  {
    ...CHARACTERS.mariona,
    text: 'Each coin represents real value... real knowledge applied.',
  },
  {
    ...CHARACTERS.marc,
    text: 'And now, we convert that into something that exists outside the game.',
  },
  {
    ...CHARACTERS.marta,
    text: 'Wait... you mean this becomes real money?',
  },
  {
    ...CHARACTERS.marc,
    text: 'Exactly. This is how investing works.',
  },
  {
    ...CHARACTERS.mariona,
    text: 'You start small... you stay consistent...',
  },
  {
    ...CHARACTERS.marc,
    text: 'And over time... it turns into real euros.',
  },
]

const QUIZ_1: QuizConfig = {
  badge: 'Question 1',
  question:
    'If inflation is positive and the amount of money remains unchanged, what happens to purchasing power?',
  options: [
    { label: 'A) It increases', correct: false },
    { label: 'B) It remains constant', correct: false },
    { label: 'C) It decreases', correct: true },
  ],
}

const QUIZ_2: QuizConfig = {
  badge: 'Quiz 2 - Real vs Nominal Return',
  question: 'If your savings grow at 2% annually while inflation is 3%, what is your real return?',
  options: [
    { label: 'A) +2%', correct: false },
    { label: 'B) -1%', correct: true },
    { label: 'C) 0%', correct: false },
  ],
}

const QUIZ_3: QuizConfig = {
  badge: 'Quiz 3 - Opportunity Cost',
  question: 'Keeping money in cash instead of investing implies:',
  options: [
    { label: 'A) No risk and no cost', correct: false },
    { label: 'B) An opportunity cost due to foregone returns', correct: true },
    { label: 'C) Guaranteed preservation of value', correct: false },
  ],
}

const QUIZ_4: QuizConfig = {
  badge: 'Quiz 4 - Risk-Return Tradeoff',
  question: 'Which statement best describes the risk-return tradeoff?',
  options: [
    { label: 'A) Higher returns always come with lower risk', correct: false },
    { label: 'B) Higher expected returns usually require taking more risk', correct: true },
    { label: 'C) Risk and return are unrelated', correct: false },
  ],
}

const QUIZ_5: QuizConfig = {
  badge: 'Quiz 5 - Idiosyncratic Risk',
  question: 'Investing all your money in a single company exposes you mainly to:',
  options: [
    { label: 'A) Systematic risk', correct: false },
    { label: 'B) Idiosyncratic (company-specific) risk', correct: true },
    { label: 'C) No risk', correct: false },
  ],
}

const QUIZ_6: QuizConfig = {
  badge: 'Quiz 6 - Diversification',
  question: 'What is the main benefit of diversification?',
  options: [
    { label: 'A) Maximizing short-term returns', correct: false },
    { label: 'B) Eliminating all risk', correct: false },
    { label: 'C) Reducing unsystematic (company-specific) risk', correct: true },
  ],
}

const QUIZ_7: QuizConfig = {
  badge: 'Quiz 7 - Indexes',
  question: 'An index such as the S&P 500 represents:',
  options: [
    { label: 'A) A single large company', correct: false },
    { label: 'B) A weighted group of multiple companies', correct: true },
    { label: 'C) Only government bonds', correct: false },
  ],
}

const QUIZ_8: QuizConfig = {
  badge: 'Quiz 8 - Index Funds',
  question: 'What is the primary objective of an index fund?',
  options: [
    { label: 'A) To outperform the market through active trading', correct: false },
    { label: 'B) To replicate the performance of a market index', correct: true },
    { label: 'C) To eliminate all investment risk', correct: false },
  ],
}

const QUIZ_9: QuizConfig = {
  badge: 'Quiz 9 - Compound Interest',
  question: 'Compound interest means:',
  options: [
    { label: 'A) Interest is only earned on the initial investment', correct: false },
    { label: 'B) Returns are reinvested to generate additional returns', correct: true },
    { label: 'C) Growth is linear over time', correct: false },
  ],
}

const QUIZ_10: QuizConfig = {
  badge: 'Final Quiz - Long-Term Strategy',
  question: 'Which strategy is most consistent with long-term wealth building?',
  options: [
    { label: 'A) Frequently timing the market', correct: false },
    { label: 'B) Holding diversified investments over time', correct: true },
    { label: 'C) Keeping all money in cash', correct: false },
  ],
}

const TYPING_SPEED = 38

const gameState = {
  phase: 'dialogue' as 'dialogue' | 'theory' | 'quiz' | 'result' | 'plaza',
  score: 0,
  currentLine: 0,
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div id="global-coin-counter" class="coin-counter global-coin-counter is-hidden" aria-label="Coin counter">
    <img src="/coin.png" alt="" />
    <span id="score-value">0</span>
  </div>

  <main id="landing-screen" class="landing-screen scene-root">
    <div class="world-art" aria-hidden="true"></div>
    <div class="world-light" aria-hidden="true"></div>
    <div class="cloud-layer cloud-layer-back" aria-hidden="true">
      <span class="cloud puff-a"></span>
      <span class="cloud puff-b"></span>
      <span class="cloud puff-c"></span>
    </div>
    <div class="scene-depth scene-depth-left" aria-hidden="true"></div>
    <div class="scene-depth scene-depth-right" aria-hidden="true"></div>
    <div class="path-glow" aria-hidden="true"></div>

    <section class="title-scene">
      <section class="hero-panel">
        <span class="sign-post sign-post-left" aria-hidden="true"></span>
        <span class="sign-post sign-post-right" aria-hidden="true"></span>
        <div class="hero-content">
          <p class="eyebrow">Finance game</p>
          <h1><span>Marta's</span><span>18</span></h1>
          <div class="leaf-divider" aria-hidden="true">
            <span></span>
          </div>
          <p class="subtitle">The Smart Future Quest</p>
          <button id="start-btn" class="start-button" type="button">Start</button>
        </div>
      </section>
    </section>

    <div class="foreground-foliage" aria-hidden="true"></div>
  </main>

  <section id="dialogue-screen" class="scene dialogue-screen" style="display:none;">
    <div class="scene-bg"></div>

    <div class="character-container">
      <div class="marta-platform" aria-hidden="true"></div>
      <img
        id="marta-sprite"
        src="/marta.png"
        alt="Marta"
        class="marta-sprite"
        width="512"
        height="910"
      />
      <div class="character-nametag">Marta</div>
    </div>

    <div
      id="speech-box"
      class="speech-box"
      role="button"
      tabindex="0"
      aria-label="Continue dialogue"
    >
      <span class="speech-speaker">Marta</span>
      <div class="speech-box-inner">
        <p id="dialogue-text" class="dialogue-text"></p>
        <span id="next-arrow" class="next-arrow" style="display:none;">▼</span>
      </div>
    </div>
  </section>

  <section id="theory-screen" class="scene chapter-screen" style="display:none;">
    <div class="chapter-bg"></div>
    <div class="chapter-label">Chapter 1 · The Problem</div>

    <div class="theory-card">
      <div class="theory-badge">📘 Theory</div>
      <h2 class="theory-title">What Is Inflation?</h2>

      <p class="theory-body">
        Simple explanation:
      </p>

      <ul class="theory-list">
        <li>Prices go up over time.</li>
        <li>Money stays the same.</li>
        <li>So your money buys LESS.</li>
      </ul>

      <div class="inflation-visual">
        <div class="inflation-row">
          <span class="inf-year">2026</span>
          <div class="inf-bar-wrap">
            <div class="inf-bar full">
              <span class="inf-label">1000€</span>
            </div>
          </div>
        </div>

        <div class="inflation-row">
          <span class="inf-year">2036</span>
          <div class="inf-bar-wrap">
            <div class="inf-bar shrunk">
              <span class="inf-label">~800€ value</span>
            </div>
          </div>
          <span class="inf-loss">-20%</span>
        </div>
      </div>

      <p class="theory-footnote">at ~2-3% inflation per year</p>

      <button class="btn-continue" id="theory-continue-btn" type="button">Got it →</button>
    </div>

    <div class="character-container classroom-character">
      <img
        id="theory-character-sprite"
        src="/blathers.webp"
        alt="Blathers"
        class="marta-sprite blathers-sprite classroom-sprite"
      />
    </div>

    <div
      id="theory-speech-box"
      class="speech-box theory-speech-box"
      role="button"
      tabindex="0"
      aria-label="Continue classroom lesson"
    >
      <span class="speech-speaker">Blathers</span>
      <div class="speech-box-inner">
        <p id="theory-dialogue-text" class="dialogue-text"></p>
        <span id="theory-next-arrow" class="next-arrow" style="display:none;">â–¼</span>
      </div>
    </div>
  </section>

  <section id="quiz-screen" class="scene chapter-screen" style="display:none;">
    <div class="chapter-bg"></div>
    <div class="chapter-label">Quiz Time 🎮</div>

    <div class="quiz-card">
      <div id="quiz-badge" class="theory-badge">Question 1</div>

      <p id="quiz-question" class="quiz-question">
        If inflation is positive and the amount of money remains unchanged, what happens to purchasing power?
      </p>

      <div class="quiz-options" id="quiz-options">
        <button class="quiz-btn" data-answer="wrong" type="button">A) It increases</button>
        <button class="quiz-btn" data-answer="wrong" type="button">B) It remains constant</button>
        <button class="quiz-btn" data-answer="correct" type="button">C) It decreases</button>
      </div>

      <div class="score-display inline-score-display">
        Score: <span>0</span> coins
      </div>
    </div>

    <div id="result-overlay" class="result-overlay" style="display:none;">
      <div class="result-box">
        <div id="result-icon" class="result-icon"></div>
        <p id="result-msg" class="result-msg"></p>
        <div class="mini-speech-box">
          <span class="speech-speaker">Isabelle</span>
          <p id="result-marta-line" class="result-marta-line"></p>
        </div>
        <button class="btn-continue" id="result-continue-btn" type="button">Continue →</button>
      </div>
    </div>

    <img src="/isabelle.png" class="marta-corner classroom-guide quiz-guide" alt="Isabelle" width="150" height="274" />
  </section>

  <section id="plaza-screen" class="scene plaza-screen" style="display:none;">
    <div class="scene-bg"></div>

    <div id="conversion-counter" class="conversion-counter" aria-label="Coin to euro conversion">
      <span class="conversion-coin-value">
        <img class="conversion-coin-icon" src="/coin.png" alt="" />
        <span class="conversion-euro-icon" aria-hidden="true">€</span>
        <span>1000</span>
      </span>
    </div>

    <div id="conversion-characters" class="conversion-characters" aria-hidden="true">
      <img src="/mariona.png" alt="" class="conversion-character conversion-mariona" />
      <img src="/marta.png" alt="" class="conversion-character conversion-marta" />
      <img src="/marc.png" alt="" class="conversion-character conversion-marc" />
    </div>

    <div class="character-container plaza-character">
      <img
        id="nook-sprite"
        src="/tomnook.webp"
        alt="Tom Nook"
        class="marta-sprite nook-sprite"
      />
    </div>

    <div
      id="nook-speech-box"
      class="speech-box nook-speech-box"
      role="button"
      tabindex="0"
      aria-label="Continue Tom Nook dialogue"
    >
      <span class="speech-speaker">Tom Nook</span>
      <div class="speech-box-inner">
        <p id="nook-dialogue-text" class="dialogue-text"></p>
        <span id="nook-next-arrow" class="next-arrow" style="display:none;">Ã¢â€“Â¼</span>
      </div>
    </div>
  </section>

  <section id="end-screen" class="scene-root end-screen" style="display:none;">
    <div class="world-art" aria-hidden="true"></div>
    <div class="world-light" aria-hidden="true"></div>
    <div class="end-message">
      <p class="eyebrow">Marta's 18</p>
      <h2>The End</h2>
      <p>You learned the basics. Now the next decision is real.</p>
    </div>
  </section>
`

const landingScreen = document.getElementById('landing-screen') as HTMLElement
const dialogueScreen = document.getElementById('dialogue-screen') as HTMLElement
const theoryScreen = document.getElementById('theory-screen') as HTMLElement
const quizScreen = document.getElementById('quiz-screen') as HTMLElement
const plazaScreen = document.getElementById('plaza-screen') as HTMLElement
const endScreen = document.getElementById('end-screen') as HTMLElement
const characterSprite = document.getElementById('marta-sprite') as HTMLImageElement
const startBtn = document.getElementById('start-btn') as HTMLButtonElement
const speechBox = document.getElementById('speech-box') as HTMLDivElement
const speechSpeaker = speechBox.querySelector('.speech-speaker') as HTMLSpanElement
const dialogueText = document.getElementById('dialogue-text') as HTMLParagraphElement
const nextArrow = document.getElementById('next-arrow') as HTMLSpanElement
const theorySpeechBox = document.getElementById('theory-speech-box') as HTMLDivElement
const theorySpeechSpeaker = theorySpeechBox.querySelector('.speech-speaker') as HTMLSpanElement
const theoryCharacterSprite = document.getElementById('theory-character-sprite') as HTMLImageElement
const theoryDialogueText = document.getElementById('theory-dialogue-text') as HTMLParagraphElement
const theoryNextArrow = document.getElementById('theory-next-arrow') as HTMLSpanElement
const globalCoinCounter = document.getElementById('global-coin-counter') as HTMLDivElement
const resultOverlay = document.getElementById('result-overlay') as HTMLDivElement
const resultContinueBtn = document.getElementById('result-continue-btn') as HTMLButtonElement
const scoreValue = document.getElementById('score-value') as HTMLSpanElement
const quizBadge = document.getElementById('quiz-badge') as HTMLDivElement
const quizQuestion = document.getElementById('quiz-question') as HTMLParagraphElement
const nookSpeechBox = document.getElementById('nook-speech-box') as HTMLDivElement
const nookSpeechSpeaker = nookSpeechBox.querySelector('.speech-speaker') as HTMLSpanElement
const nookSprite = document.getElementById('nook-sprite') as HTMLImageElement
const nookDialogueText = document.getElementById('nook-dialogue-text') as HTMLParagraphElement
const nookNextArrow = document.getElementById('nook-next-arrow') as HTMLSpanElement
const conversionCounter = document.getElementById('conversion-counter') as HTMLDivElement

let typingTimer: number | undefined
let theoryTypingTimer: number | undefined
let nookTypingTimer: number | undefined
let activeDialogueLines: DialogueLine[] = DIALOGUE_LINES
let activeTheoryLines: DialogueLine[] = THEORY_LINES
let activeNookLines: DialogueLine[] = NOOK_LINES
let activeQuiz = QUIZ_1
let currentQuizRoute = '/3'
let currentStoryNextRoute = '/5'
let currentTheoryLine = 0
let currentNookLine = 0

function transitionTo(fromScreen: HTMLElement, toScreen: HTMLElement, afterShow?: () => void) {
  fromScreen.classList.remove('fade-in')
  fromScreen.classList.add('fade-out')

  window.setTimeout(() => {
    fromScreen.style.display = 'none'
    fromScreen.classList.remove('fade-out')
    toScreen.style.display = 'flex'
    toScreen.classList.add('fade-in')
    afterShow?.()
  }, 400)
}

function setRoute(path: string, replace = false) {
  if (window.location.pathname === path) return
  const method = replace ? 'replaceState' : 'pushState'
  window.history[method](null, '', path)
}

function clearTypingTimers() {
  if (typingTimer !== undefined) window.clearTimeout(typingTimer)
  if (theoryTypingTimer !== undefined) window.clearTimeout(theoryTypingTimer)
  if (nookTypingTimer !== undefined) window.clearTimeout(nookTypingTimer)
}

function hideAllScenes() {
  clearTypingTimers()
  ;[landingScreen, dialogueScreen, theoryScreen, quizScreen, plazaScreen, endScreen].forEach((screen) => {
    screen.style.display = 'none'
    screen.classList.remove('fade-in', 'fade-out')
  })
  plazaScreen.classList.remove('conversion-screen')
  conversionCounter.classList.remove('is-referenced')
  conversionCounter.classList.remove('is-euros')
  resultOverlay.style.display = 'none'
}

function setCoins(value: number) {
  gameState.score = value
  scoreValue.textContent = String(value)
}

function showLandingRoute() {
  hideAllScenes()
  setCoins(0)
  globalCoinCounter.classList.add('is-hidden')
  landingScreen.style.display = 'flex'
}

function showHomeRoute() {
  hideAllScenes()
  setCoins(0)
  globalCoinCounter.classList.add('is-hidden')
  dialogueScreen.style.display = 'flex'
  startDialogue(DIALOGUE_LINES)
}

function showClassroomRoute() {
  hideAllScenes()
  setCoins(0)
  globalCoinCounter.classList.add('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(THEORY_LINES, QUIZ_1, '/3')
}

function showQuizRoute() {
  hideAllScenes()
  setCoins(0)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_1)
  resetQuizForRetry()
}

function showSecondClassroomRoute() {
  hideAllScenes()
  setCoins(100)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(REAL_RETURN_LINES, QUIZ_2, '/6')
}

function showSecondQuizRoute() {
  hideAllScenes()
  setCoins(100)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_2)
  resetQuizForRetry()
}

function showShopRoute() {
  hideAllScenes()
  setCoins(200)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove(
    'wallstreet-screen',
    'market-screen',
    'orchard-screen',
    'museumhall-screen',
    'office-screen',
    'sunsetbeach-screen',
  )
  plazaScreen.classList.add('shop-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(SHOP_LINES, '/8')
}

function showOpportunityClassroomRoute() {
  hideAllScenes()
  setCoins(200)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(OPPORTUNITY_COST_LINES, QUIZ_3, '/9')
}

function showThirdQuizRoute() {
  hideAllScenes()
  setCoins(200)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_3)
  resetQuizForRetry()
}

function showWallStreetRoute() {
  hideAllScenes()
  setCoins(300)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
  plazaScreen.classList.add('wallstreet-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(WALL_STREET_LINES, '/11')
}

function showRiskClassroomRoute() {
  hideAllScenes()
  setCoins(300)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(RISK_RETURN_LINES, QUIZ_4, '/12')
}

function showFourthQuizRoute() {
  hideAllScenes()
  setCoins(300)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_4)
  resetQuizForRetry()
}

function showMarketRoute() {
  hideAllScenes()
  setCoins(400)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'orchard-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
  plazaScreen.classList.add('market-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(MARKET_LINES, '/14')
}

function showIdiosyncraticClassroomRoute() {
  hideAllScenes()
  setCoins(400)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(IDIOSYNCRATIC_RISK_LINES, QUIZ_5, '/15')
}

function showFifthQuizRoute() {
  hideAllScenes()
  setCoins(400)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_5)
  resetQuizForRetry()
}

function showOrchardRoute() {
  hideAllScenes()
  setCoins(500)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
  plazaScreen.classList.add('orchard-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(ORCHARD_LINES, '/17')
}

function showDiversificationClassroomRoute() {
  hideAllScenes()
  setCoins(500)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(DIVERSIFICATION_LINES, QUIZ_6, '/18')
}

function showSixthQuizRoute() {
  hideAllScenes()
  setCoins(500)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_6)
  resetQuizForRetry()
}

function showMuseumHallRoute() {
  hideAllScenes()
  setCoins(600)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'office-screen', 'sunsetbeach-screen')
  plazaScreen.classList.add('museumhall-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(MUSEUM_HALL_LINES, '/20')
}

function showIndexClassroomRoute() {
  hideAllScenes()
  setCoins(600)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(INDEX_LINES, QUIZ_7, '/21')
}

function showSeventhQuizRoute() {
  hideAllScenes()
  setCoins(600)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_7)
  resetQuizForRetry()
}

function showOfficeRoute() {
  hideAllScenes()
  setCoins(700)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'sunsetbeach-screen')
  plazaScreen.classList.add('office-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(OFFICE_LINES, '/23')
}

function showIndexFundClassroomRoute() {
  hideAllScenes()
  setCoins(700)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(INDEX_FUND_LINES, QUIZ_8, '/24')
}

function showEighthQuizRoute() {
  hideAllScenes()
  setCoins(700)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_8)
  resetQuizForRetry()
}

function showSunsetBeachRoute() {
  hideAllScenes()
  setCoins(800)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
  plazaScreen.classList.add('sunsetbeach-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(SUNSET_BEACH_LINES, '/26')
}

function showCompoundClassroomRoute() {
  hideAllScenes()
  setCoins(800)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(COMPOUND_INTEREST_LINES, QUIZ_9, '/27')
}

function showNinthQuizRoute() {
  hideAllScenes()
  setCoins(800)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_9)
  resetQuizForRetry()
}

function showFinalReflectionRoute() {
  hideAllScenes()
  setCoins(900)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
  plazaScreen.classList.add('sunsetbeach-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(FINAL_REFLECTION_LINES, '/29')
}

function showFinalStrategyClassroomRoute() {
  hideAllScenes()
  setCoins(900)
  globalCoinCounter.classList.remove('is-hidden')
  theoryScreen.style.display = 'flex'
  startTheoryDialogue(FINAL_STRATEGY_LINES, QUIZ_10, '/30')
}

function showFinalQuizRoute() {
  hideAllScenes()
  setCoins(900)
  globalCoinCounter.classList.remove('is-hidden')
  quizScreen.style.display = 'flex'
  loadQuiz(QUIZ_10)
  resetQuizForRetry()
}

function showFinalEmotionalRoute() {
  hideAllScenes()
  setCoins(1000)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
  plazaScreen.classList.add('sunsetbeach-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(FINAL_EMOTIONAL_LINES, '/32')
}

function showCoinsToEurosRoute() {
  hideAllScenes()
  setCoins(1000)
  globalCoinCounter.classList.add('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
  plazaScreen.classList.add('sunsetbeach-screen', 'conversion-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(COINS_TO_EUROS_LINES, '/33')
}

function showEndRoute() {
  hideAllScenes()
  setCoins(1000)
  globalCoinCounter.classList.add('is-hidden')
  endScreen.style.display = 'flex'
  endScreen.classList.add('fade-in')
}

function showPlazaRoute() {
  hideAllScenes()
  setCoins(100)
  globalCoinCounter.classList.remove('is-hidden')
  plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
  plazaScreen.style.display = 'flex'
  startNookDialogue(NOOK_LINES, '/5')
}

function loadQuiz(quiz: QuizConfig) {
  activeQuiz = quiz
  quizBadge.textContent = quiz.badge
  quizQuestion.textContent = quiz.question
  const quizButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.quiz-btn'))
  quizButtons.forEach((button, index) => {
    const option = quiz.options[index]
    button.textContent = option.label
    button.dataset.answer = option.correct ? 'correct' : 'wrong'
    button.disabled = false
    button.style.display = 'block'
    button.classList.remove('correct', 'wrong')
  })
  resultOverlay.style.display = 'none'
}

function applyRoute(path = window.location.pathname) {
  switch (path) {
    case '/1':
      showHomeRoute()
      break
    case '/2':
      showClassroomRoute()
      break
    case '/3':
      showQuizRoute()
      break
    case '/4':
      showPlazaRoute()
      break
    case '/5':
      showSecondClassroomRoute()
      break
    case '/6':
      showSecondQuizRoute()
      break
    case '/7':
      showShopRoute()
      break
    case '/8':
      showOpportunityClassroomRoute()
      break
    case '/9':
      showThirdQuizRoute()
      break
    case '/10':
      showWallStreetRoute()
      break
    case '/11':
      showRiskClassroomRoute()
      break
    case '/12':
      showFourthQuizRoute()
      break
    case '/13':
      showMarketRoute()
      break
    case '/14':
      showIdiosyncraticClassroomRoute()
      break
    case '/15':
      showFifthQuizRoute()
      break
    case '/16':
      showOrchardRoute()
      break
    case '/17':
      showDiversificationClassroomRoute()
      break
    case '/18':
      showSixthQuizRoute()
      break
    case '/19':
      showMuseumHallRoute()
      break
    case '/20':
      showIndexClassroomRoute()
      break
    case '/21':
      showSeventhQuizRoute()
      break
    case '/22':
      showOfficeRoute()
      break
    case '/23':
      showIndexFundClassroomRoute()
      break
    case '/24':
      showEighthQuizRoute()
      break
    case '/25':
      showSunsetBeachRoute()
      break
    case '/26':
      showCompoundClassroomRoute()
      break
    case '/27':
      showNinthQuizRoute()
      break
    case '/28':
      showFinalReflectionRoute()
      break
    case '/29':
      showFinalStrategyClassroomRoute()
      break
    case '/30':
      showFinalQuizRoute()
      break
    case '/31':
      showFinalEmotionalRoute()
      break
    case '/32':
      showCoinsToEurosRoute()
      break
    case '/33':
      showEndRoute()
      break
    default:
      showLandingRoute()
      setRoute('/', true)
  }
}

function showQuizInClassroom() {
  setRoute(currentQuizRoute)
  loadQuiz(activeQuiz)
  theoryScreen.style.display = 'none'
  theoryScreen.classList.remove('fade-in', 'fade-out')
  quizScreen.style.display = 'flex'
  quizScreen.classList.remove('fade-in', 'fade-out')
}

function startDialogue(lines: DialogueLine[] = DIALOGUE_LINES) {
  activeDialogueLines = lines
  gameState.currentLine = 0
  showLine(gameState.currentLine)
}

function showLine(index: number) {
  const line = activeDialogueLines[index]

  speechSpeaker.textContent = line.speaker
  speechSpeaker.style.backgroundColor = line.color
  characterSprite.src = line.image
  characterSprite.alt = line.speaker
  characterSprite.classList.toggle('isabelle-sprite', line.speaker === 'Isabelle')

  nextArrow.style.display = 'none'
  nextArrow.textContent = '▼'
  dialogueText.textContent = ''
  gameState.phase = 'dialogue'
  let charIndex = 0
  let typing = true

  const typeNextChar = () => {
    if (charIndex < line.text.length) {
      dialogueText.textContent += line.text[charIndex]
      charIndex += 1
      typingTimer = window.setTimeout(typeNextChar, TYPING_SPEED)
    } else {
      typing = false
      nextArrow.style.display = 'block'

      if (index === activeDialogueLines.length - 1) {
        nextArrow.textContent = '▶'
      }
    }
  }

  ;(speechBox as HTMLDivElement & { dataset: DOMStringMap }).dataset.typing = 'true'
  ;(speechBox as HTMLDivElement & { dataset: DOMStringMap }).dataset.complete = 'false'

  const skipTyping = () => {
    if (!typing) return false
    if (typingTimer !== undefined) {
      window.clearTimeout(typingTimer)
    }
    typing = false
    dialogueText.textContent = line.text
    nextArrow.style.display = 'block'
    if (index === activeDialogueLines.length - 1) {
      nextArrow.textContent = '▶'
    }
    speechBox.dataset.typing = 'false'
    speechBox.dataset.complete = 'true'
    return true
  }

  speechBox.dataset.skipHandler = `${index}`
  ;(speechBox as HTMLDivElement & { skipTyping?: () => boolean }).skipTyping = skipTyping

  const wrappedTypeNextChar = () => {
    if (charIndex < line.text.length) {
      dialogueText.textContent += line.text[charIndex]
      charIndex += 1
      typingTimer = window.setTimeout(wrappedTypeNextChar, TYPING_SPEED)
    } else {
      typing = false
      speechBox.dataset.typing = 'false'
      speechBox.dataset.complete = 'true'
      nextArrow.style.display = 'block'
      if (index === activeDialogueLines.length - 1) {
        nextArrow.textContent = '▶'
      }
    }
  }

  typingTimer = window.setTimeout(wrappedTypeNextChar, TYPING_SPEED)
}

function startTheoryDialogue(lines: DialogueLine[] = THEORY_LINES, quiz: QuizConfig = QUIZ_1, quizRoute = '/3') {
  activeTheoryLines = lines
  activeQuiz = quiz
  currentQuizRoute = quizRoute
  if (lines === REAL_RETURN_LINES && gameState.score < 100) {
    setCoins(100)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === OPPORTUNITY_COST_LINES && gameState.score < 200) {
    setCoins(200)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === RISK_RETURN_LINES && gameState.score < 300) {
    setCoins(300)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === IDIOSYNCRATIC_RISK_LINES && gameState.score < 400) {
    setCoins(400)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === DIVERSIFICATION_LINES && gameState.score < 500) {
    setCoins(500)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === INDEX_LINES && gameState.score < 600) {
    setCoins(600)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === INDEX_FUND_LINES && gameState.score < 700) {
    setCoins(700)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === COMPOUND_INTEREST_LINES && gameState.score < 800) {
    setCoins(800)
    globalCoinCounter.classList.remove('is-hidden')
  }
  if (lines === FINAL_STRATEGY_LINES && gameState.score < 900) {
    setCoins(900)
    globalCoinCounter.classList.remove('is-hidden')
  }
  currentTheoryLine = 0
  showTheoryLine(currentTheoryLine)
}

function revealCoinCounterIfReady(index: number) {
  if (
    activeTheoryLines === THEORY_LINES &&
    (index === COIN_COUNTER_REVEAL_INDEX || activeTheoryLines[index]?.text.includes('counter at the top'))
  ) {
    globalCoinCounter.classList.remove('is-hidden')
  }
}

function showTheoryLine(index: number) {
  const line = activeTheoryLines[index]

  theorySpeechSpeaker.textContent = line.speaker
  theorySpeechSpeaker.style.backgroundColor = line.color
  theoryCharacterSprite.src = line.image
  theoryCharacterSprite.alt = line.speaker
  theoryCharacterSprite.classList.toggle('blathers-sprite', line.speaker === 'Blathers')
  theoryCharacterSprite.classList.toggle('isabelle-sprite', line.speaker === 'Isabelle')
  theoryCharacterSprite.classList.toggle('theory-marta-sprite', line.speaker === 'Marta')
  theoryNextArrow.style.display = 'none'
  theoryNextArrow.textContent = 'â–¼'
  theoryDialogueText.textContent = ''
  gameState.phase = 'theory'
  let charIndex = 0
  let typing = true

  theorySpeechBox.dataset.typing = 'true'
  theorySpeechBox.dataset.complete = 'false'

  const skipTyping = () => {
    if (!typing) return false
    if (theoryTypingTimer !== undefined) {
      window.clearTimeout(theoryTypingTimer)
    }
    typing = false
    theoryDialogueText.textContent = line.text
    theoryNextArrow.style.display = 'block'
    if (index === activeTheoryLines.length - 1) {
      theoryNextArrow.textContent = 'â–¶'
    }
    revealCoinCounterIfReady(index)
    theorySpeechBox.dataset.typing = 'false'
    theorySpeechBox.dataset.complete = 'true'
    return true
  }

  ;(theorySpeechBox as HTMLDivElement & { skipTyping?: () => boolean }).skipTyping = skipTyping

  const typeNextChar = () => {
    if (charIndex < line.text.length) {
      theoryDialogueText.textContent += line.text[charIndex]
      charIndex += 1
      theoryTypingTimer = window.setTimeout(typeNextChar, TYPING_SPEED)
    } else {
      typing = false
      revealCoinCounterIfReady(index)
      theorySpeechBox.dataset.typing = 'false'
      theorySpeechBox.dataset.complete = 'true'
      theoryNextArrow.style.display = 'block'
      if (index === activeTheoryLines.length - 1) {
        theoryNextArrow.textContent = 'â–¶'
      }
    }
  }

  theoryTypingTimer = window.setTimeout(typeNextChar, TYPING_SPEED)
}

function advanceTheoryDialogue() {
  const skippableBox = theorySpeechBox as HTMLDivElement & { skipTyping?: () => boolean }
  if (theorySpeechBox.dataset.typing === 'true' && skippableBox.skipTyping?.()) {
    return
  }

  currentTheoryLine += 1

  if (currentTheoryLine < activeTheoryLines.length) {
    showTheoryLine(currentTheoryLine)
  } else {
    theoryNextArrow.style.display = 'none'
    gameState.phase = 'quiz'
    showQuizInClassroom()
  }
}

function showResult(isCorrect: boolean) {
  gameState.phase = 'result'
  const icon = document.getElementById('result-icon') as HTMLDivElement
  const msg = document.getElementById('result-msg') as HTMLParagraphElement
  const resultSpeaker = resultOverlay.querySelector('.speech-speaker') as HTMLSpanElement
  const martaLine = document.getElementById('result-marta-line') as HTMLParagraphElement
  const rewardSpeaker =
    activeQuiz === QUIZ_4 ||
    activeQuiz === QUIZ_5 ||
    activeQuiz === QUIZ_6 ||
    activeQuiz === QUIZ_7 ||
    activeQuiz === QUIZ_8 ||
    activeQuiz === QUIZ_9 ||
    activeQuiz === QUIZ_10
      ? CHARACTERS.timmyTommy
      : CHARACTERS.isabelle

  resultOverlay.dataset.correct = String(isCorrect)
  resultSpeaker.textContent = rewardSpeaker.speaker
  resultSpeaker.style.backgroundColor = rewardSpeaker.color

  if (isCorrect) {
    icon.textContent = '🎉'
    msg.textContent = activeQuiz === QUIZ_10 ? "You've reached €1000!" : '+100 coins earned!'
    martaLine.textContent =
      activeQuiz === QUIZ_4
        ? '"Nice! You\'re starting to think like an investor."'
        : activeQuiz === QUIZ_5
          ? '"Exactly! Don\'t put everything in one place."'
          : activeQuiz === QUIZ_6
            ? '"Exactly! Spreading risk makes the whole plan stronger."'
            : activeQuiz === QUIZ_7
              ? '"Exactly! An index helps you track the market as a group."'
              : activeQuiz === QUIZ_8
                ? '"Exactly! Simple, diversified, and efficient."'
                : activeQuiz === QUIZ_9
                  ? '"Exactly! Growth on growth makes a huge difference over time."'
                  : activeQuiz === QUIZ_10
                    ? '"You did it!"'
        : '"Exactly. You earned 100 coins!"'
    resultContinueBtn.textContent = 'Continue →'
  } else {
    icon.textContent = '💸'
    msg.textContent = '0 coins earned'
    martaLine.textContent = '"Try again. Inflation means your money buys less over time."'
    resultContinueBtn.textContent = 'Retry'
  }

  resultOverlay.style.display = 'flex'
}

function resetQuizForRetry() {
  const quizButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.quiz-btn'))
  quizButtons.forEach((button) => {
    button.disabled = false
    button.classList.remove('correct', 'wrong')
  })
  resultOverlay.style.display = 'none'
  gameState.phase = 'quiz'
}

function startNookDialogue(lines: DialogueLine[] = NOOK_LINES, nextRoute = '/5') {
  activeNookLines = lines
  currentStoryNextRoute = nextRoute
  currentNookLine = 0
  showNookLine(currentNookLine)
}

function showNookLine(index: number) {
  const line = activeNookLines[index]

  nookSpeechSpeaker.textContent = line.speaker
  nookSpeechSpeaker.style.backgroundColor = line.color
  nookSprite.src = line.image
  nookSprite.alt = line.speaker
  nookSprite.classList.toggle('nook-sprite', line.speaker === 'Tom Nook')
  nookSprite.classList.toggle('plaza-marta-sprite', line.speaker === 'Marta')
  nookSprite.classList.toggle('timmy-tommy-sprite', line.speaker === 'Timmy & Tommy')
  nookSprite.classList.toggle('kk-sprite', line.speaker === 'K.K. Slider')
  nookSprite.classList.toggle('villager-sprite', line.speaker === 'Villager')
  nookSprite.classList.toggle('isabelle-sprite', line.speaker === 'Isabelle')
  nookSprite.classList.toggle('mariona-sprite', line.speaker === 'Mariona')
  nookSprite.classList.toggle('marc-sprite', line.speaker === 'Marc')
  conversionCounter.classList.toggle(
    'is-referenced',
    activeNookLines === COINS_TO_EUROS_LINES &&
      /coins|value|convert|money|euros/i.test(line.text),
  )
  conversionCounter.classList.toggle(
    'is-euros',
    conversionCounter.classList.contains('is-euros') ||
      (activeNookLines === COINS_TO_EUROS_LINES &&
        line.speaker !== 'Marta' &&
        /real euros|real value|real money|outside the game/i.test(line.text)),
  )
  nookNextArrow.style.display = 'none'
  nookNextArrow.textContent = 'Ã¢â€“Â¼'
  nookDialogueText.textContent = ''
  gameState.phase = 'plaza'
  let charIndex = 0
  let typing = true

  nookSpeechBox.dataset.typing = 'true'
  nookSpeechBox.dataset.complete = 'false'

  const skipTyping = () => {
    if (!typing) return false
    if (nookTypingTimer !== undefined) {
      window.clearTimeout(nookTypingTimer)
    }
    typing = false
    nookDialogueText.textContent = line.text
    nookNextArrow.style.display = 'block'
    if (index === activeNookLines.length - 1) {
      nookNextArrow.textContent = 'Ã¢â€“Â¶'
    }
    nookSpeechBox.dataset.typing = 'false'
    nookSpeechBox.dataset.complete = 'true'
    return true
  }

  ;(nookSpeechBox as HTMLDivElement & { skipTyping?: () => boolean }).skipTyping = skipTyping

  const typeNextChar = () => {
    if (charIndex < line.text.length) {
      nookDialogueText.textContent += line.text[charIndex]
      charIndex += 1
      nookTypingTimer = window.setTimeout(typeNextChar, TYPING_SPEED)
    } else {
      typing = false
      nookSpeechBox.dataset.typing = 'false'
      nookSpeechBox.dataset.complete = 'true'
      nookNextArrow.style.display = 'block'
      if (index === activeNookLines.length - 1) {
        nookNextArrow.textContent = 'Ã¢â€“Â¶'
      }
    }
  }

  nookTypingTimer = window.setTimeout(typeNextChar, TYPING_SPEED)
}

function advanceNookDialogue() {
  const skippableBox = nookSpeechBox as HTMLDivElement & { skipTyping?: () => boolean }
  if (nookSpeechBox.dataset.typing === 'true' && skippableBox.skipTyping?.()) {
    return
  }

  currentNookLine += 1

  if (currentNookLine < activeNookLines.length) {
    showNookLine(currentNookLine)
  } else {
    nookNextArrow.style.display = 'none'
    setRoute(currentStoryNextRoute)
    if (currentStoryNextRoute === '/8') {
      transitionTo(plazaScreen, theoryScreen, () =>
        startTheoryDialogue(OPPORTUNITY_COST_LINES, QUIZ_3, '/9'),
      )
    } else if (currentStoryNextRoute === '/11') {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(RISK_RETURN_LINES, QUIZ_4, '/12'))
    } else if (currentStoryNextRoute === '/14') {
      transitionTo(plazaScreen, theoryScreen, () =>
        startTheoryDialogue(IDIOSYNCRATIC_RISK_LINES, QUIZ_5, '/15'),
      )
    } else if (currentStoryNextRoute === '/17') {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(DIVERSIFICATION_LINES, QUIZ_6, '/18'))
    } else if (currentStoryNextRoute === '/20') {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(INDEX_LINES, QUIZ_7, '/21'))
    } else if (currentStoryNextRoute === '/23') {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(INDEX_FUND_LINES, QUIZ_8, '/24'))
    } else if (currentStoryNextRoute === '/26') {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(COMPOUND_INTEREST_LINES, QUIZ_9, '/27'))
    } else if (currentStoryNextRoute === '/29') {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(FINAL_STRATEGY_LINES, QUIZ_10, '/30'))
    } else if (currentStoryNextRoute === '/32') {
      setRoute('/32')
      showCoinsToEurosRoute()
    } else if (currentStoryNextRoute === '/33') {
      setRoute('/33')
      transitionTo(plazaScreen, endScreen, showEndRoute)
    } else {
      transitionTo(plazaScreen, theoryScreen, () => startTheoryDialogue(REAL_RETURN_LINES, QUIZ_2, '/6'))
    }
  }
}

function advanceDialogue() {
  const skippableBox = speechBox as HTMLDivElement & { skipTyping?: () => boolean }
  if (speechBox.dataset.typing === 'true' && skippableBox.skipTyping?.()) {
    return
  }

  gameState.currentLine += 1

  if (gameState.currentLine < activeDialogueLines.length) {
    showLine(gameState.currentLine)
  } else {
    nextArrow.style.display = 'none'
    gameState.phase = 'theory'
    setRoute('/2')
    transitionTo(dialogueScreen, theoryScreen, startTheoryDialogue)
  }
}

startBtn.addEventListener('click', () => {
  setRoute('/1')
  landingScreen.classList.add('fade-out')

  window.setTimeout(() => {
    landingScreen.style.display = 'none'
    dialogueScreen.style.display = 'flex'
    dialogueScreen.classList.remove('fade-out')
    dialogueScreen.classList.add('fade-in')
    startDialogue(DIALOGUE_LINES)
  }, 400)
})

speechBox.addEventListener('click', advanceDialogue)

speechBox.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    advanceDialogue()
  }
})

theorySpeechBox.addEventListener('click', advanceTheoryDialogue)

theorySpeechBox.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    advanceTheoryDialogue()
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') {
    return
  }

  if (dialogueScreen.style.display !== 'none') {
    event.preventDefault()
    advanceDialogue()
  } else if (theoryScreen.style.display !== 'none') {
    event.preventDefault()
    advanceTheoryDialogue()
  } else if (plazaScreen.style.display !== 'none') {
    event.preventDefault()
    advanceNookDialogue()
  }
})

resultContinueBtn.addEventListener('click', () => {
  if (resultOverlay.dataset.correct === 'false') {
    resetQuizForRetry()
  } else {
    resultOverlay.style.display = 'none'
    if (activeQuiz === QUIZ_1) {
      setRoute('/4')
      plazaScreen.classList.remove(
        'shop-screen',
        'wallstreet-screen',
        'market-screen',
        'orchard-screen',
        'museumhall-screen',
        'office-screen',
        'sunsetbeach-screen',
      )
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(NOOK_LINES, '/5'))
    } else if (activeQuiz === QUIZ_2) {
      setRoute('/7')
      plazaScreen.classList.remove('wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
      plazaScreen.classList.add('shop-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(SHOP_LINES, '/8'))
    } else if (activeQuiz === QUIZ_3) {
      setRoute('/10')
      plazaScreen.classList.remove('shop-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
      plazaScreen.classList.add('wallstreet-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(WALL_STREET_LINES, '/11'))
    } else if (activeQuiz === QUIZ_4) {
      setRoute('/13')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'orchard-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
      plazaScreen.classList.add('market-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(MARKET_LINES, '/14'))
    } else if (activeQuiz === QUIZ_5) {
      setRoute('/16')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'museumhall-screen', 'office-screen', 'sunsetbeach-screen')
      plazaScreen.classList.add('orchard-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(ORCHARD_LINES, '/17'))
    } else if (activeQuiz === QUIZ_6) {
      setRoute('/19')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'office-screen', 'sunsetbeach-screen')
      plazaScreen.classList.add('museumhall-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(MUSEUM_HALL_LINES, '/20'))
    } else if (activeQuiz === QUIZ_7) {
      setRoute('/22')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'sunsetbeach-screen')
      plazaScreen.classList.add('office-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(OFFICE_LINES, '/23'))
    } else if (activeQuiz === QUIZ_8) {
      setRoute('/25')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
      plazaScreen.classList.add('sunsetbeach-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(SUNSET_BEACH_LINES, '/26'))
    } else if (activeQuiz === QUIZ_9) {
      setRoute('/28')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
      plazaScreen.classList.add('sunsetbeach-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(FINAL_REFLECTION_LINES, '/29'))
    } else if (activeQuiz === QUIZ_10) {
      setRoute('/31')
      plazaScreen.classList.remove('shop-screen', 'wallstreet-screen', 'market-screen', 'orchard-screen', 'museumhall-screen', 'office-screen')
      plazaScreen.classList.add('sunsetbeach-screen')
      transitionTo(quizScreen, plazaScreen, () => startNookDialogue(FINAL_EMOTIONAL_LINES, '/32'))
    } else {
      resultOverlay.style.display = 'none'
    }
  }
})

nookSpeechBox.addEventListener('click', advanceNookDialogue)

nookSpeechBox.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    advanceNookDialogue()
  }
})

document.querySelectorAll<HTMLButtonElement>('.quiz-btn').forEach((button) => {
  button.addEventListener('click', () => {
    if (gameState.phase !== 'quiz') {
      return
    }

    const quizButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.quiz-btn'))
    const isCorrect = button.dataset.answer === 'correct'

    quizButtons.forEach((quizButton) => {
      quizButton.disabled = true
      if (quizButton.dataset.answer === 'correct') {
        quizButton.classList.add('correct')
      } else {
        quizButton.classList.add('wrong')
      }
    })

    if (isCorrect) {
      gameState.score += 100
      scoreValue.textContent = String(gameState.score)
    }

    window.setTimeout(() => showResult(isCorrect), 600)
  })
})

window.addEventListener('popstate', () => applyRoute())

applyRoute()
