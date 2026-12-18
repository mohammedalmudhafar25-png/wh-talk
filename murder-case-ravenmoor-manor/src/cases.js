// Display mapping for each case. Story text (suspects, clues, questions) is pulled
// unchanged from the original files at build time (SUS, R, KILLER).
window.CASES = {
raven: {
  theme: 'raven', num: 'Case #001', title: 'The Ravenmoor Manor Murder',
  sub: 'Victorian Gothic · Case #001 · Every case hides a lie.',
  place: 'Ravenmoor Manor, 1887',
  intro: 'On a stormy Thursday night, <b>Lord Edmund Blackwood</b> was found dead on the library floor at Ravenmoor Manor. The doors were locked from inside the house; the killer is one of the six people who lived or worked there tonight.',
  facts: [['clock', 'Time of death: about <b>9:10 pm</b>'], ['pin', 'Place: the library'], ['vial', 'Cause: <i>unknown poison</i>']],
  howto: ['Study the six suspects.', 'Read the clues in four rounds and discuss in your group.', 'After Rounds 1–3, vote to eliminate one innocent suspect — but if you vote out the real killer, <b>they escape</b>!', 'Make your final accusation.'],
  warn: 'Every case contains a Plottwyst — the first clues point confidently in the wrong direction.',
  victim: { n: 'Lord Edmund Blackwood', img: 'char_victim_lord_blackwood.webp' },
  nav: ['Case File', 'Suspects', 'Round 1', 'Round 2', 'Round 3', 'Round 4', 'Accusation', 'Verdict'],
  voteRounds: [0, 1, 2],
  placeholder: 'Write your theories here...',
  innocentMsg: n => `${n} is eliminated — innocent. The killer is still among the rest.`,
  escapeMsg: n => `You eliminated <b>${n}</b>... and that was the real murderer. They slip out into the fog and are never seen again.`,
  accuseQ: 'Who killed Lord Blackwood? Choose carefully — you only have one chance.',
  accuseLabel: s => 'Accuse ' + ({ con: 'Lady Constance', fin: 'the Doctor', sil: 'Silas', bea: 'Miss Holloway', jul: 'Captain Julian', agn: 'Mrs. Pike' }[s.id]),
  rightMsg: 'You named the murderer correctly.',
  lastBtn: k => 'Make Final Accusation',
  bg: { title: 'bg_title_manor.jpg', suspects: 'bg_library.jpg', accuse: 'bg_library.jpg', verdict: 'bg_title_manor.jpg', escape: 'bg_escape_fog.jpg' },
  board: 'ui_corkboard_bg.jpg', paper: 'ui_paper_texture.jpg', folder: 'ui_case_folder.webp',
  stamps: { out: 'ui_stamp_eliminated.webp', solved: 'ui_stamp_solved.webp', wrong: 'ui_stamp_wrong.webp' },
  sus: {
    con: { img: 'char_constance.webp', loc: ['bg_music_room.jpg', 'The music room'] },
    fin: { img: 'char_finch.webp', loc: ['bg_cottage.jpg', "Mrs. Dunn's cottage"] },
    sil: { img: 'char_silas.webp', loc: ['bg_wine_cellar.jpg', 'The wine cellar'] },
    bea: { img: 'char_beatrice.webp', loc: ['bg_study.jpg', 'The study'] },
    jul: { img: 'char_julian.webp', loc: ['bg_terrace.jpg', 'The terrace'] },
    agn: { img: 'char_agnes.webp', loc: ['bg_kitchen.jpg', 'The kitchen'] }
  },
  rounds: [
    { bg: 'bg_library.jpg', where: 'The library', clues: [
      { img: 'obj_brandy_decanter.webp', sfx: 'brandy' },
      { img: 'obj_dismissal_letter.webp', sfx: 'letter' },
      { img: 'obj_cellar_dust.webp', extra: ['obj_cellar_keys.webp'], sfx: 'dust' }] },
    { bg: 'bg_study.jpg', where: 'The study', clues: [
      { img: 'obj_iou.webp', sfx: 'paper' },
      { img: 'obj_library_clock.webp', sfx: 'clockstop' },
      { img: 'obj_burnt_letter.webp', sfx: 'burn' }] },
    { bg: 'bg_cottage.jpg', where: "Mrs. Dunn's cottage, the village", clues: [
      { img: 'obj_chemist_report.webp', sfx: 'chemist' },
      { img: 'char_mrs_dunn.webp', witness: true, sfx: 'knock' },
      { img: 'obj_medicine_bottle.webp', extra: ['obj_foxglove.webp'], sfx: 'medicine' }] },
    { bg: 'bg_terrace.jpg', where: 'The terrace and the stable yard', clues: [
      { img: 'obj_ledger.webp', sfx: 'ledger' },
      { img: 'obj_horse_in_yard.webp', extra: ['char_stable_boy.webp'], sfx: 'horse' },
      { img: 'obj_doctor_bag.webp', sfx: 'bag' }] }
  ],
  truthItems: ['obj_medicine_bottle.webp', 'obj_foxglove.webp', 'obj_doctor_bag.webp', 'obj_ledger.webp'],
  herrings: ['obj_brandy_decanter.webp', 'obj_dismissal_letter.webp', 'obj_cellar_dust.webp'],
  recorder: 'phonograph'
},
palm: {
  theme: 'palm', num: 'Case #002', title: 'Death at Palm Bay',
  sub: 'Tropical Paradise · Case #002 · Every case hides a lie.',
  place: 'Palm Bay Resort',
  intro: 'On a hot Saturday night, <b>Leo Marsh</b>, the owner of Palm Bay Resort, was found dead in the old boathouse. Someone hit him on the head.',
  facts: [['clock', 'Time of death: about <b>9:00 pm</b>'], ['pin', 'Place: the boathouse'], ['people', 'Suspects: four']],
  howto: ['Read about the four suspects.', 'Read the clues in three rounds and talk with your group.', 'After Round 1, vote to eliminate one suspect. If you choose the real killer, <b>they escape</b>!', 'Make your final accusation.'],
  warn: 'Be careful! The first clues point in the wrong direction.',
  victim: { n: 'Leo Marsh', img: 'char_victim_leo.webp' },
  nav: ['Case File', 'Suspects', 'Round 1', 'Round 2', 'Round 3', 'Accusation', 'Verdict'],
  voteRounds: [0],
  placeholder: 'Write your ideas here...',
  innocentMsg: n => `${n} is eliminated and is innocent. The killer is still here.`,
  escapeMsg: n => `You eliminated <b>${n}</b> — and that was the real killer. They leave on the next boat and are never seen again.`,
  accuseQ: 'Who killed Leo Marsh? You only have one chance.',
  accuseLabel: s => 'Accuse ' + s.n.split(' ')[0],
  rightMsg: 'You found the killer.',
  lastBtn: k => (k == 2 ? 'Make Final Accusation' : 'Next Round'),
  bg: { title: 'bg_title_resort.jpg', suspects: 'bg_title_resort.jpg', accuse: 'bg_boathouse.jpg', verdict: 'bg_title_resort.jpg', escape: 'bg_escape_boat.jpg' },
  board: 'ui_corkboard_bg.jpg', paper: 'ui_paper_texture.jpg', folder: 'ui_case_folder.webp',
  stamps: { out: 'ui_stamp_eliminated.webp', solved: 'ui_stamp_solved.webp', wrong: 'ui_stamp_wrong.webp' },
  sus: {
    sam: { img: 'char_sam.webp', loc: ['bg_beach.jpg', 'The beach'] },
    mia: { img: 'char_mia.webp', loc: ['bg_office.jpg', "The manager's office"] },
    ben: { img: 'char_ben.webp', loc: ['bg_kitchen.jpg', 'The kitchen'] },
    nor: { img: 'char_nora.webp', loc: ['bg_guest_room.jpg', 'Her hotel room'] }
  },
  rounds: [
    { bg: 'bg_boathouse.jpg', where: 'The boathouse', clues: [
      { img: 'obj_wet_shirt_shoes.webp', sfx: 'wet' },
      { img: 'obj_two_keys.webp', sfx: 'keys' },
      { img: 'obj_note_fire_sam.webp', sfx: 'paper' }] },
    { bg: 'bg_office.jpg', where: "The manager's office and the kitchen", clues: [
      { img: 'obj_open_safe.webp', sfx: 'safe' },
      { img: 'obj_red_apron.webp', sfx: 'sizzle' },
      { img: 'obj_broken_watch.webp', sfx: 'watch' }] },
    { bg: 'bg_staff_path.jpg', where: 'The path to the boathouse', clues: [
      { img: 'obj_phone_message.webp', sfx: 'phone' },
      { img: 'char_nora.webp', witness: true, sfx: 'liar' },
      { img: 'obj_staff_only_sign.webp', sfx: 'sign' }] }
  ],
  truthItems: ['obj_phone_message.webp', 'obj_anchor.webp', 'obj_staff_only_sign.webp'],
  herrings: ['obj_wet_shirt_shoes.webp', 'obj_open_safe.webp', 'obj_red_apron.webp', 'obj_boat_engine.webp'],
  recorder: 'cassette'
},
owl: {
  theme: 'owl', num: 'Case #003', title: 'The Velvet Owl Murder',
  sub: '1920s Noir · Case #003 · Hard · Every case hides a lie.',
  place: 'The Velvet Owl, 1928',
  intro: 'It is a rainy Saturday night at the Velvet Owl jazz club. The band is playing. At 11:40 pm a loud bang comes from the office of the owner, <b>Vincent "Vinnie" Calloway</b>. When the door is broken down, Vinnie is dead.',
  facts: [['pin', 'Place: the locked office'], ['people', 'Suspects: six'], ['warn', 'Difficulty: <b>hard</b>']],
  howto: ['Study the six suspects.', 'Read the clues in four rounds and discuss.', 'After Rounds 1, 2 and 3, vote to eliminate one suspect. If you choose the real killer, <b>they escape</b>!', 'Make your final accusation.'],
  warn: 'Nothing is what it seems. Check every time and every alibi.',
  victim: { n: 'Vincent "Vinnie" Calloway', img: 'char_victim_vinnie.webp' },
  nav: ['Case File', 'Suspects', 'Round 1', 'Round 2', 'Round 3', 'Round 4', 'Accusation', 'Verdict'],
  voteRounds: [0, 1, 2],
  placeholder: 'Timeline, theories, lies...',
  innocentMsg: n => `${n} is eliminated and is innocent. The killer is still among the rest.`,
  escapeMsg: n => `You eliminated <b>${n}</b> — and that was the real killer. They disappear into the smoky night.`,
  accuseQ: 'Who killed Vinnie Calloway? You only have one chance.',
  accuseLabel: s => 'Accuse ' + s.n.split(' ')[0].replace('Detective', 'Detective Boyd'),
  rightMsg: 'You found the killer.',
  lastBtn: k => 'Make Final Accusation',
  bg: { title: 'bg_title_street.jpg', suspects: 'bg_club_stage.jpg', accuse: 'bg_office_locked.jpg', verdict: 'bg_title_street.jpg', escape: 'bg_escape_night.jpg' },
  board: 'ui_corkboard_bg.jpg', paper: 'ui_paper_texture.jpg', folder: null,
  stamps: { out: 'ui_stamp_eliminated.webp', solved: 'ui_stamp_solved.webp', wrong: 'ui_stamp_wrong.webp' },
  sus: {
    ros: { img: 'char_rosa.webp', loc: ['bg_club_stage.jpg', 'On stage'] },
    fra: { img: 'char_frank.webp', loc: ['bg_club_stage.jpg', 'At the piano'] },
    luc: { img: 'char_lucille.webp', loc: ['bg_back_room.jpg', 'The back room'] },
    boy: { img: 'char_boyd.webp', loc: ['bg_back_room.jpg', 'The card table'] },
    ted: { img: 'char_teddy.webp', loc: ['bg_bar.jpg', 'The bar'] },
    glo: { img: 'char_gloria.webp', loc: ['bg_powder_room.jpg', 'The powder room'] }
  },
  rounds: [
    { bg: 'bg_club_stage.jpg', where: 'The club, 11:40 pm', bang: true, clues: [
      { img: 'obj_band_instruments.webp', sfx: 'bang' },
      { img: 'obj_office_door_key.webp', sfx: 'lock' },
      { img: 'obj_letter_opener.webp', sfx: 'blade' }] },
    { bg: 'bg_office_locked.jpg', where: "Vinnie's office", clues: [
      { img: 'char_dr_ames.webp', witness: true, sfx: 'cold' },
      { img: 'obj_lipstick_glass.webp', sfx: 'glass' },
      { img: 'obj_torn_contract.webp', extra: ['obj_police_gun_holster.webp'], sfx: 'rip' }] },
    { bg: 'bg_back_room.jpg', where: 'The back room', clues: [
      { img: 'obj_ice_receipt.webp', extra: ['char_barmaid.webp'], sfx: 'ice' },
      { img: 'char_lucille.webp', pair: 'char_teddy.webp', witness: true, sfx: 'clash' },
      { img: 'char_rosa.webp', pair: 'char_frank.webp', witness: true, sfx: 'lick' }] },
    { bg: 'bg_hallway.jpg', where: 'The hallway and the prop cabinet', clues: [
      { img: 'obj_firework_paper.webp', extra: ['obj_prop_cabinet_keys.webp'], sfx: 'fuse' },
      { img: 'obj_spare_key_ring.webp', sfx: 'keys' },
      { img: 'obj_ledger_torn_page.webp', extra: ['obj_ink_cuff.webp'], sfx: 'ledger' }] }
  ],
  truthItems: ['obj_letter_opener.webp', 'obj_spare_key_ring.webp', 'obj_firework_paper.webp', 'obj_ledger_torn_page.webp'],
  herrings: ['obj_police_gun_holster.webp', 'obj_lipstick_glass.webp', 'obj_torn_contract.webp'],
  recorder: 'ribbon'
}};
