export interface BilingualName {
  en: string;
  ne: string;
}

export interface DistrictEntry {
  en: string;
  ne: string;
  municipalities: BilingualName[];
}

export interface ProvinceEntry {
  en: string;
  ne: string;
  districts: DistrictEntry[];
}

export const NEPAL_PROVINCES_FULL: ProvinceEntry[] = [
  {
    en: 'Koshi Province',
    ne: 'कोशी प्रदेश',
    districts: [
      { en: 'Taplejung', ne: 'ताप्लेजुङ', municipalities: [{ en: 'Phungling Municipality', ne: 'फुङलिङ नगरपालिका' }, { en: 'Sirijangha Rural Municipality', ne: 'सिरीजङ्घा गाउँपालिका' }, { en: 'Aathrai Tribeni Rural Municipality', ne: 'आठराई त्रिवेणी गाउँपालिका' }] },
      { en: 'Panchthar', ne: 'पाँचथर', municipalities: [{ en: 'Phidim Municipality', ne: 'फिदिम नगरपालिका' }, { en: 'Hilihang Rural Municipality', ne: 'हिलिहाङ गाउँपालिका' }, { en: 'Yangwarak Rural Municipality', ne: 'याङवरक गाउँपालिका' }] },
      { en: 'Ilam', ne: 'इलाम', municipalities: [{ en: 'Ilam Municipality', ne: 'इलाम नगरपालिका' }, { en: 'Suryodaya Municipality', ne: 'सूर्योदय नगरपालिका' }, { en: 'Deumai Municipality', ne: 'देउमाई नगरपालिका' }, { en: 'Mai Municipality', ne: 'माई नगरपालिका' }] },
      { en: 'Jhapa', ne: 'झापा', municipalities: [{ en: 'Birtamode Municipality', ne: 'बिर्तामोड नगरपालिका' }, { en: 'Damak Municipality', ne: 'दमक नगरपालिका' }, { en: 'Mechinagar Municipality', ne: 'मेचीनगर नगरपालिका' }, { en: 'Bhadrapur Municipality', ne: 'भद्रपुर नगरपालिका' }, { en: 'Arjundhara Municipality', ne: 'अर्जुनधारा नगरपालिका' }, { en: 'Kankai Municipality', ne: 'कनकाई नगरपालिका' }, { en: 'Shivasatakshi Municipality', ne: 'शिवसताक्षी नगरपालिका' }, { en: 'Gauradaha Municipality', ne: 'गौरादह नगरपालिका' }] },
      { en: 'Morang', ne: 'मोरङ', municipalities: [{ en: 'Biratnagar Metropolitan', ne: 'विराटनगर महानगरपालिका' }, { en: 'Sundarharaicha Municipality', ne: 'सुन्दरहरैँचा नगरपालिका' }, { en: 'Belbari Municipality', ne: 'बेलबारी नगरपालिका' }, { en: 'Urlabari Municipality', ne: 'उर्लाबारी नगरपालिका' }, { en: 'Pathari Shanischare Municipality', ne: 'पथरी शनिश्चरे नगरपालिका' }, { en: 'Rangeli Municipality', ne: 'रंगेली नगरपालिका' }, { en: 'Ratuwamai Municipality', ne: 'रतुवामाई नगरपालिका' }, { en: 'Letang Municipality', ne: 'लेटाङ नगरपालिका' }, { en: 'Sunawarshi Municipality', ne: 'सुनवर्षी नगरपालिका' }] },
      { en: 'Sunsari', ne: 'सुनसरी', municipalities: [{ en: 'Dharan Sub-Metropolitan', ne: 'धरान उपमहानगरपालिका' }, { en: 'Itahari Sub-Metropolitan', ne: 'इटहरी उपमहानगरपालिका' }, { en: 'Inaruwa Municipality', ne: 'इनरुवा नगरपालिका' }, { en: 'Duhabi Municipality', ne: 'दुहबी नगरपालिका' }, { en: 'Ramdhuni Municipality', ne: 'रामधुनी नगरपालिका' }, { en: 'Barahakshetra Municipality', ne: 'बराहक्षेत्र नगरपालिका' }] },
      { en: 'Dhankuta', ne: 'धनकुटा', municipalities: [{ en: 'Dhankuta Municipality', ne: 'धनकुटा नगरपालिका' }, { en: 'Pakhribas Municipality', ne: 'पाख्रिबास नगरपालिका' }, { en: 'Mahalaxmi Municipality', ne: 'महालक्ष्मी नगरपालिका' }] },
      { en: 'Terhathum', ne: 'तेह्रथुम', municipalities: [{ en: 'Myanglung Municipality', ne: 'म्याङलुङ नगरपालिका' }, { en: 'Laligurans Municipality', ne: 'लालीगुराँस नगरपालिका' }] },
      { en: 'Sankhuwasabha', ne: 'संखुवासभा', municipalities: [{ en: 'Khandbari Municipality', ne: 'खाँदबारी नगरपालिका' }, { en: 'Chainpur Municipality', ne: 'चैनपुर नगरपालिका' }, { en: 'Dharmadevi Municipality', ne: 'धर्मदेवी नगरपालिका' }, { en: 'Panchkhapan Municipality', ne: 'पाँचखपन नगरपालिका' }, { en: 'Madi Municipality', ne: 'मादी नगरपालिका' }] },
      { en: 'Bhojpur', ne: 'भोजपुर', municipalities: [{ en: 'Bhojpur Municipality', ne: 'भोजपुर नगरपालिका' }, { en: 'Shadananda Municipality', ne: 'षडानन्द नगरपालिका' }] },
      { en: 'Solukhumbu', ne: 'सोलुखुम्बु', municipalities: [{ en: 'Solududhkunda Municipality', ne: 'सोलुदुधकुण्ड नगरपालिका' }, { en: 'Khumbu Pasanglhamu Rural Municipality', ne: 'खुम्बु पासाङल्हामु गाउँपालिका' }] },
      { en: 'Okhaldhunga', ne: 'ओखलढुंगा', municipalities: [{ en: 'Siddhicharan Municipality', ne: 'सिद्धिचरण नगरपालिका' }, { en: 'Molung Rural Municipality', ne: 'मोलुङ गाउँपालिका' }] },
      { en: 'Khotang', ne: 'खोटाङ', municipalities: [{ en: 'Diktel Rupakot Majhuwagadhi Municipality', ne: 'दिक्तेल रुपाकोट मझुवागढी नगरपालिका' }, { en: 'Halesi Tuwachung Municipality', ne: 'हलेसी तुवाचुङ नगरपालिका' }] },
      { en: 'Udayapur', ne: 'उदयपुर', municipalities: [{ en: 'Triyuga Municipality', ne: 'त्रियुगा नगरपालिका' }, { en: 'Katari Municipality', ne: 'कटारी नगरपालिका' }, { en: 'Chaudandigadhi Municipality', ne: 'चौदण्डीगढी नगरपालिका' }, { en: 'Belaka Municipality', ne: 'बेलका नगरपालिका' }] },
    ],
  },
  {
    en: 'Madhesh Province',
    ne: 'मधेश प्रदेश',
    districts: [
      { en: 'Saptari', ne: 'सप्तरी', municipalities: [{ en: 'Rajbiraj Municipality', ne: 'राजविराज नगरपालिका' }, { en: 'Kanchanrup Municipality', ne: 'कञ्चनरूप नगरपालिका' }, { en: 'Hanumannagar Kankalini Municipality', ne: 'हनुमाननगर कंकालिनी नगरपालिका' }, { en: 'Dakneshwori Municipality', ne: 'डाक्नेश्वरी नगरपालिका' }, { en: 'Bode Barsain Municipality', ne: 'बोदे बर्साइन नगरपालिका' }, { en: 'Khadak Municipality', ne: 'खडक नगरपालिका' }, { en: 'Shambhunath Municipality', ne: 'शम्भुनाथ नगरपालिका' }, { en: 'Surunga Municipality', ne: 'सुरुङ्गा नगरपालिका' }, { en: 'Saptakoshi Municipality', ne: 'सप्तकोशी नगरपालिका' }] },
      { en: 'Siraha', ne: 'सिराहा', municipalities: [{ en: 'Lahan Municipality', ne: 'लहान नगरपालिका' }, { en: 'Siraha Municipality', ne: 'सिराहा नगरपालिका' }, { en: 'Golbazar Municipality', ne: 'गोलबजार नगरपालिका' }, { en: 'Mirchaiya Municipality', ne: 'मिर्चैया नगरपालिका' }, { en: 'Dhangadhimai Municipality', ne: 'धनगढीमाई नगरपालिका' }, { en: 'Kalyanpur Municipality', ne: 'कल्याणपुर नगरपालिका' }, { en: 'Karjanha Municipality', ne: 'कर्जन्हा नगरपालिका' }, { en: 'Sukhipur Municipality', ne: 'सुखीपुर नगरपालिका' }] },
      { en: 'Dhanusha', ne: 'धनुषा', municipalities: [{ en: 'Janakpurdham Sub-Metropolitan', ne: 'जनकपुरधाम उपमहानगरपालिका' }, { en: 'Kshireshwarnath Municipality', ne: 'क्षिरेश्वरनाथ नगरपालिका' }, { en: 'Ganeshman Charnath Municipality', ne: 'गणेशमान चारनाथ नगरपालिका' }, { en: 'Dhanusadham Municipality', ne: 'धनुषाधाम नगरपालिका' }, { en: 'Nagarain Municipality', ne: 'नगराइन नगरपालिका' }, { en: 'Bideha Municipality', ne: 'विदेह नगरपालिका' }, { en: 'Mithila Municipality', ne: 'मिथिला नगरपालिका' }, { en: 'Sahidnagar Municipality', ne: 'शहिदनगर नगरपालिका' }, { en: 'Sabaila Municipality', ne: 'सबैला नगरपालिका' }, { en: 'Kamala Municipality', ne: 'कमला नगरपालिका' }, { en: 'Hansapur Municipality', ne: 'हंसपुर नगरपालिका' }] },
      { en: 'Mahottari', ne: 'महोत्तरी', municipalities: [{ en: 'Jaleshwor Municipality', ne: 'जलेश्वर नगरपालिका' }, { en: 'Bardibas Municipality', ne: 'बर्दिबास नगरपालिका' }, { en: 'Gaushala Municipality', ne: 'गौशाला नगरपालिका' }, { en: 'Loharpatti Municipality', ne: 'लोहरपट्टी नगरपालिका' }, { en: 'Ramgopalpur Municipality', ne: 'रामगोपालपुर नगरपालिका' }, { en: 'Manara Siswa Municipality', ne: 'मनरा सिस्वा नगरपालिका' }, { en: 'Matihani Municipality', ne: 'मटिहानी नगरपालिका' }, { en: 'Bhangaha Municipality', ne: 'भँगाहा नगरपालिका' }, { en: 'Balwa Municipality', ne: 'बलवा नगरपालिका' }, { en: 'Aurahi Municipality', ne: 'औरही नगरपालिका' }] },
      { en: 'Sarlahi', ne: 'सर्लाही', municipalities: [{ en: 'Malangwa Municipality', ne: 'मलङ्गवा नगरपालिका' }, { en: 'Lalbandi Municipality', ne: 'लालबन्दी नगरपालिका' }, { en: 'Haripur Municipality', ne: 'हरिपुर नगरपालिका' }, { en: 'Harion Municipality', ne: 'हरिवन नगरपालिका' }, { en: 'Barahathawa Municipality', ne: 'बरहथवा नगरपालिका' }, { en: 'Ishworpur Municipality', ne: 'ईश्वरपुर नगरपालिका' }, { en: 'Balara Municipality', ne: 'बलरा नगरपालिका' }, { en: 'Bagmati Municipality', ne: 'बागमती नगरपालिका' }, { en: 'Godaita Municipality', ne: 'गोडैता नगरपालिका' }, { en: 'Kabilasi Municipality', ne: 'कविलासी नगरपालिका' }, { en: 'Haripurwa Municipality', ne: 'हरिपुर्वा नगरपालिका' }] },
      { en: 'Rautahat', ne: 'रौतहट', municipalities: [{ en: 'Gaur Municipality', ne: 'गौर नगरपालिका' }, { en: 'Chandrapur Municipality', ne: 'चन्द्रपुर नगरपालिका' }, { en: 'Garuda Municipality', ne: 'गरुडा नगरपालिका' }, { en: 'Rajpur Municipality', ne: 'राजपुर नगरपालिका' }, { en: 'Rajdevi Municipality', ne: 'राजदेवी नगरपालिका' }, { en: 'Ishanath Municipality', ne: 'ईशनाथ नगरपालिका' }, { en: 'Katahariya Municipality', ne: 'कटहरिया नगरपालिका' }, { en: 'Gadhimai Municipality', ne: 'गढीमाई नगरपालिका' }, { en: 'Gujara Municipality', ne: 'गुजरा नगरपालिका' }, { en: 'Dewahi Gonahi Municipality', ne: 'देवाही गोनाही नगरपालिका' }, { en: 'Paroha Municipality', ne: 'परोहा नगरपालिका' }, { en: 'Phatuwa Bijayapur Municipality', ne: 'फतुवा विजयपुर नगरपालिका' }, { en: 'Baudhimai Municipality', ne: 'बौधीमाई नगरपालिका' }, { en: 'Brindaban Municipality', ne: 'वृन्दावन नगरपालिका' }, { en: 'Madhav Narayan Municipality', ne: 'माधव नारायण नगरपालिका' }, { en: 'Maulapur Municipality', ne: 'मौलापुर नगरपालिका' }] },
      { en: 'Bara', ne: 'बारा', municipalities: [{ en: 'Kalaiya Sub-Metropolitan', ne: 'कलैया उपमहानगरपालिका' }, { en: 'Jitpur Simara Sub-Metropolitan', ne: 'जितपुरसिमरा उपमहानगरपालिका' }, { en: 'Nijgadh Municipality', ne: 'निजगढ नगरपालिका' }, { en: 'Kolhabi Municipality', ne: 'कोल्हबी नगरपालिका' }, { en: 'Mahagadhimai Municipality', ne: 'महागढीमाई नगरपालिका' }, { en: 'Simraungadh Municipality', ne: 'सिम्रौनगढ नगरपालिका' }, { en: 'Pacharauta Municipality', ne: 'पचरौता नगरपालिका' }] },
      { en: 'Parsa', ne: 'पर्सा', municipalities: [{ en: 'Birgunj Metropolitan', ne: 'वीरगञ्ज महानगरपालिका' }, { en: 'Pokhariya Municipality', ne: 'पोखरिया नगरपालिका' }, { en: 'Bahudarmai Municipality', ne: 'बहुदरमाई नगरपालिका' }, { en: 'Parsagadhi Municipality', ne: 'पर्सागढी नगरपालिका' }] },
    ],
  },
  {
    en: 'Bagmati Province',
    ne: 'बागमती प्रदेश',
    districts: [
      { en: 'Dolakha', ne: 'दोलखा', municipalities: [{ en: 'Bhimeshwor Municipality', ne: 'भीमेश्वर नगरपालिका' }, { en: 'Jiri Municipality', ne: 'जिरी नगरपालिका' }] },
      { en: 'Sindhupalchok', ne: 'सिन्धुपाल्चोक', municipalities: [{ en: 'Chautara Sangachokgadhi Municipality', ne: 'चौतारा साँगाचोकगढी नगरपालिका' }, { en: 'Melamchi Municipality', ne: 'मेलम्ची नगरपालिका' }, { en: 'Barhabise Municipality', ne: 'बाह्रविसे नगरपालिका' }] },
      { en: 'Rasuwa', ne: 'रसुवा', municipalities: [{ en: 'Gosaikunda Rural Municipality', ne: 'गोसाईंकुण्ड गाउँपालिका' }, { en: 'Kalika Rural Municipality', ne: 'कालिका गाउँपालिका' }] },
      { en: 'Dhading', ne: 'धादिङ', municipalities: [{ en: 'Nilkantha Municipality', ne: 'नीलकण्ठ नगरपालिका' }, { en: 'Dhunibesi Municipality', ne: 'धुनीबेशी नगरपालिका' }] },
      { en: 'Nuwakot', ne: 'नुवाकोट', municipalities: [{ en: 'Bidur Municipality', ne: 'विदुर नगरपालिका' }, { en: 'Belkotgadhi Municipality', ne: 'बेलकोटगढी नगरपालिका' }] },
      { en: 'Kathmandu', ne: 'काठमाडौँ', municipalities: [{ en: 'Kathmandu Metropolitan', ne: 'काठमाडौँ महानगरपालिका' }, { en: 'Kirtipur Municipality', ne: 'कीर्तिपुर नगरपालिका' }, { en: 'Budhanilkantha Municipality', ne: 'बुढानीलकण्ठ नगरपालिका' }, { en: 'Tokha Municipality', ne: 'टोखा नगरपालिका' }, { en: 'Chandragiri Municipality', ne: 'चन्द्रागिरी नगरपालिका' }, { en: 'Tarakeshwar Municipality', ne: 'तारकेश्वर नगरपालिका' }, { en: 'Gokarneshwar Municipality', ne: 'गोकर्णेश्वर नगरपालिका' }, { en: 'Kageshwari Manohara Municipality', ne: 'कागेश्वरी मनोहरा नगरपालिका' }, { en: 'Nagarjun Municipality', ne: 'नागार्जुन नगरपालिका' }, { en: 'Dakshinkali Municipality', ne: 'दक्षिणकाली नगरपालिका' }, { en: 'Shankharapur Municipality', ne: 'शङ्खरापुर नगरपालिका' }] },
      { en: 'Bhaktapur', ne: 'भक्तपुर', municipalities: [{ en: 'Bhaktapur Municipality', ne: 'भक्तपुर नगरपालिका' }, { en: 'Madhyapur Thimi Municipality', ne: 'मध्यपुर थिमी नगरपालिका' }, { en: 'Suryabinayak Municipality', ne: 'सूर्यविनायक नगरपालिका' }, { en: 'Changunarayan Municipality', ne: 'चाँगुनारायण नगरपालिका' }] },
      { en: 'Lalitpur', ne: 'ललितपुर', municipalities: [{ en: 'Lalitpur Metropolitan', ne: 'ललितपुर महानगरपालिका' }, { en: 'Godawari Municipality', ne: 'गोदावरी नगरपालिका' }, { en: 'Mahalaxmi Municipality', ne: 'महालक्ष्मी नगरपालिका' }] },
      { en: 'Kavrepalanchok', ne: 'काभ्रेपलाञ्चोक', municipalities: [{ en: 'Dhulikhel Municipality', ne: 'धुलिखेल नगरपालिका' }, { en: 'Banepa Municipality', ne: 'बनेपा नगरपालिका' }, { en: 'Panauti Municipality', ne: 'पनौती नगरपालिका' }, { en: 'Panchkhal Municipality', ne: 'पाँचखाल नगरपालिका' }, { en: 'Namobuddha Municipality', ne: 'नमोबुद्ध नगरपालिका' }, { en: 'Mandandeupur Municipality', ne: 'मण्डनदेउपुर नगरपालिका' }] },
      { en: 'Ramechhap', ne: 'रामेछाप', municipalities: [{ en: 'Manthali Municipality', ne: 'मन्थली नगरपालिका' }, { en: 'Ramechhap Municipality', ne: 'रामेछाप नगरपालिका' }] },
      { en: 'Sindhuli', ne: 'सिन्धुली', municipalities: [{ en: 'Kamalamai Municipality', ne: 'कमलामाई नगरपालिका' }, { en: 'Dudhauli Municipality', ne: 'दुधौली नगरपालिका' }] },
      { en: 'Makwanpur', ne: 'मकवानपुर', municipalities: [{ en: 'Hetauda Sub-Metropolitan', ne: 'हेटौँडा उपमहानगरपालिका' }, { en: 'Thaha Municipality', ne: 'थाहा नगरपालिका' }] },
      { en: 'Chitwan', ne: 'चितवन', municipalities: [{ en: 'Bharatpur Metropolitan', ne: 'भरतपुर महानगरपालिका' }, { en: 'Ratnanagar Municipality', ne: 'रत्ननगर नगरपालिका' }, { en: 'Rapti Municipality', ne: 'राप्ती नगरपालिका' }, { en: 'Khairahani Municipality', ne: 'खैरहनी नगरपालिका' }, { en: 'Kalika Municipality', ne: 'कालिका नगरपालिका' }, { en: 'Madi Municipality', ne: 'माडी नगरपालिका' }] },
    ],
  },
  {
    en: 'Gandaki Province',
    ne: 'गण्डकी प्रदेश',
    districts: [
      { en: 'Gorkha', ne: 'गोरखा', municipalities: [{ en: 'Gorkha Municipality', ne: 'गोरखा नगरपालिका' }, { en: 'Palungtar Municipality', ne: 'पालुङटार नगरपालिका' }] },
      { en: 'Manang', ne: 'मनाङ', municipalities: [{ en: 'Chame Rural Municipality', ne: 'चामे गाउँपालिका' }] },
      { en: 'Mustang', ne: 'मुस्ताङ', municipalities: [{ en: 'Gharapjhong Rural Municipality', ne: 'घरपझोङ गाउँपालिका' }] },
      { en: 'Myagdi', ne: 'म्याग्दी', municipalities: [{ en: 'Beni Municipality', ne: 'बेनी नगरपालिका' }] },
      { en: 'Kaski', ne: 'कास्की', municipalities: [{ en: 'Pokhara Metropolitan', ne: 'पोखरा महानगरपालिका' }, { en: 'Annapurna Rural Municipality', ne: 'अन्नपूर्ण गाउँपालिका' }, { en: 'Machhapuchchhre Rural Municipality', ne: 'माछापुच्छ्रे गाउँपालिका' }, { en: 'Madi Rural Municipality', ne: 'मादी गाउँपालिका' }, { en: 'Rupa Rural Municipality', ne: 'रूपा गाउँपालिका' }] },
      { en: 'Lamjung', ne: 'लमजुङ', municipalities: [{ en: 'Besisahar Municipality', ne: 'बेंसीशहर नगरपालिका' }, { en: 'Sundarbazar Municipality', ne: 'सुन्दरबजार नगरपालिका' }, { en: 'Rainas Municipality', ne: 'राइनास नगरपालिका' }, { en: 'Madhya Nepal Municipality', ne: 'मध्यनेपाल नगरपालिका' }] },
      { en: 'Tanahun', ne: 'तनहुँ', municipalities: [{ en: 'Vyas Municipality', ne: 'व्यास नगरपालिका' }, { en: 'Shuklagandaki Municipality', ne: 'शुक्लागण्डकी नगरपालिका' }, { en: 'Bhimad Municipality', ne: 'भिमाद नगरपालिका' }, { en: 'Bhanu Municipality', ne: 'भानु नगरपालिका' }] },
      { en: 'Nawalpur', ne: 'नवलपुर', municipalities: [{ en: 'Kawasoti Municipality', ne: 'कावासोती नगरपालिका' }, { en: 'Gaindakot Municipality', ne: 'गैँडाकोट नगरपालिका' }, { en: 'Devchuli Municipality', ne: 'देवचुली नगरपालिका' }, { en: 'Madhyabindu Municipality', ne: 'मध्यविन्दु नगरपालिका' }] },
      { en: 'Syangja', ne: 'स्याङ्जा', municipalities: [{ en: 'Putalibazar Municipality', ne: 'पुतलीबजार नगरपालिका' }, { en: 'Waling Municipality', ne: 'वालिङ नगरपालिका' }, { en: 'Galyang Municipality', ne: 'गल्याङ नगरपालिका' }, { en: 'Chapakot Municipality', ne: 'चापाकोट नगरपालिका' }, { en: 'Bhirkot Municipality', ne: 'भीरकोट नगरपालिका' }] },
      { en: 'Parbat', ne: 'पर्वत', municipalities: [{ en: 'Kushma Municipality', ne: 'कुश्मा नगरपालिका' }, { en: 'Phalewas Municipality', ne: 'फलेवास नगरपालिका' }] },
      { en: 'Baglung', ne: 'बागलुङ', municipalities: [{ en: 'Baglung Municipality', ne: 'बागलुङ नगरपालिका' }, { en: 'Galkot Municipality', ne: 'गलकोट नगरपालिका' }, { en: 'Jaimini Municipality', ne: 'जैमिनी नगरपालिका' }, { en: 'Dhorpatan Municipality', ne: 'ढोरपाटन नगरपालिका' }] },
    ],
  },
  {
    en: 'Lumbini Province',
    ne: 'लुम्बिनी प्रदेश',
    districts: [
      { en: 'Rukum East', ne: 'रुकुम पूर्व', municipalities: [{ en: 'Sisne Rural Municipality', ne: 'सिस्ने गाउँपालिका' }] },
      { en: 'Rolpa', ne: 'रोल्पा', municipalities: [{ en: 'Rolpa Municipality', ne: 'रोल्पा नगरपालिका' }] },
      { en: 'Pyuthan', ne: 'प्युठान', municipalities: [{ en: 'Pyuthan Municipality', ne: 'प्युठान नगरपालिका' }, { en: 'Swargadwari Municipality', ne: 'स्वर्गद्वारी नगरपालिका' }] },
      { en: 'Gulmi', ne: 'गुल्मी', municipalities: [{ en: 'Resunga Municipality', ne: 'रेसुङ्गा नगरपालिका' }, { en: 'Musikot Municipality', ne: 'मुसिकोट नगरपालिका' }] },
      { en: 'Arghakhanchi', ne: 'अर्घाखाँची', municipalities: [{ en: 'Sandhikharka Municipality', ne: 'सन्धिखर्क नगरपालिका' }, { en: 'Sitganga Municipality', ne: 'शितगंगा नगरपालिका' }, { en: 'Bhumekasthan Municipality', ne: 'भूमिकास्थान नगरपालिका' }] },
      { en: 'Palpa', ne: 'पाल्पा', municipalities: [{ en: 'Tansen Municipality', ne: 'तानसेन नगरपालिका' }, { en: 'Rampur Municipality', ne: 'रामपुर नगरपालिका' }] },
      { en: 'Parasi', ne: 'नवलपरासी पश्चिम (परासी)', municipalities: [{ en: 'Ramgram Municipality', ne: 'रामग्राम नगरपालिका' }, { en: 'Sunwal Municipality', ne: 'सुनवल नगरपालिका' }, { en: 'Bardaghat Municipality', ne: 'बर्दघाट नगरपालिका' }] },
      { en: 'Rupandehi', ne: 'रुपन्देही', municipalities: [{ en: 'Butwal Sub-Metropolitan', ne: 'बुटवल उपमहानगरपालिका' }, { en: 'Siddharthanagar Municipality', ne: 'सिद्धार्थनगर नगरपालिका' }, { en: 'Tilottama Municipality', ne: 'तिलोत्तमा नगरपालिका' }, { en: 'Lumbini Sanskritik Municipality', ne: 'लुम्बिनी सांस्कृतिक नगरपालिका' }, { en: 'Sainamaina Municipality', ne: 'सैनामैना नगरपालिका' }, { en: 'Devdaha Municipality', ne: 'देवदह नगरपालिका' }] },
      { en: 'Kapilvastu', ne: 'कपिलवस्तु', municipalities: [{ en: 'Kapilvastu Municipality', ne: 'कपिलवस्तु नगरपालिका' }, { en: 'Banganga Municipality', ne: 'वाणगंगा नगरपालिका' }, { en: 'Krishnanagar Municipality', ne: 'कृष्णनगर नगरपालिका' }, { en: 'Buddhabhumi Municipality', ne: 'बुद्धभूमि नगरपालिका' }, { en: 'Maharajgunj Municipality', ne: 'महाराजगञ्ज नगरपालिका' }, { en: 'Shivaraj Municipality', ne: 'शिवराज नगरपालिका' }] },
      { en: 'Dang', ne: 'दाङ', municipalities: [{ en: 'Ghorahi Sub-Metropolitan', ne: 'घोराही उपमहानगरपालिका' }, { en: 'Tulsipur Sub-Metropolitan', ne: 'तुलसीपुर उपमहानगरपालिका' }, { en: 'Lamahi Municipality', ne: 'लमही नगरपालिका' }] },
      { en: 'Banke', ne: 'बाँके', municipalities: [{ en: 'Nepalgunj Sub-Metropolitan', ne: 'नेपालगञ्ज उपमहानगरपालिका' }, { en: 'Kohalpur Municipality', ne: 'कोहलपुर नगरपालिका' }, { en: 'Rapti Sonari Rural Municipality', ne: 'राप्ती सोनारी गाउँपालिका' }] },
      { en: 'Bardiya', ne: 'बर्दिया', municipalities: [{ en: 'Gulariya Municipality', ne: 'गुलरिया नगरपालिका' }, { en: 'Bansgadhi Municipality', ne: 'बाँसगढी नगरपालिका' }, { en: 'Rajapur Municipality', ne: 'राजापुर नगरपालिका' }, { en: 'Thakurbaba Municipality', ne: 'ठाकुरबाबा नगरपालिका' }, { en: 'Barbardiya Municipality', ne: 'बारबर्दिया नगरपालिका' }, { en: 'Madhuwan Municipality', ne: 'मधुवन नगरपालिका' }] },
    ],
  },
  {
    en: 'Karnali Province',
    ne: 'कर्णाली प्रदेश',
    districts: [
      { en: 'Dolpa', ne: 'डोल्पा', municipalities: [{ en: 'Thuli Bheri Municipality', ne: 'ठूली भेरी नगरपालिका' }, { en: 'Tripurasundari Municipality', ne: 'त्रिपुरासुन्दरी नगरपालिका' }] },
      { en: 'Mugu', ne: 'मुगु', municipalities: [{ en: 'Chhayanath Rara Municipality', ne: 'छायाँनाथ रारा नगरपालिका' }] },
      { en: 'Humla', ne: 'हुम्ला', municipalities: [{ en: 'Simkot Rural Municipality', ne: 'सिमकोट गाउँपालिका' }] },
      { en: 'Jumla', ne: 'जुम्ला', municipalities: [{ en: 'Chandannath Municipality', ne: 'चन्दननाथ नगरपालिका' }] },
      { en: 'Kalikot', ne: 'कालिकोट', municipalities: [{ en: 'Khandachakra Municipality', ne: 'खाँडाचक्र नगरपालिका' }, { en: 'Raskot Municipality', ne: 'रास्कोट नगरपालिका' }, { en: 'Tilagufa Municipality', ne: 'तिलागुफा नगरपालिका' }] },
      { en: 'Dailekh', ne: 'दैलेख', municipalities: [{ en: 'Narayan Municipality', ne: 'नारायण नगरपालिका' }, { en: 'Dullu Municipality', ne: 'दुल्लु नगरपालिका' }, { en: 'Chamunda Bindrasaini Municipality', ne: 'चामुण्डा बिन्द्रासैनी नगरपालिका' }, { en: 'Aathbis Municipality', ne: 'आठबीस नगरपालिका' }] },
      { en: 'Jajarkot', ne: 'जाजरकोट', municipalities: [{ en: 'Bheri Municipality', ne: 'भेरी नगरपालिका' }, { en: 'Chhedagad Municipality', ne: 'छेडागाड नगरपालिका' }, { en: 'Nalagad Municipality', ne: 'नलगाड नगरपालिका' }] },
      { en: 'Rukum West', ne: 'रुकुम पश्चिम', municipalities: [{ en: 'Musikot Municipality', ne: 'मुसिकोट नगरपालिका' }, { en: 'Chaurjahari Municipality', ne: 'चौरजहारी नगरपालिका' }, { en: 'Aathbiskot Municipality', ne: 'आठबीसकोट नगरपालिका' }] },
      { en: 'Salyan', ne: 'सल्यान', municipalities: [{ en: 'Sharada Municipality', ne: 'शारदा नगरपालिका' }, { en: 'Bagchaur Municipality', ne: 'बागचौर नगरपालिका' }, { en: 'Bangad Kupinde Municipality', ne: 'बनगाड कुपिण्डे नगरपालिका' }] },
      { en: 'Surkhet', ne: 'सुर्खेत', municipalities: [{ en: 'Birendranagar Municipality', ne: 'वीरेन्द्रनगर नगरपालिका' }, { en: 'Bheriganga Municipality', ne: 'भेरीगंगा नगरपालिका' }, { en: 'Gurbhakot Municipality', ne: 'गुर्भाकोट नगरपालिका' }, { en: 'Panchapuri Municipality', ne: 'पञ्चपुरी नगरपालिका' }, { en: 'Lekbeshi Municipality', ne: 'लेकबेशी नगरपालिका' }] },
    ],
  },
  {
    en: 'Sudurpashchim Province',
    ne: 'सुदूरपश्चिम प्रदेश',
    districts: [
      { en: 'Bajura', ne: 'बाजुरा', municipalities: [{ en: 'Badimalika Municipality', ne: 'बडीमालिका नगरपालिका' }, { en: 'Budhiganga Municipality', ne: 'बुढीगंगा नगरपालिका' }, { en: 'Budhinanda Municipality', ne: 'बुढीनन्दा नगरपालिका' }, { en: 'Triveni Municipality', ne: 'त्रिवेणी नगरपालिका' }] },
      { en: 'Bajhang', ne: 'बझाङ', municipalities: [{ en: 'Jaya Prithvi Municipality', ne: 'जयपृथ्वी नगरपालिका' }, { en: 'Bungal Municipality', ne: 'बुंगल नगरपालिका' }] },
      { en: 'Darchula', ne: 'दार्चुला', municipalities: [{ en: 'Mahakali Municipality', ne: 'महाकाली नगरपालिका' }, { en: 'Shailyashikhar Municipality', ne: 'शैल्यशिखर नगरपालिका' }] },
      { en: 'Baitadi', ne: 'बैतडी', municipalities: [{ en: 'Dasharathchanda Municipality', ne: 'दशरथचन्द नगरपालिका' }, { en: 'Patan Municipality', ne: 'पाटन नगरपालिका' }, { en: 'Melauli Municipality', ne: 'मेलौली नगरपालिका' }, { en: 'Purchaudi Municipality', ne: 'पुर्चौडी नगरपालिका' }] },
      { en: 'Dadeldhura', ne: 'डडेलधुरा', municipalities: [{ en: 'Amargadhi Municipality', ne: 'अमरगढी नगरपालिका' }, { en: 'Parshuram Municipality', ne: 'परशुराम नगरपालिका' }] },
      { en: 'Doti', ne: 'डोटी', municipalities: [{ en: 'Dipayal Silgadhi Municipality', ne: 'दिपायल सिलगढी नगरपालिका' }, { en: 'Shikhar Municipality', ne: 'शिखर नगरपालिका' }] },
      { en: 'Achham', ne: 'अछाम', municipalities: [{ en: 'Mangalsen Municipality', ne: 'मंगलसेन नगरपालिका' }, { en: 'Sanphebagar Municipality', ne: 'साँफेबगर नगरपालिका' }, { en: 'Kamalbazar Municipality', ne: 'कमलबजार नगरपालिका' }, { en: 'Panchadewal Binayak Municipality', ne: 'पञ्चदेवल विनायक नगरपालिका' }] },
      { en: 'Kailali', ne: 'कैलाली', municipalities: [{ en: 'Dhangadhi Sub-Metropolitan', ne: 'धनगढी उपमहानगरपालिका' }, { en: 'Tikapur Municipality', ne: 'टीकापुर नगरपालिका' }, { en: 'Godawari Municipality', ne: 'गोदावरी नगरपालिका' }, { en: 'Lamki Chuha Municipality', ne: 'लम्कीचुहा नगरपालिका' }, { en: 'Ghodaghodi Municipality', ne: 'घोडाघोडी नगरपालिका' }, { en: 'Gauriganga Municipality', ne: 'गौरीगंगा नगरपालिका' }, { en: 'Bhajani Municipality', ne: 'भजनी नगरपालिका' }] },
      { en: 'Kanchanpur', ne: 'कञ्चनपुर', municipalities: [{ en: 'Bhimdatta Municipality', ne: 'भीमदत्त नगरपालिका' }, { en: 'Bedkot Municipality', ne: 'वेदकोट नगरपालिका' }, { en: 'Shuklaphanta Municipality', ne: 'शुक्लाफाँटा नगरपालिका' }, { en: 'Krishnapur Municipality', ne: 'कृष्णपुर नगरपालिका' }, { en: 'Punaras Municipality', ne: 'पुनर्वास नगरपालिका' }, { en: 'Belauri Municipality', ne: 'बेलौरी नगरपालिका' }, { en: 'Mahakali (Dodhara Chandani) Municipality', ne: 'दोधारा चाँदनी नगरपालिका' }] },
    ],
  },
];
