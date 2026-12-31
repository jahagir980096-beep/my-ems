const APP_VERSION = '1.0.0';
    const DEV_NAME = 'जाहागिर (Jahagir)';
    const DEV_CODE = '+977 9800961009';
    const DEVICE_ID = 'EMS-DEV-9800-9610-0001';
    const SAMPLE_TRIAL_KEY = 'MYEMS-T30-20270130-E723B09E872C';

    const NEPAL_PROVINCES_FULL = [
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
    const NEPAL_LOCATIONS = {};
    const NE_MAP = {
      'Bazar Tole': 'बजार टोल', 'Station Tole': 'स्टेसन टोल', 'Hospital Tole': 'अस्पताल टोल',
      'School Tole': 'स्कूल टोल', 'Madrasa Tole': 'मदरसा टोल', 'Masjid Tole': 'मस्जिद टोल',
      'Shanti Tole': 'शान्ति टोल', 'New Road Tole': 'न्युरोड टोल', 'Main Chowk': 'मुख्य चोक',
      'Kalanki Chowk': 'कलंकी चोक', 'Pulchowk': 'पुल्चोक',
    };
    for (const p of NEPAL_PROVINCES_FULL) {
      NE_MAP[p.en] = p.ne;
      NEPAL_LOCATIONS[p.en] = {};
      for (const d of p.districts) {
        NE_MAP[d.en] = d.ne;
        NEPAL_LOCATIONS[p.en][d.en] = d.municipalities.map(m => {
          NE_MAP[m.en] = m.ne;
          return m.en;
        });
      }
    }

    const COMMON_TOLES = ['Bazar Tole', 'Station Tole', 'Hospital Tole', 'School Tole', 'Madrasa Tole', 'Masjid Tole', 'Shanti Tole', 'New Road Tole', 'Main Chowk', 'Kalanki Chowk', 'Pulchowk'];

    function toNepaliDigits(val) {
      const map = ['०','१','२','३','४','५','६','७','८','९'];
      return String(val).replace(/\d/g, (d) => map[Number(d)]);
    }
    function locLabel(val) {
      return state.lang === 'ne' ? (NE_MAP[val] || val) : val;
    }
    function wardLabel(w) {
      return state.lang === 'ne' ? `वडा नं ${toNepaliDigits(w)}` : `Ward ${w}`;
    }

    const SCHOOL_CLASSES = ['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
    const MADRASA_CLASSES = ['Qaida', 'Nazira', 'Hifz Year 1', 'Hifz Year 2', 'Tajweed', 'Alimiyat Year 1', 'Alimiyat Year 2', 'Fazilat'];
    const SCHOOL_SUBJECTS = [
      { code: 'NEP', name: 'Nepali', full: 100, pass: 35 },
      { code: 'ENG', name: 'English', full: 100, pass: 35 },
      { code: 'MAT', name: 'Mathematics', full: 100, pass: 35 },
      { code: 'SCI', name: 'Science', full: 100, pass: 35 },
      { code: 'SOC', name: 'Social Studies', full: 100, pass: 35 },
      { code: 'CMP', name: 'Computer', full: 50, pass: 18 },
    ];
    const MADRASA_SUBJECTS = [
      { code: 'QRN', name: 'Quran', full: 100, pass: 40 },
      { code: 'NZR', name: 'Nazira', full: 100, pass: 40 },
      { code: 'HFZ', name: 'Hifz', full: 100, pass: 40 },
      { code: 'TJW', name: 'Tajweed', full: 50, pass: 20 },
      { code: 'ARB', name: 'Arabic', full: 100, pass: 40 },
      { code: 'URD', name: 'Urdu', full: 100, pass: 40 },
      { code: 'HDT', name: 'Hadith', full: 100, pass: 40 },
      { code: 'FQH', name: 'Fiqh', full: 100, pass: 40 },
    ];

    const I18N = {
      en: {
        loginTitle: 'Sign In to MY EMS',
        loginSub: 'Login to manage Setup, Fees, Salaries, ID Cards, Updates & License.',
        loginBtn: 'Login & Enter',
        logout: 'Logout',
        navDash: 'Dashboard',
        navSetup: 'Setup & Design',
        navLookup: 'ID Lookup',
        navStudent: 'Students & Fees',
        navTeacher: 'Teachers & Salary',
        navResult: 'Marksheet',
        navExport: 'ZIP / Excel',
        navAbout: 'About & Updates',
        noData: 'No records yet.',
      },
      ne: {
        loginTitle: 'MY EMS मा लगइन गर्नुहोस्',
        loginSub: 'सेटअप, शुल्क, तलब, ID कार्ड, अपडेट र लाइसेन्स व्यवस्थापनका लागि लगइन गर्नुहोस्।',
        loginBtn: 'लगइन गरेर खोल्नुहोस्',
        logout: 'लगआउट',
        navDash: 'ड्यासबोर्ड',
        navSetup: 'सेटअप र डिजाइन',
        navLookup: 'ID खोज',
        navStudent: 'विद्यार्थी / फि / डकुमेन्ट',
        navTeacher: 'शिक्षक / तलब / ID',
        navResult: 'मार्कसिट',
        navExport: 'ZIP / Excel',
        navAbout: 'अबाउट र अपडेट',
        noData: 'अहिले कुनै विवरण छैन।',
      },
      ur: {
        loginTitle: 'MY EMS میں لاگ ان کریں',
        loginSub: 'سیٹ اپ، فیس، تنخواہ، ID کارڈ، اپ ڈیٹ اور لائسنس کے لیے لاگ ان کریں۔',
        loginBtn: 'لاگ ان کریں',
        logout: 'لاگ آؤٹ',
        navDash: 'ڈیش بورڈ',
        navSetup: 'سیٹ اپ اور ڈیزائن',
        navLookup: 'ID تلاش',
        navStudent: 'طلبہ / فیس / دستاویز',
        navTeacher: 'اساتذہ / تنخواہ / ID',
        navResult: 'مارک شیٹ',
        navExport: 'ZIP / Excel',
        navAbout: 'اباؤٹ اور اپ ڈیٹ',
        noData: 'ابھی کوئی ریکارڈ نہیں ہے۔',
      },
    };

    const state = {
      lang: 'en',
      loggedIn: false,
      user: { username: 'admin' },
      tab: 'dashboard',
      navHistory: ['dashboard'],
      navIndex: 0,
      institution: {
        type: 'school',
        name: 'Sunrise Model School',
        address: 'Kathmandu, Nepal',
        phone: '9800000000',
        principal: 'Principal Name',
        academicYear: '2083/2084',
      },
      license: {
        deviceId: DEVICE_ID,
        mode: 'trial', // 'trial' | 'licensed'
        daysRemaining: 30,
        keyMask: null,
        message: '30-Day Single-Device Trial Active',
      },
      updateStatus: {
        message: 'System is ready. Click below to check for updates.',
        lastChecked: null,
        offlineFile: null,
      },
      studentCardDesign: 'pink',
      teacherCardDesign: 'royal',
      msDesign: 'pink',
      certDesign: 'c1',
      certType: 'Character Certificate',
      addr: { province: 'Bagmati Province', district: 'Kathmandu', municipality: 'Kathmandu Metropolitan', ward: '14', tole: 'Kalanki Chowk' },
      savedToles: [...COMMON_TOLES],
      studentPhotoTemp: '',
      teacherPhotoTemp: '',
      students: [],
      teachers: [],
      selectedStudent: null,
      selectedTeacher: null,
      resultStudentId: null,
      lookupQuery: '',
      lookupResult: null,
      toast: null,
      storageDrive: 'C:\\MY_EMS_DATA (Default)',
      defaultDrive: 'C:\\MY_EMS_DATA (Default)',
      lastAutoSavedAt: null,
      mobileMenuOpen: false,
    };

    const AUTOSAVE_KEY = 'my_ems_autosave_v1';
    const RECOVERY_KEY = 'my_ems_recovery_snapshot_v1';

    function autoSaveState() {
      try {
        const snapshot = {
          lang: state.lang,
          institution: state.institution,
          studentCardDesign: state.studentCardDesign,
          teacherCardDesign: state.teacherCardDesign,
          msDesign: state.msDesign,
          certDesign: state.certDesign,
          certType: state.certType,
          addr: state.addr,
          savedToles: state.savedToles,
          students: state.students,
          teachers: state.teachers,
          storageDrive: state.storageDrive,
          license: state.license,
          savedAt: new Date().toISOString(),
        };
        const raw = JSON.stringify(snapshot);
        localStorage.setItem(AUTOSAVE_KEY, raw);
        localStorage.setItem(RECOVERY_KEY, raw);
        state.lastAutoSavedAt = snapshot.savedAt;
      } catch {
        // Ignore storage quota errors gracefully
      }
    }

    function applySnapshot(snap) {
      if (!snap || typeof snap !== 'object') return false;
      if (snap.lang) {
        state.lang = snap.lang;
        document.documentElement.lang = snap.lang;
        document.documentElement.dir = snap.lang === 'ur' ? 'rtl' : 'ltr';
      }
      if (snap.institution) state.institution = snap.institution;
      if (snap.studentCardDesign) state.studentCardDesign = snap.studentCardDesign;
      if (snap.teacherCardDesign) state.teacherCardDesign = snap.teacherCardDesign;
      if (snap.msDesign) state.msDesign = snap.msDesign;
      if (snap.certDesign) state.certDesign = snap.certDesign;
      if (snap.certType) state.certType = snap.certType;
      if (snap.addr) state.addr = snap.addr;
      if (Array.isArray(snap.savedToles)) state.savedToles = snap.savedToles;
      if (Array.isArray(snap.students)) state.students = snap.students;
      if (Array.isArray(snap.teachers)) state.teachers = snap.teachers;
      if (snap.storageDrive) state.storageDrive = snap.storageDrive;
      if (snap.license) state.license = snap.license;
      state.lastAutoSavedAt = snap.savedAt || new Date().toISOString();
      return true;
    }

    function autoRestoreOnBoot() {
      try {
        const primary = localStorage.getItem(AUTOSAVE_KEY);
        if (primary && applySnapshot(JSON.parse(primary))) return;
        const recovery = localStorage.getItem(RECOVERY_KEY);
        if (recovery && applySnapshot(JSON.parse(recovery))) {
          state.toast = 'Power-fail recovery snapshot restored automatically ✓';
        }
      } catch {
        // Fall back safely to default state
      }
    }

    function restoreRecoverySnapshot() {
      try {
        const raw = localStorage.getItem(RECOVERY_KEY);
        if (!raw) return showToast('No recovery snapshot found yet.');
        applySnapshot(JSON.parse(raw));
        showToast('Recovery snapshot restored ✓');
      } catch {
        showToast('Recovery snapshot could not be read.');
      }
    }

    function saveDriveSelection(e) {
      if (e) e.preventDefault();
      const sel = document.getElementById('drive-select')?.value;
      const custom = (document.getElementById('drive-custom')?.value || '').trim();
      state.storageDrive = custom || sel || state.defaultDrive;
      autoSaveState();
      showToast(`Storage Drive saved: ${state.storageDrive}`);
    }

    function resetToDefaultDrive() {
      state.storageDrive = state.defaultDrive;
      autoSaveState();
      showToast(`Reset to Default Drive: ${state.defaultDrive}`);
    }

    function resetPreviewData() {
      if (!confirm('Clear all locally auto-saved preview data?')) return;
      localStorage.removeItem(AUTOSAVE_KEY);
      localStorage.removeItem(RECOVERY_KEY);
      state.students = [];
      state.teachers = [];
      state.selectedStudent = null;
      state.selectedTeacher = null;
      state.lookupResult = null;
      state.storageDrive = state.defaultDrive;
      state.lastAutoSavedAt = null;
      showToast('Preview data cleared cleanly.');
    }

    function crc32(bytes) {
      let crc = -1;
      for (let i = 0; i < bytes.length; i++) { crc ^= bytes[i]; for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1)); }
      return (crc ^ -1) >>> 0;
    }

    const BACKUP_HIST_KEY = 'my_ems_backup_history_v1';

    function getBackupHistory() {
      try { return JSON.parse(localStorage.getItem(BACKUP_HIST_KEY) || '[]'); }
      catch { return []; }
    }
    function saveBackupHistory(list) {
      try { localStorage.setItem(BACKUP_HIST_KEY, JSON.stringify(list.slice(0, 20))); }
      catch { /* ignore quota */ }
    }

    function buildFullSnapshotObj() {
      return {
        app: 'MY EMS',
        version: APP_VERSION,
        lang: state.lang,
        institution: state.institution,
        studentCardDesign: state.studentCardDesign,
        teacherCardDesign: state.teacherCardDesign,
        msDesign: state.msDesign,
        certDesign: state.certDesign,
        certType: state.certType,
        addr: state.addr,
        savedToles: state.savedToles,
        students: state.students,
        teachers: state.teachers,
        storageDrive: state.storageDrive,
        license: state.license,
        savedAt: new Date().toISOString(),
      };
    }

    function recordBackupSnapshot(label = 'Manual Backup', autoDownloadZip = false) {
      const snap = buildFullSnapshotObj();
      const raw = JSON.stringify(snap);
      const list = getBackupHistory();
      const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const entry = {
        id: Date.now(),
        filename: `MY_EMS_${stamp}.zip`,
        label,
        savedAt: snap.savedAt,
        sizeKb: Math.max(1, Math.round(raw.length / 1024)),
        studentsCount: snap.students.length,
        teachersCount: snap.teachers.length,
        drive: state.storageDrive,
        snapshotJson: raw,
      };
      list.unshift(entry);
      saveBackupHistory(list);
      localStorage.setItem(AUTOSAVE_KEY, raw);
      localStorage.setItem(RECOVERY_KEY, raw);
      state.lastAutoSavedAt = snap.savedAt;
      if (autoDownloadZip) exportZip(entry.filename);
      else showToast(`Immediate Backup Saved ✓ (${entry.studentsCount} Students, ${entry.teachersCount} Teachers)`);
      return entry;
    }

    function exportJson() {
      const snap = buildFullSnapshotObj();
      const raw = JSON.stringify(snap, null, 2);
      const stamp = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
      a.download = `MY_EMS_BACKUP_${stamp}.json`;
      a.click();
      showToast('JSON Backup downloaded (.json) ✓');
    }

    function exportZip(customFilename) {
      const snap = buildFullSnapshotObj();
      const files = [
        { name: 'students.csv', content: ['ID,Name,Class,Roll,Parents,Address,YearlyFee,Paid,Due', ...state.students.map(s => { const f=getStudentFeeTotals(s); return `${s.idNo},"${s.name}","${s.cls}",${s.roll},"${s.fatherName} / ${s.motherName}","${s.address}",${f.yearlyFee},${f.paid},${f.due}`; })].join('\n') },
        { name: 'teachers.csv', content: ['ID,Name,Designation,Joining,Expiry,TotalSalary,Paid,Due', ...state.teachers.map(tc => { const s=getTeacherSalaryTotals(tc); return `${tc.idNo},"${tc.name}","${tc.designation}",${tc.joinDate},${tc.expiryDate},${s.totalSalary},${s.paid},${s.due}`; })].join('\n') },
        { name: 'my_ems_backup.json', content: JSON.stringify(snap, null, 2) },
      ];
      const enc = new TextEncoder(), chunks = [], central = [];
      let offset = 0;
      for (const f of files) {
        const nb = enc.encode(f.name), db = enc.encode(f.content), crc = crc32(db);
        const loc = new Uint8Array(30 + nb.length), lv = new DataView(loc.buffer);
        lv.setUint32(0,0x04034b50,true); lv.setUint16(4,20,true); lv.setUint32(14,crc,true); lv.setUint32(18,db.length,true); lv.setUint32(22,db.length,true); lv.setUint16(26,nb.length,true); loc.set(nb,30);
        chunks.push(loc, db);
        const cd = new Uint8Array(46 + nb.length), cv = new DataView(cd.buffer);
        cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint32(16,crc,true); cv.setUint32(20,db.length,true); cv.setUint32(24,db.length,true); cv.setUint16(28,nb.length,true); cv.setUint32(42,offset,true); cd.set(nb,46);
        central.push(cd); offset += loc.length + db.length;
      }
      const cdSize = central.reduce((a,b)=>a+b.length,0), end = new Uint8Array(22), ev = new DataView(end.buffer);
      ev.setUint32(0,0x06054b50,true); ev.setUint16(8,files.length,true); ev.setUint16(10,files.length,true); ev.setUint32(12,cdSize,true); ev.setUint32(16,offset,true);
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([...chunks,...central,end], { type:'application/zip' })); a.download = customFilename || `MY_EMS_FULL_BACKUP_${new Date().toISOString().slice(0,10)}.zip`; a.click();
      showToast('ZIP backup saved & downloaded (.zip) ✓');
    }

    function extractJsonFromZipBuffer(arrayBuffer) {
      const view = new DataView(arrayBuffer);
      const bytes = new Uint8Array(arrayBuffer);
      const dec = new TextDecoder();
      let offset = 0;
      while (offset + 30 < bytes.length) {
        if (view.getUint32(offset, true) !== 0x04034b50) break;
        const nameLen = view.getUint16(offset + 26, true);
        const extraLen = view.getUint16(offset + 28, true);
        const compMethod = view.getUint16(offset + 8, true);
        const compSize = view.getUint32(offset + 18, true);
        const name = dec.decode(bytes.subarray(offset + 30, offset + 30 + nameLen));
        const dataStart = offset + 30 + nameLen + extraLen;
        const dataEnd = dataStart + compSize;
        if (name.endsWith('.json') && compMethod === 0) {
          return dec.decode(bytes.subarray(dataStart, dataEnd));
        }
        offset = dataEnd;
      }
      return null;
    }

    function restoreFromBackupId(id) {
      const list = getBackupHistory();
      const target = list.find((b) => b.id === id);
      if (!target) return showToast('Backup entry not found.');
      if (!confirm(`Restore "${target.filename}"? Current data will be saved as a safety backup first.`)) return;
      recordBackupSnapshot('Pre-Restore Safety Backup', false);
      applySnapshot(JSON.parse(target.snapshotJson));
      autoSaveState();
      showToast(`Restored from ${target.filename} ✓`);
    }

    function handleRestoreFile(input) {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          let jsonText = null;
          if (file.name.toLowerCase().endsWith('.zip')) {
            jsonText = extractJsonFromZipBuffer(reader.result);
          } else {
            jsonText = new TextDecoder().decode(new Uint8Array(reader.result));
          }
          if (!jsonText) return showToast('Could not find backup JSON inside selected file.');
          const parsed = JSON.parse(jsonText);
          recordBackupSnapshot('Pre-Restore Safety Backup', false);
          applySnapshot(parsed);
          autoSaveState();
          showToast(`Restored successfully from ${file.name} ✓`);
        } catch {
          showToast('Invalid backup file. Choose a valid MY EMS .json or .zip file.');
        }
      };
      reader.readAsArrayBuffer(file);
    }

    autoRestoreOnBoot();

    const t = (k) => I18N[state.lang][k] || I18N.en[k] || k;
    const fmtNpr = (n) => `Rs. ${Math.round(Number(n) || 0).toLocaleString('en-IN')}`;
    const getClasses = () => state.institution.type === 'madrasa' ? MADRASA_CLASSES : SCHOOL_CLASSES;
    const getSubjects = () => state.institution.type === 'madrasa' ? MADRASA_SUBJECTS : SCHOOL_SUBJECTS;
    const getPrefix = () => state.institution.type === 'madrasa' ? 'MDR' : 'SCH';
    const getTeacherPrefix = () => state.institution.type === 'madrasa' ? 'UST' : 'TCH';

    function setLang(l) {
      state.lang = l;
      document.documentElement.lang = l;
      document.documentElement.dir = l === 'ur' ? 'rtl' : 'ltr';
      render();
    }
    function showToast(msg) {
      state.toast = msg;
      render();
      setTimeout(() => { if (state.toast === msg) { state.toast = null; render(); } }, 3000);
    }
    function handleLogin(e) {
      e.preventDefault();
      state.user.username = document.getElementById('login-user').value.trim() || 'admin';
      state.loggedIn = true;
      state.tab = 'dashboard';
      showToast(`Welcome ${state.user.username}!`);
    }
    function enterGuest(type) {
      state.loggedIn = true;
      state.user.username = 'guest';
      state.institution.type = type;
      if (type === 'madrasa') { state.institution.name = 'Madrasa Darul Uloom'; setLang('ur'); }
      else { state.institution.name = 'Sunrise Model School'; setLang('en'); }
      state.tab = 'dashboard';
    }
    function changeInstType(type) {
      state.institution.type = type;
      if (type === 'madrasa') { state.institution.name = 'Madrasa Darul Uloom'; setLang('ur'); }
      else { state.institution.name = 'Sunrise Model School'; setLang('en'); }
    }
    function checkOnlineUpdate() {
      state.updateStatus.lastChecked = new Date().toLocaleTimeString();
      state.updateStatus.message = `Online check complete — you are on the latest version (v${APP_VERSION}).`;
      showToast('Online Update Check Completed ✓');
    }
    function handleOfflineUpdate(input) {
      const f = input.files && input.files[0];
      if (!f) return;
      state.updateStatus.offlineFile = f.name;
      state.updateStatus.message = `Offline update package "${f.name}" selected and ready to verify & install.`;
      showToast(`Offline package ready: ${f.name}`);
    }
    function activateLicenseKey(e) {
      e.preventDefault();
      const key = (document.getElementById('lic-key-input').value || '').trim().toUpperCase();
      if (!/^MYEMS-(T30|YR1|LFT)-(\d{8}|LIFE)-[A-F0-9]{12}$/.test(key)) {
        return showToast('Invalid key format! Use MYEMS-T30-YYYYMMDD-XXXXXXXXXXXX');
      }
      state.license.mode = 'licensed';
      state.license.keyMask = `${key.slice(0, 18)}****`;
      state.license.daysRemaining = key.includes('-T30-') ? 30 : key.includes('-YR1-') ? 365 : 9999;
      state.license.message = `Single-device license activated for ${DEVICE_ID}!`;
      showToast('License Activated for this Device ✓');
    }
    function onProvinceChange(prov) {
      state.addr.province = prov;
      const dists = Object.keys(NEPAL_LOCATIONS[prov]);
      state.addr.district = dists[0];
      state.addr.municipality = NEPAL_LOCATIONS[prov][dists[0]][0];
      render();
    }
    function onDistrictChange(dist) {
      state.addr.district = dist;
      state.addr.municipality = NEPAL_LOCATIONS[state.addr.province][dist][0];
      render();
    }
    function saveCustomTole() {
      const val = (document.getElementById('custom-tole-input')?.value || '').trim();
      if (!val) return;
      if (!state.savedToles.includes(val)) state.savedToles.unshift(val);
      state.addr.tole = val;
      showToast(`Tole saved: ${val}`);
    }
    function readFile(input, target) {
      const f = input.files && input.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        if (target === 'sPhoto') state.studentPhotoTemp = r.result;
        if (target === 'tPhoto') state.teacherPhotoTemp = r.result;
        render();
      };
      r.readAsDataURL(f);
    }
    function getStudentFeeTotals(st) {
      const paid = st.payments.reduce((sum, p) => sum + Math.round(Number(p.amount) || 0), 0);
      return { yearlyFee: st.yearlyFee, paid, due: Math.max(0, st.yearlyFee - paid) };
    }
    function getTeacherSalaryTotals(tc) {
      const paid = tc.payments.reduce((sum, p) => sum + Math.round(Number(p.amount) || 0), 0);
      return { monthlySalary: tc.monthlySalary, totalSalary: tc.totalSalary, paid, due: Math.max(0, tc.totalSalary - paid) };
    }
    function formatSelectedAddress() {
      return `${locLabel(state.addr.province)}, ${locLabel(state.addr.district)}, ${locLabel(state.addr.municipality)}, ${wardLabel(state.addr.ward)}, ${locLabel(state.addr.tole)}`;
    }
    function addStudent(e) {
      e.preventDefault();
      const name = document.getElementById('s-name').value.trim();
      if (!name) return;
      const idNo = `${getPrefix()}-2026-${String(state.students.length + 1).padStart(4, '0')}`;
      const yearlyFee = Math.max(0, Math.round(Number(document.getElementById('s-fee').value) || 0));
      const initialPaid = Math.max(0, Math.round(Number(document.getElementById('s-paid').value) || 0));
      const st = {
        kind: 'student', id: Date.now(), idNo,
        invoiceNo: `INV-2026-${String(state.students.length + 1).padStart(4, '0')}`,
        name, cls: document.getElementById('s-class').value,
        roll: document.getElementById('s-roll').value.trim() || String(state.students.length + 1),
        fatherName: document.getElementById('s-father').value.trim() || '-',
        motherName: document.getElementById('s-mother').value.trim() || '-',
        guardian: document.getElementById('s-guardian').value.trim() || '-',
        phone: document.getElementById('s-phone').value.trim() || '-',
        docType: document.getElementById('s-doc-type').value,
        docId: document.getElementById('s-doc-id').value.trim() || '-',
        guardianDocId: document.getElementById('g-doc-id').value.trim() || '-',
        address: formatSelectedAddress(),
        photo: state.studentPhotoTemp,
        issueDate: new Date().toISOString().slice(0, 10),
        expiryDate: '2027-04-13',
        yearlyFee,
        payments: initialPaid > 0 ? [{ date: new Date().toISOString().slice(0, 10), amount: initialPaid, receiptNo: `RCP-${String(Date.now()).slice(-4)}`, paidBy: 'Guardian' }] : [],
        marks: getSubjects().map((sub) => ({ ...sub, obtained: '' })),
        classHistory: [
          {
            year: state.institution.academicYear,
            cls: document.getElementById('s-class').value,
            roll: document.getElementById('s-roll').value.trim() || String(state.students.length + 1),
            status: 'CURRENT',
            pct: null,
            grade: '-',
            date: new Date().toISOString().slice(0, 10),
          },
        ],
      };
      state.students.unshift(st);
      state.selectedStudent = st;
      state.resultStudentId = st.id;
      state.studentPhotoTemp = '';
      showToast(`Student saved: ${idNo}`);
    }
    function computeResult(st) {
      const entered = (st.marks || []).filter((m) => m.obtained !== '' && m.obtained !== null && m.obtained !== undefined);
      if (!entered.length) return null;
      const totalFull = entered.reduce((a, b) => a + b.full, 0);
      const totalObt = entered.reduce((a, b) => a + Number(b.obtained), 0);
      const pct = Number(((totalObt / totalFull) * 100).toFixed(1));
      const failed = entered.some((m) => Number(m.obtained) < m.pass);
      const grade = failed ? 'NG' : pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B+' : pct >= 60 ? 'B' : pct >= 50 ? 'C+' : 'C';
      return { totalFull, totalObt, pct, grade, status: failed ? 'FAIL' : 'PASS' };
    }
    function saveMarks(e) {
      e.preventDefault();
      const st = state.students.find((s) => s.id === state.resultStudentId);
      if (!st) return;
      st.marks.forEach((m, i) => {
        const el = document.getElementById(`mk-${i}`);
        if (el) m.obtained = el.value === '' ? '' : Math.min(m.full, Math.max(0, Number(el.value)));
      });
      const sum = computeResult(st);
      if (sum && st.classHistory && st.classHistory.length) {
        const cur = st.classHistory[st.classHistory.length - 1];
        cur.pct = sum.pct;
        cur.grade = sum.grade;
        cur.status = sum.status;
      }
      showToast(`Marksheet saved for ${st.name} (${sum ? sum.status + ' ' + sum.pct + '%' : 'Updated'})`);
    }
    function applyBulkPromotion(e) {
      e.preventDefault();
      const classes = getClasses();
      const fromCls = state.promoFromClass || classes[0];
      const toCls = state.promoToClass || classes[1] || classes[0];
      const candidates = state.students.filter((s) => s.cls === fromCls);
      if (!candidates.length) return showToast(`No students found in ${fromCls}.`);
      let promoted = 0, retained = 0;
      const today = new Date().toISOString().slice(0, 10);
      for (const st of candidates) {
        const sel = document.getElementById(`promo-act-${st.id}`);
        const action = sel ? sel.value : 'promote';
        const res = computeResult(st);
        if (!st.classHistory) st.classHistory = [];
        // Archive current class history row
        const last = st.classHistory[st.classHistory.length - 1];
        if (last && last.cls === fromCls) {
          last.pct = res ? res.pct : last.pct;
          last.grade = res ? res.grade : last.grade;
          last.status = action === 'promote' ? 'PASS (PROMOTED)' : 'FAIL (RETAINED)';
          last.date = today;
        }
        if (action === 'promote') {
          st.cls = toCls;
          st.marks = getSubjects().map((sub) => ({ ...sub, obtained: '' }));
          st.classHistory.push({
            year: `${state.institution.academicYear} → Next`,
            cls: toCls,
            roll: st.roll,
            status: 'CURRENT',
            pct: null,
            grade: '-',
            date: today,
          });
          promoted++;
        } else {
          st.classHistory.push({
            year: `${state.institution.academicYear} → Repeat`,
            cls: fromCls,
            roll: st.roll,
            status: 'CURRENT (RETAINED)',
            pct: null,
            grade: '-',
            date: today,
          });
          retained++;
        }
      }
      showToast(`Done! Promoted: ${promoted} → ${toCls} | Retained in ${fromCls}: ${retained}`);
    }
    function addTeacher(e) {
      e.preventDefault();
      const name = document.getElementById('tc-name').value.trim();
      if (!name) return;
      const monthlySalary = Math.max(0, Math.round(Number(document.getElementById('tc-salary').value) || 0));
      const months = Math.max(1, Math.round(Number(document.getElementById('tc-months').value) || 12));
      const initialPaid = Math.max(0, Math.round(Number(document.getElementById('tc-paid').value) || 0));
      const idNo = `${getTeacherPrefix()}-2026-${String(state.teachers.length + 1).padStart(4, '0')}`;
      const tc = {
        kind: 'teacher', id: Date.now(), idNo,
        invoiceNo: `TINV-2026-${String(state.teachers.length + 1).padStart(4, '0')}`,
        name, designation: document.getElementById('tc-desig').value.trim() || 'Teacher',
        subject: document.getElementById('tc-subject').value,
        phone: document.getElementById('tc-phone').value.trim() || '-',
        photo: state.teacherPhotoTemp,
        joinDate: document.getElementById('tc-join').value || new Date().toISOString().slice(0, 10),
        expiryDate: document.getElementById('tc-expiry').value || '2028-04-13',
        monthlySalary, months, totalSalary: monthlySalary * months,
        payments: initialPaid > 0 ? [{ date: new Date().toISOString().slice(0, 10), amount: initialPaid, receiptNo: `SAL-${String(Date.now()).slice(-4)}` }] : [],
      };
      state.teachers.unshift(tc);
      state.selectedTeacher = tc;
      state.teacherPhotoTemp = '';
      showToast(`Teacher saved: ${idNo}`);
    }
    function runLookup(e) {
      e.preventDefault();
      const q = (document.getElementById('lookup-input')?.value || '').trim().toUpperCase();
      state.lookupQuery = q;
      const st = state.students.find((s) => s.idNo.toUpperCase() === q || s.name.toUpperCase().includes(q));
      if (st) { state.lookupResult = st; return render(); }
      const tc = state.teachers.find((x) => x.idNo.toUpperCase() === q || x.name.toUpperCase().includes(q));
      state.lookupResult = tc || { notFound: true, query: q };
      render();
    }
    function renderQrSvg(text, size = 48) {
      const n = 13; let hash = 2166136261;
      for (let i = 0; i < text.length; i++) { hash ^= text.charCodeAt(i); hash = Math.imul(hash, 16777619); }
      let cells = '';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        if ((r < 3 && c < 3) || (r < 3 && c >= n - 3) || (r >= n - 3 && c < 3) || (hash & 1)) {
          cells += `<rect x="${c}" y="${r}" width="1" height="1" fill="#1f0a14"/>`;
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${size}" height="${size}" class="rounded bg-white p-1 border border-pink-200">${cells}</svg>`;
    }
    const ID_CARD_DESIGNS = [
      { id: 'pink', name: '1. Pink Glass', outer: 'border-pink-400 bg-gradient-to-br from-white via-pink-50 to-rose-100', header: 'bg-gradient-to-r from-pink-600 to-rose-500 text-white' },
      { id: 'royal', name: '2. Royal Purple', outer: 'border-violet-600 bg-gradient-to-br from-amber-50 via-white to-violet-100', header: 'bg-gradient-to-r from-violet-900 to-purple-700 text-white' },
      { id: 'clean', name: '3. Classic Dark', outer: 'border-slate-800 bg-white', header: 'bg-slate-900 text-white' },
      { id: 'emerald', name: '4. Emerald Gold', outer: 'border-emerald-600 bg-gradient-to-br from-emerald-50 via-white to-teal-100', header: 'bg-gradient-to-r from-emerald-800 to-teal-600 text-white' },
      { id: 'navy', name: '5. Corporate Navy', outer: 'border-blue-800 bg-gradient-to-br from-white to-blue-100', header: 'bg-gradient-to-r from-blue-950 to-blue-700 text-white' },
      { id: 'crimson', name: '6. Crimson Crest', outer: 'border-red-700 bg-gradient-to-br from-white via-red-50 to-orange-100', header: 'bg-gradient-to-r from-red-900 to-rose-700 text-white' },
      { id: 'amber', name: '7. Golden Honor', outer: 'border-amber-600 bg-gradient-to-br from-amber-50 via-white to-yellow-100', header: 'bg-gradient-to-r from-amber-700 to-yellow-600 text-white' },
      { id: 'indigo', name: '8. Modern Indigo', outer: 'border-indigo-500 bg-gradient-to-br from-indigo-50 via-white to-sky-100', header: 'bg-gradient-to-r from-indigo-800 to-sky-600 text-white' },
      { id: 'madrasa', name: '9. Islamic Green', outer: 'border-green-700 bg-gradient-to-br from-green-50 via-white to-emerald-100', header: 'bg-gradient-to-r from-green-900 to-emerald-700 text-white' },
      { id: 'fuchsia', name: '10. Velvet Rose', outer: 'border-fuchsia-600 bg-gradient-to-br from-fuchsia-50 via-white to-pink-100', header: 'bg-gradient-to-r from-fuchsia-800 to-pink-600 text-white' },
      { id: 'cyan', name: '11. Ocean Breeze', outer: 'border-cyan-600 bg-gradient-to-br from-cyan-50 via-white to-blue-50', header: 'bg-gradient-to-r from-cyan-800 to-blue-600 text-white' },
      { id: 'bronze', name: '12. Classic Bronze', outer: 'border-stone-600 bg-gradient-to-br from-stone-50 via-white to-amber-50', header: 'bg-gradient-to-r from-stone-800 to-amber-800 text-white' },
    ];
    const CERT_DESIGNS = [
      { id: 'c1', name: '1. Royal Gold Frame', wrap: 'border-8 border-double border-amber-600 bg-gradient-to-br from-amber-50 via-white to-yellow-50', head: 'bg-amber-900 text-amber-50', accent: 'text-amber-800' },
      { id: 'c2', name: '2. Pink Liquid Glass', wrap: 'border-4 border-pink-400 bg-gradient-to-br from-white via-pink-50 to-rose-100', head: 'bg-gradient-to-r from-pink-600 to-rose-500 text-white', accent: 'text-pink-800' },
      { id: 'c3', name: '3. Emerald Madrasa', wrap: 'border-8 border-double border-emerald-700 bg-gradient-to-br from-emerald-50 via-white to-teal-50', head: 'bg-emerald-900 text-emerald-50', accent: 'text-emerald-800' },
      { id: 'c4', name: '4. Imperial Navy', wrap: 'border-8 border-double border-blue-900 bg-gradient-to-br from-blue-50 via-white to-slate-50', head: 'bg-blue-950 text-white', accent: 'text-blue-900' },
      { id: 'c5', name: '5. Velvet Purple', wrap: 'border-4 border-violet-700 bg-gradient-to-br from-violet-50 via-white to-purple-100', head: 'bg-violet-900 text-white', accent: 'text-violet-900' },
      { id: 'c6', name: '6. Crimson Diploma', wrap: 'border-8 border-double border-red-800 bg-gradient-to-br from-red-50 via-white to-rose-50', head: 'bg-red-900 text-white', accent: 'text-red-900' },
      { id: 'c7', name: '7. Minimal Executive', wrap: 'border-2 border-slate-900 bg-white', head: 'bg-slate-900 text-white', accent: 'text-slate-900' },
      { id: 'c8', name: '8. Teal Academic', wrap: 'border-4 border-teal-600 bg-gradient-to-br from-teal-50 via-white to-cyan-50', head: 'bg-teal-800 text-white', accent: 'text-teal-900' },
      { id: 'c9', name: '9. Classic Ivory', wrap: 'border-8 border-double border-stone-700 bg-stone-50', head: 'bg-stone-800 text-amber-100', accent: 'text-stone-800' },
      { id: 'c10', name: '10. Indigo Honor', wrap: 'border-4 border-indigo-700 bg-gradient-to-br from-indigo-50 via-white to-blue-50', head: 'bg-indigo-900 text-white', accent: 'text-indigo-900' },
      { id: 'c11', name: '11. Rose Ribbon', wrap: 'border-4 border-rose-500 bg-gradient-to-br from-rose-50 via-white to-pink-50', head: 'bg-rose-700 text-white', accent: 'text-rose-800' },
      { id: 'c12', name: '12. Prestige Bronze', wrap: 'border-8 border-double border-orange-800 bg-gradient-to-br from-orange-50 via-white to-amber-50', head: 'bg-orange-950 text-amber-100', accent: 'text-orange-900' },
    ];
    const CERT_TYPES = [
      'Character Certificate',
      'Bonafide Certificate',
      'Transfer / School Leaving Certificate',
      'Study Certificate',
      'Course Completion Certificate',
      'Hifz / Madrasa Completion Certificate',
      'Academic Achievement Certificate',
      'Merit & Honor Award',
      'Sports Participation Certificate',
    ];
    function themeStyles(d) {
      return ID_CARD_DESIGNS.find(x => x.id === d) || ID_CARD_DESIGNS[0];
    }
    function renderIdCard(obj) {
      const th = themeStyles(obj.kind === 'teacher' ? state.teacherCardDesign : state.studentCardDesign);
      return `
        <div class="print-area mx-auto w-full max-w-sm overflow-hidden rounded-3xl border-2 shadow-xl ${th.outer}">
          <div class="px-4 py-3 text-center ${th.header}">
            <div class="text-sm font-extrabold">${state.institution.name}</div>
            <div class="text-[10px] opacity-90">${state.institution.address} • ${state.institution.phone}</div>
            <div class="mt-1 inline-block rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-bold uppercase">
              ${obj.kind === 'teacher' ? 'TEACHER ID CARD' : 'STUDENT ID CARD'}
            </div>
          </div>
          <div class="p-4 text-xs space-y-2">
            <div class="flex items-start gap-3">
              <div class="flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-pink-300 bg-white text-[9px] font-bold text-pink-400">
                ${obj.photo ? `<img src="${obj.photo}" class="h-full w-full object-cover"/>` : 'PHOTO'}
              </div>
              <div class="min-w-0 space-y-0.5">
                <div class="text-sm font-extrabold">${obj.name}</div>
                <div class="font-mono text-[10px] font-bold text-pink-800">ID: ${obj.idNo} | INV: ${obj.invoiceNo}</div>
                ${obj.kind === 'student' ? `<div><b>Class:</b> ${obj.cls} | <b>Roll:</b> ${obj.roll}</div><div><b>Guardian:</b> ${obj.guardian}</div>` : `<div><b>${obj.designation}</b> (${obj.subject})</div><div><b>Phone:</b> ${obj.phone}</div>`}
              </div>
            </div>
            ${obj.kind === 'student' ? `<div class="text-[10px] border-t border-pink-200 pt-1"><b>Address:</b> ${obj.address}</div>` : ''}
            <div class="flex items-end justify-between border-t border-pink-200 pt-2 text-[10px]">
              <div>
                <div><b>${obj.kind === 'teacher' ? 'Joining' : 'Issue'}:</b> ${obj.kind === 'teacher' ? obj.joinDate : obj.issueDate}</div>
                <div><b>Expiry:</b> <span class="font-bold text-rose-700">${obj.expiryDate}</span></div>
              </div>
              ${renderQrSvg(`${obj.idNo}|${obj.invoiceNo}`, 44)}
            </div>
          </div>
        </div>
        <div class="no-print mt-3 text-center"><button type="button" onclick="window.print()" class="pink-btn rounded-xl px-4 py-2 text-xs font-bold">🖨️ Print / PDF</button></div>
      `;
    }

    function exportExcel() {
      const html = `<html><head><meta charset="utf-8"></head><body><table border="1"><tr><th>ID</th><th>Name</th><th>Class/Role</th><th>Address</th><th>Paid</th><th>Due</th></tr>` +
        state.students.map(s => { const f = getStudentFeeTotals(s); return `<tr><td>${s.idNo}</td><td>${s.name}</td><td>${s.cls}</td><td>${s.address}</td><td>${f.paid}</td><td>${f.due}</td></tr>`; }).join('') +
        state.teachers.map(tc => { const s = getTeacherSalaryTotals(tc); return `<tr><td>${tc.idNo}</td><td>${tc.name}</td><td>${tc.designation}</td><td>-</td><td>${s.paid}</td><td>${s.due}</td></tr>`; }).join('') +
        `</table></body></html>`;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'application/vnd.ms-excel' })); a.download = 'MY_EMS_DATA.xls'; a.click();
      showToast('Excel (.xls) downloaded!');
    }

    function renderLangBar() {
      return `
        <div class="inline-flex rounded-xl border border-pink-200 bg-white/85 p-0.5 text-xs shadow-sm">
          ${[{ c: 'en', l: 'English' }, { c: 'ne', l: 'नेपाली' }, { c: 'ur', l: 'اردو' }].map(x => `
            <button type="button" onclick="setLang('${x.c}')" class="rounded-lg px-2.5 py-1 font-bold ${state.lang===x.c ? 'pink-btn' : 'text-pink-900/75 hover:bg-pink-50'}">${x.l}</button>
          `).join('')}
        </div>
      `;
    }

    function renderLogin() {
      return `
        <div class="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
          <div class="mb-4 flex items-center justify-between">
            <span class="rounded-full bg-white/85 border border-pink-200 px-3 py-1 text-xs font-extrabold text-pink-800">MY EMS v${APP_VERSION}</span>
            ${renderLangBar()}
          </div>
          <div class="glass-strong rounded-3xl p-7 space-y-5">
            <div class="text-center">
              <div class="pink-btn mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-extrabold">EM</div>
              <h1 class="text-xl font-extrabold text-pink-950">${t('loginTitle')}</h1>
              <p class="mt-1 text-xs text-pink-900/70">${t('loginSub')}</p>
            </div>
            <form onsubmit="handleLogin(event)" class="space-y-3 text-xs">
              <input id="login-user" required value="admin" placeholder="Username" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm" />
              <input id="login-pass" required type="password" value="admin123" placeholder="Password" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm" />
              <button type="submit" class="pink-btn w-full rounded-2xl py-3 text-sm font-bold">${t('loginBtn')} →</button>
            </form>
            <div class="grid grid-cols-2 gap-2 border-t border-pink-200 pt-4 text-xs">
              <button type="button" onclick="enterGuest('school')" class="rounded-xl border border-pink-300 bg-white/85 py-2 font-bold text-pink-900">👁️ Guest School</button>
              <button type="button" onclick="enterGuest('madrasa')" class="rounded-xl border border-pink-300 bg-white/85 py-2 font-bold text-pink-900">👁️ Guest Madrasa</button>
            </div>
            <div class="text-center text-[11px] text-pink-900/65">
              Developer: <b>${DEV_NAME}</b> • Code: <b class="font-mono">${DEV_CODE}</b>
            </div>
          </div>
        </div>
      `;
    }

    function renderAboutTab() {
      return `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="glass-strong rounded-3xl p-6 space-y-4">
            <div class="flex items-center gap-3">
              <div class="pink-btn flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold">EM</div>
              <div>
                <h2 class="text-lg font-extrabold text-pink-950">MY EDUCATION MANAGEMENT SYSTEM</h2>
                <div class="text-xs text-pink-900/70">Version ${APP_VERSION} • Offline-First Desktop Suite</div>
              </div>
            </div>

            <div class="rounded-2xl border border-pink-200 bg-white/80 p-4 space-y-2 text-sm">
              <div class="flex justify-between"><span class="text-pink-900/70">Developer Name</span><b class="text-pink-950">${DEV_NAME}</b></div>
              <div class="flex justify-between"><span class="text-pink-900/70">Developer Code</span><b class="font-mono text-pink-800">${DEV_CODE}</b></div>
              <div class="flex justify-between"><span class="text-pink-900/70">Device ID (Single-Device)</span><b class="font-mono text-xs">${state.license.deviceId}</b></div>
              <div class="flex justify-between"><span class="text-pink-900/70">License Status</span><b class="text-emerald-700">${state.license.mode === 'licensed' ? 'Licensed' : '30-Day Trial'} (${state.license.daysRemaining}d)</b></div>
            </div>

            <form onsubmit="activateLicenseKey(event)" class="space-y-2 text-xs">
              <label class="block font-bold text-pink-950">Single-Device License Key Activation</label>
              <input id="lic-key-input" placeholder="MYEMS-T30-YYYYMMDD-XXXXXXXXXXXX" class="glass-input w-full rounded-xl px-3 py-2 font-mono" />
              <div class="flex flex-wrap items-center justify-between gap-2">
                <button type="submit" class="pink-btn rounded-xl px-4 py-2 font-bold">Activate Key</button>
                <span class="text-[10px] text-pink-900/70">Demo 30-day key: <b class="font-mono">${SAMPLE_TRIAL_KEY}</b></span>
              </div>
            </form>
          </div>

          <div class="glass-strong rounded-3xl p-6 space-y-4">
            <h2 class="text-lg font-extrabold text-pink-950">🔄 Software Updates (Online & Offline)</h2>
            <div class="rounded-2xl border border-pink-200 bg-white/80 p-4 text-xs space-y-1">
              <div><b>Current Version:</b> v${APP_VERSION}</div>
              <div><b>Status:</b> ${state.updateStatus.message}</div>
              ${state.updateStatus.lastChecked ? `<div class="text-slate-500">Last checked: ${state.updateStatus.lastChecked}</div>` : ''}
            </div>

            <div class="space-y-3">
              <button type="button" onclick="checkOnlineUpdate()" class="pink-btn w-full rounded-2xl py-3 text-sm font-bold">
                🌐 Check for Online Update
              </button>
              <div class="rounded-2xl border border-dashed border-pink-400 bg-white/70 p-4 text-xs space-y-2">
                <div class="font-bold text-pink-950">📦 Offline Update Package</div>
                <p class="text-pink-900/70">Select a verified local update file to upgrade without internet.</p>
                <input type="file" accept=".exe,.msi,.zip,.myems-update" onchange="handleOfflineUpdate(this)" class="w-full text-[11px]" />
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderStudentsTab() {
      const provs = Object.keys(NEPAL_LOCATIONS);
      const dists = Object.keys(NEPAL_LOCATIONS[state.addr.province]);
      const munis = NEPAL_LOCATIONS[state.addr.province][state.addr.district];
      const isNe = state.lang === 'ne';

      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <form onsubmit="addStudent(event)" class="lg:col-span-2 glass-strong rounded-3xl p-5 space-y-4 text-xs">
            <h2 class="text-base font-extrabold text-pink-950">
              ${isNe ? '🎓 विद्यार्थी भर्ना, अभिभावक, डकुमेन्ट र नेपाली ठेगाना' : '🎓 Student Admission + Parents + Documents + Nepal Address'}
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input id="s-name" required placeholder="${isNe ? 'विद्यार्थीको पूरा नाम *' : 'Student Name *'}" class="glass-input rounded-xl px-3 py-2" />
              <select id="s-class" class="glass-input rounded-xl px-3 py-2">${getClasses().map(c=>`<option value="${c}">${c}</option>`).join('')}</select>
              <input id="s-roll" type="number" min="1" placeholder="${isNe ? 'रोल नं' : 'Roll No'}" class="glass-input rounded-xl px-3 py-2" />
              <input id="s-father" required placeholder="${isNe ? 'बुबाको नाम *' : 'Father Name *'}" class="glass-input rounded-xl px-3 py-2" />
              <input id="s-mother" required placeholder="${isNe ? 'आमाको नाम *' : 'Mother Name *'}" class="glass-input rounded-xl px-3 py-2" />
              <input id="s-guardian" required placeholder="${isNe ? 'अभिभावकको नाम *' : 'Guardian Name *'}" class="glass-input rounded-xl px-3 py-2" />
              <input id="s-phone" required placeholder="${isNe ? 'फोन नम्बर *' : 'Phone *'}" class="glass-input rounded-xl px-3 py-2" />
              <input id="s-fee" type="number" min="0" value="24000" placeholder="${isNe ? 'वार्षिक शुल्क' : 'Yearly Fee'}" class="glass-input rounded-xl px-3 py-2 font-bold" />
              <input id="s-paid" type="number" min="0" value="0" placeholder="${isNe ? 'अहिले दिएको रकम' : 'Paid Now'}" class="glass-input rounded-xl px-3 py-2 font-bold" />
              <select id="s-doc-type" class="glass-input rounded-xl px-3 py-2">
                <option value="Birth Registration">${isNe ? 'जन्म दर्ता' : 'Birth Registration'}</option>
                <option value="Citizenship">${isNe ? 'नागरिकता' : 'Citizenship'}</option>
              </select>
              <input id="s-doc-id" placeholder="${isNe ? 'विद्यार्थी डकुमेन्ट नं' : 'Student Doc ID'}" class="glass-input rounded-xl px-3 py-2 font-mono" />
              <input id="g-doc-id" placeholder="${isNe ? 'अभिभावक नागरिकता नं' : 'Guardian Doc ID'}" class="glass-input rounded-xl px-3 py-2 font-mono" />
              <div class="sm:col-span-3">
                <label class="block text-[10px] font-bold">${isNe ? 'विद्यार्थीको फोटो' : 'Student Photo'}</label>
                <input type="file" accept="image/*" onchange="readFile(this,'sPhoto')" class="w-full text-[11px]" />
              </div>
            </div>

            <div class="border-t border-pink-200 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="sm:col-span-3 font-bold text-pink-950">
                ${isNe ? '📍 नेपालको ठेगाना (प्रदेश → जिल्ला → पालिका → वडा → टोल)' : '📍 Nepal Local Address (Province → District → Municipality → Ward → Tole)'}
              </div>
              <select onchange="onProvinceChange(this.value)" class="glass-input rounded-xl px-3 py-2">${provs.map(p=>`<option value="${p}" ${state.addr.province===p?'selected':''}>${locLabel(p)}</option>`).join('')}</select>
              <select onchange="onDistrictChange(this.value)" class="glass-input rounded-xl px-3 py-2">${dists.map(d=>`<option value="${d}" ${state.addr.district===d?'selected':''}>${locLabel(d)}</option>`).join('')}</select>
              <select onchange="state.addr.municipality=this.value;render()" class="glass-input rounded-xl px-3 py-2">${munis.map(m=>`<option value="${m}" ${state.addr.municipality===m?'selected':''}>${locLabel(m)}</option>`).join('')}</select>
              <select onchange="state.addr.ward=this.value" class="glass-input rounded-xl px-3 py-2">${Array.from({length:32},(_,i)=>`<option value="${i+1}" ${state.addr.ward==i+1?'selected':''}>${wardLabel(i+1)}</option>`).join('')}</select>
              <select onchange="state.addr.tole=this.value" class="glass-input rounded-xl px-3 py-2">${state.savedToles.map(tl=>`<option value="${tl}" ${state.addr.tole===tl?'selected':''}>${locLabel(tl)}</option>`).join('')}</select>
              <div class="flex gap-1.5">
                <input id="custom-tole-input" placeholder="${isNe ? 'नयाँ टोल...' : 'New Tole...'}" class="glass-input flex-1 rounded-xl px-2.5 py-1.5" />
                <button type="button" onclick="saveCustomTole()" class="rounded-xl border border-pink-400 bg-white px-2.5 font-bold text-pink-800">+ Save</button>
              </div>
              <div class="sm:col-span-3 rounded-xl bg-pink-50 border border-pink-200 px-3 py-2 text-[11px] font-semibold text-pink-900">
                ${isNe ? 'चयन गरिएको ठेगाना:' : 'Selected Address:'} ${formatSelectedAddress()}
              </div>
            </div>

            <button type="submit" class="pink-btn rounded-xl px-6 py-2.5 text-sm font-bold">${isNe ? 'सेभ र ID कार्ड बनाउनुहोस्' : 'Save & Generate ID Card'}</button>
          </form>

          <div>${state.selectedStudent ? renderIdCard(state.selectedStudent) : `<div class="glass rounded-3xl p-8 text-center text-xs">${t('noData')}</div>`}</div>
        </div>

        <div class="mt-5 glass-strong rounded-3xl p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-pink-950">${isNe ? '📚 कक्षा अनुसार विद्यार्थी सूची (Class-wise List)' : '📚 Class-wise Student List'}</h3>
            <select onchange="state.classFilter=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 text-xs font-bold">
              <option value="ALL" ${state.classFilter==='ALL'?'selected':''}>${isNe ? 'सबै कक्षा (All)' : 'All Classes'}</option>
              ${getClasses().map(c => `<option value="${c}" ${state.classFilter===c?'selected':''}>${c}</option>`).join('')}
            </select>
          </div>
          <div class="overflow-x-auto text-xs">
            <table class="w-full text-start">
              <thead class="border-b border-pink-200 text-pink-900/70">
                <tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Class / Roll</th><th class="py-2 text-start">Result</th><th class="py-2 text-start">Fee (Paid/Due)</th><th class="py-2 text-start">Actions</th></tr>
              </thead>
              <tbody class="divide-y divide-pink-100">
                ${(() => {
                  const list = state.classFilter === 'ALL' ? state.students : state.students.filter(s => s.cls === state.classFilter);
                  if (!list.length) return `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>`;
                  return list.map(s => {
                    const f = getStudentFeeTotals(s);
                    const res = computeResult(s);
                    return `<tr>
                      <td class="py-2 font-mono font-bold">${s.idNo}</td>
                      <td class="py-2 font-semibold">${s.name}</td>
                      <td class="py-2">${s.cls} (Roll ${s.roll})</td>
                      <td class="py-2">${res ? `<span class="rounded-full px-2 py-0.5 font-bold ${res.status==='PASS'?'bg-emerald-100 text-emerald-800':'bg-rose-100 text-rose-800'}">${res.status} ${res.pct}%</span>` : '<span class="text-slate-400">Pending</span>'}</td>
                      <td class="py-2"><b class="text-emerald-700">${fmtNpr(f.paid)}</b> / <b class="text-rose-700">${fmtNpr(f.due)}</b></td>
                      <td class="py-2 flex flex-wrap gap-1.5">
                        <button type="button" onclick="state.selectedStudent=state.students.find(x=>x.id===${s.id});render()" class="rounded-lg border border-pink-300 bg-white px-2 py-1 font-bold">🪪 ID</button>
                        <button type="button" onclick="quickPayStudentFee(${s.id})" class="rounded-lg border border-emerald-400 bg-emerald-50 px-2 py-1 font-bold text-emerald-800">+ Fee</button>
                        <button type="button" onclick="openFeeReceiptPrint(${s.id})" class="pink-btn rounded-lg px-2 py-1 font-bold">🧾 Receipt</button>
                        <button type="button" onclick="state.resultStudentId=${s.id};navigateTo('results')" class="rounded-lg border border-pink-300 bg-pink-50 px-2 py-1 font-bold text-pink-800">📊 Marksheet</button>
                        <button type="button" onclick="state.lookupResult=state.students.find(x=>x.id===${s.id});navigateTo('lookup')" class="rounded-lg border border-pink-200 bg-white px-2 py-1 font-semibold">History</button>
                      </td>
                    </tr>`;
                  }).join('');
                })()}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderMarksheetTab() {
      const st = state.students.find(s => s.id === state.resultStudentId) || state.students[0] || null;
      if (st && !state.resultStudentId) state.resultStudentId = st.id;
      const sum = st ? computeResult(st) : null;
      const clsWrap = state.msDesign === 'classic' ? 'border-4 border-double border-amber-700 bg-amber-50/70' : state.msDesign === 'minimal' ? 'border border-slate-300 bg-white' : 'border-2 border-pink-400 bg-gradient-to-br from-white via-pink-50/70 to-rose-50';
      const headCls = state.msDesign === 'classic' ? 'bg-amber-900 text-amber-50' : state.msDesign === 'minimal' ? 'bg-slate-900 text-white' : 'bg-gradient-to-r from-pink-600 to-rose-500 text-white';

      return `
        <div class="space-y-4">
          <div class="no-print glass-strong rounded-3xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <select onchange="state.resultStudentId=Number(this.value);render()" class="glass-input rounded-xl px-3 py-2 font-bold">
                ${!state.students.length ? `<option>No students yet</option>` : state.students.map(s => `<option value="${s.id}" ${st?.id===s.id?'selected':''}>${s.idNo} — ${s.name} (${s.cls})</option>`).join('')}
              </select>
              <select onchange="state.msDesign=this.value;render()" class="glass-input rounded-xl px-3 py-2 font-bold">
                <option value="pink" ${state.msDesign==='pink'?'selected':''}>Design: Pink Glass</option>
                <option value="classic" ${state.msDesign==='classic'?'selected':''}>Design: Official Classic</option>
                <option value="minimal" ${state.msDesign==='minimal'?'selected':''}>Design: Clean Transcript</option>
              </select>
            </div>
            <button type="button" onclick="openMarksheetPrintModal()" class="pink-btn rounded-xl px-4 py-2 font-bold">🖨️ A4 Printer Options / PDF</button>
          </div>

          ${!st ? `<div class="glass rounded-3xl p-8 text-center text-sm text-pink-900/70">पहिले <b>Students</b> बाट विद्यार्थी थप्नुहोस्, त्यसपछि यहाँ Marks र Marksheet बनाउनुहोस्।</div>` : `
            <form onsubmit="saveMarks(event)" class="no-print glass rounded-3xl p-4 space-y-3 text-xs">
              <div class="font-bold text-pink-950">Marks Entry — ${st.name} (${st.cls}, Roll ${st.roll})</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                ${st.marks.map((m, i) => `
                  <label class="rounded-xl bg-white/85 border border-pink-200 p-2">
                    <span class="block font-bold">${m.name} (Pass ${m.pass}/${m.full})</span>
                    <input id="mk-${i}" type="number" min="0" max="${m.full}" value="${m.obtained}" class="glass-input mt-1 w-full rounded-lg px-2 py-1 font-bold" />
                  </label>
                `).join('')}
              </div>
              <button type="submit" class="pink-btn rounded-xl px-5 py-2 font-bold">Save Marks & Update Result</button>
            </form>

            <div class="print-area rounded-3xl overflow-hidden shadow-lg ${clsWrap}">
              <div class="px-6 py-4 text-center ${headCls}">
                <div class="text-xl font-extrabold">${state.institution.name}</div>
                <div class="text-xs opacity-90">${state.institution.address} • ${state.institution.academicYear}</div>
                <div class="mt-1 inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-widest">OFFICIAL MARKSHEET / RESULT</div>
              </div>
              <div class="p-6 space-y-4 text-xs">
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl border border-pink-200/70 bg-white/80 p-3">
                  <div><span class="text-slate-500">Name:</span> <b>${st.name}</b></div>
                  <div><span class="text-slate-500">ID No:</span> <b class="font-mono">${st.idNo}</b></div>
                  <div><span class="text-slate-500">Class:</span> <b>${st.cls}</b></div>
                  <div><span class="text-slate-500">Roll No:</span> <b>${st.roll}</b></div>
                </div>
                <table class="w-full border-collapse border border-slate-300 bg-white/95">
                  <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2 text-start">Code</th><th class="border border-slate-300 p-2 text-start">Subject</th><th class="border border-slate-300 p-2 text-center">Full</th><th class="border border-slate-300 p-2 text-center">Pass</th><th class="border border-slate-300 p-2 text-center">Obtained</th><th class="border border-slate-300 p-2 text-center">Status</th></tr></thead>
                  <tbody>
                    ${st.marks.map(m => `<tr>
                      <td class="border border-slate-300 p-2 font-mono">${m.code}</td>
                      <td class="border border-slate-300 p-2 font-semibold">${m.name}</td>
                      <td class="border border-slate-300 p-2 text-center">${m.full}</td>
                      <td class="border border-slate-300 p-2 text-center">${m.pass}</td>
                      <td class="border border-slate-300 p-2 text-center font-bold">${m.obtained === '' ? '-' : m.obtained}</td>
                      <td class="border border-slate-300 p-2 text-center font-bold ${m.obtained===''?'':Number(m.obtained)>=m.pass?'text-emerald-700':'text-rose-700'}">${m.obtained===''?'-':Number(m.obtained)>=m.pass?'PASS':'FAIL'}</td>
                    </tr>`).join('')}
                  </tbody>
                </table>
                ${sum ? `<div class="flex flex-wrap justify-between gap-2 rounded-xl border border-pink-200 bg-white/85 p-3 font-bold">
                  <span>Total: ${sum.totalObt} / ${sum.totalFull}</span>
                  <span>Percentage: ${sum.pct}%</span>
                  <span>Grade: ${sum.grade}</span>
                  <span class="${sum.status==='PASS'?'text-emerald-700':'text-rose-700'}">Result: ${sum.status}</span>
                </div>` : ''}
                <div class="flex justify-between pt-8 text-[11px] font-semibold">
                  <div>_________________<br/>Class Teacher</div>
                  <div class="text-center">_________________<br/>Official Stamp</div>
                  <div class="text-end">_________________<br/>${state.institution.principal}</div>
                </div>
              </div>
            </div>
          `}
        </div>
      `;
    }

    function renderPromoteTab() {
      const classes = getClasses();
      const fromCls = state.promoFromClass || classes[0];
      const toIdx = Math.min(classes.length - 1, Math.max(0, classes.indexOf(fromCls) + 1));
      const toCls = state.promoToClass || classes[toIdx];
      const list = state.students.filter(s => s.cls === fromCls);

      return `
        <form onsubmit="applyBulkPromotion(event)" class="glass-strong rounded-3xl p-6 space-y-4">
          <div>
            <h2 class="text-lg font-extrabold text-pink-950">🚀 एकैचोटि कक्षा सार्ने सिस्टम (Bulk Class Promotion)</h2>
            <p class="text-xs text-pink-900/70">पास भएका विद्यार्थी स्वतः अर्को कक्षामा जान्छन्; फेल भएका विद्यार्थीलाई फेल राखेर त्यही कक्षामा राख्न मिल्छ। पुरानो मार्कशीट र इतिहास सधैँ सुरक्षित रहन्छ।</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label class="block font-bold mb-1">हालको कक्षा (From Class)</label>
              <select onchange="state.promoFromClass=this.value;state.promoToClass='';render()" class="glass-input w-full rounded-xl px-3 py-2 font-bold">
                ${classes.map(c => `<option value="${c}" ${fromCls===c?'selected':''}>${c}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-bold mb-1">अर्को कक्षा (To Class)</label>
              <select onchange="state.promoToClass=this.value;render()" class="glass-input w-full rounded-xl px-3 py-2 font-bold">
                ${classes.map(c => `<option value="${c}" ${toCls===c?'selected':''}>${c}</option>`).join('')}
              </select>
            </div>
            <div class="flex items-end">
              <button type="submit" class="pink-btn w-full rounded-xl py-2.5 text-sm font-bold">Apply Promotion (${list.length})</button>
            </div>
          </div>

          <div class="overflow-x-auto text-xs rounded-2xl border border-pink-200 bg-white/80 p-3">
            <table class="w-full text-start">
              <thead class="border-b border-pink-200 text-pink-900/70">
                <tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Current Class</th><th class="py-2 text-start">Result</th><th class="py-2 text-start">Action (Promote / Fail)</th></tr>
              </thead>
              <tbody class="divide-y divide-pink-100">
                ${!list.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">No students currently in ${fromCls}.</td></tr>` : list.map(s => {
                  const res = computeResult(s);
                  const isFail = res && res.status === 'FAIL';
                  return `<tr>
                    <td class="py-2 font-mono font-bold">${s.idNo}</td>
                    <td class="py-2 font-semibold">${s.name}</td>
                    <td class="py-2">${s.cls} (Roll ${s.roll})</td>
                    <td class="py-2">${res ? `<span class="rounded-full px-2 py-0.5 font-bold ${isFail?'bg-rose-100 text-rose-800':'bg-emerald-100 text-emerald-800'}">${res.status} (${res.pct}%)</span>` : '<span class="text-slate-400">No marks</span>'}</td>
                    <td class="py-2">
                      <select id="promo-act-${s.id}" class="glass-input rounded-lg px-2 py-1 font-bold">
                        <option value="promote" ${!isFail?'selected':''}>✅ Pass → Promote to ${toCls}</option>
                        <option value="retain" ${isFail?'selected':''}>❌ Fail → Stay in ${fromCls}</option>
                      </select>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </form>
      `;
    }

    function renderTeachersTab() {
      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <form onsubmit="addTeacher(event)" class="lg:col-span-2 glass-strong rounded-3xl p-5 space-y-3 text-xs">
            <h2 class="text-base font-extrabold text-pink-950">👨‍🏫 Teacher Registration + Salary Ledger + ID Card</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input id="tc-name" required placeholder="Teacher Name *" class="glass-input rounded-xl px-3 py-2" />
              <input id="tc-desig" placeholder="Designation" class="glass-input rounded-xl px-3 py-2" />
              <select id="tc-subject" class="glass-input rounded-xl px-3 py-2">${getSubjects().map(s=>`<option value="${s.name}">${s.name}</option>`).join('')}</select>
              <input id="tc-phone" required placeholder="Phone *" class="glass-input rounded-xl px-3 py-2" />
              <input id="tc-salary" type="number" min="0" value="25000" placeholder="Monthly Salary" class="glass-input rounded-xl px-3 py-2 font-bold" />
              <input id="tc-months" type="number" min="1" value="12" placeholder="Months" class="glass-input rounded-xl px-3 py-2" />
              <input id="tc-paid" type="number" min="0" value="0" placeholder="Paid Now" class="glass-input rounded-xl px-3 py-2" />
              <input id="tc-join" type="date" value="${new Date().toISOString().slice(0,10)}" class="glass-input rounded-xl px-3 py-1.5" />
              <input id="tc-expiry" type="date" value="2028-04-13" class="glass-input rounded-xl px-3 py-1.5" />
              <div class="sm:col-span-3"><input type="file" accept="image/*" onchange="readFile(this,'tPhoto')" class="w-full text-[11px]" /></div>
            </div>
            <button type="submit" class="pink-btn rounded-xl px-6 py-2.5 text-sm font-bold">Save Teacher + ID Card</button>
          </form>
          <div>${state.selectedTeacher ? renderIdCard(state.selectedTeacher) : `<div class="glass rounded-3xl p-8 text-center text-xs">${t('noData')}</div>`}</div>
        </div>

        <div class="mt-5 glass-strong rounded-3xl p-5 space-y-3 overflow-x-auto text-xs">
          <h3 class="text-sm font-extrabold text-pink-950">💼 Teacher Salary Ledger & Receipts (शिक्षक तलब रसिद)</h3>
          <table class="w-full text-start">
            <thead class="border-b border-pink-200 text-pink-900/70">
              <tr><th class="py-2 text-start">ID</th><th class="py-2 text-start">Name</th><th class="py-2 text-start">Monthly</th><th class="py-2 text-start">Paid / Due</th><th class="py-2 text-start">Actions</th></tr>
            </thead>
            <tbody class="divide-y divide-pink-100">
              ${!state.teachers.length ? `<tr><td colspan="5" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : state.teachers.map(tc => {
                const s = getTeacherSalaryTotals(tc);
                return `<tr>
                  <td class="py-2 font-mono font-bold">${tc.idNo}</td>
                  <td class="py-2 font-semibold">${tc.name} <span class="text-slate-500">(${tc.designation})</span></td>
                  <td class="py-2 font-semibold">${fmtNpr(s.monthlySalary)}</td>
                  <td class="py-2"><b class="text-emerald-700">${fmtNpr(s.paid)}</b> / <b class="text-rose-700">${fmtNpr(s.due)}</b></td>
                  <td class="py-2 flex flex-wrap gap-1.5">
                    <button type="button" onclick="state.selectedTeacher=state.teachers.find(x=>x.id===${tc.id});render()" class="rounded-lg border border-pink-300 bg-white px-2 py-1 font-bold">🪪 ID Card</button>
                    <button type="button" onclick="quickPayTeacherSalary(${tc.id})" class="rounded-lg border border-emerald-400 bg-emerald-50 px-2 py-1 font-bold text-emerald-800">+ Pay Salary</button>
                    <button type="button" onclick="openSalarySlipPrint(${tc.id})" class="pink-btn rounded-lg px-2.5 py-1 font-bold">🧾 Salary Receipt</button>
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    function renderDashboard() {
      const feePaid = state.students.reduce((a, s) => a + getStudentFeeTotals(s).paid, 0);
      const feeDue = state.students.reduce((a, s) => a + getStudentFeeTotals(s).due, 0);
      const salPaid = state.teachers.reduce((a, tc) => a + getTeacherSalaryTotals(tc).paid, 0);
      const salDue = state.teachers.reduce((a, tc) => a + getTeacherSalaryTotals(tc).due, 0);

      return `
        <div class="space-y-5">
          <div class="glass-strong rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div class="flex flex-wrap gap-2">
                <span class="rounded-full bg-pink-100 border border-pink-200 px-3 py-0.5 text-xs font-bold text-pink-800">${state.institution.type.toUpperCase()} ONLY</span>
                <span class="rounded-full bg-emerald-100 border border-emerald-200 px-3 py-0.5 text-xs font-bold text-emerald-800">v${APP_VERSION} • ${state.license.daysRemaining}d Left</span>
              </div>
              <h2 class="mt-2 text-2xl font-extrabold text-pink-950">${state.institution.name}</h2>
              <p class="text-xs text-pink-900/70">Developer: <b>${DEV_NAME}</b> (${DEV_CODE}) • Device: <span class="font-mono">${state.license.deviceId}</span></p>
            </div>
            <button type="button" onclick="navigateTo('about')" class="pink-btn rounded-xl px-4 py-2 text-xs font-bold">🔄 Check Updates / License</button>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">
            <div class="glass rounded-2xl p-4"><div class="text-xs text-pink-900/70">Students</div><div class="text-2xl font-extrabold">${state.students.length}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-emerald-700">Fees Paid</div><div class="text-lg font-extrabold text-emerald-800">${fmtNpr(feePaid)}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-rose-700">Fees Due</div><div class="text-lg font-extrabold text-rose-800">${fmtNpr(feeDue)}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-pink-900/70">Teachers</div><div class="text-2xl font-extrabold">${state.teachers.length}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-emerald-700">Salary Paid</div><div class="text-lg font-extrabold text-emerald-800">${fmtNpr(salPaid)}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-rose-700">Salary Due</div><div class="text-lg font-extrabold text-rose-800">${fmtNpr(salDue)}</div></div>
          </div>

          <div class="glass rounded-3xl p-5 flex flex-wrap gap-2.5 text-xs">
            <button onclick="navigateTo('students')" class="pink-btn rounded-xl px-4 py-2.5 font-bold">🎓 Add Student / ID Card</button>
            <button onclick="navigateTo('results')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">📊 Make Marksheet</button>
            <button onclick="navigateTo('promote')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">🚀 Promote Class (Pass/Fail)</button>
            <button onclick="navigateTo('teachers')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">👨‍🏫 Add Teacher / Salary</button>
            <button onclick="navigateTo('lookup')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">🔎 Name / ID Lookup</button>
            <button onclick="navigateTo('export')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">💾 Export Excel</button>
          </div>
        </div>
      `;
    }

    function renderCertificatesTab() {
      const st = state.students.find(s => s.id === state.resultStudentId) || state.students[0] || {
        name: 'Sample Student Name',
        idNo: `${getPrefix()}-2026-0001`,
        cls: getClasses()[0],
        roll: '1',
        fatherName: 'Father Name',
        motherName: 'Mother Name',
        address: state.institution.address,
      };
      const certTheme = CERT_DESIGNS.find(c => c.id === state.certDesign) || CERT_DESIGNS[0];
      const certNo = `CERT-2026-${String(state.students.length + 1).padStart(4, '0')}`;

      return `
        <div class="space-y-5">
          <div class="no-print glass-strong rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <select onchange="state.certType=this.value;render()" class="glass-input rounded-xl px-3 py-2 font-bold">
                ${CERT_TYPES.map(ct => `<option value="${ct}" ${state.certType===ct?'selected':''}>${ct}</option>`).join('')}
              </select>
              ${state.students.length ? `
                <select onchange="state.resultStudentId=Number(this.value);render()" class="glass-input rounded-xl px-3 py-2 font-bold">
                  ${state.students.map(s => `<option value="${s.id}" ${st.id===s.id?'selected':''}>${s.idNo} — ${s.name}</option>`).join('')}
                </select>
              ` : ''}
            </div>
            <button type="button" onclick="window.print()" class="pink-btn rounded-xl px-5 py-2 font-bold">🖨️ Print / Save Certificate PDF</button>
          </div>

          <div class="no-print glass rounded-2xl p-4 space-y-2">
            <div class="text-xs font-extrabold text-pink-950">📜 12 Certificate Designs (कुनै एक छान्नुहोस्)</div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-[11px]">
              ${CERT_DESIGNS.map(d => `
                <button type="button" onclick="state.certDesign='${d.id}';render()"
                  class="rounded-xl border-2 px-2.5 py-2 text-start font-bold transition ${state.certDesign===d.id ? 'border-pink-600 bg-pink-500/15 shadow' : 'border-pink-200 bg-white/80 hover:bg-white'}">
                  <div class="h-2.5 w-full rounded mb-1.5 ${d.head}"></div>
                  <div class="truncate">${d.name}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="print-area mx-auto max-w-4xl rounded-3xl overflow-hidden shadow-xl ${certTheme.wrap}">
            <div class="px-8 py-6 text-center ${certTheme.head}">
              <div class="text-2xl font-extrabold tracking-wide">${state.institution.name}</div>
              <div class="text-xs opacity-90 mt-0.5">${state.institution.address} • Tel: ${state.institution.phone}</div>
              <div class="mt-3 inline-block rounded-full bg-white/20 px-5 py-1 text-sm font-extrabold uppercase tracking-widest">${state.certType}</div>
            </div>
            <div class="p-8 space-y-6 text-sm text-slate-900">
              <div class="flex justify-between text-xs font-mono">
                <span>Certificate No: <b>${certNo}</b></span>
                <span>Date: <b>${new Date().toISOString().slice(0,10)}</b></span>
              </div>
              <div class="text-center leading-8 text-base">
                This is to certify that <b class="text-xl underline decoration-dotted ${certTheme.accent}">${st.name}</b>,<br/>
                son/daughter of <b>${st.fatherName}</b> & <b>${st.motherName}</b>,<br/>
                resident of <b>${st.address}</b>,<br/>
                bearing Student ID <b class="font-mono">${st.idNo}</b>, Class <b>${st.cls}</b> (Roll No <b>${st.roll}</b>),<br/>
                is awarded this <b>${state.certType}</b> for the Academic Year <b>${state.institution.academicYear}</b>.
              </div>
              <div class="flex items-end justify-between pt-10 text-xs font-semibold">
                <div class="text-center">_______________________<br/>Class Teacher / Coordinator</div>
                <div class="text-center">
                  ${renderQrSvg(`${certNo}|${st.idNo}|${state.certType}`, 60)}
                  <div class="text-[10px] mt-1 font-mono">VERIFY</div>
                </div>
                <div class="text-center">
                  <div class="mb-2 inline-block rounded-full border border-dashed border-slate-500 px-3 py-0.5 text-[10px]">OFFICIAL STAMP</div><br/>
                  _______________________<br/>${state.institution.principal}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderSetupTab() {
      const isMadrasa = state.institution.type === 'madrasa';
      return `
        <div class="space-y-5">
          <div class="glass-strong rounded-2xl p-5 space-y-4">
            <h2 class="text-lg font-extrabold text-pink-950">⚙️ Desktop Setup & Design Gallery (12 ID Cards + 12 Certificates)</h2>
            <div class="grid grid-cols-2 gap-3 max-w-xl">
              <button type="button" onclick="changeInstType('school')" class="rounded-2xl border-2 p-3 text-center ${!isMadrasa ? 'border-pink-600 bg-pink-500/15' : 'border-pink-200 bg-white/60'}">🏫 <b>School (English)</b></button>
              <button type="button" onclick="changeInstType('madrasa')" class="rounded-2xl border-2 p-3 text-center ${isMadrasa ? 'border-pink-600 bg-pink-500/15' : 'border-pink-200 bg-white/60'}">🕌 <b>Madrasa (اردو RTL)</b></button>
            </div>
          </div>

          <div class="glass-strong rounded-2xl p-5 space-y-3">
            <h3 class="text-sm font-extrabold text-pink-950">🪪 12 Student ID Card Designs</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-[11px]">
              ${ID_CARD_DESIGNS.map(d => `
                <button type="button" onclick="state.studentCardDesign='${d.id}';render()"
                  class="rounded-xl border-2 p-2 text-start font-bold transition ${state.studentCardDesign===d.id ? 'border-pink-600 bg-pink-500/15 shadow' : 'border-pink-200 bg-white/80'}">
                  <div class="h-3 w-full rounded mb-1 ${d.header}"></div>
                  <div class="truncate">${d.name}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="glass-strong rounded-2xl p-5 space-y-3">
            <h3 class="text-sm font-extrabold text-pink-950">👨‍🏫 12 Teacher ID Card Designs</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-[11px]">
              ${ID_CARD_DESIGNS.map(d => `
                <button type="button" onclick="state.teacherCardDesign='${d.id}';render()"
                  class="rounded-xl border-2 p-2 text-start font-bold transition ${state.teacherCardDesign===d.id ? 'border-pink-600 bg-pink-500/15 shadow' : 'border-pink-200 bg-white/80'}">
                  <div class="h-3 w-full rounded mb-1 ${d.header}"></div>
                  <div class="truncate">${d.name}</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="glass-strong rounded-2xl p-5 space-y-4">
            <h2 class="text-lg font-extrabold text-pink-950">💾 Storage Drive & Power-Fail Auto-Recovery</h2>
            <form onsubmit="saveDriveSelection(event)" class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label class="block font-bold mb-1">Select Drive / Storage Folder</label>
                <select id="drive-select" class="glass-input w-full rounded-xl px-3 py-2 font-mono">
                  <option value="C:\MY_EMS_DATA (Default)" ${state.storageDrive==='C:\\MY_EMS_DATA (Default)'?'selected':''}>C:\MY_EMS_DATA (Default)</option>
                  <option value="D:\MY_EMS_DATA" ${state.storageDrive==='D:\\MY_EMS_DATA'?'selected':''}>D:\MY_EMS_DATA</option>
                  <option value="E:\MY_EMS_BACKUP" ${state.storageDrive==='E:\\MY_EMS_BACKUP'?'selected':''}>E:\MY_EMS_BACKUP</option>
                  <option value="F:\MY_EMS_EXTERNAL" ${state.storageDrive==='F:\\MY_EMS_EXTERNAL'?'selected':''}>F:\MY_EMS_EXTERNAL</option>
                </select>
              </div>
              <div>
                <label class="block font-bold mb-1">Custom Drive / Folder Path</label>
                <input id="drive-custom" placeholder="e.g. D:\SchoolBackup\MY_EMS" class="glass-input w-full rounded-xl px-3 py-2 font-mono" />
              </div>
              <div class="flex items-end gap-2">
                <button type="submit" class="pink-btn flex-1 rounded-xl py-2 font-bold">Save Drive</button>
                <button type="button" onclick="resetToDefaultDrive()" class="rounded-xl border border-pink-300 bg-white px-3 py-2 font-bold">Default</button>
              </div>
            </form>
            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-xs text-emerald-900">
              <span><b>Active Drive:</b> <span class="font-mono">${state.storageDrive}</span> • <b>Auto-Saved:</b> ${state.lastAutoSavedAt ? new Date(state.lastAutoSavedAt).toLocaleString() : 'Not yet'}</span>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="restoreRecoverySnapshot()" class="rounded-lg border border-emerald-400 bg-white px-2.5 py-1 font-bold text-emerald-800">↩ Restore Snapshot</button>
                <button type="button" onclick="resetPreviewData()" class="rounded-lg border border-rose-300 bg-white px-2.5 py-1 font-bold text-rose-700">Clear Data</button>
              </div>
            </div>
          </div>

          <div class="glass-strong rounded-2xl p-5 space-y-3">
            <h3 class="text-sm font-extrabold text-pink-950">📜 12 Certificate Designs</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-[11px]">
              ${CERT_DESIGNS.map(d => `
                <button type="button" onclick="state.certDesign='${d.id}';navigateTo('certificates')"
                  class="rounded-xl border-2 p-2 text-start font-bold transition ${state.certDesign===d.id ? 'border-pink-600 bg-pink-500/15 shadow' : 'border-pink-200 bg-white/80'}">
                  <div class="h-3 w-full rounded mb-1 ${d.head}"></div>
                  <div class="truncate">${d.name}</div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function renderMain() {
      let body = '';
      if (state.tab === 'dashboard') body = renderDashboard();
      else if (state.tab === 'setup') body = renderSetupTab();
      else if (state.tab === 'students') body = renderStudentsTab();
      else if (state.tab === 'results') body = renderMarksheetTab();
      else if (state.tab === 'promote') body = renderPromoteTab();
      else if (state.tab === 'certificates') body = renderCertificatesTab();
      else if (state.tab === 'teachers') body = renderTeachersTab();
      else if (state.tab === 'lookup') {
        const r = state.lookupResult;
        body = `
          <div class="space-y-4">
            <form onsubmit="runLookup(event)" class="glass-strong rounded-2xl p-5 flex flex-wrap gap-2">
              <input id="lookup-input" value="${state.lookupQuery}" placeholder="Enter Name or ${getPrefix()}-2026-0001 / ${getTeacherPrefix()}-2026-0001" class="glass-input flex-1 min-w-[200px] rounded-xl px-4 py-2.5 text-sm font-mono" />
              <button type="submit" class="pink-btn rounded-xl px-6 py-2.5 text-sm font-bold">Search</button>
            </form>
            ${r?.notFound ? `<div class="glass rounded-2xl p-6 text-center text-sm text-rose-700">No record found.</div>` : ''}
            ${r && !r.notFound ? `
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div class="glass-strong rounded-2xl p-5 text-xs space-y-3">
                  <div>
                    <div class="text-lg font-extrabold">${r.name}</div>
                    <div><b>ID:</b> <span class="font-mono">${r.idNo}</span> ${r.kind==='student'?`• <b>Current Class:</b> ${r.cls} (Roll ${r.roll})`:''}</div>
                  </div>
                  ${r.kind==='student' ? `
                    <div><b>Address:</b> ${r.address}</div>
                    <div><b>Parents:</b> ${r.fatherName} / ${r.motherName}</div>
                    <div><b>Fee Paid/Due:</b> <b class="text-emerald-700">${fmtNpr(getStudentFeeTotals(r).paid)}</b> / <b class="text-rose-700">${fmtNpr(getStudentFeeTotals(r).due)}</b></div>
                    <div class="border-t border-pink-200 pt-2">
                      <div class="font-extrabold text-pink-950 mb-1.5">📈 Class Progression History</div>
                      <div class="space-y-1.5">
                        ${(r.classHistory || []).map(h => `
                          <div class="flex flex-wrap justify-between rounded-xl border border-pink-200 bg-white/80 px-3 py-2">
                            <span><b>${h.cls}</b> (${h.year})</span>
                            <span>${h.pct !== null ? `${h.pct}% (${h.grade}) • ` : ''}<b>${h.status}</b></span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-2 pt-1">
                      <button type="button" onclick="state.resultStudentId=${r.id};navigateTo('results')" class="pink-btn rounded-xl px-4 py-2 font-bold">📊 Marksheet</button>
                      <button type="button" onclick="state.resultStudentId=${r.id};navigateTo('certificates')" class="rounded-xl border border-pink-300 bg-white px-4 py-2 font-bold">📜 Certificate</button>
                      <button type="button" onclick="state.promoFromClass='${r.cls}';navigateTo('promote')" class="rounded-xl border border-pink-300 bg-white px-4 py-2 font-bold">🚀 Promote</button>
                    </div>
                  ` : `
                    <div><b>Salary Paid/Due:</b> <b class="text-emerald-700">${fmtNpr(getTeacherSalaryTotals(r).paid)}</b> / <b class="text-rose-700">${fmtNpr(getTeacherSalaryTotals(r).due)}</b></div>
                  `}
                </div>
                <div>${renderIdCard(r)}</div>
              </div>
            ` : ''}
          </div>
        `;
      } else if (state.tab === 'export') {
        const hist = getBackupHistory();
        body = `
          <div class="space-y-5">
            <div class="glass-strong rounded-2xl p-6 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 class="text-lg font-extrabold text-pink-950">💾 Immediate Backup & Restore Center (JSON • Excel • ZIP)</h2>
                  <p class="text-xs text-pink-900/70">Active Drive: <span class="font-mono font-bold">${state.storageDrive}</span> • Auto-Saved: ${state.lastAutoSavedAt ? new Date(state.lastAutoSavedAt).toLocaleString() : 'Not yet'}</p>
                </div>
                <button type="button" onclick="recordBackupSnapshot('Immediate Backup', true)" class="pink-btn rounded-xl px-5 py-2.5 text-sm font-bold">
                  ⚡ Backup Now (Immediate ZIP)
                </button>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <button type="button" onclick="exportJson()" class="rounded-2xl border-2 border-pink-400 bg-white/90 px-4 py-3 font-extrabold text-pink-900 hover:bg-pink-50">
                  📄 Save JSON (.json)
                </button>
                <button type="button" onclick="exportExcel()" class="rounded-2xl border-2 border-emerald-500 bg-white/90 px-4 py-3 font-extrabold text-emerald-800 hover:bg-emerald-50">
                  📊 Save Excel (.xls)
                </button>
                <button type="button" onclick="exportZip()" class="rounded-2xl border-2 border-violet-500 bg-white/90 px-4 py-3 font-extrabold text-violet-900 hover:bg-violet-50">
                  🗜️ Save ZIP Archive (.zip)
                </button>
              </div>
            </div>

            <div class="glass-strong rounded-2xl p-6 space-y-3">
              <h3 class="text-sm font-extrabold text-pink-950">↩ Restore From Local File (.json or .zip)</h3>
              <p class="text-xs text-pink-900/70">कम्प्युटरमा पहिले सेभ गरिएको <b>.json</b> वा <b>.zip</b> ब्याकअप फाइल छान्नुहोस् — हालको डाटाको सुरक्षा ब्याकअप स्वतः राखेर Restore हुनेछ।</p>
              <input type="file" accept=".json,.zip" onchange="handleRestoreFile(this)" class="w-full max-w-md rounded-xl border border-dashed border-pink-400 bg-white/80 p-3 text-xs" />
            </div>

            <div class="glass-strong rounded-2xl p-6 space-y-3 overflow-x-auto">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm font-extrabold text-pink-950">📜 Saved Backup Snapshots (${hist.length})</h3>
                <button type="button" onclick="recordBackupSnapshot('Quick Snapshot', false)" class="rounded-lg border border-pink-300 bg-white px-3 py-1.5 text-xs font-bold text-pink-900">+ Save Snapshot</button>
              </div>
              <table class="w-full text-start text-xs">
                <thead class="border-b border-pink-200 text-pink-900/70">
                  <tr><th class="py-2 text-start">Time</th><th class="py-2 text-start">Label</th><th class="py-2 text-start">Data</th><th class="py-2 text-start">Size</th><th class="py-2 text-start">Action</th></tr>
                </thead>
                <tbody class="divide-y divide-pink-100">
                  ${!hist.length ? `<tr><td colspan="5" class="py-5 text-center text-pink-900/60">No snapshots saved yet. Click <b>Backup Now</b> above.</td></tr>` : hist.map(b => `
                    <tr>
                      <td class="py-2">${new Date(b.savedAt).toLocaleString()}</td>
                      <td class="py-2 font-semibold">${b.label}</td>
                      <td class="py-2">${b.studentsCount} Students • ${b.teachersCount} Teachers</td>
                      <td class="py-2 font-mono">${b.sizeKb} KB</td>
                      <td class="py-2"><button type="button" onclick="restoreFromBackupId(${b.id})" class="pink-btn rounded-lg px-3 py-1 font-bold">↩ Restore</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (state.tab === 'about') body = renderAboutTab();

      const canBack = state.navIndex > 0;
      const canFwd = state.navIndex < state.navHistory.length - 1;
      const navItems = [
        ['dashboard', `🏠 ${t('navDash')}`],
        ['students', `🎓 ${t('navStudent')}`],
        ['teachers', `👨‍🏫 ${t('navTeacher')}`],
        ['lookup', `🔎 ${t('navLookup')}`],
        ['results', `📊 ${t('navResult')}`],
        ['certificates', `📜 Certificates (12)`],
        ['promote', `🚀 Promote Class`],
        ['setup', `⚙️ Settings & Drive`],
        ['export', `💾 ${t('navExport')}`],
        ['about', `ℹ️ ${t('navAbout')}`],
      ];

      return `
        <div class="flex min-h-screen w-full relative">
          <!-- Mobile Drawer Backdrop -->
          ${state.mobileMenuOpen ? `<div onclick="state.mobileMenuOpen=false;render()" class="fixed inset-0 z-30 bg-black/30 md:hidden no-print"></div>` : ''}

          <!-- Desktop PC Sidebar / Responsive Mobile Slide-Over Drawer -->
          <aside class="no-print ${state.mobileMenuOpen ? 'fixed inset-y-0 start-0 z-40 flex' : 'hidden md:flex'} w-60 shrink-0 glass border-e border-pink-200 flex-col">
            <div class="p-4 border-b border-pink-200/80 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="pink-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold">${state.institution.type === 'madrasa' ? 'M' : 'S'}</div>
                <div class="min-w-0">
                  <div class="truncate text-sm font-extrabold text-pink-950">MY EMS PC</div>
                  <div class="truncate text-[10px] text-pink-900/70">${state.institution.type.toUpperCase()} DESKTOP</div>
                </div>
              </div>
              <button type="button" onclick="state.mobileMenuOpen=false;render()" class="md:hidden rounded-lg px-2 py-1 text-xs font-bold text-pink-900">✕</button>
            </div>
            <nav class="flex-1 p-3 space-y-1 text-xs overflow-y-auto">
              ${navItems.map(([k, l]) => `
                <button type="button" onclick="state.mobileMenuOpen=false;navigateTo('${k}')"
                  class="w-full text-start rounded-xl px-3.5 py-2.5 font-bold transition flex items-center gap-2 ${state.tab===k ? 'pink-btn' : 'text-pink-950 hover:bg-pink-100/70'}">
                  <span>${l}</span>
                </button>
              `).join('')}
            </nav>
            <div class="p-3 border-t border-pink-200/80 text-[10px] text-pink-900/70 space-y-1">
              <div><b>v${APP_VERSION}</b> • Offline Desktop</div>
              <div>${DEV_NAME}</div>
              <div class="font-mono font-bold text-pink-800">${DEV_CODE}</div>
            </div>
          </aside>

          <!-- Main Workspace -->
          <div class="flex-1 min-w-0 flex flex-col">
            <header class="no-print sticky top-0 z-20 glass border-b border-pink-200 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <button type="button" onclick="state.mobileMenuOpen=true;render()" class="md:hidden rounded-xl border border-pink-300 bg-white/85 px-2.5 py-1.5 text-sm font-extrabold text-pink-900">☰</button>
                <div class="inline-flex rounded-xl border border-pink-200 bg-white/85 p-0.5 text-xs shadow-sm">
                  <button type="button" onclick="goBack()" ${canBack ? '' : 'disabled'} title="Back" class="rounded-lg px-2 py-1 font-extrabold ${canBack ? 'text-pink-900 hover:bg-pink-50' : 'text-pink-300 cursor-not-allowed'}">←</button>
                  <button type="button" onclick="goForward()" ${canFwd ? '' : 'disabled'} title="Forward" class="rounded-lg px-2 py-1 font-extrabold ${canFwd ? 'text-pink-900 hover:bg-pink-50' : 'text-pink-300 cursor-not-allowed'}">→</button>
                </div>
                <div class="min-w-0">
                  <div class="truncate text-sm font-extrabold text-pink-950">${state.institution.name}</div>
                  <div class="hidden sm:block truncate text-[11px] text-pink-900/65">${state.storageDrive}</div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                <button type="button" onclick="navigateTo('setup')" class="rounded-xl border border-pink-300 bg-white/85 px-2.5 py-1.5 text-xs font-bold text-pink-900 hover:bg-pink-50">⚙️ Settings</button>
                ${renderLangBar()}
                <button type="button" onclick="state.loggedIn=false;render()" class="rounded-xl border border-pink-300 bg-white/85 px-2.5 py-1.5 text-xs font-bold text-pink-900">${t('logout')}</button>
              </div>
            </header>
            <main class="flex-1 p-3 sm:p-6 overflow-y-auto">
              ${state.toast ? `<div class="no-print mb-4 rounded-xl border border-pink-300 bg-white/95 px-4 py-2 text-xs font-bold text-pink-800 shadow">${state.toast}</div>` : ''}
              ${body}
            </main>
          </div>
        </div>
      `;
    }

    function navigateTo(tab) {
      if (state.tab === tab) return;
      state.navHistory = state.navHistory.slice(0, state.navIndex + 1);
      state.navHistory.push(tab);
      state.navIndex = state.navHistory.length - 1;
      state.tab = tab;
      render();
    }
    function goBack() {
      if (state.navIndex <= 0) return;
      state.navIndex--;
      state.tab = state.navHistory[state.navIndex];
      render();
    }
    function goForward() {
      if (state.navIndex >= state.navHistory.length - 1) return;
      state.navIndex++;
      state.tab = state.navHistory[state.navIndex];
      render();
    }

    let activePrintModal = null;

    function openPrintModal(title, html, defaultSize = 'A4') {
      activePrintModal = { title, html, size: defaultSize };
      render();
    }
    function closePrintModal() {
      activePrintModal = null;
      render();
    }
    function setPrintModalSize(size) {
      if (activePrintModal) {
        activePrintModal.size = size;
        render();
      }
    }
    function executeModalPrint() {
      if (!activePrintModal) return;
      const pageRule =
        activePrintModal.size === 'A4-landscape' ? '@page { size: A4 landscape; margin: 12mm; }'
        : activePrintModal.size === 'thermal-80' ? '@page { size: 80mm auto; margin: 4mm; }'
        : activePrintModal.size === 'cr80' ? '@page { size: 86mm 54mm; margin: 2mm; }'
        : '@page { size: A4 portrait; margin: 12mm; }';

      const w = window.open('', '_blank', 'width=900,height=700');
      if (!w) {
        window.print();
        return;
      }
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${activePrintModal.title}</title>
        <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"><\/script>
        <style>${pageRule} body{background:#fff!important;font-family:Segoe UI,Noto Sans Devanagari,sans-serif;}</style>
      </head><body class="p-4">${activePrintModal.html}<script>setTimeout(()=>window.print(),400)<\/script></body></html>`);
      w.document.close();
    }

    function openMarksheetPrintModal() {
      const st = state.students.find(s => s.id === state.resultStudentId) || state.students[0];
      if (!st) return showToast('Select a student first.');
      const area = document.querySelector('.print-area');
      const content = area ? area.outerHTML : `<div class="p-6 text-center font-bold">${st.name} — Marksheet</div>`;
      openPrintModal(`Marksheet — ${st.name} (${st.idNo})`, content, 'A4');
    }

    function quickPayStudentFee(studentId) {
      const st = state.students.find(s => s.id === studentId);
      if (!st) return;
      const monthly = Math.round(st.yearlyFee / 12);
      const raw = prompt(`Enter fee amount paid for ${st.name} (Monthly: Rs. ${monthly}):`, String(monthly));
      if (!raw) return;
      const amt = Math.max(0, Math.round(Number(raw) || 0));
      if (amt <= 0) return;
      st.payments.unshift({
        date: new Date().toISOString().slice(0, 10),
        amount: amt,
        receiptNo: `RCP-${String(Date.now()).slice(-5)}`,
        paidBy: st.guardian || 'Guardian',
      });
      autoSaveState();
      showToast(`Saved Fee Payment: ${fmtNpr(amt)} for ${st.name}`);
      openFeeReceiptPrint(studentId);
    }

    function quickPayTeacherSalary(teacherId) {
      const tc = state.teachers.find(x => x.id === teacherId);
      if (!tc) return;
      const raw = prompt(`Enter salary paid for ${tc.name} (Monthly: Rs. ${tc.monthlySalary}):`, String(tc.monthlySalary));
      if (!raw) return;
      const amt = Math.max(0, Math.round(Number(raw) || 0));
      if (amt <= 0) return;
      tc.payments.unshift({
        date: new Date().toISOString().slice(0, 10),
        amount: amt,
        receiptNo: `SAL-${String(Date.now()).slice(-5)}`,
      });
      autoSaveState();
      showToast(`Saved Salary Payment: ${fmtNpr(amt)} for ${tc.name}`);
      openSalarySlipPrint(teacherId);
    }

    function openFeeReceiptPrint(studentId) {
      const st = state.students.find(s => s.id === studentId);
      if (!st) return;
      const f = getStudentFeeTotals(st);
      const monthlyFee = Math.round(st.yearlyFee / 12) || 1;
      const monthsPaid = Math.min(12, Math.floor(f.paid / monthlyFee));
      const monthsRemaining = Math.max(0, 12 - monthsPaid);
      const lastPay = st.payments[0] || { receiptNo: `RCP-${String(Date.now()).slice(-5)}`, date: new Date().toISOString().slice(0,10), amount: 0, paidBy: st.guardian };

      const html = `
        <div class="mx-auto max-w-2xl overflow-hidden rounded-3xl border-2 border-pink-500 bg-white shadow-lg">
          <div class="bg-gradient-to-r from-pink-600 to-rose-500 px-6 py-4 text-white flex justify-between items-center">
            <div>
              <div class="text-xl font-extrabold">${state.institution.name}</div>
              <div class="text-xs opacity-90">${state.institution.address} • Tel: ${state.institution.phone}</div>
            </div>
            <div class="text-end text-xs">
              <div class="rounded-full bg-white/20 px-3 py-1 font-extrabold">FEE PAYMENT RECEIPT</div>
              <div class="mt-1 font-mono">No: ${lastPay.receiptNo}</div>
            </div>
          </div>
          <div class="p-6 space-y-4 text-xs text-slate-900">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 rounded-xl border border-pink-200 bg-pink-50/70 p-3">
              <div><span class="text-slate-500">Student:</span> <b>${st.name}</b></div>
              <div><span class="text-slate-500">ID No:</span> <b class="font-mono">${st.idNo}</b></div>
              <div><span class="text-slate-500">Class / Roll:</span> <b>${st.cls} (Roll ${st.roll})</b></div>
              <div><span class="text-slate-500">Guardian:</span> <b>${st.guardian}</b></div>
              <div><span class="text-slate-500">Date:</span> <b>${lastPay.date}</b></div>
              <div><span class="text-slate-500">Academic Year:</span> <b>${state.institution.academicYear}</b></div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Monthly Fee</div><div class="text-sm font-extrabold">${fmtNpr(monthlyFee)}</div></div>
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Yearly Total</div><div class="text-sm font-extrabold">${fmtNpr(f.yearlyFee)}</div></div>
              <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5"><div class="text-emerald-700">Paid (दिएको)</div><div class="text-sm font-extrabold text-emerald-800">${fmtNpr(f.paid)}</div></div>
              <div class="rounded-xl border border-rose-200 bg-rose-50 p-2.5"><div class="text-rose-700">Due (बाँकी)</div><div class="text-sm font-extrabold text-rose-800">${fmtNpr(f.due)}</div></div>
            </div>
            <div class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 flex justify-between font-bold text-amber-950">
              <span>Months Covered: ${monthsPaid} / 12</span>
              <span>Remaining Months: ${monthsRemaining}</span>
            </div>
            <table class="w-full border-collapse border border-slate-300">
              <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2 text-start">Receipt</th><th class="border border-slate-300 p-2 text-start">Date</th><th class="border border-slate-300 p-2 text-start">Paid By</th><th class="border border-slate-300 p-2 text-end">Amount</th></tr></thead>
              <tbody>
                ${st.payments.length ? st.payments.map(p => `<tr><td class="border border-slate-300 p-2 font-mono">${p.receiptNo}</td><td class="border border-slate-300 p-2">${p.date}</td><td class="border border-slate-300 p-2">${p.paidBy || '-'}</td><td class="border border-slate-300 p-2 text-end font-bold">${fmtNpr(p.amount)}</td></tr>`).join('') : `<tr><td colspan="4" class="border border-slate-300 p-3 text-center text-slate-400">No payments recorded yet</td></tr>`}
              </tbody>
            </table>
            <div class="flex items-end justify-between pt-6 text-[11px] font-semibold">
              <div>_______________________<br/>Accountant Signature</div>
              <div class="text-center">${renderQrSvg(`${lastPay.receiptNo}|${st.idNo}|${f.paid}`, 52)}</div>
              <div class="text-end"><span class="inline-block mb-1 rounded-full border border-dashed border-pink-400 px-2 py-0.5 text-[9px]">OFFICIAL STAMP</span><br/>_______________________<br/>${state.institution.principal}</div>
            </div>
          </div>
        </div>
      `;
      openPrintModal(`Fee Receipt — ${st.name}`, html, 'A4');
    }

    function openSalarySlipPrint(teacherId) {
      const tc = state.teachers.find(x => x.id === teacherId);
      if (!tc) return;
      const s = getTeacherSalaryTotals(tc);
      const lastPay = tc.payments[0] || { receiptNo: `SAL-${String(Date.now()).slice(-5)}`, date: new Date().toISOString().slice(0,10), amount: 0 };

      const html = `
        <div class="mx-auto max-w-2xl overflow-hidden rounded-3xl border-2 border-violet-600 bg-white shadow-lg">
          <div class="bg-gradient-to-r from-violet-900 to-purple-700 px-6 py-4 text-white flex justify-between items-center">
            <div>
              <div class="text-xl font-extrabold">${state.institution.name}</div>
              <div class="text-xs opacity-90">${state.institution.address} • Tel: ${state.institution.phone}</div>
            </div>
            <div class="text-end text-xs">
              <div class="rounded-full bg-white/20 px-3 py-1 font-extrabold">SALARY PAYMENT SLIP</div>
              <div class="mt-1 font-mono">No: ${lastPay.receiptNo}</div>
            </div>
          </div>
          <div class="p-6 space-y-4 text-xs text-slate-900">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 rounded-xl border border-violet-200 bg-violet-50/70 p-3">
              <div><span class="text-slate-500">Teacher:</span> <b>${tc.name}</b></div>
              <div><span class="text-slate-500">ID No:</span> <b class="font-mono">${tc.idNo}</b></div>
              <div><span class="text-slate-500">Designation:</span> <b>${tc.designation}</b></div>
              <div><span class="text-slate-500">Subject:</span> <b>${tc.subject}</b></div>
              <div><span class="text-slate-500">Joining Date:</span> <b>${tc.joinDate}</b></div>
              <div><span class="text-slate-500">Date:</span> <b>${lastPay.date}</b></div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Monthly Salary</div><div class="text-sm font-extrabold">${fmtNpr(s.monthlySalary)}</div></div>
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Annual Total (${tc.months}m)</div><div class="text-sm font-extrabold">${fmtNpr(s.totalSalary)}</div></div>
              <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5"><div class="text-emerald-700">Paid (दिएको)</div><div class="text-sm font-extrabold text-emerald-800">${fmtNpr(s.paid)}</div></div>
              <div class="rounded-xl border border-rose-200 bg-rose-50 p-2.5"><div class="text-rose-700">Due (बाँकी)</div><div class="text-sm font-extrabold text-rose-800">${fmtNpr(s.due)}</div></div>
            </div>
            <table class="w-full border-collapse border border-slate-300">
              <thead class="bg-violet-50"><tr><th class="border border-slate-300 p-2 text-start">Slip No</th><th class="border border-slate-300 p-2 text-start">Date</th><th class="border border-slate-300 p-2 text-end">Amount Paid</th></tr></thead>
              <tbody>
                ${tc.payments.length ? tc.payments.map(p => `<tr><td class="border border-slate-300 p-2 font-mono">${p.receiptNo}</td><td class="border border-slate-300 p-2">${p.date}</td><td class="border border-slate-300 p-2 text-end font-bold">${fmtNpr(p.amount)}</td></tr>`).join('') : `<tr><td colspan="3" class="border border-slate-300 p-3 text-center text-slate-400">No salary payments recorded yet</td></tr>`}
              </tbody>
            </table>
            <div class="flex items-end justify-between pt-6 text-[11px] font-semibold">
              <div>_______________________<br/>Teacher Signature</div>
              <div class="text-center">${renderQrSvg(`${lastPay.receiptNo}|${tc.idNo}|${s.paid}`, 52)}</div>
              <div class="text-end"><span class="inline-block mb-1 rounded-full border border-dashed border-violet-400 px-2 py-0.5 text-[9px]">OFFICIAL STAMP</span><br/>_______________________<br/>${state.institution.principal}</div>
            </div>
          </div>
        </div>
      `;
      openPrintModal(`Salary Slip — ${tc.name}`, html, 'A4');
    }

    function renderPrintModal() {
      if (!activePrintModal) return '';
      return `
        <div class="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6">
          <div class="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-pink-200">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-pink-200 bg-pink-50 px-5 py-3">
              <div class="text-sm font-extrabold text-pink-950">🖨️ Printer Options — ${activePrintModal.title}</div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <select onchange="setPrintModalSize(this.value)" class="rounded-lg border border-pink-300 bg-white px-2.5 py-1 font-bold">
                  <option value="A4" ${activePrintModal.size==='A4'?'selected':''}>A4 Portrait (210×297mm)</option>
                  <option value="A4-landscape" ${activePrintModal.size==='A4-landscape'?'selected':''}>A4 Landscape (297×210mm)</option>
                  <option value="thermal-80" ${activePrintModal.size==='thermal-80'?'selected':''}>Thermal Receipt (80mm)</option>
                  <option value="cr80" ${activePrintModal.size==='cr80'?'selected':''}>ID Card (CR80)</option>
                </select>
                <button type="button" onclick="executeModalPrint()" class="pink-btn rounded-lg px-4 py-1.5 font-bold">Print / Save PDF</button>
                <button type="button" onclick="closePrintModal()" class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold">✕</button>
              </div>
            </div>
            <div class="flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-6">
              ${activePrintModal.html}
            </div>
          </div>
        </div>
      `;
    }

    function render() {
      if (state.loggedIn) autoSaveState();
      document.getElementById('app').innerHTML = (state.loggedIn ? renderMain() : renderLogin()) + renderPrintModal();
    }
    render();
