import { MARKET_FACTS, PRODUCT_FACTS, formatInr } from './facts';

export const COPY = {
  header: {
    wordmark: 'dash.',
    context: 'Echo for runners'
  },
  hero: {
    h1: 'Run without stopping. Just say “Hey Echo.”',
    line: 'Built for Indian runners and cyclists: Dash Echo logs runs, checks your plate and cues recovery, hands-free.',
    cta: 'Buy now',
    trustItems: [
      PRODUCT_FACTS.shippingSpeed.value,
      PRODUCT_FACTS.replacement.value,
      PRODUCT_FACTS.warranty.value,
      PRODUCT_FACTS.paymentMethod.value
    ]
  },
  problem: {
    h2: 'Every run has the same three interruptions.',
    audienceLead: 'Built for runners and cyclists who train regularly and still carry a phone on every route.',
    statements: [
      'You stop to check your phone. Pace gone, rhythm gone, one thumb on an armband.',
      'Earbuds shut out the road. Bells, horns and scooters arrive before you hear them.',
      'By evening, the details vanish. Which knee was it? What did you eat? What’s tomorrow’s session?'
    ],
    quotesTitle: 'What runners told me',
    statLine: MARKET_FACTS.indiaRacers.value,
    statSourceLabel: MARKET_FACTS.indiaRacers.sourceLabel,
    statSourceUrl: MARKET_FACTS.indiaRacers.sourceUrl
  },
  demo: {
    h2: 'Ask Echo what’s on your plate.',
    sub: 'A concept for runners. Say it, snap it, get the number.',
    conceptLabel: 'Concept demo. Scripted, not live AI.',
    idleCaption: 'Tap the glasses and say it.',
    userLine: '“Hey Echo, tell me the protein in this.”',
    photoChip: 'Photo taken',
    disclaimer: 'Protein is an estimate from visible portions. It isn’t nutrition or medical advice.',
    controls: {
      play: 'Play demo',
      pause: 'Pause',
      resume: 'Resume',
      replay: 'Replay',
      listen: 'Listen',
      stopAudio: 'Stop audio',
      switchToLow: 'Try another plate',
      switchToMain: 'Back to egg plate'
    }
  },
  day: {
    h2: 'Your day, hands-free.',
    beats: [
      {
        time: '5:30 am',
        title: 'Log the run without breaking stride',
        userText: '“Hey Echo, log 8K easy. Left knee tight. Remind me to foam roll tonight.”',
        echoText: 'Echo: “Logged. Reminder set for 9 pm.”',
        phoneStatus: 'Run log saved · 8 km easy · Note: left knee tight',
        outcome: 'Outcome: no stopping, pace intact, tight knee noted before you shower.'
      },
      {
        time: '8:00 am',
        title: 'Check your breakfast plate',
        userText: '“Hey Echo, tell me the protein in this.”',
        echoText: 'Snap your plate, hear the protein.',
        phoneStatus: 'Breakfast log · ~18 g protein (15–21 g estimate)',
        outcome: 'Outcome: one still photo, spoken range in your ear, meal logged automatically.',
        linkHref: '#demo',
        linkLabel: 'See the plate demo'
      },
      {
        time: '9:00 pm',
        title: 'Recovery nudge on your phone',
        userText: 'Phone notification from morning run log',
        echoText: '“Time to foam roll that knee. Ten minutes.”',
        phoneStatus: 'Reminder fired · 10 min left-knee foam roll',
        outcome: 'Outcome: morning training details still show up when recovery happens.'
      }
    ]
  },
  whyEcho: {
    h2: 'Built for the way you run.',
    tiles: [
      {
        id: 'open-ear',
        title: 'Open-ear speakers',
        detail: 'Hear Echo and the traffic together.',
        meta: PRODUCT_FACTS.audio.value,
        imageKey: 'col-03' as const
      },
      {
        id: 'camera',
        title: '8MP camera',
        detail: 'Photograph a plate or a route board without stopping.',
        meta: PRODUCT_FACTS.camera.value,
        imageKey: 'col-02' as const
      },
      {
        id: 'water',
        title: 'Sweat and rain safe',
        detail: 'Splash and sweat resistant. Don’t submerge.',
        meta: PRODUCT_FACTS.waterResistance.value,
        imageKey: 'col-04' as const
      },
      {
        id: 'battery',
        title: 'Up to 8 hours',
        detail: 'Magnetic fast charging cable in the box.',
        meta: PRODUCT_FACTS.battery.value,
        imageKey: 'col-01' as const
      },
      {
        id: 'rx',
        title: 'Prescription ready',
        detail: 'Dash fits your lenses and keeps the warranty.',
        meta: 'Custom Rx support'
      },
      {
        id: 'mics',
        title: 'Dual mics',
        detail: 'Noise-cancelling mics for clear voice commands.',
        meta: PRODUCT_FACTS.range.value
      }
    ]
  },
  compare: {
    h2: 'How Echo compares.',
    echoName: 'Dash Echo',
    competitorName: MARKET_FACTS.competitorVanguard.name,
    rows: [
      {
        criterion: 'Price in India',
        echoValue: `${formatInr(PRODUCT_FACTS.salePriceInr.value)} sale price`,
        competitorValue: `${formatInr(MARKET_FACTS.competitorVanguard.launchPriceInr)} ${MARKET_FACTS.competitorVanguard.launchedNote}`
      },
      {
        criterion: 'Garmin and Strava sync',
        echoValue: 'Not yet',
        competitorValue: MARKET_FACTS.competitorVanguard.garminStravaSync
      },
      {
        criterion: 'Best for',
        echoValue: 'Everyday runners who want voice help at a lower price',
        competitorValue: 'Serious athletes who want the full sport kit'
      }
    ],
    note: 'Check current prices before buying.'
  },
  faq: {
    h2: 'Questions runners ask.',
    items: [
      {
        q: 'Does it film people?',
        a: 'In this running concept, Echo only photographs your food, gear and route boards. Don’t point it at people.'
      },
      {
        q: 'What works today?',
        a: 'The glasses and the “Hey Echo” assistant are real Dash products. The running app on this page is a proposal built for the Dash partner program. The demo is scripted and shaped like a Dash Actions app, which Dash is still developing.'
      },
      {
        q: 'Can I wear my power glasses?',
        a: 'Yes. Dash fits prescription lenses and keeps your warranty.'
      },
      {
        q: 'Will it fit me?',
        a: `The ${PRODUCT_FACTS.frameDimensions.value}. ${PRODUCT_FACTS.frameFit.value}.`
      }
    ]
  },
  finalCta: {
    h2: 'Your next run starts hands-free.',
    cta: 'Buy now',
    referral: PRODUCT_FACTS.referralOffer.value,
    trustStrip: [
      PRODUCT_FACTS.shippingCost.value,
      PRODUCT_FACTS.replacement.value,
      PRODUCT_FACTS.warranty.value,
      PRODUCT_FACTS.paymentMethod.value
    ]
  },
  footer: {
    conceptNotice: 'Concept page made for the Dash Glasses partner assignment. No payments are taken.',
    factCheck: `Product details are from the official Dash Echo page, checked on ${PRODUCT_FACTS.checkedOn}.`,
    dashCredits: 'Images and logo belong to Dash Glasses.',
    foodCredit: 'Food photographs: Cloud2225 (CC BY-SA 4.0) and Scott Dexter (CC BY-SA 2.0) via Wikimedia Commons.',
    officialLinkLabel: 'See the official Dash Echo page',
    officialLinkUrl: PRODUCT_FACTS.officialUrl
  },
  sheet: {
    title: 'Demo checkout',
    rows: [
      {
        label: PRODUCT_FACTS.productName.value,
        value: formatInr(PRODUCT_FACTS.salePriceInr.value)
      },
      {
        label: 'Shipping',
        value: 'Free'
      },
      {
        label: 'Payment',
        value: PRODUCT_FACTS.paymentMethod.value
      },
      {
        label: 'In the box',
        value: PRODUCT_FACTS.inTheBox.value
      },
      {
        label: 'Fit',
        value: `${PRODUCT_FACTS.frameWidthMm.value} mm wayfarer · ${PRODUCT_FACTS.frameFit.value.toLowerCase()}`
      }
    ],
    note: 'Demo only. No payment is taken and no order is placed.',
    closeLabel: 'Close'
  }
} as const;
