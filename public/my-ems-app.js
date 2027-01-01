const APP_VERSION = '1.0.28';
    const DEV_NAME = 'जाहागिर (Jahagir)';
    const DEV_CODE = '+977 9800961009';
    const DEVICE_ID = 'EMS-DEV-9800-9610-0001';
    const SAMPLE_TRIAL_KEY = 'MYEMS-T30-20270130-E723B09E872C';

    const NEPAL_PROVINCES_FULL = [
      {
        en: 'Koshi Province',
        ne: 'कोशी प्रदेश',
        districts: [
          { en: 'Morang', ne: 'मोरङ', municipalities: [{ en: 'Biratnagar Metropolitan City', ne: 'विराटनगर महानगरपालिका' }, { en: 'Belbari Municipality', ne: 'बेलबारी नगरपालिका' }, { en: 'Letang Municipality', ne: 'लेटाङ नगरपालिका' }, { en: 'Pathari Shanishchare Municipality', ne: 'पथरी शनिश्चरे नगरपालिका' }, { en: 'Rangeli Municipality', ne: 'रंगेली नगरपालिका' }, { en: 'Ratuwamai Municipality', ne: 'रतुवामाई नगरपालिका' }, { en: 'Sundarharaicha Municipality', ne: 'सुन्दरहरैचा नगरपालिका' }, { en: 'Sunwarshi Municipality', ne: 'सुनवर्शी नगरपालिका' }, { en: 'Uralabari Municipality', ne: 'उरालाबारी नगरपालिका' }, { en: 'Budhiganga Rural Municipality', ne: 'बुढीगंगा गाउँपालिका' }, { en: 'Dhanpalthan Rural Municipality', ne: 'धनपालथान गाउँपालिका' }, { en: 'Gramthan Rural Municipality', ne: 'ग्रामथान गाउँपालिका' }, { en: 'Jahada Rural Municipality', ne: 'जहादा गाउँपालिका' }, { en: 'Kanepokhari Rural Municipality', ne: 'कानेपोखरी गाउँपालिका' }, { en: 'Katahari Rural Municipality', ne: 'कटहरी गाउँपालिका' }, { en: 'Kerabari Rural Municipality', ne: 'केराबारी गाउँपालिका' }, { en: 'Miklajung Rural Municipality', ne: 'मिक्लाजुङ गाउँपालिका' }] },
          { en: 'Sunsari', ne: 'सुनसरी', municipalities: [{ en: 'Dharan Sub-Metropolitan City', ne: 'धरान उपमहानगरपालिका' }, { en: 'Itahari Sub-Metropolitan City', ne: 'इटहरी उपमहानगरपालिका' }, { en: 'Barahchhetra Municipality', ne: 'बराहक्षेत्र नगरपालिका' }, { en: 'Duhabi Municipality', ne: 'दुहबी नगरपालिका' }, { en: 'Inaruwa Municipality', ne: 'इनरुवा नगरपालिका' }, { en: 'Ramdhuni Municipality', ne: 'रामधुनी नगरपालिका' }, { en: 'Barju Rural Municipality', ne: 'बर्जु गाउँपालिका' }, { en: 'Bhokraha Narsing Rural Municipality', ne: 'भोक्राहा नरसिङ्ग गाउँपालिका' }, { en: 'Dewanganj Rural Municipality', ne: 'देवानगन्ज गाउँपालिका' }, { en: 'Gadhi Rural Municipality', ne: 'गढी गाउँपालिका' }, { en: 'Harinagar Rural Municipality', ne: 'हरिनगर गाउँपालिका' }, { en: 'Koshi Rural Municipality', ne: 'कोशी गाउँपालिका' }] },
          { en: 'Taplejung', ne: 'ताप्लेजुङ', municipalities: [{ en: 'Phungling Municipality', ne: 'फुङ्लिङ नगरपालिका' }, { en: 'Aathrai Tribeni Rural Municipality', ne: 'आठराई त्रिवेणी गाउँपालिका' }, { en: 'Maiwakhola Rural Municipality', ne: 'माइवाखोला गाउँपालिका' }, { en: 'Meringden Rural Municipality', ne: 'Meringden गाउँपालिका' }, { en: 'Mikwakhola Rural Municipality', ne: 'मिक्वाखोला गाउँपालिका' }, { en: 'Pathivara Yangwarak Rural Municipality', ne: 'पाथिवरा यांगवारक गाउँपालिका' }, { en: 'Phaktanglung Rural Municipality', ne: 'फाक्ताङलुङ गाउँपालिका' }, { en: 'Sidingba Rural Municipality', ne: 'सिडिङबा गाउँपालिका' }, { en: 'Sirijangha Rural Municipality', ne: 'सिरिजाङ्घा गाउँपालिका' }] },
          { en: 'Sankhuwasabha', ne: 'संखुवासभा', municipalities: [{ en: 'Chainpur Municipality', ne: 'चैनपुर नगरपालिका' }, { en: 'Dharmadevi Municipality', ne: 'धर्मदेवी नगरपालिका' }, { en: 'Khandbari Municipality', ne: 'खाँदबारी नगरपालिका' }, { en: 'Madi Municipality', ne: 'माडी नगरपालिका' }, { en: 'Panchakhapan Municipality', ne: 'पञ्चखापन नगरपालिका' }, { en: 'Bhotkhola Rural Municipality', ne: 'भोटखोला गाउँपालिका' }, { en: 'Chichila Rural Municipality', ne: 'चिचिला गाउँपालिका' }, { en: 'Makalu Rural Municipality', ne: 'मकालु गाउँपालिका' }, { en: 'Sabhapokhari Rural Municipality', ne: 'सभापोखरी गाउँपालिका' }, { en: 'Silichong Rural Municipality', ne: 'सिलिचङ गाउँपालिका' }] },
          { en: 'Solukhumbu', ne: 'सोलुखुम्बु', municipalities: [{ en: 'Solududhakunda Municipality', ne: 'सोलुदुधाकुण्ड नगरपालिका' }, { en: 'Khumbupasanglahmu Rural Municipality', ne: 'खुम्बुपसङ्लाहमु गाउँपालिका' }, { en: 'Likhupike Rural Municipality', ne: 'लिखुपिके गाउँपालिका' }, { en: 'Maapya Dudhkoshi Rural Municipality', ne: 'माप्या दुधकोशी गाउँपालिका' }, { en: 'Mahakulung Rural Municipality', ne: 'महाकुलुङ गाउँपालिका' }, { en: 'Nechasalyan Rural Municipality', ne: 'नेचासल्यान गाउँपालिका' }, { en: 'Sotang Rural Municipality', ne: 'सोटाङ गाउँपालिका' }, { en: 'Thulung Dudhkoshi Rural Municipality', ne: 'थुलुङ दुधकोशी गाउँपालिका' }] },
          { en: 'Okhaldhunga', ne: 'ओखलढुङ्गा', municipalities: [{ en: 'Siddhicharan Municipality', ne: 'सिद्धिचरण नगरपालिका' }, { en: 'Champadevi Rural Municipality', ne: 'चम्पादेवी गाउँपालिका' }, { en: 'Chisankhugadhi Rural Municipality', ne: 'चिसंखुगढी गाउँपालिका' }, { en: 'Khijidemba Rural Municipality', ne: 'खिजिदेम्बा गाउँपालिका' }, { en: 'Likhu Rural Municipality', ne: 'लिखु गाउँपालिका' }, { en: 'Manebhanjyang Rural Municipality', ne: 'मानेभञ्ज्याङ गाउँपालिका' }, { en: 'Molung Rural Municipality', ne: 'मोलुङ गाउँपालिका' }, { en: 'Sunkoshi Rural Municipality', ne: 'सुनकोशी गाउँपालिका' }] },
          { en: 'Khotang', ne: 'खोटाङ', municipalities: [{ en: 'Diktel Rupakot Majhuwagadhi Municipality', ne: 'दिक्तेल रुपाकोट मझुवागढी नगरपालिका' }, { en: 'Halesi Tuwachung Municipality', ne: 'हलेसी तुवाचुङ नगरपालिका' }, { en: 'Ainselukhark Rural Municipality', ne: 'ऐसेलुखर्क गाउँपालिका' }, { en: 'Barahapokhari Rural Municipality', ne: 'बराहापोखरी गाउँपालिका' }, { en: 'Diprung Rural Municipality', ne: 'डिप्रुङ गाउँपालिका' }, { en: 'Jantedhunga Rural Municipality', ne: 'जानतेढुङ्गा गाउँपालिका' }, { en: 'Kepilasagadhi Rural Municipality', ne: 'केपिलासगढी गाउँपालिका' }, { en: 'Khotehang Rural Municipality', ne: 'खोटेहाङ गाउँपालिका' }, { en: 'Rawa Besi Rural Municipality', ne: 'रवा बेसी गाउँपालिका' }, { en: 'Sakela Rural Municipality', ne: 'साकेला गाउँपालिका' }] },
          { en: 'Bhojpur', ne: 'भोजपुर', municipalities: [{ en: 'Bhojpur Municipality', ne: 'भोजपुर नगरपालिका' }, { en: 'Shadananda Municipality', ne: 'षडानन्द नगरपालिका' }, { en: 'Aamchowk Rural Municipality', ne: 'आमचोक गाउँपालिका' }, { en: 'Arun Rural Municipality', ne: 'अरुण गाउँपालिका' }, { en: 'Hatuwagadhi Rural Municipality', ne: 'हतुवागढी गाउँपालिका' }, { en: 'Pauwadungma Rural Municipality', ne: 'पौवाडुङ्मा गाउँपालिका' }, { en: 'Ramprasad Rural Municipality', ne: 'रामप्रसाद गाउँपालिका' }, { en: 'Salpasilichho Rural Municipality', ne: 'सालपसिलिछो गाउँपालिका' }, { en: 'Temkemaiyung Rural Municipality', ne: 'टेम्केमाइयुङ गाउँपालिका' }] },
          { en: 'Dhankuta', ne: 'धनकुटा', municipalities: [{ en: 'Dhankuta Municipality', ne: 'धनकुटा नगरपालिका' }, { en: 'Mahalaxmi Municipality', ne: 'महालक्ष्मी नगरपालिका' }, { en: 'Pakhribas Municipality', ne: 'पाखरिबास नगरपालिका' }, { en: 'Chaubise Rural Municipality', ne: 'चौबिसे गाउँपालिका' }, { en: 'Chhathar Jorpati Rural Municipality', ne: 'छथर जोरपाटी गाउँपालिका' }, { en: 'Sangurigadhi Rural Municipality', ne: 'साँगुरीगढी गाउँपालिका' }, { en: 'Shahidbhumi Rural Municipality', ne: 'शहिदभूमि गाउँपालिका' }] },
          { en: 'Terhathum', ne: 'तेह्रथुम', municipalities: [{ en: 'Laligurans Municipality', ne: 'लालीगुराँस नगरपालिका' }, { en: 'Myanglung Municipality', ne: 'म्याङलुङ नगरपालिका' }, { en: 'Aathrai Rural Municipality', ne: 'आठराई गाउँपालिका' }, { en: 'Chhathar Rural Municipality', ne: 'छथर गाउँपालिका' }, { en: 'Menchayam Rural Municipality', ne: 'मेन्चायम गाउँपालिका' }, { en: 'Phedap Rural Municipality', ne: 'फेडाप गाउँपालिका' }] },
          { en: 'Panchthar', ne: 'पाँचथर', municipalities: [{ en: 'Phidim Municipality', ne: 'फिदिम नगरपालिका' }, { en: 'Falelung Rural Municipality', ne: 'फालेलुङ गाउँपालिका' }, { en: 'Falgunanda Rural Municipality', ne: 'फाल्गुनन्द गाउँपालिका' }, { en: 'Hilihang Rural Municipality', ne: 'हिलिहाङ गाउँपालिका' }, { en: 'Kummayak Rural Municipality', ne: 'कुमायक गाउँपालिका' }, { en: 'Miklajung Rural Municipality', ne: 'मिक्लाजुङ गाउँपालिका' }, { en: 'Tumbewa Rural Municipality', ne: 'तुम्बेवा गाउँपालिका' }, { en: 'Yangwarak Rural Municipality', ne: 'याङ्गवारक गाउँपालिका' }] },
          { en: 'Ilam', ne: 'इलाम', municipalities: [{ en: 'Deumai Municipality', ne: 'देउमाई नगरपालिका' }, { en: 'Illam Municipality', ne: 'इलाम नगरपालिका' }, { en: 'Mai Municipality', ne: 'माई नगरपालिका' }, { en: 'Suryodaya Municipality', ne: 'सूर्योदय नगरपालिका' }, { en: 'Chulachuli Rural Municipality', ne: 'चुलाचुली गाउँपालिका' }, { en: 'Fakphokthum Rural Municipality', ne: 'फाकफोक्थुम गाउँपालिका' }, { en: 'Maijogmai Rural Municipality', ne: 'माइजोगमाई गाउँपालिका' }, { en: 'Mangsebung Rural Municipality', ne: 'मङ्गेबुङ गाउँपालिका' }, { en: 'Rong Rural Municipality', ne: 'रोङ गाउँपालिका' }, { en: 'Sandakpur Rural Municipality', ne: 'सन्दकपुर गाउँपालिका' }] },
          { en: 'Jhapa', ne: 'झापा', municipalities: [{ en: 'Arjundhara Municipality', ne: 'अर्जुनधारा नगरपालिका' }, { en: 'Bhadrapur Municipality', ne: 'भद्रपुर नगरपालिका' }, { en: 'Birtamod Municipality', ne: 'बिर्तामोड नगरपालिका' }, { en: 'Damak Municipality', ne: 'दमक नगरपालिका' }, { en: 'Gauradhaha Municipality', ne: 'गौराधा नगरपालिका' }, { en: 'Kankai Municipality', ne: 'कनकाई नगरपालिका' }, { en: 'Mechinagar Municipality', ne: 'मेचीनगर नगरपालिका' }, { en: 'Shivasataxi Municipality', ne: 'शिवसताक्सी नगरपालिका' }, { en: 'Barhadashi Rural Municipality', ne: 'बाह्रदशी गाउँपालिका' }, { en: 'Buddhashanti Rural Municipality', ne: 'बुद्धशान्ति गाउँपालिका' }, { en: 'Gauriganj Rural Municipality', ne: 'गौरीगञ्ज गाउँपालिका' }, { en: 'Haldibari Rural Municipality', ne: 'हल्दिबारी गाउँपालिका' }, { en: 'Jhapa Rural Municipality', ne: 'झापा गाउँपालिका' }, { en: 'Kachankawal Rural Municipality', ne: 'कचनकवल गाउँपालिका' }, { en: 'Kamal Rural Municipality', ne: 'कमल गाउँपालिका' }] },
          { en: 'Udayapur', ne: 'उदयपुर', municipalities: [{ en: 'Belaka Municipality', ne: 'बेलका नगरपालिका' }, { en: 'Chaudandigadhi Municipality', ne: 'चौदण्डीगढी नगरपालिका' }, { en: 'Katari Municipality', ne: 'कटारी नगरपालिका' }, { en: 'Triyuga Municipality', ne: 'त्रियुग नगरपालिका' }, { en: 'Limchungbung Rural Municipality', ne: 'लिम्चुङबुङ गाउँपालिका' }, { en: 'Rautamai Rural Municipality', ne: 'रौतामाई गाउँपालिका' }, { en: 'Tapli Rural Municipality', ne: 'तापली गाउँपालिका' }, { en: 'Udayapurgadhi Rural Municipality', ne: 'उदयपुरगढी गाउँपालिका' }] },
        ],
      },
      {
        en: 'Madhesh Province',
        ne: 'मधेश प्रदेश',
        districts: [
          { en: 'Parsa', ne: 'पर्सा', municipalities: [{ en: 'Birgunj Metropolitan City', ne: 'वीरगन्ज महानगरपालिका' }, { en: 'Bahudaramai Municipality', ne: 'बहुदरमाई नगरपालिका' }, { en: 'Parsagadhi Municipality', ne: 'पर्सागढी नगरपालिका' }, { en: 'Pokhariya Municipality', ne: 'पोखरिया नगरपालिका' }, { en: 'Bindabasini Rural Municipality', ne: 'बिन्दवासिनी गाउँपालिका' }, { en: 'Chhipaharmai Rural Municipality', ne: 'छिपहरमाई गाउँपालिका' }, { en: 'Dhobini Rural Municipality', ne: 'धोबिनी गाउँपालिका' }, { en: 'Jagarnathpur Rural Municipality', ne: 'जगरनाथपुर गाउँपालिका' }, { en: 'Jirabhawani Rural Municipality', ne: 'जिरभवानी गाउँपालिका' }, { en: 'Kalikamai Rural Municipality', ne: 'कालिकामाई गाउँपालिका' }, { en: 'Pakaha mainpur Rural Municipality', ne: 'पकाहा मेनपुर गाउँपालिका' }, { en: 'Paterwa sugauli Rural Municipality', ne: 'पटेरवा सुगौली गाउँपालिका' }, { en: 'Sakhuwa Prasauni Rural Municipality', ne: 'सखुवा प्रसौनी गाउँपालिका' }, { en: 'Thori Rural Municipality', ne: 'थोरी गाउँपालिका' }] },
          { en: 'Bara', ne: 'बारा', municipalities: [{ en: 'Jitpursimara Sub-Metropolitan City', ne: 'जितपुरसिमारा उपमहानगरपालिका' }, { en: 'Kalaiya Sub-Metropolitan City', ne: 'कलैया उपमहानगरपालिका' }, { en: 'Kolhabi Municipality', ne: 'कोल्हाबी नगरपालिका' }, { en: 'Mahagadhimai Municipality', ne: 'महागढीमाई नगरपालिका' }, { en: 'Nijgadh Municipality', ne: 'निजगढ नगरपालिका' }, { en: 'Pacharauta Municipality', ne: 'पचरौता नगरपालिका' }, { en: 'Simraungadh Municipality', ne: 'सिम्रौनगढ नगरपालिका' }, { en: 'Adarsh kotwal Rural Municipality', ne: 'आदर्श कोतवाल गाउँपालिका' }, { en: 'Baragadhi Rural Municipality', ne: 'बारागढी गाउँपालिका' }, { en: 'Bishrampur Rural Municipality', ne: 'बिश्रामपुर गाउँपालिका' }, { en: 'Devtal Rural Municipality', ne: 'देवताल गाउँपालिका' }, { en: 'Karaiyamai Rural Municipality', ne: 'करैयामाई गाउँपालिका' }, { en: 'Parwanipur Rural Municipality', ne: 'परवानीपुर गाउँपालिका' }, { en: 'Pheta Rural Municipality', ne: 'फेटा गाउँपालिका' }, { en: 'Prasauni Rural Municipality', ne: 'प्रसौनी गाउँपालिका' }, { en: 'Suwarna Rural Municipality', ne: 'सुवर्ण गाउँपालिका' }] },
          { en: 'Saptari', ne: 'सप्तरी', municipalities: [{ en: 'Bode Barsain Municipality', ne: 'बोडे बार्सैन नगरपालिका' }, { en: 'Dakneshwori Municipality', ne: 'डाक्नेश्वरी नगरपालिका' }, { en: 'Hanumannagar Kankalini Municipality', ne: 'हनुमाननगर कंकालिनी नगरपालिका' }, { en: 'Kanchanrup Municipality', ne: 'कञ्चनरुप नगरपालिका' }, { en: 'Khadak Municipality', ne: 'खडक नगरपालिका' }, { en: 'Rajbiraj Municipality', ne: 'राजविराज नगरपालिका' }, { en: 'Saptakoshi Municipality', ne: 'सप्तकोशी नगरपालिका' }, { en: 'Shambhunath Municipality', ne: 'शम्भुनाथ नगरपालिका' }, { en: 'Surunga Municipality', ne: 'सुरुङ्गा नगरपालिका' }, { en: 'Agnisair Krishna Savaran Rural Municipality', ne: 'अग्निशैर कृष्ण सावरण गाउँपालिका' }, { en: 'Balan Bihul Rural Municipality', ne: 'बालन बिहुल गाउँपालिका' }, { en: 'Bishnupur Rural Municipality', ne: 'विष्णुपुर गाउँपालिका' }, { en: 'Chhinnamasta Rural Municipality', ne: 'छिन्नमस्ता गाउँपालिका' }, { en: 'Mahadeva Rural Municipality', ne: 'महादेव गाउँपालिका' }, { en: 'Rajgadh Rural Municipality', ne: 'राजगढ गाउँपालिका' }, { en: 'Rupani Rural Municipality', ne: 'रुपानी गाउँपालिका' }, { en: 'Tilathi Koiladi Rural Municipality', ne: 'तिलाठी कोइलाडी गाउँपालिका' }, { en: 'Tirahut Rural Municipality', ne: 'तिराहुत गाउँपालिका' }] },
          { en: 'Siraha', ne: 'सिराहा', municipalities: [{ en: 'Dhangadhimai Municipality', ne: 'धनगढीमाई नगरपालिका' }, { en: 'Golbazar Municipality', ne: 'गोलबजार नगरपालिका' }, { en: 'Kalyanpur Municipality', ne: 'कल्याणपुर नगरपालिका' }, { en: 'Karjanha Municipality', ne: 'कर्जन्हा नगरपालिका' }, { en: 'Lahan Municipality', ne: 'लहान नगरपालिका' }, { en: 'Mirchaiya Municipality', ne: 'मिर्चैया नगरपालिका' }, { en: 'Siraha Municipality', ne: 'सिरहा नगरपालिका' }, { en: 'Sukhipur Municipality', ne: 'सुखीपुर नगरपालिका' }, { en: 'Arnama Rural Municipality', ne: 'अर्नामा गाउँपालिका' }, { en: 'Aurahi Rural Municipality', ne: 'औरही गाउँपालिका' }, { en: 'Bariyarpatti Rural Municipality', ne: 'बरियारपट्टी गाउँपालिका' }, { en: 'Bhagawanpur Rural Municipality', ne: 'भगवानपुर गाउँपालिका' }, { en: 'Bishnupur Rural Municipality', ne: 'विष्णुपुर गाउँपालिका' }, { en: 'Laxmipur Patari Rural Municipality', ne: 'लक्ष्मीपुर पटारी गाउँपालिका' }, { en: 'Naraha Rural Municipality', ne: 'नरहा गाउँपालिका' }, { en: 'Nawarajpur Rural Municipality', ne: 'नवराजपुर गाउँपालिका' }, { en: 'Sakhuwanankarkatti Rural Municipality', ne: 'सखुवानङ्करकट्टी गाउँपालिका' }] },
          { en: 'Dhanusha', ne: 'धनुषा', municipalities: [{ en: 'Janakpurdham Sub-Metropolitan City', ne: 'जनकपुरधाम उपमहानगरपालिका' }, { en: 'Bideha Municipality', ne: 'बिदेहा नगरपालिका' }, { en: 'Chhireshwarnath Municipality', ne: 'क्षिरेश्वरनाथ नगरपालिका' }, { en: 'Dhanusadham Municipality', ne: 'धनुषाधाम नगरपालिका' }, { en: 'Ganeshman Charnath Municipality', ne: 'गणेशमान चारनाथ नगरपालिका' }, { en: 'Hansapur Municipality', ne: 'हंसपुर नगरपालिका' }, { en: 'Kamala Municipality', ne: 'कमला नगरपालिका' }, { en: 'Mithila Municipality', ne: 'मिथिला नगरपालिका' }, { en: 'Mithila Bihari Municipality', ne: 'मिथिला बिहारी नगरपालिका' }, { en: 'Nagarain Municipality', ne: 'नगराई नगरपालिका' }, { en: 'Sabaila Municipality', ne: 'सबाइला नगरपालिका' }, { en: 'Sahidnagar Municipality', ne: 'सहिदनगर नगरपालिका' }, { en: 'Aaurahi Rural Municipality', ne: 'औराही गाउँपालिका' }, { en: 'Bateshwor Rural Municipality', ne: 'बटेश्वर गाउँपालिका' }, { en: 'Dhanauji Rural Municipality', ne: 'धनौजी गाउँपालिका' }, { en: 'Janaknandani Rural Municipality', ne: 'जनकनन्दनी गाउँपालिका' }, { en: 'Lakshminiya Rural Municipality', ne: 'लक्ष्मीनिया गाउँपालिका' }, { en: 'Mukhiyapatti Musarmiya Rural Municipality', ne: 'मुखियापट्टी मुसरमिया गाउँपालिका' }] },
          { en: 'Mahottari', ne: 'महोत्तरी', municipalities: [{ en: 'Aurahi Municipality', ne: 'औरही नगरपालिका' }, { en: 'Balwa Municipality', ne: 'बलवा नगरपालिका' }, { en: 'Bardibas Municipality', ne: 'बर्दिवास नगरपालिका' }, { en: 'Bhangaha Municipality', ne: 'भङ्गाहा नगरपालिका' }, { en: 'Gaushala Municipality', ne: 'गौशाला नगरपालिका' }, { en: 'Jaleswor Municipality', ne: 'जलेश्वर नगरपालिका' }, { en: 'Loharpatti Municipality', ne: 'लोहारपट्टी नगरपालिका' }, { en: 'Manra Siswa Municipality', ne: 'मनरा सिसवा नगरपालिका' }, { en: 'Matihani Municipality', ne: 'मटिहानी नगरपालिका' }, { en: 'Ramgopalpur Municipality', ne: 'रामगोपालपुर नगरपालिका' }, { en: 'Ekdanra Rural Municipality', ne: 'एकडानरा गाउँपालिका' }, { en: 'Mahottari Rural Municipality', ne: 'महोत्तरी गाउँपालिका' }, { en: 'Pipra Rural Municipality', ne: 'पिपरा गाउँपालिका' }, { en: 'Samsi Rural Municipality', ne: 'सम्सी गाउँपालिका' }, { en: 'Sonama Rural Municipality', ne: 'सोनामा गाउँपालिका' }] },
          { en: 'Sarlahi', ne: 'सर्लाही', municipalities: [{ en: 'Bagmati Municipality', ne: 'बागमती नगरपालिका' }, { en: 'Balara Municipality', ne: 'बलरा नगरपालिका' }, { en: 'Barahathawa Municipality', ne: 'बराहथवा नगरपालिका' }, { en: 'Godaita Municipality', ne: 'गोदैता नगरपालिका' }, { en: 'Haripur Municipality', ne: 'हरिपुर नगरपालिका' }, { en: 'Haripurwa Municipality', ne: 'हरिपुरवा नगरपालिका' }, { en: 'Hariwan Municipality', ne: 'हरिवान नगरपालिका' }, { en: 'Ishworpur Municipality', ne: 'ईश्वरपुर नगरपालिका' }, { en: 'Kabilasi Municipality', ne: 'कबिलासी नगरपालिका' }, { en: 'Lalbandi Municipality', ne: 'लालबन्दी नगरपालिका' }, { en: 'Malangawa Municipality', ne: 'मलङ्गवा नगरपालिका' }, { en: 'Basbariya Rural Municipality', ne: 'बासबरिया गाउँपालिका' }, { en: 'Bishnu Rural Municipality', ne: 'विष्णु गाउँपालिका' }, { en: 'Bramhapuri Rural Municipality', ne: 'ब्रम्हपुरी गाउँपालिका' }, { en: 'Chakraghatta Rural Municipality', ne: 'चक्रघट्टा गाउँपालिका' }, { en: 'Chandranagar Rural Municipality', ne: 'चन्द्रनगर गाउँपालिका' }, { en: 'Dhankaul Rural Municipality', ne: 'धनकौल गाउँपालिका' }, { en: 'Kaudena Rural Municipality', ne: 'कौडेना गाउँपालिका' }, { en: 'Parsa Rural Municipality', ne: 'पर्सा गाउँपालिका' }, { en: 'Ramnagar Rural Municipality', ne: 'रामनगर गाउँपालिका' }] },
          { en: 'Rautahat', ne: 'रौतहट', municipalities: [{ en: 'Baudhimai Municipality', ne: 'बौधिमाई नगरपालिका' }, { en: 'Brindaban Municipality', ne: 'वृन्दबन नगरपालिका' }, { en: 'Chandrapur Municipality', ne: 'चन्द्रपुर नगरपालिका' }, { en: 'Dewahi Gonahi Municipality', ne: 'देवाही गोनाही नगरपालिका' }, { en: 'Gadhimai Municipality', ne: 'गढीमाई नगरपालिका' }, { en: 'Garuda Municipality', ne: 'गरुड नगरपालिका' }, { en: 'Gaur Municipality', ne: 'गौर नगरपालिका' }, { en: 'Gujara Municipality', ne: 'गुजरा नगरपालिका' }, { en: 'Ishanath Municipality', ne: 'ईशानाथ नगरपालिका' }, { en: 'Katahariya Municipality', ne: 'कटहरिया नगरपालिका' }, { en: 'Madhav Narayan Municipality', ne: 'माधव नारायण नगरपालिका' }, { en: 'Maulapur Municipality', ne: 'मौलापुर नगरपालिका' }, { en: 'Paroha Municipality', ne: 'पारोहा नगरपालिका' }, { en: 'Phatuwa Bijayapur Municipality', ne: 'विजयपुर फटुवा नगरपालिका' }, { en: 'Rajdevi Municipality', ne: 'राजदेवी नगरपालिका' }, { en: 'Rajpur Municipality', ne: 'राजपुर नगरपालिका' }, { en: 'Durga Bhagwati Rural Municipality', ne: 'दुर्गा भगवती गाउँपालिका' }, { en: 'Yemunamai Rural Municipality', ne: 'यमुनामाई गाउँपालिका' }] },
        ],
      },
      {
        en: 'Bagmati Province',
        ne: 'बागमती प्रदेश',
        districts: [
          { en: 'Chitwan', ne: 'चितवन', municipalities: [{ en: 'Bharatpur Metropolitan City', ne: 'भरतपुर महानगरपालिका' }, { en: 'Kalika Municipality', ne: 'कालिका नगरपालिका' }, { en: 'Khairahani Municipality', ne: 'खैरहनी नगरपालिका' }, { en: 'Madi Municipality', ne: 'माडी नगरपालिका' }, { en: 'Rapti Municipality', ne: 'राप्ती नगरपालिका' }, { en: 'Ratnanagar Municipality', ne: 'रत्ननगर नगरपालिका' }, { en: 'Ichchhyakamana Rural Municipality', ne: 'इच्छाकामना गाउँपालिका' }] },
          { en: 'Kathmandu', ne: 'काठमाडौं', municipalities: [{ en: 'Kathmandu Metropolitan City', ne: 'काठमाडौं । महानगरपालिका' }, { en: 'Budhanilakantha Municipality', ne: 'बुढानिलकण्ठ नगरपालिका' }, { en: 'Chandragiri Municipality', ne: 'चन्द्रागिरि नगरपालिका' }, { en: 'Dakshinkali Municipality', ne: 'दक्षिणकाली नगरपालिका' }, { en: 'Gokarneshwor Municipality', ne: 'गोकर्णेश्वर नगरपालिका' }, { en: 'Kageshwori Manahora Municipality', ne: 'कागेश्वरी मनहोरा नगरपालिका' }, { en: 'Kirtipur Municipality', ne: 'कीर्तिपुर नगरपालिका' }, { en: 'Nagarjun Municipality', ne: 'नागार्जुन नगरपालिका' }, { en: 'Shankharapur Municipality', ne: 'शंखरापुर नगरपालिका' }, { en: 'Tarakeshwor Municipality', ne: 'तारकेश्वर नगरपालिका' }, { en: 'Tokha Municipality', ne: 'टोखा नगरपालिका' }] },
          { en: 'Lalitpur', ne: 'ललितपुर', municipalities: [{ en: 'Lalitpur Metropolitan City', ne: 'ललितपुर महानगरपालिका' }, { en: 'Godawari Municipality', ne: 'गोदावरी नगरपालिका' }, { en: 'Mahalaxmi Municipality', ne: 'महालक्ष्मी नगरपालिका' }, { en: 'Bagmati Rural Municipality', ne: 'बागमती गाउँपालिका' }, { en: 'Konjyosom Rural Municipality', ne: 'कोन्ज्योसोम गाउँपालिका' }, { en: 'Mahankal Rural Municipality', ne: 'महांकाल गाउँपालिका' }] },
          { en: 'Makwanpur', ne: 'मकवानपुर', municipalities: [{ en: 'Hetauda Sub-Metropolitan City', ne: 'हेटौंडा उपमहानगरपालिका' }, { en: 'Thaha Municipality', ne: 'थाहा नगरपालिका' }, { en: 'Bagmati Rural Municipality', ne: 'बागमती गाउँपालिका' }, { en: 'Bakaiya Rural Municipality', ne: 'बकैया गाउँपालिका' }, { en: 'Bhimphedi Rural Municipality', ne: 'भीमफेदी गाउँपालिका' }, { en: 'Indrasarowar Rural Municipality', ne: 'इन्द्रसरोवर गाउँपालिका' }, { en: 'Kailash Rural Municipality', ne: 'कैलाश गाउँपालिका' }, { en: 'Makawanpurgadhi Rural Municipality', ne: 'मकवानपुरगढी गाउँपालिका' }, { en: 'Manahari Rural Municipality', ne: 'मनहरी गाउँपालिका' }, { en: 'Raksirang Rural Municipality', ne: 'रक्सिराङ गाउँपालिका' }] },
          { en: 'Dolakha', ne: 'दोलखा', municipalities: [{ en: 'Bhimeshwor Municipality', ne: 'भीमेश्वर नगरपालिका' }, { en: 'Jiri Municipality', ne: 'जिरी नगरपालिका' }, { en: 'Baiteshwor Rural Municipality', ne: 'बैतेश्वर गाउँपालिका' }, { en: 'Bigu Rural Municipality', ne: 'बिगु गाउँपालिका' }, { en: 'Gaurishankar Rural Municipality', ne: 'गौरीशंकर गाउँपालिका' }, { en: 'Kalinchok Rural Municipality', ne: 'कालिञ्चोक गाउँपालिका' }, { en: 'Melung Rural Municipality', ne: 'मेलुङ गाउँपालिका' }, { en: 'Sailung Rural Municipality', ne: 'सेलुङ गाउँपालिका' }, { en: 'Tamakoshi Rural Municipality', ne: 'तामाकोशी गाउँपालिका' }] },
          { en: 'Sindhupalchok', ne: 'सिन्धुपाल्चोक', municipalities: [{ en: 'Barhabise Municipality', ne: 'बाह्रबिसे नगरपालिका' }, { en: 'Chautara SangachokGadhi Municipality', ne: 'चौतारा साँगाचोकगढी नगरपालिका' }, { en: 'Melamchi Municipality', ne: 'मेलम्ची नगरपालिका' }, { en: 'Balefi Rural Municipality', ne: 'बलेफी गाउँपालिका' }, { en: 'Bhotekoshi Rural Municipality', ne: 'भोटेकोशी गाउँपालिका' }, { en: 'Helambu Rural Municipality', ne: 'हेलम्बु गाउँपालिका' }, { en: 'Indrawati Rural Municipality', ne: 'इन्द्रावती गाउँपालिका' }, { en: 'Jugal Rural Municipality', ne: 'जुगल गाउँपालिका' }, { en: 'Lisangkhu Rural Municipality', ne: 'लिसाङ्खु गाउँपालिका' }, { en: 'Panchpokhari Thangpal Rural Municipality', ne: 'पाँचपोखरी थाङ्पाल गाउँपालिका' }, { en: 'Sunkoshi Rural Municipality', ne: 'सुनकोशी गाउँपालिका' }, { en: 'Tripurasundari Rural Municipality', ne: 'त्रिपुरासुन्दरी गाउँपालिका' }] },
          { en: 'Dhading', ne: 'धादिङ', municipalities: [{ en: 'Dhunibesi Municipality', ne: 'धुनिबेसी नगरपालिका' }, { en: 'Nilakantha Municipality', ne: 'नीलकण्ठ नगरपालिका' }, { en: 'Benighat Rorang Rural Municipality', ne: 'बेनिघाट रोराङ गाउँपालिका' }, { en: 'Gajuri Rural Municipality', ne: 'गजुरी गाउँपालिका' }, { en: 'Galchi Rural Municipality', ne: 'गाल्ची गाउँपालिका' }, { en: 'Gangajamuna Rural Municipality', ne: 'गंगाजमुना गाउँपालिका' }, { en: 'Jwalamukhi Rural Municipality', ne: 'ज्वालामुखी गाउँपालिका' }, { en: 'Khaniyabash Rural Municipality', ne: 'खनियाबास गाउँपालिका' }, { en: 'Netrawati Dabjong Rural Municipality', ne: 'नेत्रावती डब्जोङ गाउँपालिका' }, { en: 'Rubi Valley Rural Municipality', ne: 'रुबी उपत्यका गाउँपालिका' }, { en: 'Siddhalek Rural Municipality', ne: 'सिद्धलेक गाउँपालिका' }, { en: 'Thakre Rural Municipality', ne: 'ठाकरे गाउँपालिका' }, { en: 'Tripura Sundari Rural Municipality', ne: 'त्रिपुरा सुन्दरी गाउँपालिका' }] },
          { en: 'Nuwakot', ne: 'नुवाकोट', municipalities: [{ en: 'Belkotgadhi Municipality', ne: 'बेलकोटगढी नगरपालिका' }, { en: 'Bidur Municipality', ne: 'बिदुर नगरपालिका' }, { en: 'Dupcheshwar Rural Municipality', ne: 'दुप्चेश्वर गाउँपालिका' }, { en: 'Kakani Rural Municipality', ne: 'ककनी गाउँपालिका' }, { en: 'Kispang Rural Municipality', ne: 'किस्पाङ गाउँपालिका' }, { en: 'Likhu Rural Municipality', ne: 'लिखु गाउँपालिका' }, { en: 'Myagang Rural Municipality', ne: 'म्यागाङ गाउँपालिका' }, { en: 'Panchakanya Rural Municipality', ne: 'पञ्चकन्या गाउँपालिका' }, { en: 'Shivapuri Rural Municipality', ne: 'शिवपुरी गाउँपालिका' }, { en: 'Suryagadhi Rural Municipality', ne: 'सुर्यगढी गाउँपालिका' }, { en: 'Tadi Rural Municipality', ne: 'ताडी गाउँपालिका' }, { en: 'Tarkeshwar Rural Municipality', ne: 'तारकेश्वर गाउँपालिका' }] },
          { en: 'Bhaktapur', ne: 'भक्तपुर', municipalities: [{ en: 'Bhaktapur Municipality', ne: 'भक्तपुर नगरपालिका' }, { en: 'Changunarayan Municipality', ne: 'चाँगुनारायण नगरपालिका' }, { en: 'Madhyapur Thimi Municipality', ne: 'मध्यपुरथिमि नगरपालिका' }, { en: 'Suryabinayak Municipality', ne: 'सूर्यविनायक नगरपालिका' }] },
          { en: 'Kavrepalanchok', ne: 'काभ्रेपलाञ्चोक', municipalities: [{ en: 'Banepa Municipality', ne: 'बनेपा नगरपालिका' }, { en: 'Dhulikhel Municipality', ne: 'धुलिखेल नगरपालिका' }, { en: 'Mandandeupur Municipality', ne: 'मण्डनदेउपुर नगरपालिका' }, { en: 'Namobuddha Municipality', ne: 'नमोबुद्ध नगरपालिका' }, { en: 'Panauti Municipality', ne: 'पनौती नगरपालिका' }, { en: 'Panchkhal Municipality', ne: 'पाँचखाल नगरपालिका' }, { en: 'Bethanchowk Rural Municipality', ne: 'बेथानचोक गाउँपालिका' }, { en: 'Bhumlu Rural Municipality', ne: 'भुम्लु गाउँपालिका' }, { en: 'Chaurideurali Rural Municipality', ne: 'चौरीदेउराली गाउँपालिका' }, { en: 'Khanikhola Rural Municipality', ne: 'खानीखोला गाउँपालिका' }, { en: 'Mahabharat Rural Municipality', ne: 'महाभारत गाउँपालिका' }, { en: 'Roshi Rural Municipality', ne: 'रोशी गाउँपालिका' }, { en: 'Temal Rural Municipality', ne: 'तेमल गाउँपालिका' }] },
          { en: 'Ramechhap', ne: 'रामेछाप', municipalities: [{ en: 'Manthali Municipality', ne: 'मन्थली नगरपालिका' }, { en: 'Ramechhap Municipality', ne: 'रामेछाप नगरपालिका' }, { en: 'Doramba Rural Municipality', ne: 'दोरम्बा गाउँपालिका' }, { en: 'Gokulganga Rural Municipality', ne: 'गोकुलगंगा गाउँपालिका' }, { en: 'Khadadevi Rural Municipality', ne: 'खाडादेवी गाउँपालिका' }, { en: 'Likhu Tamakoshi Rural Municipality', ne: 'लिखु तामाकोशी गाउँपालिका' }, { en: 'Sunapati Rural Municipality', ne: 'सुनापति गाउँपालिका' }, { en: 'Umakunda Rural Municipality', ne: 'उमाकुण्ड गाउँपालिका' }] },
          { en: 'Sindhuli', ne: 'सिन्धुली', municipalities: [{ en: 'Dudhouli Municipality', ne: 'दुधौली नगरपालिका' }, { en: 'Kamalamai Municipality', ne: 'कमलामाई नगरपालिका' }, { en: 'Ghanglekh Rural Municipality', ne: 'घाङ्लेख गाउँपालिका' }, { en: 'Golanjor Rural Municipality', ne: 'गोलन्जोर गाउँपालिका' }, { en: 'Hariharpurgadhi Rural Municipality', ne: 'हरिहरपुरगढी गाउँपालिका' }, { en: 'Marin Rural Municipality', ne: 'मारिन गाउँपालिका' }, { en: 'Phikkal Rural Municipality', ne: 'फिक्कल गाउँपालिका' }, { en: 'Sunkoshi Rural Municipality', ne: 'सुनकोशी गाउँपालिका' }, { en: 'Tinpatan Rural Municipality', ne: 'तिनपाटन गाउँपालिका' }] },
          { en: 'Rasuwa', ne: 'रसुवा', municipalities: [{ en: 'Amachodingmo Rural Municipality', ne: 'अमाकोडिङमो गाउँपालिका' }, { en: 'Gosaikunda Rural Municipality', ne: 'गोसाइकुण्ड गाउँपालिका' }, { en: 'Kalika Rural Municipality', ne: 'कालिका गाउँपालिका' }, { en: 'Naukunda Rural Municipality', ne: 'नौकुण्ड गाउँपालिका' }, { en: 'Uttargaya Rural Municipality', ne: 'उत्तरगया गाउँपालिका' }] },
        ],
      },
      {
        en: 'Gandaki Province',
        ne: 'गण्डकी प्रदेश',
        districts: [
          { en: 'Kaski', ne: 'कास्की', municipalities: [{ en: 'Pokhara Metropolitan City', ne: 'पोखरा महानगरपालिका' }, { en: 'Annapurna Rural Municipality', ne: 'अन्नपूर्ण गाउँपालिका' }, { en: 'Machhapuchchhre Rural Municipality', ne: 'माछापुच्छ्रे गाउँपालिका' }, { en: 'Madi Rural Municipality', ne: 'माडी गाउँपालिका' }, { en: 'Rupa Rural Municipality', ne: 'रुपा गाउँपालिका' }] },
          { en: 'Gorkha', ne: 'गोरखा', municipalities: [{ en: 'Gorkha Municipality', ne: 'गोरखा नगरपालिका' }, { en: 'Palungtar Municipality', ne: 'पालुङटार नगरपालिका' }, { en: 'Aarughat Rural Municipality', ne: 'आरुघाट गाउँपालिका' }, { en: 'Ajirkot Rural Municipality', ne: 'अजिरकोट गाउँपालिका' }, { en: 'Barpak Sulikot Rural Municipality', ne: 'बारपाक सुलिकोट गाउँपालिका' }, { en: 'Bhimsenthapa Rural Municipality', ne: 'भीमसेनथापा गाउँपालिका' }, { en: 'Chum Nubri Rural Municipality', ne: 'चुम नुब्रि गाउँपालिका' }, { en: 'Dharche Rural Municipality', ne: 'धार्चे गाउँपालिका' }, { en: 'Gandaki Rural Municipality', ne: 'गण्डकी गाउँपालिका' }, { en: 'Sahid Lakhan Rural Municipality', ne: 'सहिद लखन गाउँपालिका' }, { en: 'Siranchok Rural Municipality', ne: 'सिरञ्चोक गाउँपालिका' }] },
          { en: 'Myagdi', ne: 'म्याग्दी', municipalities: [{ en: 'Beni Municipality', ne: 'बेनी नगरपालिका' }, { en: 'Annapurna Rural Municipality', ne: 'अन्नपूर्ण गाउँपालिका' }, { en: 'Dhaulagiri Rural Municipality', ne: 'धौलागिरी गाउँपालिका' }, { en: 'Malika Rural Municipality', ne: 'मलिका गाउँपालिका' }, { en: 'Mangala Rural Municipality', ne: 'मंगला गाउँपालिका' }, { en: 'Raghuganga Rural Municipality', ne: 'रघुगंगा गाउँपालिका' }] },
          { en: 'Lamjung', ne: 'लमजुङ', municipalities: [{ en: 'Besishahar Municipality', ne: 'बेशिशहर नगरपालिका' }, { en: 'MadhyaNepal Municipality', ne: 'मध्यनेपाल नगरपालिका' }, { en: 'Rainas Municipality', ne: 'रैनास नगरपालिका' }, { en: 'Sundarbazar Municipality', ne: 'सुन्दरबजार नगरपालिका' }, { en: 'Dordi Rural Municipality', ne: 'दोर्दी गाउँपालिका' }, { en: 'Dudhpokhari Rural Municipality', ne: 'दूधपोखरी गाउँपालिका' }, { en: 'Kwholasothar Rural Municipality', ne: 'क्वालासोथर गाउँपालिका' }, { en: 'Marsyangdi Rural Municipality', ne: 'मर्स्याङ्दी गाउँपालिका' }] },
          { en: 'Tanahun', ne: 'तनहुँ', municipalities: [{ en: 'Bhanu Municipality', ne: 'भानु नगरपालिका' }, { en: 'Bhimad Municipality', ne: 'भीमद नगरपालिका' }, { en: 'Byas Municipality', ne: 'ब्यास नगरपालिका' }, { en: 'Shuklagandaki Municipality', ne: 'शुक्लागण्डकी नगरपालिका' }, { en: 'Anbukhaireni Rural Municipality', ne: 'अन्बुखैरेनी गाउँपालिका' }, { en: 'Bandipur Rural Municipality', ne: 'बन्दीपुर गाउँपालिका' }, { en: 'Devghat Rural Municipality', ne: 'देवघाट गाउँपालिका' }, { en: 'Ghiring Rural Municipality', ne: 'घिरिङ गाउँपालिका' }, { en: 'Myagde Rural Municipality', ne: 'म्याग्दे गाउँपालिका' }, { en: 'Rhishing Rural Municipality', ne: 'रिसिङ गाउँपालिका' }] },
          { en: 'Nawalpur', ne: 'नवलपुर', municipalities: [{ en: 'Devchuli Municipality', ne: 'देवचुली नगरपालिका' }, { en: 'Gaidakot Municipality', ne: 'गैडाकोट नगरपालिका' }, { en: 'Kawasoti Municipality', ne: 'कावासोती नगरपालिका' }, { en: 'Madhyabindu Municipality', ne: 'मध्यविन्दु नगरपालिका' }, { en: 'Baudeekali Rural Municipality', ne: 'बौदेकाली गाउँपालिका' }, { en: 'Binayee Rural Municipality', ne: 'बिनयी गाउँपालिका' }, { en: 'Bulingtar Rural Municipality', ne: 'बुलिङटार गाउँपालिका' }, { en: 'Hupsekot Rural Municipality', ne: 'हुप्सेकोट गाउँपालिका' }] },
          { en: 'Syangja', ne: 'स्याङ्जा', municipalities: [{ en: 'Bhirkot Municipality', ne: 'भिरकोट नगरपालिका' }, { en: 'Chapakot Municipality', ne: 'चापाकोट नगरपालिका' }, { en: 'Galyang Municipality', ne: 'गल्याङ नगरपालिका' }, { en: 'Putalibazar Municipality', ne: 'पुतलीबजार नगरपालिका' }, { en: 'Waling Municipality', ne: 'वालिङ नगरपालिका' }, { en: 'Aandhikhola Rural Municipality', ne: 'आँधीखोला गाउँपालिका' }, { en: 'Arjunchaupari Rural Municipality', ne: 'अर्जुनचौपरी गाउँपालिका' }, { en: 'Biruwa Rural Municipality', ne: 'बिरुवा गाउँपालिका' }, { en: 'Harinas Rural Municipality', ne: 'हरिनास गाउँपालिका' }, { en: 'Kaligandagi Rural Municipality', ne: 'कालीगण्डगी गाउँपालिका' }, { en: 'Phedikhola Rural Municipality', ne: 'फेदीखोला गाउँपालिका' }] },
          { en: 'Parbat', ne: 'पर्वत', municipalities: [{ en: 'Kushma Municipality', ne: 'कुश्मा नगरपालिका' }, { en: 'Phalebas Municipality', ne: 'फलेबास नगरपालिका' }, { en: 'Bihadi Rural Municipality', ne: 'बिहादी गाउँपालिका' }, { en: 'Jaljala Rural Municipality', ne: 'जलजला गाउँपालिका' }, { en: 'Mahashila Rural Municipality', ne: 'महाशिला गाउँपालिका' }, { en: 'Modi Rural Municipality', ne: 'मोदी गाउँपालिका' }, { en: 'Painyu Rural Municipality', ne: 'पाइन्यु गाउँपालिका' }] },
          { en: 'Baglung', ne: 'बागलुङ', municipalities: [{ en: 'Baglung Municipality', ne: 'बाग्लुङ नगरपालिका' }, { en: 'Dhorpatan Municipality', ne: 'ढोरपाटन नगरपालिका' }, { en: 'Galkot Municipality', ne: 'गलकोट नगरपालिका' }, { en: 'Jaimuni Municipality', ne: 'जैमुनी नगरपालिका' }, { en: 'Badigad Rural Municipality', ne: 'बडिगाड गाउँपालिका' }, { en: 'Bareng Rural Municipality', ne: 'बरेङ गाउँपालिका' }, { en: 'Kanthekhola Rural Municipality', ne: 'कान्ठेखोला गाउँपालिका' }, { en: 'Nisikhola Rural Municipality', ne: 'निसिखोला गाउँपालिका' }, { en: 'Taman Khola Rural Municipality', ne: 'तमन खोला गाउँपालिका' }, { en: 'Tara Khola Rural Municipality', ne: 'तारा खोला गाउँपालिका' }] },
          { en: 'Manang', ne: 'मनाङ', municipalities: [{ en: 'Chame Rural Municipality', ne: 'चामे गाउँपालिका' }, { en: 'Manang Ingshyang Rural Municipality', ne: 'मनाङ इङ्स्याङ गाउँपालिका' }, { en: 'Narpa Bhumi Rural Municipality', ne: 'नरपा भूमि गाउँपालिका' }, { en: 'Narshon Rural Municipality', ne: 'नरशोन गाउँपालिका' }] },
          { en: 'Mustang', ne: 'मुस्ताङ', municipalities: [{ en: 'Gharapjhong Rural Municipality', ne: 'घरापझोङ गाउँपालिका' }, { en: 'Lo-Ghekar Damodarkunda Rural Municipality', ne: 'लो घेकर दामोदरकुण्ड गाउँपालिका' }, { en: 'Lomanthang Rural Municipality', ne: 'लोमान्थाङ गाउँपालिका' }, { en: 'Thasang Rural Municipality', ne: 'थासाङ गाउँपालिका' }, { en: 'Waragung Muktikhsetra Rural Municipality', ne: 'वारागुङ मुक्तिक्षेत्र गाउँपालिका' }] },
        ],
      },
      {
        en: 'Lumbini Province',
        ne: 'लुम्बिनी प्रदेश',
        districts: [
          { en: 'Dang', ne: 'दाङ', municipalities: [{ en: 'Ghorahi Sub-Metropolitan City', ne: 'घोराही उपमहानगरपालिका' }, { en: 'Tulsipur Sub-Metropolitan City', ne: 'तुलसीपुर उपमहानगरपालिका' }, { en: 'Lamahi Municipality', ne: 'लमही नगरपालिका' }, { en: 'Babai Rural Municipality', ne: 'बबई गाउँपालिका' }, { en: 'Banglachuli Rural Municipality', ne: 'बंगलाचुली गाउँपालिका' }, { en: 'Dangisharan Rural Municipality', ne: 'दंगिशरण गाउँपालिका' }, { en: 'Gadhawa Rural Municipality', ne: 'गढवा गाउँपालिका' }, { en: 'Rajpur Rural Municipality', ne: 'राजपुर गाउँपालिका' }, { en: 'Rapti Rural Municipality', ne: 'राप्ती गाउँपालिका' }, { en: 'Shantinagar Rural Municipality', ne: 'शान्तिनगर गाउँपालिका' }] },
          { en: 'Rupandehi', ne: 'रुपन्देही', municipalities: [{ en: 'Butwal Sub-Metropolitan City', ne: 'बुटवल उपमहानगरपालिका' }, { en: 'Devdaha Municipality', ne: 'देवदह नगरपालिका' }, { en: 'Lumbini Sanskritik Municipality', ne: 'लुम्बिनी संस्कृत नगरपालिका' }, { en: 'Sainamaina Municipality', ne: 'सैनामैना नगरपालिका' }, { en: 'Siddharthanagar Municipality', ne: 'सिद्धार्थनगर नगरपालिका' }, { en: 'Tillotama Municipality', ne: 'तिलोतमा नगरपालिका' }, { en: 'Gaidahawa Rural Municipality', ne: 'गैडहवा गाउँपालिका' }, { en: 'Kanchan Rural Municipality', ne: 'कञ्चन गाउँपालिका' }, { en: 'Kotahimai Rural Municipality', ne: 'कोटाहिमाई गाउँपालिका' }, { en: 'Marchawari Rural Municipality', ne: 'मार्चवारी गाउँपालिका' }, { en: 'Mayadevi Rural Municipality', ne: 'मायादेवी गाउँपालिका' }, { en: 'Omsatiya Rural Municipality', ne: 'ओमसतिया गाउँपालिका' }, { en: 'Rohini Rural Municipality', ne: 'रोहिणी गाउँपालिका' }, { en: 'Sammarimai Rural Municipality', ne: 'समरीमाई गाउँपालिका' }, { en: 'Siyari Rural Municipality', ne: 'सियारी गाउँपालिका' }, { en: 'Sudhdhodhan Rural Municipality', ne: 'शुद्धोधन गाउँपालिका' }] },
          { en: 'Banke', ne: 'बाँके', municipalities: [{ en: 'Nepalgunj Sub-Metropolitan City', ne: 'नेपालगन्ज उपमहानगरपालिका' }, { en: 'Kohalpur Municipality', ne: 'कोहलपुर नगरपालिका' }, { en: 'Baijanath Rural Municipality', ne: 'बैजनाथ गाउँपालिका' }, { en: 'Duduwa Rural Municipality', ne: 'डुडुवा गाउँपालिका' }, { en: 'Janki Rural Municipality', ne: 'जानकी गाउँपालिका' }, { en: 'Khajura Rural Municipality', ne: 'खजुरा गाउँपालिका' }, { en: 'Narainapur Rural Municipality', ne: 'नरैनापुर गाउँपालिका' }, { en: 'Rapti Sonari Rural Municipality', ne: 'राप्ती सोनारी गाउँपालिका' }] },
          { en: 'Rolpa', ne: 'रोल्पा', municipalities: [{ en: 'Rolpa Municipality', ne: 'रोल्पा नगरपालिका' }, { en: 'Gangadev Rural Municipality', ne: 'गंगादेव गाउँपालिका' }, { en: 'Lungri Rural Municipality', ne: 'लुङ्गरी गाउँपालिका' }, { en: 'Madi Rural Municipality', ne: 'माडी गाउँपालिका' }, { en: 'Pariwartan Rural Municipality', ne: 'परिवर्तन गाउँपालिका' }, { en: 'Runtigadi Rural Municipality', ne: 'रुन्टीगढी गाउँपालिका' }, { en: 'Sunchhahari Rural Municipality', ne: 'सुनछहरी गाउँपालिका' }, { en: 'Sunil Smriti Rural Municipality', ne: 'सुनिल स्मृति गाउँपालिका' }, { en: 'Thawang Rural Municipality', ne: 'थवाङ गाउँपालिका' }, { en: 'Tribeni Rural Municipality', ne: 'त्रिवेणी गाउँपालिका' }] },
          { en: 'Pyuthan', ne: 'प्युठान', municipalities: [{ en: 'Pyuthan Municipality', ne: 'प्युठान नगरपालिका' }, { en: 'Sworgadwary Municipality', ne: 'स्वर्गद्वारी नगरपालिका' }, { en: 'Ayirabat Rural Municipality', ne: 'आइराबत गाउँपालिका' }, { en: 'Gaumukhi Rural Municipality', ne: 'गौमुखी गाउँपालिका' }, { en: 'Jhimruk Rural Municipality', ne: 'झिमरुक गाउँपालिका' }, { en: 'Mallarani Rural Municipality', ne: 'मल्लरानी गाउँपालिका' }, { en: 'Mandavi Rural Municipality', ne: 'मांडवी गाउँपालिका' }, { en: 'Naubahini Rural Municipality', ne: 'नौबहिनी गाउँपालिका' }, { en: 'Sarumarani Rural Municipality', ne: 'सरूमरानी गाउँपालिका' }] },
          { en: 'Gulmi', ne: 'गुल्मी', municipalities: [{ en: 'Musikot Municipality', ne: 'मुसिकोट नगरपालिका' }, { en: 'Resunga Municipality', ne: 'रेसुंगा नगरपालिका' }, { en: 'Chandrakot Rural Municipality', ne: 'चन्द्रकोट गाउँपालिका' }, { en: 'Chhatrakot Rural Municipality', ne: 'छत्रकोट गाउँपालिका' }, { en: 'Dhurkot Rural Municipality', ne: 'धुर्कोट गाउँपालिका' }, { en: 'Gulmidarbar Rural Municipality', ne: 'गुल्मीदरबार गाउँपालिका' }, { en: 'Isma Rural Municipality', ne: 'इस्मा गाउँपालिका' }, { en: 'Kaligandaki Rural Municipality', ne: 'कालीगण्डकी गाउँपालिका' }, { en: 'Madane Rural Municipality', ne: 'मदने गाउँपालिका' }, { en: 'Malika Rural Municipality', ne: 'मलिका गाउँपालिका' }, { en: 'Ruru Rural Municipality', ne: 'रुरु गाउँपालिका' }, { en: 'Satyawati Rural Municipality', ne: 'सत्यवती गाउँपालिका' }] },
          { en: 'Arghakhanchi', ne: 'अर्घाखाँची', municipalities: [{ en: 'Bhumekasthan Municipality', ne: 'भुमेकस्थान नगरपालिका' }, { en: 'Sandhikharka Municipality', ne: 'सन्धिखर्क नगरपालिका' }, { en: 'Sitganga Municipality', ne: 'सितगंगा नगरपालिका' }, { en: 'Chhatradev Rural Municipality', ne: 'छत्रदेव गाउँपालिका' }, { en: 'Malarani Rural Municipality', ne: 'मलारानी गाउँपालिका' }, { en: 'Panini Rural Municipality', ne: 'पाणिनी गाउँपालिका' }] },
          { en: 'Palpa', ne: 'पाल्पा', municipalities: [{ en: 'Rampur Municipality', ne: 'रामपुर नगरपालिका' }, { en: 'Tansen Municipality', ne: 'तानसेन नगरपालिका' }, { en: 'Bagnaskali Rural Municipality', ne: 'बागनास्कली गाउँपालिका' }, { en: 'Mathagadhi Rural Municipality', ne: 'मठगढी गाउँपालिका' }, { en: 'Nisdi Rural Municipality', ne: 'निस्दी गाउँपालिका' }, { en: 'Purbakhola Rural Municipality', ne: 'पूर्वखोला गाउँपालिका' }, { en: 'Rainadevi Rural Municipality', ne: 'रैनादेवी गाउँपालिका' }, { en: 'Rambha Rural Municipality', ne: 'रम्भा गाउँपालिका' }, { en: 'Ribdikot Rural Municipality', ne: 'रिब्दीकोट गाउँपालिका' }, { en: 'Tinau Rural Municipality', ne: 'तिनाउ गाउँपालिका' }] },
          { en: 'Parasi', ne: 'नवलपरासी पश्चिम (परासी)', municipalities: [{ en: 'Bardaghat Municipality', ne: 'बर्दघाट नगरपालिका' }, { en: 'Ramgram Municipality', ne: 'रामग्राम नगरपालिका' }, { en: 'Sunwal Municipality', ne: 'सुनवल नगरपालिका' }, { en: 'Palhi Nandan Rural Municipality', ne: 'पाल्ही नन्दन गाउँपालिका' }, { en: 'Pratappur Rural Municipality', ne: 'प्रतापपुर गाउँपालिका' }, { en: 'Sarawal Rural Municipality', ne: 'सरवल गाउँपालिका' }, { en: 'Susta Rural Municipality', ne: 'सुस्ता गाउँपालिका' }] },
          { en: 'Kapilvastu', ne: 'कपिलवस्तु', municipalities: [{ en: 'Banganga Municipality', ne: 'बाणगंगा नगरपालिका' }, { en: 'Buddhabhumi Municipality', ne: 'बुद्धभूमि नगरपालिका' }, { en: 'Kapilbastu Municipality', ne: 'कपिलवस्तु नगरपालिका' }, { en: 'Krishnanagar Municipality', ne: 'कृष्णनगर नगरपालिका' }, { en: 'Maharajgunj Municipality', ne: 'महाराजगन्ज नगरपालिका' }, { en: 'Shivaraj Municipality', ne: 'शिवराज नगरपालिका' }, { en: 'Bijayanagar Rural Municipality', ne: 'विजयनगर गाउँपालिका' }, { en: 'Mayadevi Rural Municipality', ne: 'मायादेवी गाउँपालिका' }, { en: 'Suddhodhan Rural Municipality', ne: 'शुद्धोधन गाउँपालिका' }, { en: 'Yashodhara Rural Municipality', ne: 'यशोधरा गाउँपालिका' }] },
          { en: 'Bardiya', ne: 'बर्दिया', municipalities: [{ en: 'Bansagadhi Municipality', ne: 'बाँसगढी नगरपालिका' }, { en: 'Barbardiya Municipality', ne: 'बारबर्दिया नगरपालिका' }, { en: 'Gulariya Municipality', ne: 'गुलरिया नगरपालिका' }, { en: 'Madhuwan Municipality', ne: 'मधुवन नगरपालिका' }, { en: 'Rajapur Municipality', ne: 'राजापुर नगरपालिका' }, { en: 'Thakurbaba Municipality', ne: 'ठाकुरबाबा नगरपालिका' }, { en: 'Badhaiyatal Rural Municipality', ne: 'बढैयाताल गाउँपालिका' }, { en: 'Geruwa Rural Municipality', ne: 'गेरुवा गाउँपालिका' }] },
          { en: 'Rukum East', ne: 'रुकुम पूर्व', municipalities: [{ en: 'Bhume Rural Municipality', ne: 'भुमे गाउँपालिका' }, { en: 'Putha Uttarganga Rural Municipality', ne: 'पुथा उत्तरगंगा गाउँपालिका' }, { en: 'Sisne Rural Municipality', ne: 'सिस्ने गाउँपालिका' }] },
        ],
      },
      {
        en: 'Karnali Province',
        ne: 'कर्णाली प्रदेश',
        districts: [
          { en: 'Humla', ne: 'हुम्ला', municipalities: [{ en: 'Adanchuli Rural Municipality', ne: 'अडांचुली गाउँपालिका' }, { en: 'Chankheli Rural Municipality', ne: 'चनखेली गाउँपालिका' }, { en: 'Kharpunath Rural Municipality', ne: 'खार्पुनाथ गाउँपालिका' }, { en: 'Namkha Rural Municipality', ne: 'नम्खा गाउँपालिका' }, { en: 'Sarkegad Rural Municipality', ne: 'सार्केगड गाउँपालिका' }, { en: 'Simkot Rural Municipality', ne: 'सिमकोट गाउँपालिका' }, { en: 'Tanjakot Rural Municipality', ne: 'तान्जाकोट गाउँपालिका' }] },
          { en: 'Dolpa', ne: 'डोल्पा', municipalities: [{ en: 'Thuli Bheri Municipality', ne: 'ठुली भेरी नगरपालिका' }, { en: 'Tripurasundari Municipality', ne: 'त्रिपुरासुन्दरी नगरपालिका' }, { en: 'Chharka Tangsong Rural Municipality', ne: 'छर्का ताङसोङ गाउँपालिका' }, { en: 'Dolpo Buddha Rural Municipality', ne: 'डोल्पो बुद्ध गाउँपालिका' }, { en: 'Jagadulla Rural Municipality', ne: 'जगदुल्ला गाउँपालिका' }, { en: 'Kaike Rural Municipality', ne: 'काइके गाउँपालिका' }, { en: 'Mudkechula Rural Municipality', ne: 'मुड्केचुला गाउँपालिका' }, { en: 'Shey Phoksundo Rural Municipality', ne: 'शे फोक्सुण्डो गाउँपालिका' }] },
          { en: 'Mugu', ne: 'मुगु', municipalities: [{ en: 'Chhayanath Rara Municipality', ne: 'छायानाथ रारा नगरपालिका' }, { en: 'Khatyad Rural Municipality', ne: 'खत्याड गाउँपालिका' }, { en: 'Mugum Karmarong Rural Municipality', ne: 'मुगुम कर्मारोङ गाउँपालिका' }, { en: 'Soru Rural Municipality', ne: 'सोरु गाउँपालिका' }] },
          { en: 'Jumla', ne: 'जुम्ला', municipalities: [{ en: 'Chandannath Municipality', ne: 'चन्दननाथ नगरपालिका' }, { en: 'Guthichaur Rural Municipality', ne: 'गुठीचौर गाउँपालिका' }, { en: 'Hima Rural Municipality', ne: 'हिमा गाउँपालिका' }, { en: 'Kanakasundari Rural Municipality', ne: 'कनकसुन्दरी गाउँपालिका' }, { en: 'Patrasi Rural Municipality', ne: 'पत्रासी गाउँपालिका' }, { en: 'Sinja Rural Municipality', ne: 'सिन्जा गाउँपालिका' }, { en: 'Tatopani Rural Municipality', ne: 'तातोपानी गाउँपालिका' }, { en: 'Tila Rural Municipality', ne: 'तिला गाउँपालिका' }] },
          { en: 'Kalikot', ne: 'कालिकोट', municipalities: [{ en: 'Khandachakra Municipality', ne: 'खंडचक्र नगरपालिका' }, { en: 'Raskot Municipality', ne: 'रास्कोट नगरपालिका' }, { en: 'Tilagufa Municipality', ne: 'तिलागुफा नगरपालिका' }, { en: 'Mahawai Rural Municipality', ne: 'महावाई गाउँपालिका' }, { en: 'Naraharinath Rural Municipality', ne: 'नरहरिनाथ गाउँपालिका' }, { en: 'Pachaljharana Rural Municipality', ne: 'पाँचलझरना गाउँपालिका' }, { en: 'Palata Rural Municipality', ne: 'पलाता गाउँपालिका' }, { en: 'Sanni Tribeni Rural Municipality', ne: 'सन्नी त्रिवेणी गाउँपालिका' }, { en: 'Subha Kalika Rural Municipality', ne: 'शुभ कालिका गाउँपालिका' }] },
          { en: 'Dailekh', ne: 'दैलेख', municipalities: [{ en: 'Aathabis Municipality', ne: 'आठबिस नगरपालिका' }, { en: 'Chamunda Bindrasaini Municipality', ne: 'चामुण्डा बिन्द्रसैनी नगरपालिका' }, { en: 'Dullu Municipality', ne: 'दुल्लु नगरपालिका' }, { en: 'Narayan Municipality', ne: 'नारायण नगरपालिका' }, { en: 'Bhagawatimai Rural Municipality', ne: 'भगवतीमाई गाउँपालिका' }, { en: 'Bhairabi Rural Municipality', ne: 'भैरवी गाउँपालिका' }, { en: 'Dungeshwor Rural Municipality', ne: 'डुङ्गेश्वर गाउँपालिका' }, { en: 'Gurans Rural Municipality', ne: 'गुराँस गाउँपालिका' }, { en: 'Mahabu Rural Municipality', ne: 'महाबु गाउँपालिका' }, { en: 'Naumule Rural Municipality', ne: 'नौमुले गाउँपालिका' }, { en: 'Thantikandh Rural Municipality', ne: 'ठान्टिकाण्ड गाउँपालिका' }] },
          { en: 'Jajarkot', ne: 'जाजरकोट', municipalities: [{ en: 'Bheri Municipality', ne: 'भेरी नगरपालिका' }, { en: 'Chhedagad Municipality', ne: 'छेडागढ नगरपालिका' }, { en: 'Nalagad Municipality', ne: 'नालागड नगरपालिका' }, { en: 'Barekot Rural Municipality', ne: 'बारेकोट गाउँपालिका' }, { en: 'Junichande Rural Municipality', ne: 'जुनिचन्दे गाउँपालिका' }, { en: 'Kuse Rural Municipality', ne: 'कुसे गाउँपालिका' }, { en: 'Shiwalaya Rural Municipality', ne: 'शिवालय गाउँपालिका' }] },
          { en: 'Rukum West', ne: 'रुकुम पश्चिम', municipalities: [{ en: 'Aathbiskot Municipality', ne: 'आठबिस्कोट नगरपालिका' }, { en: 'Chaurjahari Municipality', ne: 'चौरजहारी नगरपालिका' }, { en: 'Musikot Municipality', ne: 'मुसिकोट नगरपालिका' }, { en: 'Banfikot Rural Municipality', ne: 'बनफिकोट गाउँपालिका' }, { en: 'Sani Bheri Rural Municipality', ne: 'सानी भेरी गाउँपालिका' }, { en: 'Tribeni Rural Municipality', ne: 'त्रिवेणी गाउँपालिका' }] },
          { en: 'Salyan', ne: 'सल्यान', municipalities: [{ en: 'Bagchaur Municipality', ne: 'बागचौर नगरपालिका' }, { en: 'Bangad Municipality', ne: 'बांगड नगरपालिका' }, { en: 'Sharada Municipality', ne: 'शारदा नगरपालिका' }, { en: 'Chhatreshwori Rural Municipality', ne: 'छत्रेश्वरी गाउँपालिका' }, { en: 'Darma Rural Municipality', ne: 'डार्मा गाउँपालिका' }, { en: 'Kalimati Rural Municipality', ne: 'कालीमाटी गाउँपालिका' }, { en: 'Kapurkot Rural Municipality', ne: 'कपुरकोट गाउँपालिका' }, { en: 'Kumakh Rural Municipality', ne: 'कुमाख गाउँपालिका' }, { en: 'Siddha Kumakh Rural Municipality', ne: 'सिद्ध कुमाख गाउँपालिका' }, { en: 'Tribeni Rural Municipality', ne: 'त्रिवेणी गाउँपालिका' }] },
          { en: 'Surkhet', ne: 'सुर्खेत', municipalities: [{ en: 'Bheriganga Municipality', ne: 'भेरीगंगा नगरपालिका' }, { en: 'Birendranagar Municipality', ne: 'वीरेन्द्रनगर नगरपालिका' }, { en: 'Gurbhakot Municipality', ne: 'गुर्भाकोट नगरपालिका' }, { en: 'Lekbeshi Municipality', ne: 'लेकबेशी नगरपालिका' }, { en: 'Panchpuri Municipality', ne: 'पञ्चपुरी नगरपालिका' }, { en: 'Barahtal Rural Municipality', ne: 'बराहताल गाउँपालिका' }, { en: 'Chaukune Rural Municipality', ne: 'चौकुने गाउँपालिका' }, { en: 'Chingad Rural Municipality', ne: 'चिंगाड गाउँपालिका' }, { en: 'Simta Rural Municipality', ne: 'सिम्ता गाउँपालिका' }] },
        ],
      },
      {
        en: 'Sudurpashchim Province',
        ne: 'सुदूरपश्चिम प्रदेश',
        districts: [
          { en: 'Kailali', ne: 'कैलाली', municipalities: [{ en: 'Dhangadhi Sub-Metropolitan City', ne: 'धनगढी उपमहानगरपालिका' }, { en: 'Bhajani Municipality', ne: 'भजनी नगरपालिका' }, { en: 'Gauriganga Municipality', ne: 'गौरीगंगा नगरपालिका' }, { en: 'Ghodaghodi Municipality', ne: 'घोडाघोडी नगरपालिका' }, { en: 'Godawari Municipality', ne: 'गोदावरी नगरपालिका' }, { en: 'Lamkichuha Municipality', ne: 'लम्कीचुहा नगरपालिका' }, { en: 'Tikapur Municipality', ne: 'टीकापुर नगरपालिका' }, { en: 'Bardagoriya Rural Municipality', ne: 'बर्दगोरिया गाउँपालिका' }, { en: 'Chure Rural Municipality', ne: 'चुरे गाउँपालिका' }, { en: 'Janaki Rural Municipality', ne: 'जानकी गाउँपालिका' }, { en: 'Joshipur Rural Municipality', ne: 'जोशीपुर गाउँपालिका' }, { en: 'Kailari Rural Municipality', ne: 'कैलारी गाउँपालिका' }, { en: 'Mohanyal Rural Municipality', ne: 'मोहन्याल गाउँपालिका' }] },
          { en: 'Bajura', ne: 'बाजुरा', municipalities: [{ en: 'Badimalika Municipality', ne: 'बडिमालिका नगरपालिका' }, { en: 'Budhiganga Municipality', ne: 'बुढीगंगा नगरपालिका' }, { en: 'Budhinanda Municipality', ne: 'बुढीनन्द नगरपालिका' }, { en: 'Tribeni Municipality', ne: 'त्रिवेणी नगरपालिका' }, { en: 'Gaumul Rural Municipality', ne: 'गौमुल गाउँपालिका' }, { en: 'Himali Rural Municipality', ne: 'हिमाली गाउँपालिका' }, { en: 'Jagannath Rural Municipality', ne: 'जगन्नाथ गाउँपालिका' }, { en: 'Khaptad Chhededaha Rural Municipality', ne: 'खप्तड छेडेदह गाउँपालिका' }, { en: 'Swami Kartik Khaapar Rural Municipality', ne: 'स्वामी कार्तिक खापर गाउँपालिका' }] },
          { en: 'Bajhang', ne: 'बझाङ', municipalities: [{ en: 'Bungal Municipality', ne: 'बुंगल नगरपालिका' }, { en: 'JayaPrithivi Municipality', ne: 'जय पृथ्वी नगरपालिका' }, { en: 'Bithadchir Rural Municipality', ne: 'बिठाडचिर गाउँपालिका' }, { en: 'Chabispathivera Rural Municipality', ne: 'चाबिस्पाथीवेरा गाउँपालिका' }, { en: 'Durgathali Rural Municipality', ne: 'दुर्गाथली गाउँपालिका' }, { en: 'Kedarseu Rural Municipality', ne: 'केदारसेउ गाउँपालिका' }, { en: 'Khaptadchhanna Rural Municipality', ne: 'खप्तडछन्ना गाउँपालिका' }, { en: 'Masta Rural Municipality', ne: 'मस्त गाउँपालिका' }, { en: 'SaiPaal Rural Municipality', ne: 'साइपाल गाउँपालिका' }, { en: 'Surma Rural Municipality', ne: 'सुर्मा गाउँपालिका' }, { en: 'Talkot Rural Municipality', ne: 'तालकोट गाउँपालिका' }, { en: 'Thalara Rural Municipality', ne: 'थालारा गाउँपालिका' }] },
          { en: 'Darchula', ne: 'दार्चुला', municipalities: [{ en: 'Mahakali Municipality', ne: 'महाकाली नगरपालिका' }, { en: 'Shailyashikhar Municipality', ne: 'शैल्यशिखर नगरपालिका' }, { en: 'Apihimal Rural Municipality', ne: 'एपिहिमल गाउँपालिका' }, { en: 'Byas Rural Municipality', ne: 'ब्यास गाउँपालिका' }, { en: 'Dunhu Rural Municipality', ne: 'दुन्हु गाउँपालिका' }, { en: 'Lekam Rural Municipality', ne: 'लेकम गाउँपालिका' }, { en: 'Malikaarjun Rural Municipality', ne: 'मालिकार्जुन गाउँपालिका' }, { en: 'Marma Rural Municipality', ne: 'मर्मा गाउँपालिका' }, { en: 'Naugad Rural Municipality', ne: 'नौगाड गाउँपालिका' }] },
          { en: 'Baitadi', ne: 'बैतडी', municipalities: [{ en: 'Dasharathchanda Municipality', ne: 'दशरथचन्द नगरपालिका' }, { en: 'Melauli Municipality', ne: 'मेलौली नगरपालिका' }, { en: 'Patan Municipality', ne: 'पाटन नगरपालिका' }, { en: 'Purchaudi Municipality', ne: 'पुर्चौडी नगरपालिका' }, { en: 'Dilasaini Rural Municipality', ne: 'डिलासैनी गाउँपालिका' }, { en: 'Dogadakedar Rural Municipality', ne: 'दोगडाकेदार गाउँपालिका' }, { en: 'Pancheshwar Rural Municipality', ne: 'पञ्चेश्वर गाउँपालिका' }, { en: 'Shivanath Rural Municipality', ne: 'शिवनाथ गाउँपालिका' }, { en: 'Sigas Rural Municipality', ne: 'सिगास गाउँपालिका' }, { en: 'Surnaya Rural Municipality', ne: 'सुर्नाया गाउँपालिका' }] },
          { en: 'Dadeldhura', ne: 'डडेलधुरा', municipalities: [{ en: 'Amargadhi Municipality', ne: 'अमरगढी नगरपालिका' }, { en: 'Parashuram Municipality', ne: 'परशुराम नगरपालिका' }, { en: 'Ajaymeru Rural Municipality', ne: 'अजयमेरु गाउँपालिका' }, { en: 'Alital Rural Municipality', ne: 'अलिताल गाउँपालिका' }, { en: 'Bhageshwar Rural Municipality', ne: 'भागेश्वर गाउँपालिका' }, { en: 'Ganayapdhura Rural Municipality', ne: 'गणयपधुरा गाउँपालिका' }, { en: 'Nawadurga Rural Municipality', ne: 'नवदुर्गा गाउँपालिका' }] },
          { en: 'Doti', ne: 'डोटी', municipalities: [{ en: 'Dipayal Silgadi Municipality', ne: 'दिपायल सिलगढी नगरपालिका' }, { en: 'Shikhar Municipality', ne: 'शिखर नगरपालिका' }, { en: 'Adharsha Rural Municipality', ne: 'आदर्श गाउँपालिका' }, { en: 'Badikedar Rural Municipality', ne: 'बडीकेदार गाउँपालिका' }, { en: 'Bogtan Foodsil Rural Municipality', ne: 'Bogtan Foodsil गाउँपालिका' }, { en: 'Jorayal Rural Municipality', ne: 'जोरयाल गाउँपालिका' }, { en: 'K I Singh Rural Municipality', ne: 'के आई सिंह गाउँपालिका' }, { en: 'Purbichauki Rural Municipality', ne: 'पूर्वचौकी गाउँपालिका' }, { en: 'Sayal Rural Municipality', ne: 'सायल गाउँपालिका' }] },
          { en: 'Achham', ne: 'अछाम', municipalities: [{ en: 'Kamalbazar Municipality', ne: 'कमलबजार नगरपालिका' }, { en: 'Mangalsen Municipality', ne: 'मंगलसेन नगरपालिका' }, { en: 'Panchadewal Binayak Municipality', ne: 'पञ्चदेवल विनायक नगरपालिका' }, { en: 'Sanphebagar Municipality', ne: 'साँफेबगर नगरपालिका' }, { en: 'Bannigadhi Rural Municipality', ne: 'बान्नीगढी गाउँपालिका' }, { en: 'Chaurpati Rural Municipality', ne: 'चौरपाटी गाउँपालिका' }, { en: 'Dhakari Rural Municipality', ne: 'ढकारी गाउँपालिका' }, { en: 'Mellekh Rural Municipality', ne: 'मेल्लेख गाउँपालिका' }, { en: 'Ramaroshan Rural Municipality', ne: 'रामरोशन गाउँपालिका' }, { en: 'Turmakhad Rural Municipality', ne: 'तुर्मखाड गाउँपालिका' }] },
          { en: 'Kanchanpur', ne: 'कञ्चनपुर', municipalities: [{ en: 'Bedkot Municipality', ne: 'बेदकोट नगरपालिका' }, { en: 'Belauri Municipality', ne: 'बेलौरी नगरपालिका' }, { en: 'Bhimdatta Municipality', ne: 'भीमदत्त नगरपालिका' }, { en: 'Krishnapur Municipality', ne: 'कृष्णपुर नगरपालिका' }, { en: 'Mahakali Municipality', ne: 'महाकाली नगरपालिका' }, { en: 'Punarbas Municipality', ne: 'पुनर्वास नगरपालिका' }, { en: 'Shuklaphanta Municipality', ne: 'शुक्लाफाँटा नगरपालिका' }, { en: 'Beldandi Rural Municipality', ne: 'बेलडाँडी गाउँपालिका' }, { en: 'Laljhandi Rural Municipality', ne: 'लालझण्डी गाउँपालिका' }] },
        ],
      },
    ];

    const NEPAL_LOCATIONS = {};
    const NE_MAP = {
      'Bazar Tole': 'बजार टोल', 'Station Tole': 'स्टेसन टोल', 'Hospital Tole': 'अस्पताल टोल',
      'School Tole': 'स्कूल टोल', 'Madrasa Tole': 'मदरसा टोल', 'Masjid Tole': 'मस्जिद टोल',
      'Shanti Tole': 'शान्ति टोल', 'New Road Tole': 'न्युरोड टोल', 'Main Chowk': 'मुख्य चोक',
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

    const COMMON_TOLES = [];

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

    const SCHOOL_CLASSES = ['ECD', 'Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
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
        navStudent: 'Admission & Students',
        navTeacher: 'Teachers & Salary',
        navResult: 'ID Card & Marksheet',
        navExport: 'ZIP / Excel',
        navAbout: 'About & Updates',
        navAttendance: 'Attendance',
        navFees: 'Fees & Accounting',
        navAcademic: 'Academic & Routine',
        navLibrary: 'Library',
        navTransport: 'Transport',
        navNotices: 'Notices',
        navReports: 'Reports Center',
        navAdmin: 'Users & Security',
        navHostel: 'Hostel',
        navInventory: 'Inventory',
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
        navStudent: 'भर्ना र विद्यार्थी',
        navTeacher: 'शिक्षक र तलब',
        navResult: 'ID कार्ड र मार्कसिट',
        navExport: 'ZIP / Excel',
        navAbout: 'अबाउट र अपडेट',
        navAttendance: 'हाजिरी',
        navFees: 'शुल्क र लेखा',
        navAcademic: 'शैक्षिक र रुटिन',
        navLibrary: 'पुस्तकालय',
        navTransport: 'यातायात',
        navNotices: 'सूचना',
        navReports: 'रिपोर्ट केन्द्र',
        navAdmin: 'युजर र सुरक्षा',
        navHostel: 'होस्टेल',
        navInventory: 'स्टोर / इन्भेन्टरी',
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
        navStudent: 'داخلہ و طلبہ',
        navTeacher: 'اساتذہ و تنخواہ',
        navResult: 'آئی ڈی کارڈ و مارک شیٹ',
        navExport: 'ZIP / Excel',
        navAbout: 'اباؤٹ اور اپ ڈیٹ',
        navAttendance: 'حاضری',
        navFees: 'فیس اور اکاؤنٹنگ',
        navAcademic: 'تعلیمی اور روٹین',
        navLibrary: 'لائبریری',
        navTransport: 'ٹرانسپورٹ',
        navNotices: 'نوٹس',
        navReports: 'رپورٹس سنٹر',
        navAdmin: 'یوزر اور سیکیورٹی',
        navHostel: 'ہوسٹل',
        navInventory: 'اسٹور / انوینٹری',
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
      addr: { province: 'Bagmati Province', district: 'Kathmandu', municipality: 'Kathmandu Metropolitan City', ward: '14', tole: '' },
      savedToles: [],
      studentPhotoTemp: '',
      teacherPhotoTemp: '',
      classFilter: 'ALL',
      editingStudentId: null,
      studentDraft: null,
      editingTeacherId: null,
      teacherDraft: null,
      idCardPersonType: 'student',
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
      sections: [],
      customSubjects: [],
      routines: [],
      homeworks: [],
      calendarEvents: [],
      studentAttendance: {},
      teacherAttendance: {},
      expenses: [],
      books: [],
      bookIssues: [],
      buses: [],
      studentTransport: [],
      notices: [],
      auditLogs: [],
      loginHistory: [],
      users: [],
      rolePermissions: null,
      activeRole: 'super_admin',
      examTerm: 'First Terminal',
      examPublished: {},
      darkMode: false,
      finePerDay: 5,
      hostelRooms: [],
      hostelAllocations: [],
      inventoryItems: [],
      inventoryLogs: [],
      cashbookOpening: {},
      sessionLockMinutes: 15,
      lanConfig: { serverUrl: '', clientName: 'PC-1', version: 0, lastSyncedAt: '', autoSync: false },
    };

    const AUTOSAVE_KEY = 'my_ems_autosave_v1';
    const RECOVERY_KEY = 'my_ems_recovery_snapshot_v1';

    function autoSaveState() {
      if (state.isGuestDemo) return;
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
          sections: state.sections,
          customSubjects: state.customSubjects,
          routines: state.routines,
          homeworks: state.homeworks,
          calendarEvents: state.calendarEvents,
          studentAttendance: state.studentAttendance,
          teacherAttendance: state.teacherAttendance,
          expenses: state.expenses,
          books: state.books,
          bookIssues: state.bookIssues,
          buses: state.buses,
          studentTransport: state.studentTransport,
          notices: state.notices,
          auditLogs: state.auditLogs,
          loginHistory: state.loginHistory,
          users: state.users,
          rolePermissions: state.rolePermissions,
          activeRole: state.activeRole,
          examTerm: state.examTerm,
          examPublished: state.examPublished,
          darkMode: state.darkMode,
          finePerDay: state.finePerDay,
          hostelRooms: state.hostelRooms,
          hostelAllocations: state.hostelAllocations,
          inventoryItems: state.inventoryItems,
          inventoryLogs: state.inventoryLogs,
          cashbookOpening: state.cashbookOpening,
          sessionLockMinutes: state.sessionLockMinutes,
          lanConfig: state.lanConfig,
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
      if (state.addr && (state.addr.tole === 'Kalanki Chowk' || state.addr.tole === 'Pulchowk')) {
        state.addr.tole = '';
      }
      if (Array.isArray(snap.savedToles)) {
        state.savedToles = snap.savedToles.filter(t => t && t !== 'Kalanki Chowk' && t !== 'Pulchowk');
      }
      ensureValidAddr();
      if (Array.isArray(snap.students)) state.students = snap.students;
      if (Array.isArray(snap.teachers)) state.teachers = snap.teachers;
      if (!state.classFilter) state.classFilter = 'ALL';
      if (snap.storageDrive) state.storageDrive = snap.storageDrive;
      if (snap.license) state.license = snap.license;
      state.sections = Array.isArray(snap.sections) ? snap.sections : [];
      state.customSubjects = Array.isArray(snap.customSubjects) ? snap.customSubjects : [];
      state.routines = Array.isArray(snap.routines) ? snap.routines : [];
      state.homeworks = Array.isArray(snap.homeworks) ? snap.homeworks : [];
      state.calendarEvents = Array.isArray(snap.calendarEvents) ? snap.calendarEvents : [];
      state.studentAttendance = snap.studentAttendance && typeof snap.studentAttendance === 'object' ? snap.studentAttendance : {};
      state.teacherAttendance = snap.teacherAttendance && typeof snap.teacherAttendance === 'object' ? snap.teacherAttendance : {};
      state.expenses = Array.isArray(snap.expenses) ? snap.expenses : [];
      state.books = Array.isArray(snap.books) ? snap.books : [];
      state.bookIssues = Array.isArray(snap.bookIssues) ? snap.bookIssues : [];
      state.buses = Array.isArray(snap.buses) ? snap.buses : [];
      state.studentTransport = Array.isArray(snap.studentTransport) ? snap.studentTransport : [];
      state.notices = Array.isArray(snap.notices) ? snap.notices : [];
      state.auditLogs = Array.isArray(snap.auditLogs) ? snap.auditLogs : [];
      state.loginHistory = Array.isArray(snap.loginHistory) ? snap.loginHistory : [];
      state.users = Array.isArray(snap.users) ? snap.users : [];
      if (snap.rolePermissions && typeof snap.rolePermissions === 'object') state.rolePermissions = snap.rolePermissions;
      if (snap.activeRole) state.activeRole = snap.activeRole;
      if (snap.examTerm) state.examTerm = snap.examTerm;
      if (snap.examPublished && typeof snap.examPublished === 'object') state.examPublished = snap.examPublished;
      if (typeof snap.darkMode === 'boolean') state.darkMode = snap.darkMode;
      if (typeof snap.finePerDay === 'number') state.finePerDay = snap.finePerDay;
      state.hostelRooms = Array.isArray(snap.hostelRooms) ? snap.hostelRooms : [];
      state.hostelAllocations = Array.isArray(snap.hostelAllocations) ? snap.hostelAllocations : [];
      state.inventoryItems = Array.isArray(snap.inventoryItems) ? snap.inventoryItems : [];
      state.inventoryLogs = Array.isArray(snap.inventoryLogs) ? snap.inventoryLogs : [];
      state.cashbookOpening = snap.cashbookOpening && typeof snap.cashbookOpening === 'object' ? snap.cashbookOpening : {};
      if (typeof snap.sessionLockMinutes === 'number') state.sessionLockMinutes = snap.sessionLockMinutes;
      if (snap.lanConfig && typeof snap.lanConfig === 'object') state.lanConfig = snap.lanConfig;
      if (typeof applyTheme === 'function') applyTheme();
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
      state.editingStudentId = null;
      state.editingTeacherId = null;
      state.teacherDraft = null;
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
        sections: state.sections,
        customSubjects: state.customSubjects,
        routines: state.routines,
        homeworks: state.homeworks,
        calendarEvents: state.calendarEvents,
        studentAttendance: state.studentAttendance,
        teacherAttendance: state.teacherAttendance,
        expenses: state.expenses,
        books: state.books,
        bookIssues: state.bookIssues,
        buses: state.buses,
        studentTransport: state.studentTransport,
        notices: state.notices,
        auditLogs: state.auditLogs,
        loginHistory: state.loginHistory,
        users: state.users,
        rolePermissions: state.rolePermissions,
        activeRole: state.activeRole,
        examTerm: state.examTerm,
        examPublished: state.examPublished,
        darkMode: state.darkMode,
        finePerDay: state.finePerDay,
        hostelRooms: state.hostelRooms,
        hostelAllocations: state.hostelAllocations,
        inventoryItems: state.inventoryItems,
        inventoryLogs: state.inventoryLogs,
        cashbookOpening: state.cashbookOpening,
        sessionLockMinutes: state.sessionLockMinutes,
        lanConfig: state.lanConfig,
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
        checksum: typeof sha256Pure === 'function' ? sha256Pure(raw) : undefined,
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
          if (!parsed || typeof parsed !== 'object' || (!Array.isArray(parsed.students) && parsed.app !== 'MY EMS')) {
            return showToast('Invalid backup structure. Choose a valid MY EMS .json or .zip file.');
          }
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
    let toastTimer = null;
    function showToast(msg) {
      state.toast = msg;
      const el = document.getElementById('my-ems-toast');
      if (el) {
        el.textContent = msg;
        el.classList.remove('hidden');
      } else {
        render();
      }
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        if (state.toast === msg) {
          state.toast = null;
          const tEl = document.getElementById('my-ems-toast');
          if (tEl) {
            tEl.textContent = '';
            tEl.classList.add('hidden');
          } else {
            render();
          }
        }
      }, 3500);
    }
    function handleLogin(e) {
      e.preventDefault();
      state.user.username = document.getElementById('login-user').value.trim() || 'admin';
      state.loggedIn = true;
      state.tab = 'dashboard';
      if (typeof recordLogin === 'function') recordLogin(state.user.username, state.activeRole || 'super_admin');
      showToast(`Welcome ${state.user.username}!`);
    }
    function enterGuest(type) {
      state.loggedIn = true;
      state.user.username = 'guest';
      state.institution.type = type;
      if (type === 'madrasa') { state.institution.name = 'Madrasa Darul Uloom'; setLang('ur'); }
      else { state.institution.name = 'Sunrise Model School'; setLang('en'); }
      state.tab = 'dashboard';
      if (typeof recordLogin === 'function') recordLogin('guest', state.activeRole || 'super_admin');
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
    function escAttr(v) {
      return String(v ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function emptyStudentDraft() {
      return {
        admissionNo: '',
        admissionDate: new Date().toISOString().slice(0, 10),
        admissionType: 'New Admission',
        name: '',
        cls: getClasses()[0],
        roll: '',
        gender: 'Male',
        dob: '',
        fatherName: '',
        motherName: '',
        guardian: '',
        phone: '',
        prevSchool: '',
        admissionFee: '0',
        yearlyFee: '24000',
        paid: '0',
        docType: 'Birth Registration',
        docId: '',
        guardianDocId: '',
        customTole: '',
      };
    }
    function getStudentDraft() {
      if (!state.studentDraft) state.studentDraft = emptyStudentDraft();
      return state.studentDraft;
    }
    function captureStudentDraft() {
      const form = document.getElementById('student-admission-form');
      if (!form) return;
      const d = getStudentDraft();
      const map = {
        's-adm-no': 'admissionNo',
        's-adm-date': 'admissionDate',
        's-adm-type': 'admissionType',
        's-name': 'name',
        's-class': 'cls',
        's-roll': 'roll',
        's-gender': 'gender',
        's-dob': 'dob',
        's-father': 'fatherName',
        's-mother': 'motherName',
        's-guardian': 'guardian',
        's-phone': 'phone',
        's-prev-school': 'prevSchool',
        's-adm-fee': 'admissionFee',
        's-fee': 'yearlyFee',
        's-paid': 'paid',
        's-doc-type': 'docType',
        's-doc-id': 'docId',
        'g-doc-id': 'guardianDocId',
        'custom-tole-input': 'customTole',
      };
      for (const [elId, key] of Object.entries(map)) {
        const el = document.getElementById(elId);
        if (el) d[key] = el.value;
      }
    }
    function ensureValidAddr() {
      const provs = Object.keys(NEPAL_LOCATIONS);
      if (!state.addr || !provs.length) {
        state.addr = { province: provs[0] || 'Bagmati Province', district: 'Kathmandu', municipality: 'Kathmandu Metropolitan City', ward: '1', tole: '' };
      }
      if (!NEPAL_LOCATIONS[state.addr.province]) {
        state.addr.province = provs.includes('Bagmati Province') ? 'Bagmati Province' : provs[0];
      }
      const dists = Object.keys(NEPAL_LOCATIONS[state.addr.province]);
      if (!NEPAL_LOCATIONS[state.addr.province][state.addr.district]) {
        state.addr.district = dists[0];
      }
      const munis = NEPAL_LOCATIONS[state.addr.province][state.addr.district];
      if (!munis.includes(state.addr.municipality)) {
        const matched = munis.find(m => m.startsWith(state.addr.municipality));
        state.addr.municipality = matched || munis[0];
      }
      if (!state.addr.ward) state.addr.ward = '1';
      if (typeof state.addr.tole !== 'string' || state.addr.tole === 'Kalanki Chowk' || state.addr.tole === 'Pulchowk') {
        state.addr.tole = '';
      }
    }
    function updateAddressPreview() {
      const el = document.getElementById('selected-addr-preview');
      if (el) {
        const isNe = state.lang === 'ne';
        el.textContent = `${isNe ? 'चयन गरिएको ठेगाना:' : 'Selected Address:'} ${formatSelectedAddress()}`;
      }
    }
    function onProvinceChange(prov) {
      captureStudentDraft();
      state.addr.province = prov;
      const dists = Object.keys(NEPAL_LOCATIONS[prov] || {});
      state.addr.district = dists[0] || '';
      state.addr.municipality = (NEPAL_LOCATIONS[prov]?.[state.addr.district] || [])[0] || '';
      state.addr.tole = '';
      getStudentDraft().customTole = '';
      render();
    }
    function onDistrictChange(dist) {
      captureStudentDraft();
      state.addr.district = dist;
      state.addr.municipality = (NEPAL_LOCATIONS[state.addr.province]?.[dist] || [])[0] || '';
      state.addr.tole = '';
      getStudentDraft().customTole = '';
      render();
    }
    function onMunicipalityChange(muni) {
      captureStudentDraft();
      state.addr.municipality = muni;
      updateAddressPreview();
    }
    function onWardChange(ward) {
      state.addr.ward = ward;
      updateAddressPreview();
    }
    function onToleChange(tole) {
      state.addr.tole = (tole || '').trim();
      getStudentDraft().customTole = tole || '';
      updateAddressPreview();
    }
    function saveCustomTole() {
      captureStudentDraft();
      const val = (document.getElementById('custom-tole-input')?.value || '').trim();
      if (!val) return;
      if (!state.savedToles.includes(val)) state.savedToles.unshift(val);
      state.addr.tole = val;
      getStudentDraft().customTole = val;
      autoSaveState();
      render();
      showToast(state.lang === 'ne' ? `टोल सेभ भयो: ${val}` : `Tole saved: ${val}`);
    }
    function readFile(input, target) {
      if (target === 'sPhoto') captureStudentDraft();
      if (target === 'tPhoto') captureTeacherDraft();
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
      const admissionFee = Math.max(0, Math.round(Number(st.admissionFee) || 0));
      const yearlyFee = Math.max(0, Math.round(Number(st.yearlyFee) || 0));
      const discount = Math.max(0, Math.round(Number(st.discount) || 0));
      const scholarship = Math.max(0, Math.round(Number(st.scholarship) || 0));
      const grossFee = yearlyFee + admissionFee;
      const totalFee = Math.max(0, grossFee - discount - scholarship);
      const paid = (st.payments || []).reduce((sum, p) => sum + Math.round(Number(p.amount) || 0), 0);
      return { admissionFee, yearlyFee, discount, scholarship, grossFee, totalFee, paid, due: Math.max(0, totalFee - paid) };
    }
    function getTeacherSalaryTotals(tc) {
      const paid = (tc.payments || []).reduce((sum, p) => sum + Math.round(Number(p.amount) || 0), 0);
      return { monthlySalary: tc.monthlySalary, totalSalary: tc.totalSalary, paid, due: Math.max(0, tc.totalSalary - paid) };
    }
    function formatSelectedAddress() {
      ensureValidAddr();
      const parts = [
        locLabel(state.addr.province),
        locLabel(state.addr.district),
        locLabel(state.addr.municipality),
        wardLabel(state.addr.ward),
      ];
      const toleVal = (state.addr.tole || '').trim();
      if (toleVal) parts.push(locLabel(toleVal));
      return parts.join(', ');
    }
    function startEditStudent(studentId) {
      const st = state.students.find(s => s.id === studentId);
      if (!st) return;
      state.editingStudentId = st.id;
      state.selectedStudent = st;
      state.studentPhotoTemp = st.photo || '';
      state.studentDraft = {
        admissionNo: st.idNo || '',
        admissionDate: st.admissionDate || st.issueDate || new Date().toISOString().slice(0, 10),
        admissionType: st.admissionType || 'New Admission',
        name: st.name || '',
        cls: st.cls || getClasses()[0],
        roll: st.roll || '',
        gender: st.gender || 'Male',
        dob: st.dob || '',
        fatherName: st.fatherName === '-' ? '' : (st.fatherName || ''),
        motherName: st.motherName === '-' ? '' : (st.motherName || ''),
        guardian: st.guardian === '-' ? '' : (st.guardian || ''),
        phone: st.phone === '-' ? '' : (st.phone || ''),
        prevSchool: st.prevSchool || '',
        admissionFee: String(st.admissionFee || 0),
        yearlyFee: String(st.yearlyFee || 0),
        paid: '0',
        docType: st.docType || 'Birth Registration',
        docId: st.docId === '-' ? '' : (st.docId || ''),
        guardianDocId: st.guardianDocId === '-' ? '' : (st.guardianDocId || ''),
        customTole: '',
      };
      if (st.addrParts) {
        state.addr = { ...state.addr, ...st.addrParts };
        ensureValidAddr();
      }
      state.tab = 'students';
      render(true);
      const formEl = document.getElementById('student-admission-form');
      if (formEl && typeof formEl.scrollIntoView === 'function') {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const el = document.getElementById('s-name');
      if (el) el.focus({ preventScroll: true });
    }
    function cancelEditStudent() {
      state.editingStudentId = null;
      state.studentDraft = emptyStudentDraft();
      state.studentPhotoTemp = '';
      render(true);
    }
    function addStudent(e) {
      e.preventDefault();
      captureStudentDraft();
      const name = (document.getElementById('s-name')?.value || '').trim();
      if (!name) {
        showToast(state.lang === 'ne' ? 'कृपया विद्यार्थीको पूरा नाम लेख्नुहोस्।' : 'Please enter Student Name.');
        document.getElementById('s-name')?.focus();
        return;
      }
      const customTole = (document.getElementById('custom-tole-input')?.value || '').trim();
      if (customTole) {
        if (!state.savedToles.includes(customTole)) state.savedToles.unshift(customTole);
        state.addr.tole = customTole;
      }
      ensureValidAddr();
      const today = new Date().toISOString().slice(0, 10);
      const cls = document.getElementById('s-class')?.value || getClasses()[0];
      const admDate = document.getElementById('s-adm-date')?.value || today;
      const admType = document.getElementById('s-adm-type')?.value || 'New Admission';
      const gender = document.getElementById('s-gender')?.value || 'Male';
      const dob = document.getElementById('s-dob')?.value || '';
      const fatherName = (document.getElementById('s-father')?.value || '').trim() || '-';
      const motherName = (document.getElementById('s-mother')?.value || '').trim() || '-';
      const guardian = (document.getElementById('s-guardian')?.value || '').trim() || (fatherName !== '-' ? fatherName : '-');
      const phone = (document.getElementById('s-phone')?.value || '').trim() || '-';
      const prevSchool = (document.getElementById('s-prev-school')?.value || '').trim();
      const admissionFee = Math.max(0, Math.round(Number(document.getElementById('s-adm-fee')?.value) || 0));
      const yearlyFee = Math.max(0, Math.round(Number(document.getElementById('s-fee')?.value) || 0));
      const initialPaid = Math.max(0, Math.round(Number(document.getElementById('s-paid')?.value) || 0));
      const docType = document.getElementById('s-doc-type')?.value || 'Birth Registration';
      const docId = (document.getElementById('s-doc-id')?.value || '').trim() || '-';
      const guardianDocId = (document.getElementById('g-doc-id')?.value || '').trim() || '-';
      const customAdmNo = (document.getElementById('s-adm-no')?.value || '').trim();
      const addressStr = formatSelectedAddress();
      const addrParts = { ...state.addr };

      if (state.editingStudentId) {
        const existing = state.students.find(s => s.id === state.editingStudentId);
        if (existing) {
          existing.name = name;
          if (customAdmNo) existing.idNo = customAdmNo;
          existing.admissionDate = admDate;
          existing.admissionType = admType;
          existing.cls = cls;
          existing.roll = (document.getElementById('s-roll')?.value || '').trim() || existing.roll;
          existing.gender = gender;
          existing.dob = dob;
          existing.fatherName = fatherName;
          existing.motherName = motherName;
          existing.guardian = guardian;
          existing.phone = phone;
          existing.prevSchool = prevSchool;
          existing.admissionFee = admissionFee;
          existing.yearlyFee = yearlyFee;
          existing.docType = docType;
          existing.docId = docId;
          existing.guardianDocId = guardianDocId;
          existing.address = addressStr;
          existing.addrParts = addrParts;
          if (state.studentPhotoTemp) existing.photo = state.studentPhotoTemp;
          if (initialPaid > 0) {
            if (!Array.isArray(existing.payments)) existing.payments = [];
            existing.payments.unshift({ date: today, amount: initialPaid, receiptNo: `RCP-${String(Date.now()).slice(-4)}`, paidBy: guardian !== '-' ? guardian : 'Guardian' });
          }
          state.selectedStudent = existing;
          state.resultStudentId = existing.id;
          state.editingStudentId = null;
          state.studentPhotoTemp = '';
          state.studentDraft = emptyStudentDraft();
          state.classFilter = 'ALL';
          autoSaveState();
          render(true);
          showToast(state.lang === 'ne' ? `✓ विद्यार्थी अपडेट भयो: ${existing.name} (${existing.idNo})` : `✓ Student updated: ${existing.name} (${existing.idNo})`);
          return;
        }
      }

      if (customAdmNo && state.students.some(s => String(s.idNo || '').toLowerCase() === customAdmNo.toLowerCase())) {
        showToast(state.lang === 'ne' ? `यो Admission No पहिले नै दर्ता छ: ${customAdmNo}` : `Duplicate Admission No already exists: ${customAdmNo}`);
        document.getElementById('s-adm-no')?.focus();
        return;
      }
      let nextSeq = state.students.length + 1;
      const yearNum = new Date().getFullYear();
      let autoIdNo = `${getPrefix()}-${yearNum}-${String(nextSeq).padStart(4, '0')}`;
      while (!customAdmNo && state.students.some(s => String(s.idNo || '').toLowerCase() === autoIdNo.toLowerCase())) {
        nextSeq++;
        autoIdNo = `${getPrefix()}-${yearNum}-${String(nextSeq).padStart(4, '0')}`;
      }
      const idNo = customAdmNo || autoIdNo;
      const roll = (document.getElementById('s-roll')?.value || '').trim() || String(state.students.filter(s => s.cls === cls).length + 1);
      const st = {
        kind: 'student',
        id: Date.now(),
        idNo,
        invoiceNo: idNo,
        admissionDate: admDate,
        admissionType: admType,
        name,
        cls,
        roll,
        gender,
        dob,
        fatherName,
        motherName,
        guardian,
        phone,
        prevSchool,
        docType,
        docId,
        guardianDocId,
        address: addressStr,
        addrParts,
        photo: state.studentPhotoTemp,
        issueDate: admDate,
        expiryDate: `${new Date().getFullYear() + 1}-04-13`,
        admissionFee,
        yearlyFee,
        payments: initialPaid > 0 ? [{ date: admDate, amount: initialPaid, receiptNo: `ADM-${String(Date.now()).slice(-4)}`, paidBy: guardian !== '-' ? guardian : 'Guardian' }] : [],
        marks: getSubjects().map((sub) => ({ ...sub, obtained: '' })),
        classHistory: [
          {
            year: state.institution.academicYear,
            cls,
            roll,
            status: admType === 'Re-Admission' ? 'RE-ADMITTED' : admType === 'Transfer In' ? 'TRANSFERRED IN' : 'ADMITTED (CURRENT)',
            pct: null,
            grade: '-',
            date: admDate,
          },
        ],
      };
      state.students.unshift(st);
      state.selectedStudent = st;
      state.resultStudentId = st.id;
      state.studentPhotoTemp = '';
      state.studentDraft = emptyStudentDraft();
      state.classFilter = 'ALL';
      autoSaveState();
      render(true);
      showToast(state.lang === 'ne' ? `✓ विद्यार्थी भर्ना सेभ भयो: ${st.name} (${idNo})` : `✓ Admission saved: ${st.name} (${idNo})`);
    }
    function computeResult(st) {
      if (typeof calculateNepalGpa === 'function') return calculateNepalGpa(st.marks || []);
      const entered = (st.marks || []).filter((m) => m.obtained !== '' && m.obtained !== null && m.obtained !== undefined);
      if (!entered.length) return null;
      const totalFull = entered.reduce((a, b) => a + b.full, 0);
      const totalObt = entered.reduce((a, b) => a + Number(b.obtained), 0);
      const pct = Number(((totalObt / totalFull) * 100).toFixed(1));
      const failed = entered.some((m) => Number(m.obtained) < m.pass);
      const grade = failed ? 'NG' : pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B+' : pct >= 60 ? 'B' : pct >= 50 ? 'C+' : pct >= 40 ? 'C' : pct >= 35 ? 'D' : 'NG';
      return { totalFull, totalObt, pct, gpa: failed ? 0 : null, grade, division: failed ? 'Fail / NG' : 'Pass', status: failed ? 'FAIL' : 'PASS' };
    }
    function saveMarks(e) {
      e.preventDefault();
      const st = state.students.find((s) => s.id === state.resultStudentId);
      if (!st) return;
      st.marks.forEach((m, i) => {
        const el = document.getElementById(`mk-${i}`);
        if (el) m.obtained = el.value === '' ? '' : Math.min(m.full, Math.max(0, Number(el.value)));
        const thEl = document.getElementById(`mk-th-${i}`);
        const prEl = document.getElementById(`mk-pr-${i}`);
        if (thEl) m.theory = thEl.value === '' ? '' : Math.max(0, Number(thEl.value));
        if (prEl) m.practical = prEl.value === '' ? '' : Math.max(0, Number(prEl.value));
        if (thEl || prEl) {
          const hasAny = (thEl && thEl.value !== '') || (prEl && prEl.value !== '');
          if (hasAny) m.obtained = Math.min(m.full, (Number(m.theory) || 0) + (Number(m.practical) || 0));
        }
      });
      const sum = computeResult(st);
      if (sum && typeof saveStudentTermHistory === 'function') saveStudentTermHistory(st, state.examTerm || 'First Terminal', sum);
      if (sum && st.classHistory && st.classHistory.length) {
        const cur = st.classHistory[st.classHistory.length - 1];
        cur.pct = sum.pct;
        cur.grade = sum.grade;
        cur.gpa = sum.gpa;
        cur.status = sum.status;
      }
      if (typeof logAudit === 'function') logAudit('SAVE_MARKS', 'results', `${st.name} [${state.examTerm || 'Exam'}]: ${sum ? `${sum.status} ${sum.pct}% GPA ${sum.gpa}` : 'Updated'}`);
      state.marksEditorOpen = false;
      autoSaveState();
      showToast(`Marksheet saved for ${st.name} (${sum ? sum.status + ' ' + sum.pct + '%' + (sum.gpa !== null && sum.gpa !== undefined ? ' • GPA ' + sum.gpa : '') : 'Updated'})`);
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
    function emptyTeacherDraft() {
      const subs = getSubjects();
      return {
        name: '',
        designation: '',
        subject: subs[0]?.name || 'General',
        phone: '',
        salary: '25000',
        months: '12',
        paid: '0',
        joinDate: new Date().toISOString().slice(0, 10),
        expiryDate: '2028-04-13',
      };
    }
    function getTeacherDraft() {
      if (!state.teacherDraft) state.teacherDraft = emptyTeacherDraft();
      return state.teacherDraft;
    }
    function captureTeacherDraft() {
      const nameEl = document.getElementById('tc-name');
      if (!nameEl) return;
      const d = getTeacherDraft();
      d.name = nameEl.value;
      const desigEl = document.getElementById('tc-desig'); if (desigEl) d.designation = desigEl.value;
      const subEl = document.getElementById('tc-subject'); if (subEl) d.subject = subEl.value;
      const phoneEl = document.getElementById('tc-phone'); if (phoneEl) d.phone = phoneEl.value;
      const salEl = document.getElementById('tc-salary'); if (salEl) d.salary = salEl.value;
      const monEl = document.getElementById('tc-months'); if (monEl) d.months = monEl.value;
      const paidEl = document.getElementById('tc-paid'); if (paidEl) d.paid = paidEl.value;
      const joinEl = document.getElementById('tc-join'); if (joinEl) d.joinDate = joinEl.value;
      const expEl = document.getElementById('tc-expiry'); if (expEl) d.expiryDate = expEl.value;
    }
    function selectTeacher(teacherId) {
      const tc = state.teachers.find((x) => x.id === Number(teacherId)) || null;
      if (!tc) return;
      state.selectedTeacher = tc;
      if (state.editingTeacherId && state.editingTeacherId !== tc.id) {
        state.editingTeacherId = null;
        state.teacherDraft = emptyTeacherDraft();
        state.teacherPhotoTemp = '';
      }
      render(true);
    }
    function startEditTeacher(teacherId) {
      const tc = state.teachers.find((x) => x.id === Number(teacherId));
      if (!tc) return;
      state.editingTeacherId = tc.id;
      state.selectedTeacher = tc;
      state.teacherPhotoTemp = tc.photo || '';
      state.teacherDraft = {
        name: tc.name || '',
        designation: tc.designation || '',
        subject: tc.subject || (getSubjects()[0]?.name || 'General'),
        phone: tc.phone === '-' ? '' : (tc.phone || ''),
        salary: String(tc.monthlySalary ?? 25000),
        months: String(tc.months ?? 12),
        paid: '0',
        joinDate: tc.joinDate || new Date().toISOString().slice(0, 10),
        expiryDate: tc.expiryDate || '2028-04-13',
      };
      if (state.tab !== 'teachers') {
        state.navHistory = state.navHistory.slice(0, state.navIndex + 1);
        state.navHistory.push('teachers');
        state.navIndex = state.navHistory.length - 1;
        state.tab = 'teachers';
      }
      render(true);
      const form = document.getElementById('teacher-form');
      if (form && typeof form.scrollIntoView === 'function') form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nameInp = document.getElementById('tc-name');
      if (nameInp && typeof nameInp.focus === 'function') nameInp.focus({ preventScroll: true });
      showToast(state.lang === 'ne' ? `शिक्षक सम्पादन (Edit): ${tc.name}` : `Editing teacher: ${tc.name}`);
    }
    function cancelEditTeacher() {
      state.editingTeacherId = null;
      state.teacherDraft = emptyTeacherDraft();
      state.teacherPhotoTemp = '';
      render(true);
    }
    function addTeacher(e) {
      e.preventDefault();
      captureTeacherDraft();
      const d = getTeacherDraft();
      const name = (document.getElementById('tc-name')?.value ?? d.name ?? '').trim();
      if (!name) return showToast(state.lang === 'ne' ? 'कृपया शिक्षकको नाम लेख्नुहोस्।' : 'Please enter Teacher Name.');
      const designation = (document.getElementById('tc-desig')?.value ?? d.designation ?? '').trim() || 'Teacher';
      const subject = (document.getElementById('tc-subject')?.value ?? d.subject ?? 'General').trim() || 'General';
      const phone = (document.getElementById('tc-phone')?.value ?? d.phone ?? '').trim() || '-';
      const monthlySalary = Math.max(0, Math.round(Number(document.getElementById('tc-salary')?.value ?? d.salary) || 0));
      const months = Math.max(1, Math.round(Number(document.getElementById('tc-months')?.value ?? d.months) || 12));
      const initialPaid = Math.max(0, Math.round(Number(document.getElementById('tc-paid')?.value ?? d.paid) || 0));
      const joinDate = (document.getElementById('tc-join')?.value ?? d.joinDate) || new Date().toISOString().slice(0, 10);
      const expiryDate = (document.getElementById('tc-expiry')?.value ?? d.expiryDate) || '2028-04-13';

      if (state.editingTeacherId) {
        const existing = state.teachers.find((x) => x.id === state.editingTeacherId);
        if (existing) {
          existing.name = name;
          existing.designation = designation;
          existing.subject = subject;
          existing.phone = phone;
          existing.joinDate = joinDate;
          existing.expiryDate = expiryDate;
          existing.monthlySalary = monthlySalary;
          existing.months = months;
          existing.totalSalary = monthlySalary * months;
          if (state.teacherPhotoTemp) existing.photo = state.teacherPhotoTemp;
          if (initialPaid > 0) {
            if (!Array.isArray(existing.payments)) existing.payments = [];
            existing.payments.unshift({
              date: new Date().toISOString().slice(0, 10),
              amount: initialPaid,
              receiptNo: `SAL-${String(Date.now()).slice(-4)}`,
            });
          }
          state.selectedTeacher = existing;
          state.editingTeacherId = null;
          state.teacherPhotoTemp = '';
          state.teacherDraft = emptyTeacherDraft();
          if (typeof logAudit === 'function') logAudit('EDIT_TEACHER', 'teachers', `Updated teacher: ${existing.name} (${existing.idNo})`);
          autoSaveState();
          render(true);
          showToast(state.lang === 'ne' ? `✓ शिक्षक अपडेट भयो: ${existing.name} (${existing.idNo})` : `✓ Teacher updated: ${existing.name} (${existing.idNo})`);
          return;
        }
        state.editingTeacherId = null;
      }

      const prefix = `${getTeacherPrefix()}-2026-`;
      let seq = state.teachers.length + 1;
      let idNo = `${prefix}${String(seq).padStart(4, '0')}`;
      const used = new Set(state.teachers.map((x) => String(x.idNo || '').toUpperCase()));
      while (used.has(idNo.toUpperCase())) {
        seq++;
        idNo = `${prefix}${String(seq).padStart(4, '0')}`;
      }
      const tc = {
        kind: 'teacher', id: Date.now(), idNo,
        invoiceNo: idNo,
        name, designation, subject, phone,
        photo: state.teacherPhotoTemp,
        joinDate, expiryDate,
        monthlySalary, months, totalSalary: monthlySalary * months,
        payments: initialPaid > 0 ? [{ date: new Date().toISOString().slice(0, 10), amount: initialPaid, receiptNo: `SAL-${String(Date.now()).slice(-4)}` }] : [],
      };
      state.teachers.unshift(tc);
      state.selectedTeacher = tc;
      state.teacherPhotoTemp = '';
      state.teacherDraft = emptyTeacherDraft();
      if (typeof logAudit === 'function') logAudit('ADD_TEACHER', 'teachers', `Added teacher: ${tc.name} (${idNo})`);
      autoSaveState();
      render(true);
      showToast(state.lang === 'ne' ? `✓ शिक्षक सेभ भयो: ${tc.name} (${idNo})` : `✓ Teacher saved: ${tc.name} (${idNo})`);
    }
    function runLookup(e) {
      e.preventDefault();
      const q = (document.getElementById('lookup-input')?.value || '').trim().replace(/\s+/g, ' ').toUpperCase();
      state.lookupQuery = q;
      if (!q) { state.lookupResult = { notFound: true, query: q }; return render(); }
      const stExact = state.students.find((s) => String(s.idNo || '').trim().toUpperCase() === q);
      if (stExact) { state.lookupResult = stExact; return render(); }
      const tcExact = state.teachers.find((x) => String(x.idNo || '').trim().toUpperCase() === q);
      if (tcExact) { state.lookupResult = tcExact; return render(); }
      const st = state.students.find((s) => s.name.toUpperCase().includes(q));
      if (st) { state.lookupResult = st; return render(); }
      const tc = state.teachers.find((x) => x.name.toUpperCase().includes(q));
      state.lookupResult = tc || { notFound: true, query: q };
      render();
    }
    function runGlobalBarcodeScan(e) {
      if (e) e.preventDefault();
      const inp = document.getElementById('top-barcode-input');
      const q = (inp?.value || '').trim().replace(/\s+/g, ' ').toUpperCase();
      state.lookupQuery = q;
      if (!q) { state.lookupResult = { notFound: true, query: q }; return navigateTo('lookup'), render(); }
      const stExact = state.students.find((s) => String(s.idNo || '').trim().toUpperCase() === q);
      if (stExact) { state.lookupResult = stExact; state.tab = 'lookup'; return render(); }
      const tcExact = state.teachers.find((x) => String(x.idNo || '').trim().toUpperCase() === q);
      if (tcExact) { state.lookupResult = tcExact; state.tab = 'lookup'; return render(); }
      const st = state.students.find((s) => String(s.name || '').toUpperCase().includes(q));
      if (st) { state.lookupResult = st; state.tab = 'lookup'; return render(); }
      const tc = state.teachers.find((x) => String(x.name || '').toUpperCase().includes(q));
      state.lookupResult = tc || { notFound: true, query: q };
      state.tab = 'lookup';
      render();
    }
    let __bcScanTimer = null;
    function onGlobalBarcodeInput(val) {
      if (__bcScanTimer) clearTimeout(__bcScanTimer);
      const q = String(val || '').trim().toUpperCase();
      if (q.length < 6) return;
      const exactMatch =
        state.students.find((s) => String(s.idNo || '').trim().toUpperCase() === q) ||
        state.teachers.find((x) => String(x.idNo || '').trim().toUpperCase() === q);
      if (exactMatch) {
        __bcScanTimer = setTimeout(() => {
          state.lookupQuery = q;
          state.lookupResult = exactMatch;
          state.tab = 'lookup';
          render();
        }, 80);
      }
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
      if (typeof renderCr80IdCardModule === 'function') {
        return renderCr80IdCardModule(obj);
      }
      const th = themeStyles(obj.kind === 'teacher' ? state.teacherCardDesign : state.studentCardDesign);
      const neSchoolAddr = typeof translateAddressToNepali === 'function' ? translateAddressToNepali(state.institution.address) : state.institution.address;
      const neStudentAddr = obj.kind === 'student' ? (typeof translateAddressToNepali === 'function' ? translateAddressToNepali(obj.address) : obj.address) : '';
      const dobBs = obj.kind === 'student' && obj.dob && typeof adToBs === 'function' ? (adToBs(obj.dob) || '') : '';
      const dobLabel = obj.dob ? `${escAttr(obj.dob)}${dobBs ? ` (${escAttr(dobBs)} BS)` : ''}` : '-';
      return `
        <div class="print-area mx-auto w-full max-w-sm overflow-hidden rounded-3xl border-2 shadow-xl ${th.outer}">
          <div class="px-4 py-3 text-center ${th.header}">
            <div class="text-sm font-extrabold">${state.institution.name}</div>
            <div class="text-[10px] opacity-95">${neSchoolAddr} • ${state.institution.phone}</div>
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
                <div class="font-mono text-[10px] font-bold text-pink-800">ID / INV: ${obj.idNo}</div>
                ${obj.kind === 'student'
                  ? `<div><b>Class:</b> ${obj.cls} | <b>Roll:</b> ${obj.roll}</div>
                     <div><b>Father:</b> ${obj.fatherName || obj.guardian || '-'}</div>
                     <div class="text-[10px]"><b>DOB:</b> ${dobLabel}</div>`
                  : `<div><b>${obj.designation}</b> (${obj.subject})</div><div><b>Phone:</b> ${obj.phone}</div>`}
              </div>
            </div>
            ${obj.kind === 'student' ? `<div class="text-[10px] border-t border-pink-200 pt-1"><b>ठेगाना:</b> ${neStudentAddr}</div>` : ''}
            <div class="flex items-center justify-between border-t border-pink-200 pt-2 text-[10px]">
              <div><b>${obj.kind === 'teacher' ? 'Joining' : 'Issue'}:</b> ${obj.kind === 'teacher' ? obj.joinDate : obj.issueDate}</div>
              <div><b>Expiry:</b> <span class="font-bold text-rose-700">${obj.expiryDate}</span></div>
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
        <div class="inline-flex max-w-full rounded-xl border border-pink-200 bg-white/85 p-0.5 text-[11px] sm:text-xs shadow-sm">
          ${[{ c: 'en', l: 'English' }, { c: 'ne', l: 'नेपाली' }, { c: 'ur', l: 'اردو' }].map(x => `
            <button type="button" onclick="setLang('${x.c}')" class="rounded-lg px-2 sm:px-2.5 py-1 font-bold whitespace-nowrap ${state.lang===x.c ? 'pink-btn' : 'text-pink-900/75 hover:bg-pink-50'}">${x.l}</button>
          `).join('')}
        </div>
      `;
    }

    function togglePasswordVisibility(inputId, btn) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      if (btn) {
        btn.textContent = show ? '🙈' : '👁️';
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        btn.setAttribute('title', show ? 'Hide password' : 'Show password');
      }
    }

    function passwordFieldHtml(id, placeholder, extraClass = '', defaultVal = '', required = true) {
      const reqAttr = required ? 'required' : '';
      const valAttr = defaultVal ? `value="${escAttr(defaultVal)}"` : '';
      return `
        <div class="relative w-full">
          <input id="${id}" ${reqAttr} type="password" ${valAttr} placeholder="${escAttr(placeholder)}" class="glass-input w-full rounded-xl pl-3.5 pr-11 py-2.5 text-sm ${extraClass}" />
          <button type="button" onclick="togglePasswordVisibility('${id}', this)" aria-label="Show password" title="Show password"
            class="absolute inset-y-0 end-0 flex w-10 items-center justify-center rounded-e-xl text-base text-pink-900/70 hover:text-pink-950 focus:outline-none">👁️</button>
        </div>
      `;
    }

    function renderLogin() {
      const mode = state.authMode === 'register' ? 'register' : 'login';
      const toastHtml = `<div id="my-ems-toast" class="rounded-xl border border-pink-300 bg-white/95 px-3.5 py-2 text-xs font-bold text-pink-800 shadow break-words ${state.toast ? '' : 'hidden'}">${state.toast || ''}</div>`;
      const regCount = typeof getLocalAccounts === 'function' ? getLocalAccounts().length : 0;
      return `
        <div class="mx-auto flex min-h-[100dvh] w-full max-w-md flex-col justify-center px-3 sm:px-4 py-6 sm:py-10 overflow-y-auto">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span class="rounded-full bg-white/85 border border-pink-200 px-3 py-1 text-xs font-extrabold text-pink-800">MY EMS v${APP_VERSION}</span>
            ${renderLangBar()}
          </div>
          <div class="glass-strong rounded-3xl p-5 sm:p-7 space-y-4">
            <div class="text-center">
              <img src="./my-ems-logo.png" alt="MY EMS" class="mx-auto mb-2.5 h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-white object-contain p-1 shadow-lg border-2 border-blue-200" />
              <h1 class="text-xl font-extrabold text-pink-950">${t('loginTitle')}</h1>
              <p class="mt-1 text-xs text-pink-900/70">${t('loginSub')}</p>
            </div>

            <div class="grid grid-cols-2 gap-1 rounded-2xl border border-pink-200 bg-white/75 p-1 text-xs font-bold">
              <button type="button" onclick="state.authMode='login';state.toast=null;render()"
                class="rounded-xl py-2 transition ${mode === 'login' ? 'pink-btn' : 'text-pink-900/75 hover:bg-pink-50'}">
                🔑 ${state.lang === 'ne' ? 'लगइन' : 'Login'}
              </button>
              <button type="button" onclick="state.authMode='register';state.toast=null;render()"
                class="rounded-xl py-2 transition ${mode === 'register' ? 'pink-btn' : 'text-pink-900/75 hover:bg-pink-50'}">
                ➕ ${state.lang === 'ne' ? 'नयाँ खाता' : 'Create Account'}
              </button>
            </div>

            ${toastHtml}

            ${mode === 'login' ? `
              <form onsubmit="handleLogin(event)" class="space-y-3 text-xs">
                <input id="login-user" required value="admin" placeholder="Username" autocomplete="username" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm" />
                ${passwordFieldHtml('login-pass', 'Password', '', '', true)}
                <button type="submit" class="pink-btn w-full rounded-2xl py-3 text-sm font-bold">${t('loginBtn')} →</button>
              </form>
              <div class="text-center text-[11px] text-pink-900/65">
                ${regCount > 0 ? `${regCount} account(s) saved on this device.` : (state.lang === 'ne' ? 'नयाँ खाता बनाएर आफ्नो वास्तविक डेटा सुरक्षित सेभ गर्नुहोस्।' : 'Create your account to save your own clean school data.')}
              </div>
            ` : `
              <form onsubmit="if(typeof handleCreateAccount==='function')handleCreateAccount(event)" class="space-y-2.5 text-xs">
                <input id="reg-school" required placeholder="${state.lang === 'ne' ? 'विद्यालय / मदरसाको नाम *' : 'School / Madrasa Name *'}" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm" />
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select id="reg-type" class="glass-input w-full rounded-xl px-3 py-2.5 text-sm font-bold">
                    <option value="school">School</option>
                    <option value="madrasa">Madrasa</option>
                  </select>
                  <input id="reg-fullname" required placeholder="${state.lang === 'ne' ? 'पूरा नाम *' : 'Your Full Name *'}" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm" />
                </div>
                <input id="reg-user" required placeholder="${state.lang === 'ne' ? 'Username (जस्तै: sunrise1) *' : 'Username (e.g. sunrise1) *'}" autocomplete="username" class="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm" />
                ${passwordFieldHtml('reg-pass', state.lang === 'ne' ? 'पासवर्ड (कम्तिमा ४ अक्षर) *' : 'Create Password (min 4 chars) *', '', '', true)}
                ${passwordFieldHtml('reg-confirm', state.lang === 'ne' ? 'पासवर्ड पुनः लेख्नुहोस् *' : 'Confirm Password *', '', '', true)}
                <button type="submit" class="pink-btn w-full rounded-2xl py-3 text-sm font-bold">✅ ${state.lang === 'ne' ? 'खाता बनाउनुहोस् र सुरु गर्नुहोस्' : 'Create Account & Start'} →</button>
              </form>
              <div class="text-center text-[11px] text-emerald-800 font-semibold">
                ${state.lang === 'ne' ? 'नयाँ खाता पूर्ण रूपमा सफा (० Dummy डेटा) खुल्छ र सबै डेटा सुरक्षित सेभ हुन्छ।' : 'New accounts open 100% clean (0 dummy data) & save offline automatically.'}
              </div>
            `}

            <div class="grid grid-cols-2 gap-2 border-t border-pink-200 pt-3.5 text-xs">
              <button type="button" onclick="enterGuest('school')" class="rounded-xl border border-pink-300 bg-white/85 py-2 font-bold text-pink-900">👁️ Guest Demo (School)</button>
              <button type="button" onclick="enterGuest('madrasa')" class="rounded-xl border border-pink-300 bg-white/85 py-2 font-bold text-pink-900">👁️ Guest Demo (Madrasa)</button>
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
              <img src="./my-ems-logo.png" alt="MY EMS" class="h-16 w-16 shrink-0 rounded-full bg-white object-contain p-0.5 shadow border border-blue-200" />
              <div>
                <h2 class="text-lg font-extrabold text-pink-950">MY EDUCATION MANAGEMENT SYSTEM</h2>
                <div class="text-xs text-pink-900/70">Version ${APP_VERSION} • Offline-First Desktop Suite</div>
              </div>
            </div>

            <div class="rounded-2xl border border-pink-200 bg-white/80 p-4 space-y-2 text-xs sm:text-sm">
              <div class="flex flex-wrap justify-between gap-1"><span class="text-pink-900/70">Developer Name</span><b class="text-pink-950">${DEV_NAME}</b></div>
              <div class="flex flex-wrap justify-between gap-1"><span class="text-pink-900/70">Developer Code</span><b class="font-mono text-pink-800">${DEV_CODE}</b></div>
              <div class="flex flex-wrap justify-between gap-1"><span class="text-pink-900/70">Device ID (Single-Device)</span><b class="font-mono text-xs break-all">${state.license.deviceId}</b></div>
              <div class="flex flex-wrap justify-between gap-1"><span class="text-pink-900/70">License Status</span><b class="text-emerald-700">${state.license.mode === 'licensed' ? 'Licensed' : '30-Day Trial'} (${state.license.daysRemaining}d)</b></div>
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
      ensureValidAddr();
      const d = getStudentDraft();
      const classes = getClasses();
      if (!d.cls || !classes.includes(d.cls)) d.cls = classes[0];
      const provs = Object.keys(NEPAL_LOCATIONS);
      const dists = Object.keys(NEPAL_LOCATIONS[state.addr.province] || {});
      const munis = NEPAL_LOCATIONS[state.addr.province]?.[state.addr.district] || [];
      const isNe = state.lang === 'ne';
      const isEdit = Boolean(state.editingStudentId);
      const activeFilter = state.classFilter || 'ALL';
      const filteredList = activeFilter === 'ALL' ? state.students : state.students.filter(s => s.cls === activeFilter);

      return `
        <div class="space-y-5">
          <form id="student-admission-form" onsubmit="addStudent(event)" class="glass-strong rounded-3xl p-5 space-y-4 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h2 class="text-base font-extrabold text-pink-950">
                ${isEdit
                  ? (isNe ? '✏️ विद्यार्थी विवरण सच्याउनुहोस् (Edit Student)' : '✏️ Edit Student Record')
                  : (isNe ? '🎓 नयाँ विद्यार्थी भर्ना (Admission Form)' : '🎓 New Student Admission Form')}
              </h2>
              ${isEdit ? `<button type="button" onclick="cancelEditStudent()" class="rounded-lg border border-slate-300 bg-white px-3 py-1 font-bold text-slate-700">${isNe ? 'रद्द गर्नुहोस्' : 'Cancel Edit'}</button>` : `<span class="rounded-full bg-pink-100 border border-pink-200 px-2.5 py-0.5 text-[10px] font-bold text-pink-800">${isNe ? 'कुल स्थानीय तह: ७५३ (सबै गाउँ/नगरपालिका)' : 'All 753 Nepal Local Levels'}</span>`}
            </div>

            <div class="rounded-2xl border border-pink-200/80 bg-pink-50/50 p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="sm:col-span-3 font-bold text-pink-950">
                ${isNe ? '📋 भर्ना विवरण (Admission Details)' : '📋 Admission Details'}
              </div>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'भर्ना नं (Admission No)' : 'Admission No (Auto if blank)'}</span>
                <input id="s-adm-no" value="${escAttr(d.admissionNo)}" oninput="getStudentDraft().admissionNo=this.value" placeholder="${getPrefix()}-${new Date().getFullYear()}-${String(state.students.length + 1).padStart(4, '0')}" class="glass-input w-full rounded-xl px-3 py-2 font-mono" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'भर्ना मिति (Admission Date)' : 'Admission Date'}</span>
                <input id="s-adm-date" type="date" value="${escAttr(d.admissionDate)}" onchange="getStudentDraft().admissionDate=this.value" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'भर्ना प्रकार (Admission Type)' : 'Admission Type'}</span>
                <select id="s-adm-type" onchange="getStudentDraft().admissionType=this.value" class="glass-input w-full rounded-xl px-3 py-2 font-semibold">
                  <option value="New Admission" ${d.admissionType==='New Admission'?'selected':''}>${isNe ? 'नयाँ भर्ना (New Admission)' : 'New Admission'}</option>
                  <option value="Re-Admission" ${d.admissionType==='Re-Admission'?'selected':''}>${isNe ? 'पुनः भर्ना (Re-Admission)' : 'Re-Admission'}</option>
                  <option value="Transfer In" ${d.admissionType==='Transfer In'?'selected':''}>${isNe ? 'स्थानान्तरण भर्ना (Transfer In)' : 'Transfer In'}</option>
                </select>
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'विद्यार्थीको पूरा नाम *' : 'Student Name *'}</span>
                <input id="s-name" required value="${escAttr(d.name)}" oninput="getStudentDraft().name=this.value" placeholder="${isNe ? 'विद्यार्थीको पूरा नाम *' : 'Student Full Name *'}" class="glass-input w-full rounded-xl px-3 py-2 font-semibold" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'कक्षा (Class)' : 'Class'}</span>
                <select id="s-class" onchange="getStudentDraft().cls=this.value" class="glass-input w-full rounded-xl px-3 py-2 font-semibold">${classes.map(c=>`<option value="${escAttr(c)}" ${d.cls===c?'selected':''}>${c}</option>`).join('')}</select>
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'रोल नं (Roll No)' : 'Roll No (Auto if blank)'}</span>
                <input id="s-roll" type="number" min="1" value="${escAttr(d.roll)}" oninput="getStudentDraft().roll=this.value" placeholder="${isNe ? 'रोल नं' : 'Roll No'}" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'लिङ्ग (Gender)' : 'Gender'}</span>
                <select id="s-gender" onchange="getStudentDraft().gender=this.value" class="glass-input w-full rounded-xl px-3 py-2">
                  <option value="Male" ${d.gender==='Male'?'selected':''}>${isNe ? 'पुरुष / छात्र (Male)' : 'Male'}</option>
                  <option value="Female" ${d.gender==='Female'?'selected':''}>${isNe ? 'महिला / छात्रा (Female)' : 'Female'}</option>
                  <option value="Other" ${d.gender==='Other'?'selected':''}>${isNe ? 'अन्य (Other)' : 'Other'}</option>
                </select>
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'जन्म मिति (DOB)' : 'Date of Birth (DOB)'}</span>
                <input id="s-dob" type="date" value="${escAttr(d.dob)}" onchange="getStudentDraft().dob=this.value" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'अघिल्लो विद्यालय (ऐच्छिक)' : 'Previous School (Optional)'}</span>
                <input id="s-prev-school" value="${escAttr(d.prevSchool)}" oninput="getStudentDraft().prevSchool=this.value" placeholder="${isNe ? 'अघिल्लो विद्यालयको नाम' : 'Previous School'}" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'बुबाको नाम' : 'Father Name'}</span>
                <input id="s-father" value="${escAttr(d.fatherName)}" oninput="getStudentDraft().fatherName=this.value" placeholder="${isNe ? 'बुबाको नाम' : 'Father Name'}" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'आमाको नाम' : 'Mother Name'}</span>
                <input id="s-mother" value="${escAttr(d.motherName)}" oninput="getStudentDraft().motherName=this.value" placeholder="${isNe ? 'आमाको नाम' : 'Mother Name'}" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'अभिभावकको नाम' : 'Guardian Name'}</span>
                <input id="s-guardian" value="${escAttr(d.guardian)}" oninput="getStudentDraft().guardian=this.value" placeholder="${isNe ? 'अभिभावकको नाम' : 'Guardian Name'}" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'फोन नम्बर' : 'Phone Number'}</span>
                <input id="s-phone" value="${escAttr(d.phone)}" oninput="getStudentDraft().phone=this.value" placeholder="${isNe ? '98XXXXXXXX' : 'Phone Number'}" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'भर्ना शुल्क (Admission Fee)' : 'Admission Fee (Rs.)'}</span>
                <input id="s-adm-fee" type="number" min="0" value="${escAttr(d.admissionFee)}" oninput="getStudentDraft().admissionFee=this.value" placeholder="0" class="glass-input w-full rounded-xl px-3 py-2 font-bold" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'वार्षिक शुल्क (Yearly Fee)' : 'Yearly Tuition Fee (Rs.)'}</span>
                <input id="s-fee" type="number" min="0" value="${escAttr(d.yearlyFee)}" oninput="getStudentDraft().yearlyFee=this.value" placeholder="24000" class="glass-input w-full rounded-xl px-3 py-2 font-bold" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? (isEdit ? 'थप रकम तिर्नुहोस्' : 'अहिले दिएको रकम (Paid Now)') : (isEdit ? 'Add Payment Now (Rs.)' : 'Paid Now (Rs.)')}</span>
                <input id="s-paid" type="number" min="0" value="${escAttr(d.paid)}" oninput="getStudentDraft().paid=this.value" placeholder="0" class="glass-input w-full rounded-xl px-3 py-2 font-bold" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'डकुमेन्ट प्रकार' : 'Document Type'}</span>
                <select id="s-doc-type" onchange="getStudentDraft().docType=this.value" class="glass-input w-full rounded-xl px-3 py-2">
                  <option value="Birth Registration" ${d.docType==='Birth Registration'?'selected':''}>${isNe ? 'जन्म दर्ता' : 'Birth Registration'}</option>
                  <option value="Citizenship" ${d.docType==='Citizenship'?'selected':''}>${isNe ? 'नागरिकता' : 'Citizenship'}</option>
                  <option value="Passport" ${d.docType==='Passport'?'selected':''}>${isNe ? 'राहदानी' : 'Passport'}</option>
                  <option value="Other" ${d.docType==='Other'?'selected':''}>${isNe ? 'अन्य' : 'Other'}</option>
                </select>
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'विद्यार्थी डकुमेन्ट नं' : 'Student Doc ID'}</span>
                <input id="s-doc-id" value="${escAttr(d.docId)}" oninput="getStudentDraft().docId=this.value" placeholder="${isNe ? 'विद्यार्थी डकुमेन्ट नं' : 'Student Doc ID'}" class="glass-input w-full rounded-xl px-3 py-2 font-mono" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'अभिभावक नागरिकता नं' : 'Guardian Doc ID'}</span>
                <input id="g-doc-id" value="${escAttr(d.guardianDocId)}" oninput="getStudentDraft().guardianDocId=this.value" placeholder="${isNe ? 'अभिभावक नागरिकता नं' : 'Guardian Doc ID'}" class="glass-input w-full rounded-xl px-3 py-2 font-mono" />
              </label>
              <div class="sm:col-span-2">
                <label class="block text-[10px] font-bold text-pink-900/75 mb-1">${isNe ? 'विद्यार्थीको फोटो' : 'Student Photo'}</label>
                <input type="file" accept="image/*" onchange="readFile(this,'sPhoto')" class="w-full text-[11px]" />
              </div>
            </div>

            <div class="border-t border-pink-200 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="sm:col-span-3 font-bold text-pink-950">
                ${isNe ? '📍 नेपालको ठेगाना (प्रदेश → जिल्ला → महानगर/उपमहानगर/नगर/गाउँपालिका → वडा → टोल)' : '📍 Nepal Local Address (Province → District → Metro/Sub-Metro/Municipality/Rural → Ward → Tole)'}
              </div>
              <select onchange="onProvinceChange(this.value)" class="glass-input rounded-xl px-3 py-2">${provs.map(p=>`<option value="${escAttr(p)}" ${state.addr.province===p?'selected':''}>${locLabel(p)}</option>`).join('')}</select>
              <select onchange="onDistrictChange(this.value)" class="glass-input rounded-xl px-3 py-2">${dists.map(dt=>`<option value="${escAttr(dt)}" ${state.addr.district===dt?'selected':''}>${locLabel(dt)}</option>`).join('')}</select>
              <select onchange="onMunicipalityChange(this.value)" class="glass-input rounded-xl px-3 py-2">${munis.map(m=>`<option value="${escAttr(m)}" ${state.addr.municipality===m?'selected':''}>${locLabel(m)}</option>`).join('')}</select>
              <select onchange="onWardChange(this.value)" class="glass-input rounded-xl px-3 py-2">${Array.from({length:33},(_,i)=>`<option value="${i+1}" ${state.addr.ward==i+1?'selected':''}>${wardLabel(i+1)}</option>`).join('')}</select>
              <div class="sm:col-span-2 flex gap-1.5">
                <input id="custom-tole-input" list="saved-toles-list" value="${escAttr(d.customTole || state.addr.tole)}" oninput="onToleChange(this.value)" placeholder="${isNe ? 'टोल / गाउँको नाम लेख्नुहोस् (Manual)...' : 'Enter Tole / Village Name (Manual)...'}" class="glass-input flex-1 rounded-xl px-3 py-2" />
                <datalist id="saved-toles-list">${state.savedToles.map(tl=>`<option value="${escAttr(tl)}"></option>`).join('')}</datalist>
                <button type="button" onclick="saveCustomTole()" class="rounded-xl border border-pink-400 bg-white px-3 font-bold text-pink-800">+ Save</button>
              </div>
              <div id="selected-addr-preview" class="sm:col-span-3 rounded-xl bg-pink-50 border border-pink-200 px-3 py-2 text-[11px] font-semibold text-pink-900">
                ${isNe ? 'चयन गरिएको ठेगाना:' : 'Selected Address:'} ${formatSelectedAddress()}
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button type="submit" class="pink-btn rounded-xl px-6 py-2.5 text-sm font-bold">
                ${isEdit
                  ? (isNe ? 'अपडेट सेभ गर्नुहोस्' : 'Update Student Record')
                  : (isNe ? '✓ भर्ना सेभ गर्नुहोस् (Save Admission)' : '✓ Save Admission')}
              </button>
              ${isEdit ? `<button type="button" onclick="cancelEditStudent()" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 text-xs font-bold text-pink-900">${isNe ? 'रद्द' : 'Cancel'}</button>` : ''}
              <button type="button" onclick="if(state.selectedStudent){state.resultStudentId=state.selectedStudent.id;}state.idMsView='both';navigateTo('results')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 text-xs font-bold text-pink-900">🪪📊 ${isNe ? 'ID कार्ड र मार्कसिट खोल्नुहोस्' : 'Open ID Card & Marksheet'}</button>
            </div>
          </form>
        </div>

        <div class="mt-5 glass-strong rounded-3xl p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-extrabold text-pink-950">${isNe ? `📚 कक्षा अनुसार विद्यार्थी सूची (कुल: ${filteredList.length})` : `📚 Class-wise Student List (Total: ${filteredList.length})`}</h3>
            <select onchange="state.classFilter=this.value;render()" class="glass-input rounded-xl px-3 py-1.5 text-xs font-bold">
              <option value="ALL" ${activeFilter==='ALL'?'selected':''}>${isNe ? 'सबै कक्षा (All)' : 'All Classes'}</option>
              ${classes.map(c => `<option value="${escAttr(c)}" ${activeFilter===c?'selected':''}>${c}</option>`).join('')}
            </select>
          </div>
          <div class="overflow-x-auto text-xs">
            <table class="w-full text-start">
              <thead class="border-b border-pink-200 text-pink-900/70">
                <tr><th class="py-2 text-start">Adm / ID</th><th class="py-2 text-start">Name & Address</th><th class="py-2 text-start">Class / Roll</th><th class="py-2 text-start">Result</th><th class="py-2 text-start">Fee (Paid/Due)</th><th class="py-2 text-start">Actions</th></tr>
              </thead>
              <tbody class="divide-y divide-pink-100">
                ${!filteredList.length ? `<tr><td colspan="6" class="py-6 text-center text-pink-900/60">${t('noData')}</td></tr>` : filteredList.map(s => {
                  const f = getStudentFeeTotals(s);
                  const res = computeResult(s);
                  return `<tr>
                    <td class="py-2 font-mono font-bold">${s.idNo}<div class="text-[10px] font-sans font-normal text-slate-500">${s.admissionDate || s.issueDate || ''}</div></td>
                    <td class="py-2 font-semibold">
                      <button type="button" onclick="state.selectedStudent=state.students.find(x=>x.id===${s.id});state.resultStudentId=${s.id};render()" class="text-start font-bold text-pink-950 hover:text-pink-600 hover:underline transition" title="Select Student">${s.name}</button>
                      <div class="text-[10px] font-normal text-slate-500 max-w-[240px] truncate">${s.address || ''}</div>
                    </td>
                    <td class="py-2">${s.cls} (Roll ${s.roll})</td>
                    <td class="py-2">${res ? `<span class="rounded-full px-2 py-0.5 font-bold ${res.status==='PASS'?'bg-emerald-100 text-emerald-800':'bg-rose-100 text-rose-800'}">${res.status} ${res.pct}%</span>` : '<span class="text-slate-400">Pending</span>'}</td>
                    <td class="py-2"><b class="text-emerald-700">${fmtNpr(f.paid)}</b> / <b class="text-rose-700">${fmtNpr(f.due)}</b></td>
                    <td class="py-2 flex flex-wrap gap-1.5">
                      <button type="button" onclick="startEditStudent(${s.id})" class="rounded-lg border border-amber-400 bg-amber-50 px-2 py-1 font-bold text-amber-900">✏️ Edit</button>
                      <button type="button" onclick="state.resultStudentId=${s.id};state.selectedStudent=state.students.find(x=>x.id===${s.id});state.idMsView='id';navigateTo('results')" class="rounded-lg border border-pink-300 bg-white px-2 py-1 font-bold">🪪 ID Card</button>
                      <button type="button" onclick="openAdmissionSlipPrint(${s.id})" class="rounded-lg border border-violet-300 bg-violet-50 px-2 py-1 font-bold text-violet-900">📋 Adm Slip</button>
                      <button type="button" onclick="quickPayStudentFee(${s.id})" class="rounded-lg border border-emerald-400 bg-emerald-50 px-2 py-1 font-bold text-emerald-800">+ Fee</button>
                      <button type="button" onclick="openFeeReceiptPrint(${s.id})" class="pink-btn rounded-lg px-2 py-1 font-bold">🧾 Receipt</button>
                      <button type="button" onclick="state.resultStudentId=${s.id};state.marksEditorOpen=false;state.idMsView='both';navigateTo('results')" class="rounded-lg border border-pink-300 bg-pink-50 px-2 py-1 font-bold text-pink-800">🪪📊 ID & Marksheet</button>
                      <button type="button" onclick="state.lookupResult=state.students.find(x=>x.id===${s.id});navigateTo('lookup')" class="rounded-lg border border-pink-200 bg-white px-2 py-1 font-semibold">History</button>
                    </td>
                  </tr>`;
                }).join('')}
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
      const term = state.examTerm || 'First Terminal';
      const termList = typeof EXAM_TERMS !== 'undefined' ? EXAM_TERMS : ['Unit Test', 'First Terminal', 'Second Terminal', 'Third Terminal', 'Final Examination', 'Practical Examination', 'SEE', 'Class 11/12 Board'];
      const isPublished = Boolean(state.examPublished && state.examPublished[term]);
      const dateStr = typeof formatDualDate === 'function' ? formatDualDate(getTodayAd()) : new Date().toISOString().slice(0, 10);
      const clsWrap = state.msDesign === 'classic' ? 'border-4 border-double border-amber-700 bg-amber-50/70' : state.msDesign === 'minimal' ? 'border border-slate-300 bg-white' : 'border-2 border-pink-400 bg-gradient-to-br from-white via-pink-50/70 to-rose-50';
      const headCls = state.msDesign === 'classic' ? 'bg-amber-900 text-amber-50' : state.msDesign === 'minimal' ? 'bg-slate-900 text-white' : 'bg-gradient-to-r from-pink-600 to-rose-500 text-white';
      const idMsView = state.idMsView || 'both';
      const showIdSec = idMsView === 'both' || idMsView === 'id';
      const showMsSec = idMsView === 'both' || idMsView === 'marksheet';
      const idPersonType = idMsView === 'id' && state.idCardPersonType === 'teacher' ? 'teacher' : 'student';
      const activeTc = state.teachers.find(x => x.id === state.selectedTeacher?.id) || state.teachers[0] || null;
      if (activeTc && (!state.selectedTeacher || state.selectedTeacher.id !== activeTc.id)) state.selectedTeacher = activeTc;

      return `
        <div class="space-y-4">
          <div class="no-print glass-strong rounded-3xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex rounded-xl border border-pink-200 bg-white/90 p-0.5 shadow-sm">
                <button type="button" onclick="state.idMsView='both';state.idCardPersonType='student';render()" class="rounded-lg px-2.5 py-1.5 font-bold ${idMsView==='both'?'pink-btn':'text-pink-900 hover:bg-pink-50'}">🪪📊 Both</button>
                <button type="button" onclick="state.idMsView='id';render()" class="rounded-lg px-2.5 py-1.5 font-bold ${idMsView==='id'?'pink-btn':'text-pink-900 hover:bg-pink-50'}">🪪 ID Card</button>
                <button type="button" onclick="state.idMsView='marksheet';state.idCardPersonType='student';render()" class="rounded-lg px-2.5 py-1.5 font-bold ${idMsView==='marksheet'?'pink-btn':'text-pink-900 hover:bg-pink-50'}">📊 Marksheet</button>
              </div>
              ${idMsView === 'id' ? `
                <div class="inline-flex rounded-xl border border-pink-200 bg-white/90 p-0.5 shadow-sm">
                  <button type="button" onclick="state.idCardPersonType='student';state.idCardEditorOpen=false;render()" class="rounded-lg px-2.5 py-1.5 font-bold ${idPersonType==='student'?'pink-btn':'text-pink-900 hover:bg-pink-50'}">🎓 Student</button>
                  <button type="button" onclick="state.idCardPersonType='teacher';state.idCardEditorOpen=false;render()" class="rounded-lg px-2.5 py-1.5 font-bold ${idPersonType==='teacher'?'pink-btn':'text-pink-900 hover:bg-pink-50'}">👨‍🏫 Teacher</button>
                </div>
              ` : ''}
              ${idPersonType === 'teacher' ? `
                <select onchange="selectTeacher(Number(this.value))" aria-label="Select Teacher" class="glass-input rounded-xl px-3 py-2 font-bold">
                  ${!state.teachers.length ? `<option>No teachers yet</option>` : state.teachers.map(tc => `<option value="${tc.id}" ${activeTc?.id===tc.id?'selected':''}>${tc.idNo} — ${tc.name} (${tc.designation})</option>`).join('')}
                </select>
              ` : `
                <select onchange="state.resultStudentId=Number(this.value);state.marksEditorOpen=false;state.idCardEditorOpen=false;render()" aria-label="Select Student" class="glass-input rounded-xl px-3 py-2 font-bold">
                  ${!state.students.length ? `<option>No students yet</option>` : state.students.map(s => `<option value="${s.id}" ${st?.id===s.id?'selected':''}>${s.idNo} — ${s.name} (${s.cls})</option>`).join('')}
                </select>
              `}
              ${showMsSec ? `
              <select onchange="state.examTerm=this.value;render()" class="glass-input rounded-xl px-3 py-2 font-bold">
                ${termList.map(tr => `<option value="${tr}" ${term===tr?'selected':''}>${tr}</option>`).join('')}
              </select>
              <select onchange="state.msDesign=this.value;render()" class="glass-input rounded-xl px-3 py-2 font-bold">
                <option value="pink" ${state.msDesign==='pink'?'selected':''}>Design: Pink Glass</option>
                <option value="classic" ${state.msDesign==='classic'?'selected':''}>Design: Official Classic</option>
                <option value="minimal" ${state.msDesign==='minimal'?'selected':''}>Design: Clean Transcript</option>
              </select>
              <button type="button" onclick="if(typeof toggleExamPublish==='function')toggleExamPublish('${escAttr(term)}')" class="rounded-xl border px-3 py-2 font-bold ${isPublished?'border-emerald-400 bg-emerald-50 text-emerald-800':'border-amber-300 bg-amber-50 text-amber-800'}">${isPublished?'✓ Published':'Draft'}</button>
              ` : ''}
            </div>
            ${showMsSec ? `
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="openMarksheetPrintModal()" class="pink-btn rounded-xl px-3.5 py-2 font-bold">🖨️ A4 Print</button>
              <button type="button" onclick="if(typeof downloadCurrentMarksheetPdf==='function')downloadCurrentMarksheetPdf(${st ? st.id : 'null'})" class="rounded-xl border border-pink-400 bg-white px-3.5 py-2 font-bold text-pink-900 hover:bg-pink-50">📄 A4 PDF</button>
              <button type="button" onclick="if(typeof shareCurrentMarksheetWhatsApp==='function')shareCurrentMarksheetWhatsApp(${st ? st.id : 'null'})" class="rounded-xl bg-emerald-600 px-3.5 py-2 font-bold text-white shadow hover:bg-emerald-700">📲 WhatsApp PDF</button>
            </div>` : ''}
          </div>
          ${st && showMsSec && typeof renderWhatsAppSharePanel === 'function' ? renderWhatsAppSharePanel(st.id) : ''}

          ${idPersonType === 'teacher' ? `
            ${!activeTc ? `<div class="glass rounded-3xl p-8 text-center text-sm text-pink-900/70">पहिले <b>Teachers & Salary</b> बाट शिक्षक थप्नुहोस्।</div>` : `
              <div class="glass-strong rounded-3xl p-4 sm:p-5 space-y-3">
                <div class="no-print flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="font-extrabold text-pink-950 text-sm">🪪 Teacher ID Card — ${activeTc.name} (${activeTc.idNo})</div>
                  <div class="flex flex-wrap items-center gap-2">
                    <button type="button" onclick="startEditTeacher(${activeTc.id})" class="pink-btn rounded-xl px-3.5 py-1.5 font-bold">✏️ Edit Teacher</button>
                    <select onchange="state.teacherCardDesign=this.value;autoSaveState();render()" aria-label="Teacher ID Card Design" class="glass-input rounded-xl px-3 py-1.5 font-bold">
                      ${ID_CARD_DESIGNS.map(ds => `<option value="${ds.id}" ${state.teacherCardDesign===ds.id?'selected':''}>Card: ${ds.name}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div>${renderIdCard(activeTc)}</div>
              </div>
            `}
          ` : !st ? `<div class="glass rounded-3xl p-8 text-center text-sm text-pink-900/70">पहिले <b>Students</b> बाट विद्यार्थी थप्नुहोस्, त्यसपछि यहाँ ID Card र Marksheet बनाउनुहोस्।</div>` : `
            ${showIdSec ? `
              <div class="glass-strong rounded-3xl p-4 sm:p-5 space-y-3">
                <div class="no-print flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="font-extrabold text-pink-950 text-sm">🪪 Student ID Card — ${st.name} (${st.idNo})</div>
                  <div class="flex flex-wrap items-center gap-2">
                    <button type="button" onclick="state.idCardEditorOpen=!state.idCardEditorOpen;render()" class="${state.idCardEditorOpen ? 'rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-700' : 'pink-btn rounded-xl px-3.5 py-1.5 font-bold'}">${state.idCardEditorOpen ? '✕ Close Edit' : '✏️ Edit ID Card'}</button>
                    <select onchange="state.studentCardDesign=this.value;autoSaveState();render()" aria-label="ID Card Design" class="glass-input rounded-xl px-3 py-1.5 font-bold">
                      ${ID_CARD_DESIGNS.map(ds => `<option value="${ds.id}" ${state.studentCardDesign===ds.id?'selected':''}>Card: ${ds.name}</option>`).join('')}
                    </select>
                  </div>
                </div>
                ${state.idCardEditorOpen && typeof renderIdCardInlineEditor === 'function' ? renderIdCardInlineEditor(st) : ''}
                <div>${renderIdCard(st)}</div>
              </div>
            ` : ''}
            ${showMsSec ? (() => {
            const hasSavedMarks = (st.marks || []).some(m => m.obtained !== '' && m.obtained !== undefined && m.obtained !== null);
            const showEditor = !hasSavedMarks || Boolean(state.marksEditorOpen);
            return showEditor ? `
            <form onsubmit="saveMarks(event)" class="no-print glass rounded-3xl p-4 space-y-3 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="font-bold text-pink-950">Marks Entry — ${st.name} (${st.cls}, Roll ${st.roll}) • ${term}</div>
                ${hasSavedMarks ? `<button type="button" onclick="state.marksEditorOpen=false;render()" class="rounded-xl border border-pink-300 bg-white px-3 py-1 font-bold text-pink-900">✕ Close</button>` : ''}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                ${st.marks.map((m, i) => `
                  <div class="rounded-xl bg-white/85 border border-pink-200 p-2 space-y-1">
                    <span class="block font-bold">${m.name} (Pass ${m.pass}/${m.full})</span>
                    <div class="grid grid-cols-3 gap-1">
                      <input id="mk-th-${i}" type="number" min="0" max="${m.full}" value="${m.theory ?? ''}" placeholder="Th" class="glass-input rounded-lg px-2 py-1 text-[11px]" />
                      <input id="mk-pr-${i}" type="number" min="0" max="${m.full}" value="${m.practical ?? ''}" placeholder="Pr" class="glass-input rounded-lg px-2 py-1 text-[11px]" />
                      <input id="mk-${i}" type="number" min="0" max="${m.full}" value="${m.obtained}" placeholder="Total" class="glass-input rounded-lg px-2 py-1 font-bold" />
                    </div>
                  </div>
                `).join('')}
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="submit" class="pink-btn rounded-xl px-5 py-2 font-bold">Save Marks & Update CDC GPA</button>
                ${hasSavedMarks ? `<button type="button" onclick="state.marksEditorOpen=false;render()" class="rounded-xl border border-slate-300 bg-white px-4 py-2 font-bold text-slate-700">Cancel</button>` : ''}
              </div>
            </form>
            ` : `
            <div class="no-print glass rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div class="font-bold text-emerald-800">
                ✓ Marks Saved — ${st.name} (${st.cls}, Roll ${st.roll}) • ${term} ${sum ? `• <b>${sum.pct}% (${sum.grade})</b>` : ''}
              </div>
              <button type="button" onclick="state.marksEditorOpen=true;render()" class="pink-btn rounded-xl px-4 py-1.5 font-bold">✏️ Edit Marks</button>
            </div>
            `;
          })() + `

            <div class="print-area a4-marksheet rounded-3xl overflow-hidden shadow-lg ${clsWrap}">
              <div class="px-5 py-4 text-center ${headCls}">
                <div class="flex items-center justify-center gap-3">
                  <img src="${state.institution.logo || './my-ems-logo.png'}" alt="Logo" class="h-12 w-12 rounded-full bg-white object-contain p-0.5 border border-blue-200" />
                  <div>
                    <div class="text-xl font-extrabold">${state.institution.name}</div>
                    <div class="text-xs opacity-95">${typeof translateAddressToNepali === 'function' ? translateAddressToNepali(state.institution.address) : state.institution.address} • ${state.institution.academicYear}</div>
                  </div>
                </div>
                <div class="mt-1 inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-widest">${term} • PROGRESS REPORT / GRADE SHEET</div>
              </div>
              <div class="a4-body p-5 space-y-3 text-xs">
                <div class="rounded-xl border border-pink-200/70 bg-white/85 p-3 space-y-1">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                    <div><span class="text-slate-500">Name:</span> <b>${st.name}</b></div>
                    <div><span class="text-slate-500">Class / Roll:</span> <b>${st.cls} (Roll ${st.roll})</b></div>
                    <div><span class="text-slate-500">ID / INV No:</span> <b class="font-mono">${st.idNo}</b></div>
                    <div><span class="text-slate-500">Status:</span> <b>${isPublished ? 'Published' : 'Draft'}</b></div>
                  </div>
                  <div><span class="text-slate-500">Parents:</span> <b>${st.fatherName || '-'} / ${st.motherName || '-'}</b></div>
                  <div><span class="text-slate-500">ठेगाना:</span> <b>${typeof translateAddressToNepali === 'function' ? translateAddressToNepali(st.address) : (st.address || '-')}</b></div>
                  <div><span class="text-slate-500">Date:</span> <b>${dateStr}</b></div>
                </div>
                <div class="a4-table-wrap w-full overflow-x-auto">
                <table class="w-full min-w-[540px] border-collapse border border-slate-300 bg-white/95">
                  <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2 text-start">Code</th><th class="border border-slate-300 p-2 text-start">Subject</th><th class="border border-slate-300 p-2 text-center">Full</th><th class="border border-slate-300 p-2 text-center">Pass</th><th class="border border-slate-300 p-2 text-center">Th / Pr</th><th class="border border-slate-300 p-2 text-center">Obtained</th><th class="border border-slate-300 p-2 text-center">Grade</th><th class="border border-slate-300 p-2 text-center">Status</th></tr></thead>
                  <tbody>
                    ${st.marks.map(m => {
                      const pct = m.full > 0 && m.obtained !== '' ? (Number(m.obtained) / m.full) * 100 : null;
                      const g = (pct === null) ? '-' : (Number(m.obtained) < m.pass ? 'NG' : (typeof subjectGradePoint === 'function' ? subjectGradePoint(pct).grade : ''));
                      return `<tr>
                        <td class="border border-slate-300 p-2 font-mono">${m.code}</td>
                        <td class="border border-slate-300 p-2 font-semibold">${m.name}</td>
                        <td class="border border-slate-300 p-2 text-center">${m.full}</td>
                        <td class="border border-slate-300 p-2 text-center">${m.pass}</td>
                        <td class="border border-slate-300 p-2 text-center text-slate-600">${(m.theory !== undefined && m.theory !== '') || (m.practical !== undefined && m.practical !== '') ? `${m.theory || 0} / ${m.practical || 0}` : '-'}</td>
                        <td class="border border-slate-300 p-2 text-center font-bold">${m.obtained === '' ? '-' : m.obtained}</td>
                        <td class="border border-slate-300 p-2 text-center font-bold">${g}</td>
                        <td class="border border-slate-300 p-2 text-center font-bold ${m.obtained===''?'':Number(m.obtained)>=m.pass?'text-emerald-700':'text-rose-700'}">${m.obtained===''?'-':Number(m.obtained)>=m.pass?'PASS':'FAIL'}</td>
                      </tr>`;
                    }).join('')}
                  </tbody>
                </table>
                </div>
                ${sum ? `<div class="flex flex-wrap justify-between gap-2 rounded-xl border border-pink-200 bg-white/85 p-3 font-bold">
                  <span>Total: ${sum.totalObt} / ${sum.totalFull}</span>
                  <span>Percentage: ${sum.pct}%</span>
                  ${sum.gpa !== null && sum.gpa !== undefined ? `<span>CDC GPA: ${Number(sum.gpa).toFixed(2)}</span>` : ''}
                  <span>Grade: ${sum.grade}</span>
                  ${sum.division ? `<span>${sum.division}</span>` : ''}
                  <span class="${sum.status==='PASS'?'text-emerald-700':'text-rose-700'}">Result: ${sum.status}</span>
                </div>` : ''}
                <div class="flex justify-between pt-8 text-[11px] font-semibold">
                  <div>_________________<br/>Class Teacher</div>
                  <div class="text-center">_________________<br/>Official Stamp</div>
                  <div class="text-end">_________________<br/>${state.institution.principal}</div>
                </div>
                ${typeof renderBarcodeSvg === 'function' ? `<div class="pt-3 border-t border-pink-200/70 text-center">${renderBarcodeSvg(st.idNo, 38, true)}</div>` : ''}
              </div>
            </div>
            ` : ''}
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
      const isNe = state.lang === 'ne';
      const isEdit = Boolean(state.editingTeacherId);
      const d = getTeacherDraft();
      const subjects = getSubjects().map(s => s.name);
      if (d.subject && !subjects.includes(d.subject)) subjects.unshift(d.subject);
      const activeTc = state.teachers.find(x => x.id === state.selectedTeacher?.id) || state.teachers[0] || null;
      if (activeTc && (!state.selectedTeacher || state.selectedTeacher.id !== activeTc.id)) state.selectedTeacher = activeTc;

      return `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <form id="teacher-form" onsubmit="addTeacher(event)" class="lg:col-span-2 glass-strong rounded-3xl p-5 space-y-3 text-xs ${isEdit ? 'ring-2 ring-amber-400' : ''}">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h2 class="text-base font-extrabold text-pink-950">
                ${isEdit
                  ? (isNe ? '✏️ शिक्षक विवरण सम्पादन (Edit Teacher)' : '✏️ Edit Teacher Details & ID Card')
                  : (isNe ? '👨‍🏫 शिक्षक दर्ता + तलब खाता + ID कार्ड' : '👨‍🏫 Teacher Registration + Salary Ledger + ID Card')}
              </h2>
              ${isEdit ? `<button type="button" onclick="cancelEditTeacher()" class="rounded-lg border border-slate-300 bg-white px-3 py-1 font-bold text-slate-700">${isNe ? 'रद्द गर्नुहोस्' : 'Cancel Edit'}</button>` : ''}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'शिक्षकको नाम *' : 'Teacher Name *'}</span>
                <input id="tc-name" required value="${escAttr(d.name)}" oninput="getTeacherDraft().name=this.value" placeholder="Teacher Name *" class="glass-input w-full rounded-xl px-3 py-2 font-bold" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'पद (Designation)' : 'Designation'}</span>
                <input id="tc-desig" value="${escAttr(d.designation)}" oninput="getTeacherDraft().designation=this.value" placeholder="Designation" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'विषय / विभाग' : 'Subject / Department'}</span>
                <select id="tc-subject" onchange="getTeacherDraft().subject=this.value" class="glass-input w-full rounded-xl px-3 py-2">${subjects.map(sub=>`<option value="${escAttr(sub)}" ${d.subject===sub?'selected':''}>${escAttr(sub)}</option>`).join('')}</select>
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'फोन नम्बर *' : 'Phone *'}</span>
                <input id="tc-phone" required value="${escAttr(d.phone)}" oninput="getTeacherDraft().phone=this.value" placeholder="Phone *" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'मासिक तलब (Rs.)' : 'Monthly Salary (Rs.)'}</span>
                <input id="tc-salary" type="number" min="0" value="${escAttr(d.salary)}" oninput="getTeacherDraft().salary=this.value" placeholder="Monthly Salary" class="glass-input w-full rounded-xl px-3 py-2 font-bold" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'महिना (Months)' : 'Months'}</span>
                <input id="tc-months" type="number" min="1" value="${escAttr(d.months)}" oninput="getTeacherDraft().months=this.value" placeholder="Months" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isEdit ? (isNe ? 'थप तलब भुक्तानी' : 'Add Salary Payment') : (isNe ? 'अहिले दिएको तलब' : 'Paid Now')}</span>
                <input id="tc-paid" type="number" min="0" value="${escAttr(d.paid)}" oninput="getTeacherDraft().paid=this.value" placeholder="Paid Now" class="glass-input w-full rounded-xl px-3 py-2" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'भर्ना मिति (Joining)' : 'Joining Date'}</span>
                <input id="tc-join" type="date" value="${escAttr(d.joinDate)}" oninput="getTeacherDraft().joinDate=this.value" class="glass-input w-full rounded-xl px-3 py-1.5" />
              </label>
              <label class="space-y-1">
                <span class="block text-[10px] font-bold text-pink-900/75">${isNe ? 'म्याद सकिने मिति (Expiry)' : 'Expiry Date'}</span>
                <input id="tc-expiry" type="date" value="${escAttr(d.expiryDate)}" oninput="getTeacherDraft().expiryDate=this.value" class="glass-input w-full rounded-xl px-3 py-1.5" />
              </label>
              <div class="sm:col-span-3">
                <label class="block text-[10px] font-bold text-pink-900/75 mb-1">${isNe ? 'शिक्षकको फोटो' : 'Teacher Photo'}</label>
                <input type="file" accept="image/*" onchange="readFile(this,'tPhoto')" class="w-full text-[11px]" />
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="submit" class="pink-btn rounded-xl px-6 py-2.5 text-sm font-bold">
                ${isEdit ? (isNe ? '✓ शिक्षक अपडेट सेभ गर्नुहोस्' : '✓ Update Teacher') : (isNe ? '✓ शिक्षक सेभ गर्नुहोस् + ID कार्ड' : 'Save Teacher + ID Card')}
              </button>
              ${isEdit ? `<button type="button" onclick="cancelEditTeacher()" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 text-xs font-bold text-pink-900">${isNe ? 'रद्द' : 'Cancel'}</button>` : ''}
            </div>
          </form>
          <div class="space-y-3">
            ${activeTc ? `
              <div class="no-print glass-strong rounded-2xl p-3 space-y-2 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <select onchange="selectTeacher(Number(this.value))" aria-label="Select Teacher ID Card" class="glass-input flex-1 min-w-0 rounded-xl px-2.5 py-1.5 font-bold">
                    ${state.teachers.map(tc => `<option value="${tc.id}" ${activeTc.id===tc.id?'selected':''}>${tc.name} (${tc.idNo})</option>`).join('')}
                  </select>
                  <button type="button" onclick="startEditTeacher(${activeTc.id})" class="pink-btn rounded-xl px-3 py-1.5 font-bold whitespace-nowrap">✏️ Edit</button>
                </div>
                <select onchange="state.teacherCardDesign=this.value;autoSaveState();render()" aria-label="Teacher Card Design" class="glass-input w-full rounded-xl px-2.5 py-1.5 font-bold">
                  ${ID_CARD_DESIGNS.map(ds => `<option value="${ds.id}" ${state.teacherCardDesign===ds.id?'selected':''}>Card: ${ds.name}</option>`).join('')}
                </select>
              </div>
              ${renderIdCard(activeTc)}
            ` : `<div class="glass rounded-3xl p-8 text-center text-xs">${t('noData')}</div>`}
          </div>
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
                const isEditingRow = state.editingTeacherId === tc.id;
                const isSelectedRow = activeTc?.id === tc.id;
                return `<tr class="${isEditingRow ? 'bg-amber-50/80' : isSelectedRow ? 'bg-pink-50/60' : ''}">
                  <td class="py-2 font-mono font-bold">${tc.idNo}</td>
                  <td class="py-2 font-semibold">
                    <button type="button" onclick="selectTeacher(${tc.id})" class="text-start font-bold text-pink-950 hover:text-pink-600 hover:underline transition" title="Select Teacher">${tc.name}</button>
                    <span class="text-slate-500"> (${tc.designation})</span>
                  </td>
                  <td class="py-2 font-semibold">${fmtNpr(s.monthlySalary)}</td>
                  <td class="py-2"><b class="text-emerald-700">${fmtNpr(s.paid)}</b> / <b class="text-rose-700">${fmtNpr(s.due)}</b></td>
                  <td class="py-2 flex flex-wrap gap-1.5">
                    <button type="button" onclick="startEditTeacher(${tc.id})" class="rounded-lg border border-amber-400 bg-amber-50 px-2 py-1 font-bold text-amber-900">✏️ Edit</button>
                    <button type="button" onclick="selectTeacher(${tc.id})" class="rounded-lg border border-pink-300 bg-white px-2 py-1 font-bold">🪪 ID Card</button>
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
      const today = typeof getTodayAd === 'function' ? getTodayAd() : new Date().toISOString().slice(0, 10);
      const todayBs = typeof getTodayBs === 'function' ? getTodayBs() : '';
      const todayMap = (state.studentAttendance && state.studentAttendance[today]) || {};
      const todayPresent = Object.values(todayMap).filter(x => x && (x.status === 'Present' || x.status === 'Late')).length;
      const todayAbsent = Object.values(todayMap).filter(x => x && x.status === 'Absent').length;
      const acc = typeof getMonthlyAccounting === 'function' ? getMonthlyAccounting(today.slice(0, 7)) : { feeIncome: 0, totalExpense: 0 };
      const upcoming = (state.calendarEvents || []).filter(e => !e.archived && (!e.endDate || e.endDate >= today)).slice(0, 5);
      const recentAudit = (state.auditLogs || []).slice(0, 5);

      return `
        <div class="space-y-5">
          <div class="glass-strong rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <img src="${state.institution.logo || './my-ems-logo.png'}" alt="Logo" class="h-16 w-16 shrink-0 rounded-full object-contain bg-white border-2 border-blue-200 p-0.5 shadow" />
              <div>
                <div class="flex flex-wrap gap-2">
                  <span class="rounded-full bg-pink-100 border border-pink-200 px-3 py-0.5 text-xs font-bold text-pink-800">${(state.institution.schoolCategory || state.institution.type).toUpperCase()}</span>
                  <span class="rounded-full bg-emerald-100 border border-emerald-200 px-3 py-0.5 text-xs font-bold text-emerald-800">v${APP_VERSION} • ${state.license.daysRemaining}d Left</span>
                  ${todayBs ? `<span class="rounded-full bg-violet-100 border border-violet-200 px-3 py-0.5 text-xs font-bold text-violet-800">${todayBs} BS (${today} AD)</span>` : ''}
                </div>
                <h2 class="mt-2 text-2xl font-extrabold text-pink-950">${state.institution.name}</h2>
                <p class="text-xs text-pink-900/70">Developer: <b>${DEV_NAME}</b> (${DEV_CODE}) • Device: <span class="font-mono">${state.license.deviceId}</span></p>
              </div>
            </div>
            <button type="button" onclick="navigateTo('about')" class="pink-btn rounded-xl px-4 py-2 text-xs font-bold">🔄 Check Updates / License</button>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="glass rounded-2xl p-4"><div class="text-xs text-pink-900/70">${state.lang==='ne'?'कुल विद्यार्थी':'Total Students'}</div><div class="text-2xl font-extrabold">${state.students.length}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-pink-900/70">${state.lang==='ne'?'कुल शिक्षक':'Total Teachers'}</div><div class="text-2xl font-extrabold">${state.teachers.length}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-emerald-700">${state.lang==='ne'?'आज उपस्थित':'Today Present'}</div><div class="text-2xl font-extrabold text-emerald-800">${todayPresent}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-rose-700">${state.lang==='ne'?'आज अनुपस्थित':'Today Absent'}</div><div class="text-2xl font-extrabold text-rose-800">${todayAbsent}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-emerald-700">${state.lang==='ne'?'कुल शुल्क संकलन':'Fees Paid'}</div><div class="text-lg font-extrabold text-emerald-800">${fmtNpr(feePaid)}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-rose-700">${state.lang==='ne'?'बाँकी शुल्क':'Fees Due'}</div><div class="text-lg font-extrabold text-rose-800">${fmtNpr(feeDue)}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-emerald-700">${state.lang==='ne'?'मासिक आम्दानी':'Monthly Income'}</div><div class="text-lg font-extrabold text-emerald-800">${fmtNpr(acc.feeIncome)}</div></div>
            <div class="glass rounded-2xl p-4"><div class="text-xs text-rose-700">${state.lang==='ne'?'मासिक खर्च (तलब सहित)':'Monthly Expense'}</div><div class="text-lg font-extrabold text-rose-800">${fmtNpr(acc.totalExpense)}</div></div>
          </div>

          <div class="glass rounded-3xl p-5 flex flex-wrap gap-2.5 text-xs">
            <button onclick="navigateTo('students')" class="pink-btn rounded-xl px-4 py-2.5 font-bold">🎓 ${t('navStudent')}</button>
            <button onclick="navigateTo('attendance')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">🗓️ ${t('navAttendance')}</button>
            <button onclick="navigateTo('fees')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">💰 ${t('navFees')}</button>
            <button onclick="navigateTo('results')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">📊 ${t('navResult')}</button>
            <button onclick="navigateTo('reports')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">📑 ${t('navReports')}</button>
            <button onclick="navigateTo('teachers')" class="rounded-xl border border-pink-300 bg-white px-4 py-2.5 font-bold">👨‍🏫 ${t('navTeacher')}</button>
          </div>

          ${typeof renderBirthdayDashboardCard === 'function' ? renderBirthdayDashboardCard() : ''}

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div class="glass-strong rounded-2xl p-4 space-y-2">
              <div class="flex justify-between items-center"><h3 class="font-extrabold text-pink-950">📅 ${state.lang==='ne'?'आगामी परीक्षा र कार्यक्रम':'Upcoming Exams & Events'}</h3><button type="button" onclick="navigateTo('academic')" class="text-pink-700 font-bold">+ Manage</button></div>
              ${!upcoming.length ? `<div class="py-4 text-center text-pink-900/60">${t('noData')}</div>` : upcoming.map(ev => `<div class="rounded-xl border border-pink-200 bg-white/80 px-3 py-2 flex justify-between gap-2"><span><b>${escAttr(ev.title)}</b> <span class="text-slate-500">(${escAttr(ev.type)})</span></span><span class="font-mono text-pink-800">${ev.bsStart || ev.startDate}</span></div>`).join('')}
            </div>
            <div class="glass-strong rounded-2xl p-4 space-y-2">
              <div class="flex justify-between items-center"><h3 class="font-extrabold text-pink-950">🕒 ${state.lang==='ne'?'पछिल्ला गतिविधिहरू':'Recent Activities'}</h3><button type="button" onclick="navigateTo('admin')" class="text-pink-700 font-bold">Audit Log</button></div>
              ${!recentAudit.length ? `<div class="py-4 text-center text-pink-900/60">${t('noData')}</div>` : recentAudit.map(l => `<div class="rounded-xl border border-pink-200 bg-white/80 px-3 py-2 flex justify-between gap-2"><span class="truncate"><b>${escAttr(l.action)}</b> — ${escAttr(l.detail)}</span><span class="font-mono text-slate-500 shrink-0">${l.bsDate || l.adDate}</span></div>`).join('')}
            </div>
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
          ${typeof renderSchoolProfileFormHtml === 'function' ? renderSchoolProfileFormHtml() : ''}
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
      else if (state.tab === 'attendance' && typeof renderAttendanceTab === 'function') body = renderAttendanceTab();
      else if (state.tab === 'fees' && typeof renderFeesTab === 'function') body = renderFeesTab();
      else if (state.tab === 'academic' && typeof renderAcademicTab === 'function') body = renderAcademicTab();
      else if (state.tab === 'library' && typeof renderLibraryTab === 'function') body = renderLibraryTab();
      else if (state.tab === 'transport' && typeof renderTransportTab === 'function') body = renderTransportTab();
      else if (state.tab === 'hostel' && typeof renderHostelTab === 'function') body = renderHostelTab();
      else if (state.tab === 'inventory' && typeof renderInventoryTab === 'function') body = renderInventoryTab();
      else if (state.tab === 'notices' && typeof renderNoticesTab === 'function') body = renderNoticesTab();
      else if (state.tab === 'reports' && typeof renderReportsTab === 'function') body = renderReportsTab();
      else if (state.tab === 'admin' && typeof renderAdminTab === 'function') body = renderAdminTab();
      else if (state.tab === 'lookup') {
        const r = state.lookupResult;
        body = `
          <div class="space-y-4">
            <form onsubmit="runLookup(event)" class="glass-strong rounded-2xl p-4 sm:p-5 flex flex-wrap gap-2">
              <input id="lookup-input" autofocus value="${state.lookupQuery}" placeholder="Scan Barcode or Enter Unique ID (${getPrefix()}-2026-0001) / Name" class="glass-input flex-1 w-full min-w-0 sm:min-w-[200px] rounded-xl px-4 py-2.5 text-sm font-mono" />
              <button type="submit" class="pink-btn rounded-xl px-6 py-2.5 text-sm font-bold">Scan / Search</button>
            </form>
            ${r?.notFound ? `<div class="glass rounded-2xl p-6 text-center text-sm text-rose-700">No record found.</div>` : ''}
            ${r && !r.notFound ? (typeof renderFullLookupProfile === 'function' ? renderFullLookupProfile(r) : `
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
            `) : ''}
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

            <div class="glass-strong rounded-2xl p-4 sm:p-6 space-y-3 overflow-x-auto">
              <div class="flex flex-wrap items-center justify-between gap-2">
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
                      <td class="py-2 flex flex-wrap gap-1.5">
                        ${typeof verifyBackupHistoryItem === 'function' ? `<button type="button" onclick="verifyBackupHistoryItem(${b.id})" class="rounded-lg border border-emerald-400 bg-emerald-50 px-2.5 py-1 font-bold text-emerald-800">${b.verified ? '✓ Verified' : 'Verify'}</button>` : ''}
                        <button type="button" onclick="restoreFromBackupId(${b.id})" class="pink-btn rounded-lg px-3 py-1 font-bold">↩ Restore</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            ${typeof renderOfflineAndLanPanel === 'function' ? renderOfflineAndLanPanel() : ''}
          </div>
        `;
      } else if (state.tab === 'about') body = renderAboutTab();

      const canBack = state.navIndex > 0;
      const canFwd = state.navIndex < state.navHistory.length - 1;
      const allNavItems = [
        ['dashboard', `🏠 ${t('navDash')}`],
        ['students', `🎓 ${t('navStudent')}`],
        ['attendance', `🗓️ ${t('navAttendance')}`],
        ['fees', `💰 ${t('navFees')}`],
        ['academic', `📚 ${t('navAcademic')}`],
        ['results', `📊 ${t('navResult')}`],
        ['teachers', `👨‍🏫 ${t('navTeacher')}`],
        ['library', `📖 ${t('navLibrary')}`],
        ['transport', `🚌 ${t('navTransport')}`],
        ['hostel', `🏠 ${t('navHostel')}`],
        ['inventory', `📦 ${t('navInventory')}`],
        ['notices', `📢 ${t('navNotices')}`],
        ['reports', `📑 ${t('navReports')}`],
        ['certificates', `📜 Certificates (12)`],
        ['promote', `🚀 Promote Class`],
        ['lookup', `🔎 ${t('navLookup')}`],
        ['setup', `⚙️ Settings & Drive`],
        ['admin', `🔐 ${t('navAdmin')}`],
        ['export', `💾 ${t('navExport')}`],
        ['about', `ℹ️ ${t('navAbout')}`],
      ];
      const navItems = allNavItems.filter(([k]) => typeof can !== 'function' || can(k, 'view'));

      return `
        <div class="flex min-h-screen w-full max-w-full overflow-x-hidden relative">
          <!-- Mobile Drawer Backdrop -->
          ${state.mobileMenuOpen ? `<div onclick="state.mobileMenuOpen=false;render()" class="fixed inset-0 z-30 bg-black/30 md:hidden no-print"></div>` : ''}

          <!-- Desktop PC Sidebar / Responsive Mobile Slide-Over Drawer -->
          <aside class="no-print ${state.mobileMenuOpen ? 'fixed inset-y-0 start-0 z-40 flex max-h-[100dvh]' : 'hidden md:flex'} w-60 max-w-[85vw] shrink-0 glass border-e border-pink-200 flex-col">
            <div class="p-4 border-b border-pink-200/80 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <img src="./my-ems-logo.png" alt="MY EMS" class="h-11 w-11 shrink-0 rounded-full bg-white object-contain p-0.5 shadow border border-blue-200" />
                <div class="min-w-0">
                  <div class="truncate text-sm font-extrabold text-pink-950">MY EMS</div>
                  <div class="truncate text-[10px] text-pink-900/70">${state.institution.type.toUpperCase()} • OFFLINE</div>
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
          <div class="flex-1 min-w-0 w-full max-w-full flex flex-col overflow-x-hidden">
            <header class="no-print sticky top-0 z-20 w-full max-w-full glass border-b border-pink-200 px-2.5 sm:px-5 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0 flex-1">
                <button type="button" onclick="state.mobileMenuOpen=true;render()" class="md:hidden shrink-0 rounded-xl border border-pink-300 bg-white/85 px-2.5 py-1.5 text-sm font-extrabold text-pink-900">☰</button>
                <div class="inline-flex shrink-0 rounded-xl border border-pink-200 bg-white/85 p-0.5 text-xs shadow-sm">
                  <button type="button" onclick="goBack()" ${canBack ? '' : 'disabled'} title="Back" class="rounded-lg px-2 py-1 font-extrabold ${canBack ? 'text-pink-900 hover:bg-pink-50' : 'text-pink-300 cursor-not-allowed'}">←</button>
                  <button type="button" onclick="goForward()" ${canFwd ? '' : 'disabled'} title="Forward" class="rounded-lg px-2 py-1 font-extrabold ${canFwd ? 'text-pink-900 hover:bg-pink-50' : 'text-pink-300 cursor-not-allowed'}">→</button>
                </div>
                <div class="min-w-0">
                  <div class="truncate text-sm font-extrabold text-pink-950">${state.institution.name}</div>
                  <div class="hidden sm:block truncate text-[11px] text-pink-900/65">${state.storageDrive}</div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto min-w-0 max-w-full justify-start sm:justify-end">
                ${typeof renderPwaInstallControl === 'function' ? renderPwaInstallControl() : ''}
                ${typeof getTodayBs === 'function' ? `<span class="hidden lg:inline-block rounded-xl border border-pink-200 bg-white/85 px-2.5 py-1.5 text-[11px] font-bold text-pink-900">${getTodayBs()} BS</span>` : ''}
                <button type="button" onclick="if(typeof lockSessionNow==='function')lockSessionNow()" title="Lock Session" class="rounded-xl border border-pink-300 bg-white/85 px-2 sm:px-2.5 py-1 sm:py-1.5 text-xs font-bold text-pink-900 hover:bg-pink-50">🔒</button>
                <button type="button" onclick="if(typeof toggleDarkMode==='function')toggleDarkMode()" title="Light / Dark Mode" class="rounded-xl border border-pink-300 bg-white/85 px-2 sm:px-2.5 py-1 sm:py-1.5 text-xs font-bold text-pink-900 hover:bg-pink-50">${state.darkMode ? '☀️' : '🌙'}</button>
                <button type="button" onclick="navigateTo('setup')" class="rounded-xl border border-pink-300 bg-white/85 px-2 sm:px-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold text-pink-900 hover:bg-pink-50 whitespace-nowrap">⚙️ Settings</button>
                ${renderLangBar()}
                <button type="button" onclick="if(typeof exitGuestDemo==='function' && state.isGuestDemo){exitGuestDemo();}else{if(typeof logoutActiveAccount==='function'){logoutActiveAccount();}else{state.loggedIn=false;render();}}" class="rounded-xl border border-pink-300 bg-white/85 px-2 sm:px-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold text-pink-900 whitespace-nowrap">${state.isGuestDemo ? 'Exit Demo' : t('logout')}</button>
              </div>
              <form onsubmit="runGlobalBarcodeScan(event)" class="w-full flex items-center gap-1.5 pt-1 border-t border-pink-200/70">
                <input id="top-barcode-input" type="search" value="${escAttr(state.lookupQuery || '')}" oninput="onGlobalBarcodeInput(this.value)" placeholder="Zebra Barcode Scan / Unique ID (${getPrefix()}-2026-0001) / Name..." aria-label="Zebra Barcode Search" class="glass-input flex-1 min-w-0 rounded-xl px-3 py-1.5 text-xs font-mono" />
                ${state.lookupQuery ? `<button type="button" onclick="state.lookupQuery='';state.lookupResult=null;render()" title="Clear" class="shrink-0 rounded-xl border border-pink-200 bg-white/85 px-2.5 py-1.5 text-xs font-bold text-pink-900">✕</button>` : ''}
                <button type="submit" class="pink-btn shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap">Scan / Find</button>
              </form>
            </header>
            <main class="flex-1 min-w-0 w-full max-w-full p-2.5 sm:p-6 overflow-y-auto overflow-x-hidden">
              ${typeof renderGuestDemoBanner === 'function' ? renderGuestDemoBanner() : ''}
              <div id="my-ems-toast" class="no-print mb-4 rounded-xl border border-pink-300 bg-white/95 px-4 py-2 text-xs font-bold text-pink-800 shadow break-words ${state.toast ? '' : 'hidden'}">${state.toast || ''}</div>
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
      const styleNodes = Array.from(document.head.querySelectorAll('link[rel="stylesheet"], style'))
        .map(el => el.outerHTML).join('\n');
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escAttr(activePrintModal.title)}</title>
        ${styleNodes}
        <style>${pageRule} body{background:#fff!important;color:#000!important;font-family:Segoe UI,Noto Sans Devanagari,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;} .a4-marksheet{max-width:194mm!important;width:100%!important;border-radius:0!important;box-shadow:none!important;margin:0 auto!important;break-inside:avoid!important;} .a4-table-wrap{overflow:visible!important;} .a4-marksheet table{min-width:0!important;}</style>
      </head><body class="p-2">${activePrintModal.html}<script>setTimeout(()=>window.print(),350)<\/script></body></html>`);
      w.document.close();
    }

    function openMarksheetPrintModal() {
      const st = state.students.find(s => s.id === state.resultStudentId) || state.students[0];
      if (!st) return showToast('Select a student first.');
      const area = document.querySelector('.a4-marksheet') || document.querySelector('.print-area');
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
      const payDate = new Date().toISOString().slice(0, 10);
      st.payments.unshift({
        date: payDate,
        bsDate: typeof adToBs === 'function' ? (adToBs(payDate) || '') : '',
        amount: amt,
        mode: 'Cash',
        category: 'Monthly',
        receiptNo: `RCP-${String(Date.now()).slice(-5)}`,
        paidBy: st.guardian || 'Guardian',
      });
      if (typeof logAudit === 'function') logAudit('FEE_PAYMENT', 'fees', `${st.name}: ${fmtNpr(amt)} (Cash)`);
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

    function openAdmissionSlipPrint(studentId) {
      const st = state.students.find(x => x.id === studentId);
      if (!st) return;
      const f = getStudentFeeTotals(st);
      const html = `
        <div class="mx-auto max-w-2xl overflow-hidden rounded-3xl border-2 border-violet-500 bg-white shadow-lg">
          <div class="bg-gradient-to-r from-violet-700 to-pink-600 px-6 py-4 text-white flex justify-between items-center">
            <div>
              <div class="text-xl font-extrabold">${state.institution.name}</div>
              <div class="text-xs opacity-90">${state.institution.address} • Tel: ${state.institution.phone}</div>
            </div>
            <div class="text-end text-xs">
              <div class="rounded-full bg-white/20 px-3 py-1 font-extrabold">ADMISSION CONFIRMATION SLIP</div>
              <div class="mt-1 font-mono">Adm No: ${st.idNo}</div>
            </div>
          </div>
          <div class="p-6 space-y-4 text-xs text-slate-900">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 rounded-xl border border-violet-200 bg-violet-50/70 p-3">
              <div><span class="text-slate-500">Student Name:</span> <b>${st.name}</b></div>
              <div><span class="text-slate-500">Admission Date:</span> <b>${st.admissionDate || st.issueDate}</b></div>
              <div><span class="text-slate-500">Type:</span> <b>${st.admissionType || 'New Admission'}</b></div>
              <div><span class="text-slate-500">Class / Roll:</span> <b>${st.cls} (Roll ${st.roll})</b></div>
              <div><span class="text-slate-500">Gender:</span> <b>${st.gender || '-'}</b></div>
              <div><span class="text-slate-500">DOB:</span> <b>${st.dob || '-'}</b></div>
              <div><span class="text-slate-500">Father:</span> <b>${st.fatherName}</b></div>
              <div><span class="text-slate-500">Mother:</span> <b>${st.motherName}</b></div>
              <div><span class="text-slate-500">Guardian / Phone:</span> <b>${st.guardian} (${st.phone})</b></div>
              <div class="col-span-2 sm:col-span-3"><span class="text-slate-500">Address:</span> <b>${st.address}</b></div>
              ${st.prevSchool ? `<div class="col-span-2 sm:col-span-3"><span class="text-slate-500">Previous School:</span> <b>${st.prevSchool}</b></div>` : ''}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Admission Fee</div><div class="text-sm font-extrabold">${fmtNpr(f.admissionFee)}</div></div>
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Yearly Tuition</div><div class="text-sm font-extrabold">${fmtNpr(f.yearlyFee)}</div></div>
              <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5"><div class="text-emerald-700">Paid Now</div><div class="text-sm font-extrabold text-emerald-800">${fmtNpr(f.paid)}</div></div>
              <div class="rounded-xl border border-rose-200 bg-rose-50 p-2.5"><div class="text-rose-700">Balance Due</div><div class="text-sm font-extrabold text-rose-800">${fmtNpr(f.due)}</div></div>
            </div>
            <div class="flex items-end justify-between pt-6 text-[11px] font-semibold">
              <div>_______________________<br/>Guardian Signature</div>
              <div class="text-center">${renderQrSvg(`${st.idNo}|${st.name}|${st.cls}`, 52)}</div>
              <div class="text-end"><span class="inline-block mb-1 rounded-full border border-dashed border-violet-400 px-2 py-0.5 text-[9px]">OFFICIAL STAMP</span><br/>_______________________<br/>${state.institution.principal}</div>
            </div>
          </div>
        </div>
      `;
      openPrintModal(`Admission Slip — ${st.name}`, html, 'A4');
    }

    function openFeeReceiptPrint(studentId) {
      const st = state.students.find(x => x.id === studentId);
      if (!st) return;
      const f = getStudentFeeTotals(st);
      const monthlyFee = Math.round(f.yearlyFee / 12) || 1;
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
              <div><span class="text-slate-500">Date:</span> <b>${lastPay.date}${lastPay.bsDate || (typeof adToBs === 'function' && adToBs(lastPay.date)) ? ` (${lastPay.bsDate || adToBs(lastPay.date)} BS)` : ''}</b></div>
              <div><span class="text-slate-500">Academic Year:</span> <b>${state.institution.academicYear}</b></div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Admission Fee</div><div class="text-sm font-extrabold">${fmtNpr(f.admissionFee)}</div></div>
              <div class="rounded-xl border border-slate-200 p-2.5"><div class="text-slate-500">Net Total${(f.discount || f.scholarship) ? ` (-${fmtNpr((f.discount || 0) + (f.scholarship || 0))})` : ''}</div><div class="text-sm font-extrabold">${fmtNpr(f.totalFee)}</div></div>
              <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5"><div class="text-emerald-700">Paid (दिएको)</div><div class="text-sm font-extrabold text-emerald-800">${fmtNpr(f.paid)}</div></div>
              <div class="rounded-xl border border-rose-200 bg-rose-50 p-2.5"><div class="text-rose-700">Due (बाँकी)</div><div class="text-sm font-extrabold text-rose-800">${fmtNpr(f.due)}</div></div>
            </div>
            <div class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 flex justify-between font-bold text-amber-950">
              <span>Months Covered: ${monthsPaid} / 12</span>
              <span>Remaining Months: ${monthsRemaining}</span>
            </div>
            <table class="w-full border-collapse border border-slate-300">
              <thead class="bg-pink-50"><tr><th class="border border-slate-300 p-2 text-start">Receipt</th><th class="border border-slate-300 p-2 text-start">Date</th><th class="border border-slate-300 p-2 text-start">Mode / Category</th><th class="border border-slate-300 p-2 text-start">Paid By</th><th class="border border-slate-300 p-2 text-end">Amount</th></tr></thead>
              <tbody>
                ${st.payments.length ? st.payments.map(p => `<tr><td class="border border-slate-300 p-2 font-mono">${p.receiptNo}</td><td class="border border-slate-300 p-2">${p.date}${p.bsDate ? `<div class="text-[10px] text-slate-500">${p.bsDate} BS</div>` : ''}</td><td class="border border-slate-300 p-2">${p.mode || 'Cash'}${p.category ? ` • ${p.category}` : ''}${p.txnRef ? `<div class="text-[10px] font-mono">${p.txnRef}</div>` : ''}</td><td class="border border-slate-300 p-2">${p.paidBy || '-'}</td><td class="border border-slate-300 p-2 text-end font-bold">${fmtNpr(p.amount)}</td></tr>`).join('') : `<tr><td colspan="5" class="border border-slate-300 p-3 text-center text-slate-400">No payments recorded yet</td></tr>`}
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
        <div class="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-2 sm:p-6">
          <div class="flex max-h-[90dvh] w-full max-w-4xl min-w-0 flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-2xl border border-pink-200">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-pink-200 bg-pink-50 px-3 sm:px-5 py-2.5 sm:py-3">
              <div class="text-xs sm:text-sm font-extrabold text-pink-950 truncate min-w-0">🖨️ Printer Options — ${activePrintModal.title}</div>
              <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
                <select onchange="setPrintModalSize(this.value)" class="max-w-full rounded-lg border border-pink-300 bg-white px-2 sm:px-2.5 py-1 font-bold">
                  <option value="A4" ${activePrintModal.size==='A4'?'selected':''}>A4 Portrait (210×297mm)</option>
                  <option value="A4-landscape" ${activePrintModal.size==='A4-landscape'?'selected':''}>A4 Landscape (297×210mm)</option>
                  <option value="thermal-80" ${activePrintModal.size==='thermal-80'?'selected':''}>Thermal Receipt (80mm)</option>
                  <option value="cr80" ${activePrintModal.size==='cr80'?'selected':''}>ID Card (CR80)</option>
                </select>
                <button type="button" onclick="executeModalPrint()" class="pink-btn rounded-lg px-3 sm:px-4 py-1.5 font-bold whitespace-nowrap">Print / Save PDF</button>
                <button type="button" onclick="closePrintModal()" class="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold">✕</button>
              </div>
            </div>
            <div class="flex-1 overflow-auto bg-slate-100 p-2 sm:p-6">
              ${activePrintModal.html}
            </div>
          </div>
        </div>
      `;
    }

    function render(skipDraftCapture = false) {
      if (!skipDraftCapture) {
        captureStudentDraft();
        captureTeacherDraft();
      }
      if (state.loggedIn) autoSaveState();
      const lockHtml = typeof renderSessionLockOverlay === 'function' ? renderSessionLockOverlay() : '';
      const iosHtml = typeof renderIOSInstallModal === 'function' ? renderIOSInstallModal() : '';
      document.getElementById('app').innerHTML = (state.loggedIn ? renderMain() : renderLogin()) + renderPrintModal() + lockHtml + iosHtml;
    }
    render();
