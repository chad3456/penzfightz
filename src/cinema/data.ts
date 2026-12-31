/**
 * Picture Abhi Baaki Hai? A twelve-axis test of what you believe Hindi films
 * are for. Statements are original; film placements are editorial opinions.
 */
export interface Axis { id: string; name: string; low: string; high: string; lowNote: string; highNote: string; hue: string }
export const AXES: Axis[] = [
  { id: 'form', name: 'Style', low: 'Realism', high: 'Masala', lowNote: 'Show life as it is.', highNote: 'Everything at once, and louder.', hue: '#e0322b' },
  { id: 'song', name: 'Music', low: 'Silence', high: 'Song', lowNote: 'The story does not need a chorus.', highNote: 'The song is the story.', hue: '#e8741e' },
  { id: 'star', name: 'Pull', low: 'Story', high: 'Star', lowNote: 'The writer sells the ticket.', highNote: 'The face on the poster does.', hue: '#f0a81c' },
  { id: 'moral', name: 'Morals', low: 'Grey', high: 'Clear', lowNote: 'Nobody is only good.', highNote: 'Heroes are heroes.', hue: '#a3a01f' },
  { id: 'say', name: 'Purpose', low: 'Escape', high: 'Statement', lowNote: 'Three hours away from the news.', highNote: 'Cinema should argue.', hue: '#4b9a3c' },
  { id: 'nation', name: 'Nation', low: 'Questioning', high: 'Patriotic', lowNote: 'Love that asks hard questions.', highNote: 'Love that stands and salutes.', hue: '#12936f' },
  { id: 'family', name: 'Family', low: 'Rebel', high: 'Parivaar', lowNote: 'Lovers know best.', highNote: 'Win the family’s blessing.', hue: '#118f98' },
  { id: 'her', name: 'Gaze', low: 'His story', high: 'Her story', lowNote: 'Built around the hero.', highNote: 'She has her own plot.', hue: '#1d7fc0' },
  { id: 'place', name: 'Place', low: 'Gaon', high: 'Global', lowNote: 'Small towns, dialect, dust.', highNote: 'Big cities and Swiss snow.', hue: '#3f5fd0' },
  { id: 'blood', name: 'Heat', low: 'Tender', high: 'Violent', lowNote: 'A look across a room.', highNote: 'Blood on the wall.', hue: '#7446c4' },
  { id: 'bold', name: 'Limits', low: 'Family viewing', high: 'Uncut', lowNote: 'Safe with your parents next to you.', highNote: 'Adults can handle it.', hue: '#ac3aa6' },
  { id: 'craft', name: 'Craft', low: 'Formula', high: 'Experiment', lowNote: 'It works, so keep it.', highNote: 'Break it and see.', hue: '#d42f70' },
];

type Q = [axis: string, dir: 1 | -1, text: string, cue: string];
const RAW: Q[] = [
  ['form', 1, 'A great film can hold romance, comedy, a fight and tears in the same ten minutes.', 'Amar Akbar Anthony (1977) has three lost brothers giving blood to their own mother, side by side, before the title is over.'],
  ['form', 1, 'If the hero’s stunt is fun enough, nobody should bring up physics.', 'Flying cars are practically a genre of their own by now.'],
  ['form', 1, 'I go to the cinema to see life made bigger, not life repeated.', 'Mughal-e-Azam (1960) built a palace of mirrors for one song.'],
  ['form', -1, 'The best acting looks like a person who has not noticed the camera.', 'Think of the tired, exact people in Newton (2017) or Ankhon Dekhi (2014).'],
  ['form', -1, 'Real streets and unknown faces beat a grand set.', 'Salaam Bombay! (1988) cast children who had lived on Mumbai’s streets.'],
  ['form', -1, 'An ending should be true, even if it sends people home unhappy.', 'Do Bigha Zamin (1953) does not give its farmer his land back.'],
  ['song', 1, 'A Hindi film without songs is missing something.', 'It has been tried: Ittefaq (1969) had none.'],
  ['song', 1, 'Two people in Delhi may sing the second verse in Switzerland. That is allowed.', 'Yash Chopra took so many songs there that the Swiss put up a statue of him.'],
  ['song', 1, 'One good song can say what ten pages of dialogue cannot.', 'The poet’s last song in Pyaasa (1957) is the whole argument of the film.'],
  ['song', -1, 'Songs mostly slow down a good story.', 'The Lunchbox (2013) tells its love story with letters instead.'],
  ['song', -1, 'Background music tells me what to feel too often. I would rather have quiet.', 'Parallel cinema of the 1970s often left the room tone in.'],
  ['song', -1, 'If a song can be cut without losing the story, cut it.', 'By that rule many hit albums would have no film attached.'],
  ['star', 1, 'For my favourite star I will go first day, first show, whatever the reviews say.', 'Some single screens still greet a star’s first shot with coins and confetti.'],
  ['star', 1, 'A star’s entry deserves its own whistle-worthy scene.', 'In Deewaar (1975) it is a man with his feet on a table, waiting for the men who are hunting him.'],
  ['star', 1, 'Some films are only worth watching because of who is in them, and that is enough.', 'Trade papers have priced films this way for decades.'],
  ['star', -1, 'I would rather watch unknown actors in a strong story than a big star in a weak one.', '12th Fail (2023) ran for months on word of mouth.'],
  ['star', -1, 'Stars take too large a share of a film’s money.', 'Producers complain about fees and entourages; stars reply that they are the opening weekend.'],
  ['star', -1, 'The writer’s name should be as big on the poster as the hero’s.', 'Salim–Javed fought for exactly that in the 1970s, and got it.'],
  ['moral', 1, 'A villain should enjoy being a villain.', 'Gabbar in Sholay (1975) and Mogambo in Mr. India (1987) are quoted more than their heroes.'],
  ['moral', 1, 'By the last reel, good should win.', 'For decades Hindi films ended with the police arriving just after the fight.'],
  ['moral', 1, 'A hero should be someone a child can safely copy.', 'Munna Bhai is a gangster, and still people started sending roses.'],
  ['moral', -1, 'The best characters are the ones I cannot make up my mind about.', 'Langda Tyagi in Omkara (2006) is jealous, funny and unforgivable.'],
  ['moral', -1, 'I am quite happy when the crook gets away with it.', 'Andhadhun (2018) leaves you with a tin can and a doubt.'],
  ['moral', -1, 'A film should not tell me who was right.', 'Masoom (1983) lets everyone in the house be hurt and nobody be a monster.'],
  ['say', 1, 'A film that ignores the injustice around it is taking a side.', 'Ardh Satya (1983) put a policeman’s conscience on trial.'],
  ['say', 1, 'A film can change a mind that a newspaper cannot.', 'After Rang De Basanti (2006), candle marches became a form of protest people recognised.'],
  ['say', 1, 'I admire directors who pick a fight with power.', 'Kissa Kursi Ka, a political satire, had its prints destroyed during the Emergency.'],
  ['say', -1, 'I buy a ticket to forget the news, not to watch more of it.', 'Andaz Apna Apna (1994) has no message at all, and people know it by heart.'],
  ['say', -1, 'Message films usually feel like homework.', 'Even good ones can stop for a speech in the last twenty minutes.'],
  ['say', -1, 'Film people should keep their politics out of their films.', 'Audiences have boycotted films over one remark by an actor.'],
  ['nation', 1, 'A good war or sports film should send me out proud.', 'Border (1997), Lagaan (2001) and Chak De! India (2007) all aim for the throat.'],
  ['nation', 1, 'Directors who show India’s poverty to foreign festivals do the country no favours.', 'Nargis made this complaint about Satyajit Ray in 1980.'],
  ['nation', 1, 'Governments are right to make some patriotic films tax-free.', 'States have done it for films on sport, history and politics; critics call it a subsidy for a viewpoint.'],
  ['nation', -1, 'A war film should make me doubt war.', 'Raazi (2018) ends with its spy in grief, not in glory.'],
  ['nation', -1, 'Loving your country includes showing its wounds.', 'Garm Hava (1974), on a Muslim family after Partition, was held back by nervous censors.'],
  ['nation', -1, 'The person on the other side of the border should be written as fully as the hero.', 'Bajrangi Bhaijaan (2015) needed a Pakistani reporter to get its heroine home.'],
  ['family', 1, 'Lovers should win the family over, not run away.', 'In Dilwale Dulhania Le Jayenge (1995) Raj refuses to elope, and wins.'],
  ['family', 1, 'Films about big, happy families remind us how things should be.', 'Hum Aapke Hain Koun..! (1994) was called a wedding video, and everybody went.'],
  ['family', 1, 'The mother is the heart of Hindi cinema and should stay there.', 'Mother India (1957) shoots her own son. “Mere paas maa hai” came later.'],
  ['family', -1, 'Lovers who run away are right more often than their parents.', 'Qayamat Se Qayamat Tak (1988) let the parents find out too late.'],
  ['family', -1, 'A film about a marriage ending is as much a family film as one about a wedding.', 'Arth (1982) ends with a woman choosing neither man.'],
  ['family', -1, 'Same-sex love stories belong in every ordinary multiplex.', 'Badhaai Do (2022) put one inside a comedy about a marriage of convenience.'],
  ['her', 1, 'I would pay full price for a huge action film led by a woman.', 'Fearless Nadia was cracking whips on top of trains in the 1930s.'],
  ['her', 1, 'A heroine who exists only to be won is bad writing.', 'Queen (2014) begins where most films would end her: the wedding is off.'],
  ['her', 1, 'Following a woman until she says yes is not romance, and films should stop selling it.', 'It was the plot of a great many hits.'],
  ['her', -1, 'An item number is harmless fun.', 'Helen turned them into an art. Others say the camera is the problem.'],
  ['her', -1, 'An angry, possessive hero is just a character. The film does not have to apologise.', 'Kabir Singh (2019) and Animal (2023) split every dinner table.'],
  ['her', -1, 'Most great Hindi films are about men’s struggles, and that is fine.', 'The Angry Young Man ran the 1970s.'],
  ['place', 1, 'Foreign locations are part of the magic.', 'Zindagi Na Milegi Dobara (2011) sent a lot of people to Spain.'],
  ['place', 1, 'Stories about well-off city friends are as real as any other.', 'Dil Chahta Hai (2001) made it normal for heroes to have a flat, a car and a goatee.'],
  ['place', 1, 'Hinglish sounds more honest than polished Hindi.', 'It is how many scripts are first typed, in Roman letters.'],
  ['place', -1, 'The move to small-town stories is the best thing to happen to Hindi films.', 'Dum Laga Ke Haisha (2015) found its love story in a Haridwar cassette shop.'],
  ['place', -1, 'Characters should speak their own dialect, even if I miss some words.', 'Gangs of Wasseypur (2012) did not slow down for anybody.'],
  ['place', -1, 'Hindi cinema has forgotten the farmer.', 'In the 1950s he was often the hero.'],
  ['blood', 1, 'Blood on screen is fine if the story earns it.', 'Satya (1998) made violence sudden and ugly instead of choreographed.'],
  ['blood', 1, 'Revenge is the greatest plot ever invented.', 'Sholay is one man’s revenge with a comedy, some songs and a train robbery attached.'],
  ['blood', 1, 'A film about gangsters should not look away.', 'Kill (2023) puts nearly all of it inside one train.'],
  ['blood', -1, 'A look across a room can hit harder than a gunfight.', 'In Pakeezah (1972) a man leaves a note about a sleeping stranger’s feet. That is all it takes.'],
  ['blood', -1, 'Recent hits have become needlessly brutal.', 'Several of the biggest films of the 2020s carried an adults-only certificate.'],
  ['blood', -1, 'I would take a gentle Hrishikesh Mukherjee comedy over any gangster film.', 'In Chupke Chupke (1975) the worst crime is a botanist pretending to be a driver.'],
  ['bold', 1, 'Adults should see films without cuts. An age rating is enough.', 'Udta Punjab (2016) went to court over a long list of cuts and was cleared with one.'],
  ['bold', 1, 'Swearing is fine if the character would swear.', 'Delhi Belly (2011) would be about nine minutes long without it.'],
  ['bold', 1, 'Desire should be shown honestly, not as two flowers touching.', 'The flowers did a lot of work for a long time.'],
  ['bold', -1, 'I want to watch with my parents without reaching for the remote.', 'Every Indian viewer knows this reflex.'],
  ['bold', -1, 'A film that seriously hurts religious feelings should be changed.', 'Padmaavat (2018) changed its title before release, after protests.'],
  ['bold', -1, 'Suggesting is always better than showing.', 'A closed door and a song did it for sixty years.'],
  ['craft', 1, 'I like walking out confused but thinking.', 'No Smoking (2007) lost most of its audience and kept a small, loyal cult.'],
  ['craft', 1, 'A flop that tried something new is worth more than a safe hit.', 'Mera Naam Joker (1970) failed badly and is now taught.'],
  ['craft', 1, 'Films should play with time, form and point of view more often.', 'Ship of Theseus (2012) tells three stories and joins them in the last minutes.'],
  ['craft', -1, 'The formula exists because it works.', 'Lost brothers, a locket and a storm fed the industry for twenty years.'],
  ['craft', -1, 'A remake is fine if I enjoyed myself.', 'Drishyam has been remade in several languages, and people still gasp.'],
  ['craft', -1, 'The old ways of telling a story are still the best.', 'Beginning, interval, end, and a samosa in the middle.'],
];
export interface Question { id: string; axis: string; dir: 1 | -1; text: string; cue: string }
export const QUESTIONS: Question[] = (() => {
  const a = RAW.map(([axis, dir, text, cue], i) => ({ id: `h${i}`, axis, dir, text, cue }));
  let s = 1913; for (let i = a.length - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
})();

export type Vec = (number | null)[];
export type Answers = Record<string, number | null>;
export const score = (ans: Answers): Vec => AXES.map((a) => { const q = QUESTIONS.filter((x) => x.axis === a.id && ans[x.id] != null); return q.length ? Math.round(50 + (50 * q.reduce((s, x) => s + ans[x.id]! * x.dir, 0)) / (2 * q.length)) : null; });
export const match = (a: Vec, b: number[]) => { let d = 0, n = 0; a.forEach((v, i) => { if (v != null) { d += (v - b[i]) ** 2; n++; } }); return n ? Math.max(0, Math.round(100 - 1.25 * Math.sqrt(d / n))) : 0; };
export const encode = (v: Vec) => 'h1' + v.map((x) => (x == null ? '--' : x.toString(36).padStart(2, '0'))).join('');
export const decode = (c: string): Vec | null => { const m = /^h1((?:--|[0-9a-z]{2}){12})$/i.exec(c.trim()); if (!m) return null; const v = m[1].match(/.{2}/g)!.map((s) => (s === '--' ? null : parseInt(s, 36))); return v.some((x) => x != null && x > 100) ? null : v; };

/* order: form song star moral say nation family her place blood bold craft */
export interface Film { t: string; y: number; d: string; v: number[]; w: string }
const F = (t: string, y: number, d: string, v: number[], w: string): Film => ({ t, y, d, v, w });
export const FILMS: Film[] = [
  F('Awaara', 1951, 'Raj Kapoor', [60, 85, 80, 55, 65, 50, 40, 30, 60, 35, 25, 60], 'A tramp, a judge and a dream sequence.'),
  F('Do Bigha Zamin', 1953, 'Bimal Roy', [10, 45, 15, 45, 85, 35, 60, 35, 25, 15, 15, 50], 'A farmer pulls a rickshaw to save his land.'),
  F('Pyaasa', 1957, 'Guru Dutt', [25, 80, 40, 35, 80, 20, 25, 45, 60, 15, 30, 65], 'A poet the world prefers dead.'),
  F('Mother India', 1957, 'Mehboob Khan', [50, 70, 60, 75, 70, 85, 80, 80, 5, 50, 15, 45], 'One woman, one plough, one bullet.'),
  F('Mughal-e-Azam', 1960, 'K. Asif', [75, 90, 85, 60, 35, 60, 45, 55, 45, 35, 25, 50], 'Love stands up to an emperor, in mirrors.'),
  F('Guide', 1965, 'Vijay Anand', [45, 90, 75, 25, 45, 50, 15, 65, 40, 15, 50, 70], 'A tourist guide becomes a saint, more or less by accident.'),
  F('Anand', 1971, 'Hrishikesh Mukherjee', [30, 65, 55, 65, 30, 50, 60, 20, 60, 2, 5, 45], 'A dying man cheers everyone else up.'),
  F('Pakeezah', 1972, 'Kamal Amrohi', [55, 100, 55, 55, 35, 40, 40, 75, 40, 10, 25, 45], 'A courtesan, a train and a note about her feet.'),
  F('Garm Hava', 1974, 'M. S. Sathyu', [5, 20, 10, 35, 90, 15, 65, 50, 35, 15, 25, 60], 'A family decides whether to leave its own home.'),
  F('Sholay', 1975, 'Ramesh Sippy', [90, 65, 90, 85, 15, 50, 50, 20, 10, 80, 30, 40], 'Two crooks, one village, one Gabbar.'),
  F('Deewaar', 1975, 'Yash Chopra', [70, 25, 95, 50, 60, 50, 75, 15, 75, 60, 25, 35], 'Two brothers, and a mother who chooses.'),
  F('Chupke Chupke', 1975, 'Hrishikesh Mukherjee', [30, 60, 60, 65, 10, 50, 65, 35, 60, 0, 2, 35], 'A long practical joke about grammar.'),
  F('Manthan', 1976, 'Shyam Benegal', [5, 25, 15, 35, 95, 50, 35, 50, 0, 15, 30, 65], 'A milk cooperative, paid for by half a million farmers.'),
  F('Amar Akbar Anthony', 1977, 'Manmohan Desai', [100, 85, 95, 90, 20, 65, 80, 20, 65, 50, 15, 25], 'Three faiths, three brothers, no logic, all heart.'),
  F('Umrao Jaan', 1981, 'Muzaffar Ali', [40, 95, 50, 35, 45, 45, 30, 90, 35, 10, 35, 50], 'A poet in a house that sells her evenings.'),
  F('Arth', 1982, 'Mahesh Bhatt', [15, 45, 25, 30, 55, 45, 10, 95, 75, 10, 50, 55], 'She leaves, and does not come back.'),
  F('Ardh Satya', 1983, 'Govind Nihalani', [5, 10, 25, 20, 95, 25, 25, 25, 65, 65, 50, 60], 'A policeman who is half of the truth.'),
  F('Jaane Bhi Do Yaaro', 1983, 'Kundan Shah', [40, 5, 15, 45, 90, 15, 50, 20, 75, 20, 30, 85], 'Corruption, a corpse and the Mahabharata on stage.'),
  F('Mr. India', 1987, 'Shekhar Kapur', [90, 80, 80, 95, 40, 75, 65, 55, 65, 40, 20, 50], 'An invisible man who mostly wants cheaper rice.'),
  F('Salaam Bombay!', 1988, 'Mira Nair', [0, 5, 5, 20, 80, 10, 25, 50, 65, 35, 60, 65], 'A boy saves up to go home.'),
  F('Hum Aapke Hain Koun..!', 1994, 'Sooraj Barjatya', [60, 100, 75, 90, 0, 55, 100, 40, 50, 0, 0, 15], 'Fourteen songs, one dog, one very big family.'),
  F('Andaz Apna Apna', 1994, 'Rajkumar Santoshi', [90, 55, 85, 70, 0, 45, 50, 25, 55, 20, 10, 50], 'Two idiots, two heiresses, one Teja.'),
  F('Dilwale Dulhania Le Jayenge', 1995, 'Aditya Chopra', [60, 95, 85, 75, 10, 70, 90, 45, 90, 15, 10, 25], 'Elope? No. He asks the father.'),
  F('Bandit Queen', 1994, 'Shekhar Kapur', [0, 10, 10, 20, 100, 10, 10, 95, 0, 95, 95, 65], 'Phoolan Devi’s story, and a long fight with the censors.'),
  F('Border', 1997, 'J. P. Dutta', [60, 75, 75, 90, 35, 100, 75, 15, 10, 80, 15, 20], 'One night, one post, many letters home.'),
  F('Satya', 1998, 'Ram Gopal Varma', [15, 45, 15, 10, 45, 30, 40, 20, 80, 95, 60, 70], 'Mumbai’s underworld, with its shirt untucked.'),
  F('Lagaan', 2001, 'Ashutosh Gowariker', [65, 85, 80, 90, 55, 95, 65, 40, 0, 20, 5, 45], 'A tax dispute settled by cricket.'),
  F('Dil Chahta Hai', 2001, 'Farhan Akhtar', [35, 80, 70, 45, 10, 45, 30, 40, 100, 5, 30, 65], 'Three friends grow up, slowly, with good hair.'),
  F('Swades', 2004, 'Ashutosh Gowariker', [20, 70, 70, 60, 85, 80, 55, 50, 15, 0, 5, 50], 'A NASA engineer comes home for a light bulb.'),
  F('Omkara', 2006, 'Vishal Bhardwaj', [30, 80, 60, 5, 40, 25, 25, 45, 0, 85, 80, 70], 'Othello, moved to western Uttar Pradesh.'),
  F('Rang De Basanti', 2006, 'Rakeysh Omprakash Mehra', [45, 80, 80, 45, 100, 70, 30, 30, 75, 55, 40, 75], 'Students play revolutionaries until they are.'),
  F('Lage Raho Munna Bhai', 2006, 'Rajkumar Hirani', [60, 65, 80, 85, 75, 75, 65, 40, 75, 10, 5, 50], 'A gangster sees Gandhi and starts sending roses.'),
  F('Chak De! India', 2007, 'Shimit Amin', [35, 35, 85, 75, 75, 95, 40, 80, 60, 15, 10, 40], 'Sixteen women, one coach, seventy minutes.'),
  F('Zindagi Na Milegi Dobara', 2011, 'Zoya Akhtar', [30, 85, 80, 50, 5, 40, 35, 50, 100, 5, 25, 45], 'Three men learn to breathe, in Spain.'),
  F('Delhi Belly', 2011, 'Abhinay Deo', [35, 50, 30, 20, 5, 15, 5, 30, 95, 55, 100, 75], 'Bad plumbing, worse luck, no manners.'),
  F('Gangs of Wasseypur', 2012, 'Anurag Kashyap', [35, 75, 25, 5, 55, 25, 35, 30, 5, 100, 95, 80], 'Three generations of revenge and film songs.'),
  F('Ship of Theseus', 2012, 'Anand Gandhi', [0, 5, 0, 15, 70, 35, 30, 55, 75, 5, 30, 100], 'If every part is replaced, who is left?'),
  F('The Lunchbox', 2013, 'Ritesh Batra', [0, 5, 40, 35, 20, 40, 25, 70, 75, 0, 10, 60], 'The wrong tiffin finds the right man.'),
  F('Queen', 2014, 'Vikas Bahl', [25, 65, 40, 65, 35, 45, 25, 100, 85, 5, 25, 50], 'She goes on the honeymoon alone.'),
  F('Bajrangi Bhaijaan', 2015, 'Kabir Khan', [70, 75, 100, 95, 65, 60, 70, 30, 30, 20, 0, 25], 'A devotee walks a child across a border.'),
  F('Masaan', 2015, 'Neeraj Ghaywan', [0, 45, 5, 25, 75, 25, 15, 75, 5, 10, 55, 65], 'Banaras, grief and a red balloon.'),
  F('Dum Laga Ke Haisha', 2015, 'Sharat Katariya', [15, 65, 20, 60, 35, 45, 70, 80, 0, 5, 20, 45], 'An unwilling groom learns to carry his wife.'),
  F('Udta Punjab', 2016, 'Abhishek Chaubey', [15, 60, 50, 15, 95, 10, 20, 65, 10, 75, 100, 65], 'Four lives inside a drug epidemic.'),
  F('Dangal', 2016, 'Nitesh Tiwari', [35, 50, 85, 75, 60, 90, 70, 75, 0, 15, 5, 30], 'A father, two daughters and a mud pit.'),
  F('Newton', 2017, 'Amit V. Masurkar', [0, 0, 20, 35, 100, 45, 30, 30, 0, 25, 25, 65], 'One honest man tries to hold one honest vote.'),
  F('Tumbbad', 2018, 'Rahi Anil Barve', [35, 10, 5, 20, 35, 25, 25, 15, 5, 65, 55, 95], 'Rain, greed and something hungry in a well.'),
  F('Andhadhun', 2018, 'Sriram Raghavan', [25, 55, 35, 0, 5, 40, 20, 50, 60, 60, 45, 85], 'A pianist who saw nothing, or did he?'),
  F('Raazi', 2018, 'Meghna Gulzar', [20, 55, 45, 25, 45, 60, 50, 95, 45, 40, 15, 45], 'A spy marries into the enemy, and likes them.'),
  F('Uri: The Surgical Strike', 2019, 'Aditya Dhar', [45, 25, 60, 95, 45, 100, 65, 20, 40, 85, 25, 35], '“How’s the josh?”'),
  F('Article 15', 2019, 'Anubhav Sinha', [15, 15, 45, 55, 100, 35, 25, 40, 5, 50, 45, 50], 'A city policeman finds out where he lives.'),
  F('Gully Boy', 2019, 'Zoya Akhtar', [25, 95, 75, 45, 65, 35, 20, 55, 85, 15, 35, 50], 'Dharavi, rap and a notebook.'),
  F('Badhaai Do', 2022, 'Harshavardhan Kulkarni', [25, 60, 45, 60, 80, 50, 25, 75, 25, 5, 40, 50], 'A marriage of convenience, for both sides.'),
  F('Pathaan', 2023, 'Siddharth Anand', [95, 60, 100, 85, 15, 90, 35, 45, 100, 65, 35, 20], 'The star returns, hanging off a helicopter.'),
  F('Animal', 2023, 'Sandeep Reddy Vanga', [75, 80, 95, 15, 5, 25, 60, 0, 70, 100, 90, 45], 'A son’s love, with a machine gun.'),
  F('12th Fail', 2023, 'Vidhu Vinod Chopra', [15, 35, 15, 80, 70, 65, 65, 35, 20, 5, 5, 35], 'Restart.'),
  F('Laapataa Ladies', 2024, 'Kiran Rao', [20, 50, 5, 70, 75, 45, 40, 100, 0, 2, 5, 45], 'Two brides, one veil, a wrong stop.'),
  F('Kill', 2023, 'Nikhil Nagesh Bhat', [40, 5, 10, 60, 5, 35, 45, 25, 45, 100, 80, 60], 'A train, a wedding ring, a great many knives.'),
];

export interface Type { id: string; hi: string; name: string; film: string; note: string; v: number[] }
export const TYPES: Type[] = [
  { id: 'masala', hi: 'मसाला भक्त', name: 'The Masala Devotee', film: 'Dhamaka Aur Dua', note: 'You want everything on one plate: a fight, a song, a mother, a miracle. Critics count plot holes. You count goosebumps.', v: [95, 85, 90, 88, 15, 60, 65, 25, 60, 50, 18, 20] },
  { id: 'parallel', hi: 'समानांतर', name: 'The Parallel Purist', film: 'Khaali Kursi', note: 'You trust silence, real light and unhappy endings. For you a film is a witness, and a witness should not dance.', v: [3, 15, 5, 30, 88, 22, 30, 60, 22, 22, 45, 68] },
  { id: 'romantic', hi: 'दिलवाला', name: 'The Dilwala Romantic', film: 'Doosra Antara', note: 'Mustard fields, train doors, a glance held one beat too long. You believe love should win, and it should ask permission first.', v: [58, 98, 78, 75, 10, 58, 85, 50, 78, 8, 8, 20] },
  { id: 'rebel', hi: 'बाग़ी', name: 'The Slogan Shouter', film: 'Jawab Do', note: 'You think a cinema hall is a public meeting with better sound. If nobody powerful was annoyed, why was it made?', v: [32, 45, 42, 42, 98, 38, 20, 58, 42, 42, 55, 60] },
  { id: 'noir', hi: 'काला चश्मा', name: 'The Noir Addict', film: 'Teesra Gawah', note: 'You like your morals smudged and your twists late. The hero lied, the widow smiled, and you loved it.', v: [22, 45, 25, 5, 28, 28, 18, 38, 55, 82, 75, 80] },
  { id: 'fauji', hi: 'फ़ौजी दिल', name: 'The Fauji Heart', film: 'Aakhri Chowki', note: 'The flag goes up, your spine goes straight. You want courage without a smirk, and a letter home in the second half.', v: [52, 52, 68, 92, 42, 98, 74, 30, 25, 62, 12, 25] },
  { id: 'sofa', hi: 'घर का सोफ़ा', name: 'The Sunday Sofa', film: 'Chai Thandi Ho Gayi', note: 'Kind people, small problems, a joke that takes an hour to land. You watch films the way others visit relatives, but with affection.', v: [28, 60, 48, 70, 28, 55, 68, 45, 48, 0, 0, 38] },
  { id: 'her', hi: 'उसकी कहानी', name: 'The Her-Story Teller', film: 'Uska Safar', note: 'You notice who gets the last line. You have waited a long time for heroines with their own plot, and you will not go back.', v: [15, 50, 25, 48, 62, 38, 15, 98, 50, 12, 42, 55] },
  { id: 'metro', hi: 'मल्टीप्लेक्स', name: 'The Multiplex Urbanist', film: 'Weekend Ka Kiraya', note: 'Friends, flats, feelings and a road trip. You like films that talk the way you text.', v: [32, 72, 58, 42, 15, 32, 22, 52, 98, 12, 48, 58] },
  { id: 'mitti', hi: 'मिट्टी', name: 'The Small-Town Soul', film: 'Gali Number Teen', note: 'You can smell a real mohalla from the first frame. Give you dialect, a scooter that will not start and one honest cry.', v: [15, 55, 15, 58, 55, 50, 50, 60, 2, 12, 20, 42] },
  { id: 'lab', hi: 'प्रयोगशाला', name: 'The Experimentalist', film: '∞ : Antral', note: 'You would rather see a brave mess than a neat success. If the structure behaves itself, you get restless.', v: [18, 22, 8, 12, 45, 25, 18, 48, 55, 32, 62, 98] },
  { id: 'gully', hi: 'ख़ून ख़राबा', name: 'The Bullet-and-Beat Fan', film: 'Badla Unlimited', note: 'Swagger, slow motion and a body count. You know exactly how unrefined this is, and you have bought popcorn.', v: [72, 68, 82, 40, 12, 45, 45, 12, 52, 98, 72, 38] },
];
/** For people without a strong lean anywhere. */
export const ALLROUND: Type = { id: 'thali', hi: 'पूरी थाली', name: 'The Full Thali', film: 'Sab Chalta Hai', note: 'A bit of everything, no strong objections. You will happily watch an art film on Friday and a flying jeep on Saturday, and that makes you the best person to go to the cinema with.', v: Array(12).fill(50) };
/** Types are matched by the direction of your leanings, so a mild opinion and a loud one land on the same type. */
export const typeRank = (v: Vec): { x: Type; s: number }[] => {
  const u = v.map((n) => (n ?? 50) - 50), len = (a: number[]) => Math.hypot(...a);
  const r = TYPES.map((x) => { const t = x.v.map((n) => n - 50); return { x, s: Math.max(0, Math.round((100 * u.reduce((s, n, i) => s + n * t[i], 0)) / ((len(u) || 1) * len(t)))) }; }).sort((a, b) => b.s - a.s);
  return u.reduce((s, n) => s + Math.abs(n), 0) / 12 < 9 ? [{ x: ALLROUND, s: 100 }, ...r] : r;
};
export const MAKERS: { n: string; v: number[] }[] = [
  { n: 'Raj Kapoor', v: [60, 90, 80, 55, 58, 55, 38, 45, 50, 25, 45, 50] }, { n: 'Guru Dutt', v: [28, 82, 48, 35, 65, 28, 28, 45, 62, 12, 28, 68] }, { n: 'Bimal Roy', v: [12, 60, 25, 52, 75, 45, 48, 65, 28, 8, 12, 45] },
  { n: 'Hrishikesh Mukherjee', v: [28, 62, 50, 66, 30, 52, 66, 45, 58, 0, 3, 38] }, { n: 'Manmohan Desai', v: [100, 85, 95, 92, 12, 65, 80, 18, 58, 52, 15, 18] }, { n: 'Yash Chopra', v: [58, 92, 90, 60, 22, 60, 60, 48, 78, 28, 25, 32] },
  { n: 'Shyam Benegal', v: [6, 25, 15, 30, 90, 38, 28, 72, 15, 20, 42, 62] }, { n: 'Sooraj Barjatya', v: [58, 98, 70, 92, 5, 58, 100, 38, 45, 5, 0, 12] }, { n: 'Mani Ratnam (Hindi films)', v: [42, 95, 65, 35, 68, 52, 28, 48, 45, 50, 38, 65] },
  { n: 'Ram Gopal Varma', v: [28, 45, 38, 15, 32, 32, 32, 28, 75, 92, 62, 72] }, { n: 'Vishal Bhardwaj', v: [28, 78, 45, 5, 48, 25, 22, 55, 10, 75, 72, 80] }, { n: 'Rajkumar Hirani', v: [55, 62, 82, 85, 78, 62, 58, 35, 68, 5, 8, 40] },
  { n: 'Anurag Kashyap', v: [18, 58, 15, 8, 65, 15, 12, 45, 38, 85, 95, 85] }, { n: 'Zoya Akhtar', v: [28, 82, 68, 42, 42, 35, 25, 62, 92, 10, 38, 55] }, { n: 'Sriram Raghavan', v: [22, 48, 30, 2, 12, 38, 22, 48, 62, 65, 48, 82] },
  { n: 'Meghna Gulzar', v: [15, 45, 40, 35, 65, 55, 40, 88, 52, 28, 18, 42] }, { n: 'Rohit Shetty', v: [98, 62, 92, 92, 15, 72, 68, 18, 52, 58, 8, 5] }, { n: 'Sanjay Leela Bhansali', v: [82, 98, 78, 48, 28, 55, 42, 68, 38, 45, 38, 45] },
];
