// Chibi Love Story — 60s vertical Pixar-style animated video
// Main character: Haneul (baby cat girl, pink hanbok, flower pin)
// Second: handsome fox boy in Korean streetwear
// Third: funny old rabbit grandma

export const CHARS = {
  // Haneul: baby cat girl
  haneul: {
    name: 'Haneul',
    type: 'cat-girl',
    hair: 'bun-flower',
    eyes: 'sparkling',
    cheeks: 'pink',
    outfit: 'pink-hanbok',
    // Expressions
    expressions: ['happy', 'blush', 'daydream', 'embarrassed', 'statue', 'wink', 'point'],
    // Actions
    actions: ['walk', 'stop', 'blush', 'reach', 'freeze', 'wink', 'wave', 'heart']
  },
  // Fox boy: handsome, Korean streetwear
  fox: {
    name: 'Minho',
    type: 'fox-boy',
    style: 'streetwear',
    expression: 'kind-smile',
    outfit: 'korean-streetwear'
  },
  // Grandma: old rabbit
  grandma: {
    name: 'Halmeoni',
    type: 'rabbit-grandma',
    style: 'cozy',
    outfit: 'traditional-korean'
  }
}

export const TIMING = {
  // Total duration
  total: 60,
  // Scene segments
  walk: 5,         // 0-5s: Haneul walks
  fox_approach: 13, // 5-18s: Fox approaches and "confesses"
  hand_reach: 12,  // 18-30s: Hand reach and confusion
  grandma_entrance: 12, // 30-42s: Grandma enters and reacts
  recovery: 13,    // 42-55s: Haneul recovers and educates
  ending: 5,       // 55-60s: Close-up ending
  // Sub-beats within segments
  beat: {
    // 0-5s beats
    haneul_walk_start: 0,
    haneul_stop: 3,
    haneul_blush_peak: 4,
    // 5-18s beats
    fox_appears: 5,
    fox_stops: 7,
    fox_speaks: 10,
    // 18-30s beats
    haneul_blushes: 18,
    haneul_reaches: 20,
    fox_confused: 22,
    fox_steps_back: 24,
    // 30-42s beats
    grandma_enters: 30,
    grandma_laughs: 33,
    haneul_freezes: 35,
    haneul_stone: 38,
    // 42-55s beats
    haneul_recovers: 42,
    haneul_points_sign: 45,
    haneul_points_self: 48,
    // 55-60s beats
    closeup_start: 55,
    wink: 57,
    wave: 58,
    heart_make: 59,
    head_shake: 59.5
  }
}

export const STORY = {
  // Description of each segment
  segment1: 'Haneul walks happily on Seoul street, stops, blushes, heart beating',
  segment2: 'Fox boy approaches in slow motion with romantic sparkles, Haneul daydreams',
  segment3: 'Fox boy speaks, Haneul nods happily, daydream hearts above her head',
  segment4: 'Haneul blushes more, reaches for hand, fox confused, steps back awkwardly',
  segment5: 'Grandma walks by, laughs pointing at Haneul, Haneul freezes turns to stone statue and cracks',
  segment6: 'Haneul recovers red face, points at toilet sign behind, points at herself shakes head teaching audience',
  segment7: 'Close-up: Haneul winks, waves, makes heart then shakes head no, cheerful ending, cherry blossoms falling'
}

export const CAMERA = {
  // Camera movement description
  style: 'smooth follow cam',
  // Zooms and pans
  zooms: [
    { at: 0, target: 'full', description: 'wide street view' },
    { at: 2, target: 'haneul', description: 'follow Haneul walking' },
    { at: 4, target: 'heart', description: 'close on blushing' },
    { at: 5, target: 'fox-slow', description: 'slow-motion fox approach' },
    { at: 7, target: 'fox-face', description: 'front view as he stops' },
    { at: 10, target: 'haneul-daydream', description: 'daydream hearts effect' },
    { at: 18, target: 'hand-reach', description: 'hand reach moment' },
    { at: 22, target: 'fox-confused', description: 'confused expression' },
    { at: 30, target: 'grandma', description: 'grandma entrance' },
    { at: 33, target: 'laugh', description: 'grandma laughs' },
    { at: 35, target: 'haneul-statue', description: 'freeze and turn to stone' },
    { at: 42, target: 'haneul-recovery', description: 'recover and face camera' },
    { at: 45, target: 'toilet-sign', description: 'point at sign' },
    { at: 48, target: 'haneul-self', description: 'point at herself' },
    { at: 55, target: 'closeup', description: 'close-up face' },
    { at: 57, target: 'wink', description: 'wink at camera' },
    { at: 58, target: 'wave', description: 'wave at camera' },
    { at: 59, target: 'heart', description: 'make heart sign' },
    { at: 59.5, target: 'head-shake', description: 'shake head no' }
  ],
  pans: [
    { from: 0, to: 5, description: 'follow walking path' },
    { from: 5, to: 18, description: 'pan with fox approach' },
    { from: 18, to: 30, description: 'react to hand reach' },
    { from: 30, to: 42, description: 'grandma interaction' },
    { from: 42, to: 55, description: 'recovery and pointing' },
    { from: 55, to: 60, description: 'closing close-up' }
  ]
}

// Color palette for pastel theme
export const COLORS = {
  pastelPink: '#FFD1DC',
  pastelBlue: '#C8E6FF',
  pastelPurple: '#D6BCFB',
  pastelYellow: '#FFF5b8',
  pastalGreen: '#CAFFBF',
  softWhite: '#F8F9FA',
  nightSky: '#4A148C',
  moonlight: '#FFD700',
  cherryBlossom: '#FF69B4',
  cutePink: '#FF69B4',
  cutePurple: '#BB8FCE'
}

export const BACKGROUND = {
  setting: 'seoul-street',
  elements: ['street', 'buildings', 'cherry-blossom-trees', 'lanterns', 'puddles'],
  timeOfDay: 'evening', // evening with soft lighting
  atmosphere: 'kawaii-educational'
}

// Export animation keyframes description
export const KEYFRAMES = {
  haneul_walk: 'continuous walking animation, arms swing, cute stride',
  haneul_blush: 'cheeks redden, eyes sparkle more, cute pout',
  haneul_daydream: 'hearts and sparkles float above head, dreamy eyes',
  haneul_embarrassed: 'face red, eyes closed, sweat drop, frozen pose',
  haneul_statue: 'entire body turns rigid, crack effect spreads, stony expression',
  haneul_recovery: 'face gradually unfrown, rub cheek, smile returns',
  fox_approach: 'slow-motion walk, romantic sparkles trail, gentle smile',
  fox_confused: 'eyes wide, hand on stomach, step back pose',
  grandma_laugh: 'throw head back, hand on knee, cackle sound effect',
  closeup_wink: 'one eye closes slowly, cheek lift, sparkle',
  closeup_wave: 'hand raises, fingers wiggle, friendly smile',
  closeup_heart: 'hands form heart shape in front, gentle sway',
  closeup_head_shake: 'head turns no side-to-side, gentle motion'
}

// Export educational note subtly
export const EDUCATIONAL = {
  topic: 'personal-space',
  message: 'Teach: it\'s okay to set boundaries',
  how_shown: 'Haneul points and explains through cute action'
}

// Export music mood
export const MOOD = 'sweet-romantic-comedy'
// gentle instrumental with piano, light percussion, soft strings
