// Copy and structure for the homepage chapters. Ids here are also the scroll anchors that
// Experience/scrollTimeline.js measures, so renaming one means updating it there too.

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']

export function toDevanagari(value) {
  return String(value).replace(/\d/g, (digit) => DEVANAGARI_DIGITS[Number(digit)])
}

export const CHAPTERS = [
  { id: 'chapter-counter', label: 'काउण्टर' },
  { id: 'chapter-shayari', label: 'शायरी' },
  { id: 'chapter-rewind', label: 'रील लपेटो' },
  { id: 'chapter-moods', label: 'महफ़िलें' },
  { id: 'chapter-story', label: 'कहानी' }
]

export const SHAYARI_COLLECTION = [
  {
    id: 'ghalib-1',
    sher: 'हज़ारों ख़्वाहिशें ऐसी कि हर ख़्वाहिश पे दम निकले,\nबहुत निकले मिरे अरमाँ लेकिन फिर भी कम निकले।',
    poet: 'मिर्ज़ा ग़ालिब',
    era: 'दीवान-ए-ग़ालिब',
    context: 'क्लासिक उर्दू शायरी • आरज़ू और यादें'
  },
  {
    id: 'jaun-1',
    sher: 'ये मुझे चैन क्यूँ नहीं पड़ता,\nएक ही शख़्स था जहान में क्या।',
    poet: 'जौन एलिया',
    era: 'शायद',
    context: 'देर रात की तन्हाई • अधूरी दास्तान'
  },
  {
    id: 'faraz-1',
    sher: 'अब के हम बिछड़े तो शायद कभी ख़्वाबों में मिलें,\nजिस तरह सूखे हुए फूल किताबों में मिलें।',
    poet: 'अहमद फ़राज़',
    era: 'सदाबहार ग़ज़ल',
    context: 'पुरानी यादें • महफ़िल-ए-सुख़न'
  },
  {
    id: 'badr-1',
    sher: 'उजाले अपनी यादों के हमारे साथ रहने दो,\nन जाने किस गली में ज़िंदगी की शाम हो जाए।',
    poet: 'बशीर बद्र',
    era: 'सदाबहार शेर',
    context: 'शाम का सफ़र • यादों की रोशनी'
  },
  {
    id: 'faiz-1',
    sher: 'और भी दुख हैं ज़माने में मोहब्बत के सिवा,\nराहतें और भी हैं वस्ल की राहत के सिवा।',
    poet: 'फ़ैज़ अहमद फ़ैज़',
    era: 'नक़्श-ए-फ़रियादी',
    context: 'अमर नज़्म • दिल और ज़माना'
  },
  {
    id: 'mir-1',
    sher: 'पत्ता पत्ता बूटा बूटा हाल हमारा जाने है,\nजाने न जाने गुल ही न जाने बाग़ तो सारा जाने है।',
    poet: 'मीर तक़ी मीर',
    era: 'क्लासिक दीवान',
    context: 'उर्दू शायरी की रवायत • दर्द-ए-दिल'
  },
  {
    id: 'nida-1',
    sher: 'कभी किसी को मुकम्मल जहाँ नहीं मिलता,\nकहीं ज़मीन तो कहीं आसमाँ नहीं मिलता।',
    poet: 'निदा फ़ाज़ली',
    era: 'सदाबहार ग़ज़ल',
    context: 'ज़िंदगी का फ़लसफ़ा • सुकून'
  },
  {
    id: 'rahat-1',
    sher: 'उस की याद आई है साँसो ज़रा आहिस्ता चलो,\nधड़कनों से भी इबादत में ख़लल पड़ता है।',
    poet: 'राहत इंदौरी',
    era: 'महफ़िल-ए-शायरी',
    context: 'ख़ामोश रात • याद और इबादत'
  }
]

// Hindi copy for each playlist id in data/playlists.js. Whether a mood is playable comes
// from the playlist itself, so this list never has to be kept in step with it.
export const MOOD_COPY = {
  '90s': {
    title: '90s की बोतल',
    tagline: 'वॉकमैन व कैसेट का दौर',
    desc: 'पेंसिल से रील लपेटना, ऑटो-रिवर्स कैसेट और देर रात छत पर बजता ट्रांजिस्टर।'
  },
  mahfil: {
    title: 'काँच के जाम व ग़ज़ल',
    tagline: 'धीमी रात की महफ़िल',
    desc: 'जगजीत सिंह का सोज़, जलती लालटेन और काँच के गिलासों में उतरता सुकून।'
  },
  'barish-aur-yaadein': {
    title: 'रिमझिम बारिश',
    tagline: 'भीगी शाम और पुरानी धुन',
    desc: 'खिड़की पर गिरती बूँदें, कुल्हड़ वाली चाय और किशोर दा के भीगे नग़मे।'
  },
  'dard-e-dil': {
    title: 'दर्द-ए-दिल',
    tagline: 'तन्हाई और पुराना अफ़साना',
    desc: 'टूटे दिलों की दास्तान और रफ़ी साहब के वो नग़मे जो सीधा रूह में उतर जाएँ।'
  },
  'raat-ka-nasha': {
    title: 'आधी रात का नशा',
    tagline: 'तन्हाई और मदहोश धुनें',
    desc: 'आधी रात की ख़ामोशी, धीमी रौशनी और वो नग़मे जो नींद से पहले आख़िरी साथी बनते हैं।'
  }
}
