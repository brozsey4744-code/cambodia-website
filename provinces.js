/* ==========================================================================
   Explore Cambodia – ដំណើរកម្ពុជា
   Content data: provinces, destinations, food, culture, news, history.
   Every text field is a pair: [Khmer, English].

   DATA SOURCES
   - Population: General Population Census of Cambodia 2019 (National Institute
     of Statistics, Ministry of Planning), de facto population.
   - Area (km²): NIS figures matching the 2019 census boundaries.
   - Coordinates: approximate location of each provincial capital.
   ========================================================================== */
(function (global) {
  'use strict';

  const SOURCE = {
    km: 'ប្រភព៖ ជំរឿនប្រជាជនទូទៅនៃព្រះរាជាណាចក្រកម្ពុជា ឆ្នាំ ២០១៩ (វិទ្យាស្ថានជាតិស្ថិតិ)',
    en: 'Source: General Population Census of Cambodia 2019 (National Institute of Statistics)'
  };

  const REGIONS = {
    plains:    { icon: 'bi-water',   km: 'វាលទំនាបកណ្ដាល និងមេគង្គ', en: 'Central & Mekong Plains' },
    tonlesap:  { icon: 'bi-tsunami', km: 'តំបន់បឹងទន្លេសាប និងពាយ័ព្យ', en: 'Tonle Sap & Northwest' },
    highlands: { icon: 'bi-tree',    km: 'តំបន់ខ្ពង់រាប និងឦសាន', en: 'Highlands & Northeast' },
    coast:     { icon: 'bi-sun',     km: 'តំបន់ឆ្នេរសមុទ្រ និងនិរតី', en: 'Coast & Southwest' }
  };

  const TYPES = {
    nature:  { icon: 'bi-tree-fill',    km: 'ធម្មជាតិ', en: 'Nature' },
    history: { icon: 'bi-bank',         km: 'ប្រវត្តិសាស្ត្រ', en: 'History' },
    culture: { icon: 'bi-stars',        km: 'វប្បធម៌', en: 'Culture' },
    beach:   { icon: 'bi-umbrella-fill', km: 'ឆ្នេរ និងកោះ', en: 'Beach & Islands' }
  };

  const PROVINCES = [
    {
      id: 'phnom-penh', km: 'រាជធានីភ្នំពេញ', en: 'Phnom Penh', kind: 'capital', region: 'plains', types: ['culture', 'history'],
      lat: 11.5564, lng: 104.9282, cap: ['ខណ្ឌដូនពេញ', 'Daun Penh'], pop: 2281951, area: 679,
      desc: ['រាជធានីនៃព្រះរាជាណាចក្រកម្ពុជា ដែលមានព្រះបរមរាជវាំង សារមន្ទីរ ផ្សារ និងជីវភាពទីក្រុងដ៏រស់រវើក នៅត្រង់ចតុមុខ ជាចំណុចជួបគ្នានៃទន្លេមេគង្គ ទន្លេសាប និងទន្លេបាសាក់។',
             'Cambodia’s capital, home to the Royal Palace, museums, markets and a lively riverside city life at Chaktomuk, where the Mekong, Tonle Sap and Bassac rivers meet.'],
      history: ['ភ្នំពេញក្លាយជារាជធានីនៅឆ្នាំ ១៨៦៦ ក្នុងរជ្ជកាលព្រះបាទនរោត្តម ក្រោយពីព្រះរាជវាំងចាកចេញពីឧដុង្គ។ ទំនៀមទម្លាប់និយាយថា ឈ្មោះភ្នំពេញទាក់ទងនឹងដូនពេញ និងវត្តភ្នំ។',
                'Phnom Penh became the capital in 1866 under King Norodom, when the royal court moved from Oudong. Tradition links the city’s name to Daun Penh and Wat Phnom.'],
      geo: ['ស្ថិតនៅលើវាលទំនាបមេគង្គ ត្រង់ចំណុចជួបគ្នានៃទន្លេធំៗចំនួនបី។ ជារាជធានីដែលមានដង់ស៊ីតេប្រជាជនខ្ពស់បំផុតរបស់ប្រទេស។',
            'Set on the Mekong plain where three major rivers meet, Phnom Penh is the country’s most densely populated administrative area.'],
      culture: ['ជាទីតាំងនៃរាជបាឡេ របាំអប្សរា និងបុណ្យអុំទូក បណ្ដែតប្រទីប សំពះព្រះខែ អកអំបុក ដែលប្រារព្ធតាមមាត់ទន្លេជារៀងរាល់ឆ្នាំ។',
                'Home to the Royal Ballet, Apsara dance and the annual Water Festival celebrated along the riverfront.'],
      attractions: [['ព្រះបរមរាជវាំង និងវត្តព្រះកែវមរកត', 'Royal Palace & Silver Pagoda'], ['សារមន្ទីរជាតិ', 'National Museum'], ['វិមានឯករាជ្យ', 'Independence Monument'], ['វត្តភ្នំ', 'Wat Phnom'], ['ផ្សារធំថ្មី', 'Central Market (Phsar Thmei)']],
      food: [['គុយទាវភ្នំពេញ', 'Phnom Penh noodle soup (kuy teav)'], ['អាម៉ុកត្រី', 'Fish amok'], ['ឡុកឡាក់', 'Lok lak']]
    },
    {
      id: 'siem-reap', km: 'ខេត្តសៀមរាប', en: 'Siem Reap', kind: 'province', region: 'tonlesap', types: ['history', 'culture', 'nature'],
      lat: 13.3633, lng: 103.8564, cap: ['ក្រុងសៀមរាប', 'Siem Reap'], pop: 1014234, area: 10299,
      desc: ['ខេត្តដែលមានតំបន់ប្រាសាទអង្គរ ជាបេតិកភណ្ឌពិភពលោក និងជាគោលដៅទេសចរណ៍ដ៏ល្បីបំផុតរបស់កម្ពុជា។',
             'Home to the Angkor temples, a UNESCO World Heritage Site and Cambodia’s best-known travel destination.'],
      history: ['អង្គរជារាជធានីនៃចក្រភពខ្មែរពីសតវត្សទី ៩ ដល់ទី ១៥។ ប្រាសាទអង្គរវត្តកសាងនៅដើមសតវត្សទី ១២ ក្រោមព្រះបាទសូរ្យវរ្ម័នទី ២ ហើយតំបន់អង្គរត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌពិភពលោកឆ្នាំ ១៩៩២។',
                'Angkor was the capital of the Khmer Empire from the 9th to the 15th century. Angkor Wat was built in the early 12th century under Suryavarman II, and the Angkor area was inscribed as a World Heritage Site in 1992.'],
      geo: ['ស្ថិតនៅជិតច្រាំងខាងជើងនៃបឹងទន្លេសាប ជាបឹងទឹកសាបធំជាងគេនៅអាស៊ីអាគ្នេយ៍ ដែលចិញ្ចឹមជីវិតភូមិអណ្ដែតទឹក និងវាលស្រែជុំវិញ។',
            'Lies near the northern shore of Tonle Sap, Southeast Asia’s largest freshwater lake, which sustains floating villages and the surrounding rice fields.'],
      culture: ['ជាមជ្ឈមណ្ឌលសិល្បៈខ្មែរ ដូចជារបាំអប្សរា ល្ខោនស្បែកធំ និងសិប្បកម្មឆ្លាក់ថ្ម ឈើ និងត្បាញសូត្រ។',
                'A centre of Khmer arts: Apsara dance, shadow puppetry (Sbek Thom) and crafts such as stone and wood carving and silk weaving.'],
      attractions: [['អង្គរវត្ត', 'Angkor Wat'], ['ប្រាសាទបាយ័ន', 'Bayon Temple'], ['ប្រាសាទតាព្រហ្ម', 'Ta Prohm'], ['ប្រាសាទបន្ទាយស្រី', 'Banteay Srei'], ['ភូមិអណ្ដែតទឹកកំពង់ភ្លុក', 'Kampong Phluk floating village']],
      food: [['អាម៉ុកត្រី', 'Fish amok'], ['សម្លការីខ្មែរ', 'Khmer red curry'], ['នំបញ្ចុក', 'Num banh chok']]
    },
    {
      id: 'battambang', km: 'ខេត្តបាត់ដំបង', en: 'Battambang', kind: 'province', region: 'tonlesap', types: ['culture', 'history', 'nature'],
      lat: 13.0957, lng: 103.2022, cap: ['ក្រុងបាត់ដំបង', 'Battambang'], pop: 997169, area: 11702,
      desc: ['ជាជើងឯកស្រូវអង្ករនៃកម្ពុជា មានស្ថាបត្យកម្មបែបអាណានិគមបារាំង ប្រាសាទបុរាណ និងទេសភាពជនបទដ៏ស្រស់ស្អាត។',
             'Cambodia’s rice bowl, with French-colonial architecture, ancient temples and beautiful countryside.'],
      history: ['បាត់ដំបងស្ថិតក្រោមការគ្រប់គ្រងរបស់សៀមចាប់ពីចុងសតវត្សទី ១៨ រហូតដល់ត្រឡប់មកកម្ពុជាវិញក្នុងឆ្នាំ ១៩០៧ តាមសន្ធិសញ្ញាបារាំង-សៀម។',
                'Battambang was under Siamese control from the late 18th century until it returned to Cambodia in 1907 under a Franco-Siamese treaty.'],
      geo: ['ជាខេត្តវាលទំនាបដ៏ធំទូលាយ មានទន្លេសង្កែហូរកាត់ ដែលផ្ដល់ដីល្អសម្រាប់ដាំស្រូវ និងដំណាំកសិកម្ម។',
            'A broad plain crossed by the Sangker river, giving fertile land for rice and other crops.'],
      culture: ['ជាទីក្រុងដែលល្បីខាងសិល្បៈសម័យថ្មី សិល្បៈសៀក និងប្រពៃណីស្រែចម្ការជនបទ។',
                'A town known for contemporary arts, circus performance and rural farming traditions.'],
      attractions: [['រថភ្លើងឫស្សី (ណូរី)', 'Bamboo Train (Norry)'], ['ភ្នំសំពៅ និងរូងប្រចៀវ', 'Phnom Sampov & bat cave'], ['ប្រាសាទអេកភ្នំ', 'Wat Ek Phnom'], ['ប្រាសាទបាណន់', 'Phnom Banan']],
      food: [['ឡុតឆា', 'Lort cha (stir-fried short noodles)'], ['សម្លម្ជូរ', 'Sour soup (samlor machu)'], ['អង្ករផ្ការំដួល', 'Phka Rumduol fragrant rice']]
    },
    {
      id: 'banteay-meanchey', km: 'ខេត្តបន្ទាយមានជ័យ', en: 'Banteay Meanchey', kind: 'province', region: 'tonlesap', types: ['history', 'culture'],
      lat: 13.5859, lng: 102.9737, cap: ['ក្រុងសេរីសោភ័ណ', 'Serei Saophoan'], pop: 861883, area: 6679,
      desc: ['ខេត្តភាគពាយ័ព្យ ជាទីតាំងប្រាសាទបន្ទាយឆ្មារ និងច្រកទ្វារព្រំដែនអន្តរជាតិប៉ោយប៉ែត។',
             'A northwestern province with the Banteay Chhmar temple and the Poipet international border gate.'],
      history: ['ប្រាសាទបន្ទាយឆ្មារកសាងនៅចុងសតវត្សទី ១២ ដល់ដើមសតវត្សទី ១៣ ក្នុងរជ្ជកាលព្រះបាទជ័យវរ្ម័នទី ៧។',
                'Banteay Chhmar was built in the late 12th to early 13th century during the reign of Jayavarman VII.'],
      geo: ['ជាខេត្តព្រំដែនជាប់ប្រទេសថៃ ស្ថិតលើវាលទំនាបភាគពាយ័ព្យ ដែលមានដីសម្រាប់ដាំស្រូវ និងដំណាំឧស្សាហកម្ម។',
            'A border province next to Thailand on the northwestern plains, with land suited to rice and other crops.'],
      culture: ['ជាផ្លូវឆ្លងកាត់នៃពាណិជ្ជកម្មព្រំដែន បង្កើតបានជាផ្សារ និងជីវភាពចម្រុះវប្បធម៌។',
                'A crossroads of border trade, shaping busy markets and a blend of cultures.'],
      attractions: [['ប្រាសាទបន្ទាយឆ្មារ', 'Banteay Chhmar Temple'], ['ក្រុងប៉ោយប៉ែត', 'Poipet'], ['ក្រុងសេរីសោភ័ណ', 'Serei Saophoan town']],
      food: [['គុយទាវសាច់ជ្រូក', 'Pork noodle soup'], ['បាយសាច់ជ្រូក', 'Grilled pork with rice'], ['ត្រីអាំង', 'Grilled fish']]
    },
    {
      id: 'kampong-cham', km: 'ខេត្តកំពង់ចាម', en: 'Kampong Cham', kind: 'province', region: 'plains', types: ['history', 'culture', 'nature'],
      lat: 11.9934, lng: 105.4635, cap: ['ក្រុងកំពង់ចាម', 'Kampong Cham'], pop: 899791, area: 4549,
      desc: ['ខេត្តមាត់ទន្លេមេគង្គ ដែលល្បីខាងវត្តនគរ ភ្នំប្រុស-ភ្នំស្រី និងចម្ការកៅស៊ូ។',
             'A Mekong riverside province known for Wat Nokor, Phnom Pros–Phnom Srei and rubber plantations.'],
      history: ['កំពង់ចាមជាទីក្រុងពាណិជ្ជកម្មសំខាន់តាមដងទន្លេ និងជាមជ្ឈមណ្ឌលចម្ការកៅស៊ូសម័យបារាំង។ ក្នុងឆ្នាំ ២០១៣ ខេត្តត្បូងឃ្មុំត្រូវបានបំបែកចេញពីខេត្តនេះ។',
                'Kampong Cham was an important Mekong trading town and a French-era rubber hub. In 2013, Tbong Khmum province was separated from it.'],
      geo: ['ស្ថិតនៅមាត់ទន្លេមេគង្គ ដែលជាទន្លេធំបំផុតរបស់ប្រទេស ជាមួយវាលទំនាប និងដីក្រហមសម្រាប់ដាំកៅស៊ូ។',
            'Set on the Mekong, the country’s largest river, with flat plains and red soils suited to rubber.'],
      culture: ['ជាតំបន់ដែលសហគមន៍ខ្មែរ និងចាមរស់នៅជាមួយគ្នា ព្រមទាំងមានបុណ្យទានតាមវត្តអារាមយ៉ាងរស់រវើក។',
                'Khmer and Cham communities live side by side, with lively pagoda festivals.'],
      attractions: [['វត្តនគរ', 'Wat Nokor'], ['ភ្នំប្រុស និងភ្នំស្រី', 'Phnom Pros & Phnom Srei'], ['កោះប៉ែន', 'Koh Paen island'], ['មាត់ទន្លេមេគង្គ', 'Mekong riverfront']],
      food: [['ពីងពាងចៀន (ស្គន់)', 'Fried tarantula (Skuon)'], ['ត្រីទន្លេអាំង', 'Grilled Mekong fish'], ['នំបញ្ចុក', 'Num banh chok']]
    },
    {
      id: 'kampong-chhnang', km: 'ខេត្តកំពង់ឆ្នាំង', en: 'Kampong Chhnang', kind: 'province', region: 'tonlesap', types: ['culture', 'nature'],
      lat: 12.25, lng: 104.6667, cap: ['ក្រុងកំពង់ឆ្នាំង', 'Kampong Chhnang'], pop: 527027, area: 5521,
      desc: ['ខេត្តដែលល្បីខាងគ្រឿងស្មូនដីឥដ្ឋ និងភូមិអណ្ដែតទឹកលើបឹងទន្លេសាប។',
             'Famous for clay pottery and floating villages on Tonle Sap.'],
      history: ['ឈ្មោះ "កំពង់ឆ្នាំង" មានន័យថា កំពង់ដែលមានឆ្នាំង ដែលឆ្លុះបញ្ចាំងពីប្រពៃណីស្មូនឆ្នាំងដ៏យូរលង់របស់ខេត្ត។',
                'The name “Kampong Chhnang” means “port of pots”, reflecting the province’s long tradition of pottery.'],
      geo: ['ទីរួមខេត្តស្ថិតនៅមាត់ទន្លេសាប ជាមួយវាលស្រែ និងភ្នំតូចៗជុំវិញ។',
            'The provincial town sits on the Tonle Sap river, surrounded by rice fields and low hills.'],
      culture: ['សិប្បករស្មូនឆ្នាំងធ្វើដោយដៃ និងអ្នកនេសាទតាមបឹង ជាចរិតលក្ខណៈវប្បធម៌របស់ខេត្ត។',
                'Hand-made pottery and lake fishing define the province’s cultural character.'],
      attractions: [['ភូមិអណ្ដែតទឹកលើបឹងទន្លេសាប', 'Tonle Sap floating villages'], ['ភូមិស្មូនឆ្នាំង', 'Pottery villages'], ['កំពង់ផែទន្លេសាប', 'Tonle Sap river port']],
      food: [['ត្រីងៀត', 'Dried fish'], ['ប្រហុក', 'Prahok (fermented fish paste)'], ['ម្ហូបត្រីទន្លេសាប', 'Tonle Sap fish dishes']]
    },
    {
      id: 'kampong-speu', km: 'ខេត្តកំពង់ស្ពឺ', en: 'Kampong Speu', kind: 'province', region: 'coast', types: ['nature', 'history'],
      lat: 11.4533, lng: 104.52, cap: ['ក្រុងចបារមន', 'Chbar Mon'], pop: 877523, area: 7017,
      desc: ['ខេត្តដែលមានឧទ្យានជាតិគិរីរម្យ ភ្នំឧដុង្គ និងស្ករត្នោតល្បី។',
             'Known for Kirirom National Park, Oudong Mountain and its palm sugar.'],
      history: ['ភ្នំឧដុង្គជារាជធានីនៃកម្ពុជាពីឆ្នាំ ១៦១៨ ដល់ ១៨៦៦ ហើយមានចេតិយរបស់ព្រះមហាក្សត្រជាច្រើន។',
                'Oudong was the capital of Cambodia from 1618 to 1866 and holds many royal stupas.'],
      geo: ['មានខ្ពង់រាបគិរីរម្យ ដែលមានព្រៃស្រល់ និងអាកាសធាតុត្រជាក់ នៅជើងភ្នំក្រវាញ។',
            'Includes the cool, pine-covered Kirirom plateau at the edge of the Cardamom Mountains.'],
      culture: ['គ្រួសារអ្នកស្រុកឡើងត្នោតធ្វើស្ករត្នោត ជាប្រពៃណីជនបទដែលនៅតែរស់រានមានជីវិត។',
                'Local families climb sugar palms to make palm sugar, a living rural tradition.'],
      attractions: [['ឧទ្យានជាតិគិរីរម្យ', 'Kirirom National Park'], ['ភ្នំឧដុង្គ', 'Oudong Mountain'], ['ភ្នំឱរ៉ាល់', 'Phnom Aural (Cambodia’s highest peak)']],
      food: [['ស្ករត្នោតកំពង់ស្ពឺ', 'Kampong Speu palm sugar'], ['ទឹកត្នោតស្រស់', 'Fresh palm juice'], ['នំអន្សម', 'Num ansom (sticky rice cake)']]
    },
    {
      id: 'kampong-thom', km: 'ខេត្តកំពង់ធំ', en: 'Kampong Thom', kind: 'province', region: 'tonlesap', types: ['history', 'nature'],
      lat: 12.7112, lng: 104.8887, cap: ['ក្រុងស្ទឹងសែន', 'Stung Saen'], pop: 681549, area: 13814,
      desc: ['ខេត្តដែលមានសំបូរព្រៃគុក ជារាជធានីបុរាណមុនសម័យអង្គរ និងជាបេតិកភណ្ឌពិភពលោក។',
             'Home to Sambor Prei Kuk, an ancient pre-Angkorian capital and World Heritage Site.'],
      history: ['សំបូរព្រៃគុក ឬអីសានបុរៈ ជារាជធានីនៃចេនឡាក្នុងសតវត្សទី ៧ ក្រោមព្រះបាទឥសានវរ្ម័នទី ១ ហើយត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌពិភពលោកឆ្នាំ ២០១៧។',
                'Sambor Prei Kuk, ancient Isanapura, was the capital of Chenla in the 7th century under Isanavarman I and was inscribed as a World Heritage Site in 2017.'],
      geo: ['ជាខេត្តធំទី ២ របស់ប្រទេសតាមផ្ទៃក្រឡា ដែលសម្បូរព្រៃឈើ វាលស្រែ និងមានស្ទឹងសែនហូរកាត់។',
            'The country’s second-largest province by area, with forests, rice fields and the Stung Sen river.'],
      culture: ['ជាតំបន់ជនបទដែលរក្សាបុណ្យប្រពៃណីខ្មែរតាមភូមិ និងវត្តអារាមយ៉ាងរឹងមាំ។',
                'A rural heartland that keeps Khmer village and pagoda traditions strong.'],
      attractions: [['សំបូរព្រៃគុក', 'Sambor Prei Kuk'], ['ភ្នំសន្ទុក', 'Phnom Santuk'], ['ទន្លេស្ទឹងសែន', 'Stung Sen river']],
      food: [['នំអន្សម', 'Num ansom'], ['ត្រីអាំង', 'Grilled fish'], ['សម្លម្ជូរ', 'Sour soup']]
    },
    {
      id: 'kampot', km: 'ខេត្តកំពត', en: 'Kampot', kind: 'province', region: 'coast', types: ['nature', 'history', 'beach'],
      lat: 10.6104, lng: 104.1815, cap: ['ក្រុងកំពត', 'Kampot'], pop: 593829, area: 4873,
      desc: ['ខេត្តមាត់សមុទ្រដ៏ស្ងប់ស្ងាត់ ដែលល្បីខាងម្រេចកំពត ភ្នំបូកគោ និងទន្លេកំពត។',
             'A calm coastal province famed for Kampot pepper, Bokor mountain and the Kampot river.'],
      history: ['ក្នុងសម័យអាណានិគមបារាំង កំពតជាទីក្រុងកំពង់ផែសំខាន់ ហើយស្ថានីយ៍លំហែបូកគោត្រូវបានសាងសង់ក្នុងទសវត្សរ៍ ១៩២០។',
                'Kampot was an important port town under French rule, and the Bokor hill station was built in the 1920s.'],
      geo: ['ស្ថិតរវាងជួរភ្នំដំរី និងឆ្នេរសមុទ្រ ជាមួយចម្ការម្រេច ស្រែអំបិល និងទន្លេកំពត។',
            'Lies between the Elephant Mountains and the sea, with pepper farms, salt fields and the Kampot river.'],
      culture: ['ជាទីក្រុងស្ងប់ស្ងាត់ មានស្ថាបត្យកម្មបារាំងបុរាណ និងជីវភាពអ្នកចម្ការម្រេច និងអ្នកធ្វើអំបិល។',
                'A relaxed town of old French shophouses, pepper growers and salt workers.'],
      attractions: [['ឧទ្យានជាតិព្រះមុនីវង្ស (បូកគោ)', 'Bokor National Park'], ['ចម្ការម្រេចកំពត', 'Kampot pepper farms'], ['ស្រែអំបិលកំពត', 'Kampot salt fields'], ['ទន្លេកំពត', 'Kampot river']],
      food: [['ក្តាមឆាម្រេចខ្ចី', 'Crab with fresh Kampot pepper'], ['ទុរេនកំពត', 'Kampot durian'], ['ម្រេចកំពត', 'Kampot pepper']]
    },
    {
      id: 'kandal', km: 'ខេត្តកណ្ដាល', en: 'Kandal', kind: 'province', region: 'plains', types: ['culture', 'nature'],
      lat: 11.4833, lng: 104.95, cap: ['ក្រុងតាខ្មៅ', 'Ta Khmau'], pop: 1201581, area: 3568,
      desc: ['ខេត្តជុំវិញរាជធានីភ្នំពេញ ដែលមានកោះដាច់ល្បីខាងត្បាញសូត្រ និងតំបន់លំហែតាមដងទន្លេ។',
             'The province around Phnom Penh, with Silk Island (Koh Dach) and relaxing riverside areas.'],
      history: ['ឈ្មោះ "កណ្ដាល" មានន័យថា ចំកណ្ដាល ហើយខេត្តនេះព័ទ្ធជុំវិញរាជធានីភ្នំពេញ តាមដងទន្លេមេគង្គ និងបាសាក់។',
                'The name “Kandal” means “middle”; the province surrounds the capital along the Mekong and Bassac rivers.'],
      geo: ['ជាវាលទំនាបទន្លេមេគង្គ និងបាសាក់ ដែលមានដីល្អ និងកោះជាច្រើនសម្រាប់កសិកម្ម។',
            'A flat Mekong–Bassac plain with fertile soil and many farmed river islands.'],
      culture: ['ភូមិតាមដងទន្លេល្បីខាងត្បាញសូត្រ ធ្វើគ្រឿងប្រើប្រាស់ និងរក្សាប្រពៃណីខ្មែរ។',
                'Riverside villages are known for silk weaving and handicrafts that keep Khmer traditions alive.'],
      attractions: [['កោះដាច់ (កោះសូត្រ)', 'Koh Dach (Silk Island)'], ['តំបន់លំហែកៀនស្វាយ', 'Kien Svay recreation area'], ['ភូមិតាមដងទន្លេមេគង្គ', 'Mekong riverside villages']],
      food: [['ត្រីទន្លេអាំង', 'Grilled river fish'], ['សម្លម្ជូរ', 'Sour soup'], ['ផ្លែឈើតាមរដូវ', 'Seasonal fruits']]
    },
    {
      id: 'kep', km: 'ខេត្តកែប', en: 'Kep', kind: 'province', region: 'coast', types: ['beach', 'nature'],
      lat: 10.4829, lng: 104.3167, cap: ['ក្រុងកែប', 'Kep'], pop: 42665, area: 336,
      desc: ['ខេត្តតូចបំផុតរបស់កម្ពុជា ដែលល្បីខាងផ្សារក្តាម ឆ្នេរសមុទ្រ និងកោះទន្សាយ។',
             'Cambodia’s smallest province, known for its crab market, beaches and Rabbit Island.'],
      history: ['កែបត្រូវបានអភិវឌ្ឍជាទីក្រុងលំហែមាត់សមុទ្រក្នុងសម័យអាណានិគមបារាំង ហើយនៅមានវីឡាបន្សល់ទុកជាច្រើន។',
                'Kep was developed as a French-colonial seaside resort, and many of its old villas still stand.'],
      geo: ['ជាខេត្តតូចមាត់សមុទ្រក្នុងឈូងសមុទ្រថៃ មានឧទ្យានជាតិកែប កោះតូចៗ និងទឹកសមុទ្រស្ងប់។',
            'A tiny coastal province on the Gulf of Thailand with a national park, small islands and calm waters.'],
      culture: ['ជីវភាពអ្នកនេសាទ និងអ្នកលក់ក្តាមនៅផ្សារក្តាម ជាស្នាមវប្បធម៌ពិសេសរបស់ខេត្ត។',
                'Fishing life and the daily crab trade give Kep its distinctive local character.'],
      attractions: [['ផ្សារក្តាមកែប', 'Kep Crab Market'], ['កោះទន្សាយ', 'Rabbit Island (Koh Tonsay)'], ['ឧទ្យានជាតិកែប', 'Kep National Park'], ['ឆ្នេរកែប', 'Kep Beach']],
      food: [['ក្តាមឆាម្រេចខ្ចី', 'Kep crab with green pepper'], ['អាហារសមុទ្រស្រស់', 'Fresh seafood'], ['ត្រីមឹកអាំង', 'Grilled squid']]
    },
    {
      id: 'koh-kong', km: 'ខេត្តកោះកុង', en: 'Koh Kong', kind: 'province', region: 'coast', types: ['nature', 'beach'],
      lat: 11.6153, lng: 102.9847, cap: ['ក្រុងខេមរភូមិន្ទ', 'Khemarak Phoumin'], pop: 125902, area: 11160,
      desc: ['ខេត្តព្រៃឈើ និងមាត់សមុទ្រ ដែលមានជួរភ្នំក្រវាញ ព្រៃកោងកាង និងទឹកធ្លាក់។',
             'A province of forest and coast with the Cardamom Mountains, mangroves and waterfalls.'],
      history: ['ជាខេត្តព្រំដែនជាប់ប្រទេសថៃ និងជាច្រកទ្វារសំខាន់ទៅកាន់ឆ្នេរសមុទ្រភាគនិរតីនៃប្រទេស។',
                'A border province next to Thailand and a key gateway to Cambodia’s southwest coast.'],
      geo: ['គ្របដណ្ដប់ដោយព្រៃឈើក្រាស់នៃជួរភ្នំក្រវាញ ព្រៃកោងកាង និងកោះជាច្រើនក្នុងឈូងសមុទ្រថៃ។',
            'Covered by dense Cardamom forest, mangroves and many islands in the Gulf of Thailand.'],
      culture: ['សហគមន៍ទេសចរណ៍អេកូ ដូចជាឈីផាត និងជីវភាពអ្នកនេសាទតាមមាត់សមុទ្រ។',
                'Community-based ecotourism such as Chi Phat, alongside coastal fishing life.'],
      attractions: [['ទឹកធ្លាក់តាតៃ', 'Tatai Waterfall'], ['ព្រៃកោងកាងពាមក្រសោប', 'Peam Krasaop mangrove forest'], ['សហគមន៍ឈីផាត', 'Chi Phat eco-community'], ['កោះកុង', 'Koh Kong Island']],
      food: [['អាហារសមុទ្រស្រស់', 'Fresh seafood'], ['ក្តាមស្ងោរ', 'Steamed crab'], ['ត្រីអាំង', 'Grilled fish']]
    },
    {
      id: 'kratie', km: 'ខេត្តក្រចេះ', en: 'Kratie', kind: 'province', region: 'highlands', types: ['nature', 'culture'],
      lat: 12.4881, lng: 106.0188, cap: ['ក្រុងក្រចេះ', 'Kratie'], pop: 374755, area: 11094,
      desc: ['ខេត្តតាមដងទន្លេមេគង្គ ដែលល្បីខាងត្រីផ្សោតទន្លេមេគង្គ កោះត្រង់ និងស្ថាបត្យកម្មបារាំង។',
             'A Mekong province known for its river dolphins, Koh Trong island and French-colonial buildings.'],
      history: ['ក្រចេះជាទីក្រុងកំពង់ផែតាមដងទន្លេមេគង្គ ដែលមានអគារសម័យអាណានិគមបារាំងនៅតាមមាត់ទន្លេ។',
                'Kratie is a Mekong port town with colonial-era buildings along its riverfront.'],
      geo: ['ទន្លេមេគង្គហូរកាត់ខេត្ត បង្កើតជាកោះ ទឹកជ្រៅ និងជម្រកសម្រាប់ត្រីផ្សោត។',
            'The Mekong forms islands and deep pools here, providing habitat for Irrawaddy dolphins.'],
      culture: ['ភូមិនេសាទតាមមាត់ទន្លេ និងសហគមន៍ជនជាតិដើមភាគតិច ដែលរក្សាទំនៀមទម្លាប់ប្រពៃណី។',
                'Fishing villages and indigenous communities who keep their traditional customs.'],
      attractions: [['ត្រីផ្សោតទន្លេមេគង្គ (កំពី)', 'Mekong Irrawaddy dolphins (Kampi)'], ['កោះត្រង់', 'Koh Trong island'], ['ភ្នំសំបុក', 'Phnom Sambok'], ['មាត់ទន្លេក្រចេះ', 'Kratie riverfront']],
      food: [['ក្រូចថ្លុងកោះត្រង់', 'Koh Trong pomelo'], ['ត្រីទន្លេអាំង', 'Grilled Mekong fish'], ['បាយក្រឡាន', 'Sticky rice in bamboo']]
    },
    {
      id: 'mondulkiri', km: 'ខេត្តមណ្ឌលគិរី', en: 'Mondulkiri', kind: 'province', region: 'highlands', types: ['nature', 'culture'],
      lat: 12.456, lng: 107.188, cap: ['ក្រុងសែនមនោរម្យ', 'Sen Monorom'], pop: 92213, area: 14288,
      desc: ['ខេត្តខ្ពង់រាប ដែលមានភ្នំបៃតងរលក ទឹកធ្លាក់ និងសហគមន៍ជនជាតិព្នង។',
             'A highland province of rolling green hills, waterfalls and the indigenous Bunong community.'],
      history: ['ឈ្មោះ "មណ្ឌលគិរី" ច្រើនត្រូវបានប្រែថា "ភូមិភ្នំជុំគ្នា" ហើយខេត្តនេះជាទីលំនៅប្រពៃណីរបស់ជនជាតិព្នង។',
                'The name “Mondulkiri” is often translated as “meeting of the hills”, and the province is the traditional home of the Bunong people.'],
      geo: ['ជាខេត្តធំបំផុតរបស់កម្ពុជា ស្ថិតលើខ្ពង់រាប ដែលមានអាកាសធាតុត្រជាក់ជាងតំបន់ផ្សេង។',
            'Cambodia’s largest province by area, on a plateau with a cooler climate than the lowlands.'],
      culture: ['ជនជាតិព្នងមានភាសា សំលៀកបំពាក់ និងទំនៀមទម្លាប់ពិសេស ព្រមទាំងទំនាក់ទំនងជិតស្និទ្ធជាមួយព្រៃឈើ និងដំរី។',
                'The Bunong have their own language, dress and customs, with a close bond to forest and elephants.'],
      attractions: [['ទឹកធ្លាក់ប៊ូស្រា', 'Bou Sra Waterfall'], ['ទីក្រុងសែនមនោរម្យ', 'Sen Monorom town'], ['ជម្រកដំរី', 'Elephant sanctuaries'], ['តំបន់ព្រៃសីម៉ា', 'Seima Protected Forest']],
      food: [['បាយក្រឡាន', 'Sticky rice in bamboo'], ['ទឹកឃ្មុំព្រៃ', 'Wild honey'], ['សាច់អាំង', 'Grilled meats']]
    },
    {
      id: 'oddar-meanchey', km: 'ខេត្តឧត្តរមានជ័យ', en: 'Oddar Meanchey', kind: 'province', region: 'tonlesap', types: ['history', 'nature'],
      lat: 14.1816, lng: 103.5176, cap: ['ក្រុងសំរោង', 'Samraong'], pop: 276038, area: 6158,
      desc: ['ខេត្តភាគខាងជើងតាមជួរភ្នំដងរែក ដែលមានទេសភាពភ្នំ និងទីតាំងប្រវត្តិសាស្ត្រអន្លង់វែង។',
             'A northern province along the Dangrek Mountains with mountain scenery and the historic town of Anlong Veng.'],
      history: ['ឈ្មោះ "ឧត្តរមានជ័យ" មានន័យថា ជ័យជំនះនៅទិសខាងជើង។ អន្លង់វែងជាតំបន់ប្រវត្តិសាស្ត្រនៃទសវត្សរ៍ ១៩៩០។',
                'The name “Oddar Meanchey” means “victorious north”. Anlong Veng is a historic site of the 1990s.'],
      geo: ['ស្ថិតតាមព្រំដែនជាប់ប្រទេសថៃ ជាមួយជួរភ្នំដងរែក និងវាលទំនាបស្រូវ។',
            'Lies on the Thai border, with the Dangrek escarpment to the north and rice plains below.'],
      culture: ['ជីវភាពជនបទ ផ្សារព្រំដែន និងវត្តអារាមតាមភូមិ ជាចរិតលក្ខណៈរបស់តំបន់ខាងជើង។',
                'Rural life, border markets and village pagodas shape the character of the north.'],
      attractions: [['ជួរភ្នំដងរែក', 'Dangrek Mountains'], ['អន្លង់វែង', 'Anlong Veng'], ['ក្រុងសំរោង', 'Samraong town']],
      food: [['សាច់ជ្រូកអាំង', 'Grilled pork'], ['ត្រីអាំង', 'Grilled fish'], ['នំបញ្ចុក', 'Num banh chok']]
    },
    {
      id: 'pailin', km: 'ខេត្តប៉ៃលិន', en: 'Pailin', kind: 'province', region: 'tonlesap', types: ['nature', 'culture'],
      lat: 12.8489, lng: 102.6093, cap: ['ក្រុងប៉ៃលិន', 'Pailin'], pop: 75112, area: 803,
      desc: ['ខេត្តតូចមួយនៅភាគពាយ័ព្យ ដែលល្បីខាងត្បូង និងវត្តភ្នំយ៉ាត។',
             'A small northwestern province known for gems and Wat Phnom Yat.'],
      history: ['ប៉ៃលិនល្បីអស់ជាច្រើនទសវត្សរ៍ខាងការជីកយកត្បូង។',
                'Pailin has long been known for gem mining.'],
      geo: ['ជាខេត្តតូចជាប់ព្រំដែនប្រទេសថៃ មានតំបន់ភ្នំ និងព្រៃឈើ។',
            'A small border province with hills and forest.'],
      culture: ['មានឥទ្ធិពលវប្បធម៌ចម្រុះ ដូចជាវត្តភ្នំយ៉ាតដែលមានសិល្បៈបែបភូមា។',
                'Shows a mix of cultural influences, such as Wat Phnom Yat with its Burmese-style art.'],
      attractions: [['វត្តភ្នំយ៉ាត', 'Wat Phnom Yat'], ['ផ្សារត្បូងប៉ៃលិន', 'Pailin gem market'], ['ទេសភាពភ្នំព្រំដែន', 'Border mountain scenery']],
      food: [['គុយទាវ', 'Noodle soup'], ['សាច់អាំង', 'Grilled meats'], ['ត្រីអាំង', 'Grilled fish']]
    },
    {
      id: 'preah-sihanouk', km: 'ខេត្តព្រះសីហនុ', en: 'Preah Sihanouk', kind: 'province', region: 'coast', types: ['beach', 'nature'],
      lat: 10.6275, lng: 103.5223, cap: ['ក្រុងព្រះសីហនុ', 'Sihanoukville'], pop: 310072, area: 868,
      desc: ['ខេត្តឆ្នេរសមុទ្រដ៏ល្បី មានកោះរ៉ុង ឆ្នេរខ្សាច់ស និងកំពង់ផែទឹកជ្រៅ។',
             'A famous seaside province with Koh Rong, white-sand beaches and a deep-water port.'],
      history: ['ក្រុងព្រះសីហនុត្រូវបានកសាងឡើងក្នុងទសវត្សរ៍ ១៩៥០ ដោយមានកំពង់ផែទឹកជ្រៅបើកក្នុងឆ្នាំ ១៩៦០ ហើយយកឈ្មោះតាមព្រះបាទនរោត្តម សីហនុ។',
                'Sihanoukville was built in the 1950s, its deep-sea port opened in 1960, and it is named after King Norodom Sihanouk.'],
      geo: ['ស្ថិតនៅឆ្នេរឈូងសមុទ្រថៃ មានកោះជាច្រើន ដូចជាកោះរ៉ុង កោះរ៉ុងសន្លឹម និងឧទ្យានជាតិរាម។',
            'On the Gulf of Thailand with islands such as Koh Rong and Koh Rong Samloem, plus Ream National Park.'],
      culture: ['ជាមជ្ឈមណ្ឌលទេសចរណ៍សមុទ្រ និងជីវភាពអ្នកនេសាទ ជាមួយទីផ្សារអាហារសមុទ្រស្រស់។',
                'A hub for beach tourism and fishing life, with busy fresh-seafood markets.'],
      attractions: [['កោះរ៉ុង', 'Koh Rong'], ['កោះរ៉ុងសន្លឹម', 'Koh Rong Samloem'], ['ឆ្នេរអូឈើទាល', 'Ochheuteal Beach'], ['ទឹកធ្លាក់ក្បាលឆាយ', 'Kbal Chhay Waterfall'], ['ឧទ្យានជាតិរាម', 'Ream National Park']],
      food: [['អាហារសមុទ្របំពង់', 'Grilled seafood'], ['ត្រីមឹកអាំង', 'Grilled squid'], ['ក្តាម', 'Crab']]
    },
    {
      id: 'preah-vihear', km: 'ខេត្តព្រះវិហារ', en: 'Preah Vihear', kind: 'province', region: 'highlands', types: ['history', 'nature'],
      lat: 13.8, lng: 104.98, cap: ['ក្រុងព្រះវិហារ', 'Preah Vihear (Tbaeng Meanchey)'], pop: 254827, area: 13788,
      desc: ['ខេត្តដែលមានប្រាសាទព្រះវិហារ និងប្រាសាទកោះកេរ ជាបេតិកភណ្ឌពិភពលោក។',
             'Home to Preah Vihear Temple and Koh Ker, both UNESCO World Heritage Sites.'],
      history: ['ប្រាសាទព្រះវិហារកសាងនៅលើច្រាំងថ្មភ្នំដងរែក ភាគច្រើនក្នុងសតវត្សទី ១១-១២ ហើយចុះបញ្ជីបេតិកភណ្ឌពិភពលោកឆ្នាំ ២០០៨។ កោះកេរជារាជធានីក្នុងសតវត្សទី ១០ ក្រោមព្រះបាទជ័យវរ្ម័នទី ៤។',
                'Preah Vihear Temple, built mostly in the 11th–12th centuries on a Dangrek cliff, became a World Heritage Site in 2008. Koh Ker was a 10th-century capital under Jayavarman IV.'],
      geo: ['ជាខេត្តធំទី ៣ របស់ប្រទេស ដែលមានវាលទំនាប ព្រៃឈើ និងជួរភ្នំដងរែកនៅភាគខាងជើង។',
            'The third-largest province, with plains, forest and the Dangrek range to the north.'],
      culture: ['ជាទឹកដីរបស់ខ្មែរ គួយ និងសហគមន៍ដើមភាគតិចដទៃ ដែលរក្សាប្រពៃណីភូមិ និងវត្តអារាម។',
                'Home to Khmer, Kuy and other communities who maintain village and pagoda traditions.'],
      attractions: [['ប្រាសាទព្រះវិហារ', 'Preah Vihear Temple'], ['ប្រាសាទកោះកេរ', 'Koh Ker'], ['ប្រាសាទព្រះខ័នកំពង់ស្វាយ', 'Preah Khan of Kampong Svay']],
      food: [['សាច់ជ្រូកអាំង', 'Grilled pork'], ['បាយក្រឡាន', 'Sticky rice in bamboo'], ['សម្លម្ជូរ', 'Sour soup']]
    },
    {
      id: 'prey-veng', km: 'ខេត្តព្រៃវែង', en: 'Prey Veng', kind: 'province', region: 'plains', types: ['culture', 'history'],
      lat: 11.4868, lng: 105.3253, cap: ['ក្រុងព្រៃវែង', 'Prey Veng'], pop: 1057720, area: 4883,
      desc: ['ខេត្តស្រូវអង្ករនៅមាត់ទន្លេមេគង្គ ដែលមានភ្នំបាភ្នំជាទីសក្ការៈបុរាណ។',
             'A rice-growing Mekong province with Ba Phnom, an ancient sacred hill.'],
      history: ['ឈ្មោះ "ព្រៃវែង" មានន័យថា ព្រៃវែង ហើយភ្នំបាភ្នំមានប្រាង្គបុរាណមុនសម័យអង្គរ។',
                'The name “Prey Veng” means “long forest”, and Ba Phnom holds pre-Angkorian temple ruins.'],
      geo: ['ជាវាលទំនាបមេគង្គដ៏ធំ មានដីល្អ និងលិចទឹកតាមរដូវ សម្រាប់ដាំស្រូវ។',
            'A vast Mekong plain with fertile, seasonally flooded land ideal for rice.'],
      culture: ['ជាតំបន់ប្រពៃណីខ្មែរដ៏រឹងមាំ មានពិធីបុណ្យ និងសិប្បកម្មស្រែចម្ការ។',
                'A strongly traditional Khmer heartland with festivals and farm crafts.'],
      attractions: [['ភ្នំបាភ្នំ', 'Ba Phnom'], ['ស្ពាននាគលឿង', 'Neak Loeung bridge'], ['ទេសភាពស្រែ និងវាលទំនាបមេគង្គ', 'Rice fields and the Mekong plain']],
      food: [['នំគម', 'Num kom (rice cake)'], ['ត្រីអាំង', 'Grilled fish'], ['នំអន្សម', 'Num ansom']]
    },
    {
      id: 'pursat', km: 'ខេត្តពោធិ៍សាត់', en: 'Pursat', kind: 'province', region: 'tonlesap', types: ['nature', 'culture'],
      lat: 12.5388, lng: 103.9192, cap: ['ក្រុងពោធិ៍សាត់', 'Pursat'], pop: 419952, area: 12692,
      desc: ['ខេត្តដែលមានភ្នំក្រវាញ បឹងទន្លេសាប និងសិប្បកម្មឆ្លាក់ថ្មម៉ាប។',
             'A province of the Cardamom Mountains, Tonle Sap and marble carving.'],
      history: ['ពោធិ៍សាត់ជាខេត្តបុរាណ ដែលមានទន្លេពោធិ៍សាត់ហូរកាត់ ភ្ជាប់ភ្នំក្រវាញទៅបឹងទន្លេសាប។',
                'Pursat is an old province whose river links the Cardamom Mountains to Tonle Sap.'],
      geo: ['គ្របដណ្ដប់ដោយភ្នំក្រវាញភាគខាងលិច ដែលមានភ្នំឱរ៉ាល់ជាកំពូលខ្ពស់បំផុតរបស់ប្រទេស និងវាលទំនាបជិតបឹងទន្លេសាប។',
            'Covered in the west by the Cardamom Mountains, including Phnom Aural, the country’s highest peak, with plains near Tonle Sap.'],
      culture: ['ល្បីខាងសិប្បកម្មឆ្លាក់ថ្មម៉ាប និងភូមិអណ្ដែតទឹកកំពង់ឡូង។',
                'Known for marble carving and the Kampong Luong floating village.'],
      attractions: [['ភូមិអណ្ដែតទឹកកំពង់ឡូង', 'Kampong Luong floating village'], ['ភ្នំក្រវាញ', 'Cardamom Mountains'], ['ភ្នំឱរ៉ាល់', 'Phnom Aural']],
      food: [['ក្រូចពោធិ៍សាត់', 'Pursat oranges'], ['ម្ហូបត្រីទន្លេសាប', 'Tonle Sap fish dishes'], ['សម្លម្ជូរ', 'Sour soup']]
    },
    {
      id: 'ratanakiri', km: 'ខេត្តរតនគិរី', en: 'Ratanakiri', kind: 'province', region: 'highlands', types: ['nature', 'culture'],
      lat: 13.7394, lng: 106.9873, cap: ['ក្រុងបានលុង', 'Banlung'], pop: 217453, area: 10782,
      desc: ['ខេត្តភាគឦសាន ដែលមានបឹងយក្សឡោម ទឹកធ្លាក់ និងជនជាតិដើមភាគតិចច្រើនក្រុម។',
             'A northeastern province with Yeak Laom Lake, waterfalls and many indigenous communities.'],
      history: ['ឈ្មោះ "រតនគិរី" មានន័យថា ភ្នំត្បូង។ ខេត្តនេះជាទីលំនៅរបស់ជនជាតិទំពួន ចារ៉ាយ គ្រឹង និងក្រុមដទៃទៀត។',
                'The name “Ratanakiri” means “gem mountain”. The province is home to the Tampuan, Jarai, Kreung and other groups.'],
      geo: ['ស្ថិតលើខ្ពង់រាប មានដីក្រហមភ្នំភ្លើង ព្រៃឈើក្រាស់ និងទន្លេសេសានហូរកាត់។',
            'A plateau of red volcanic soil and dense forest, crossed by the Sesan river.'],
      culture: ['ជនជាតិដើមភាគតិចរក្សាភាសា ភ្លេង និងទំនៀមទម្លាប់ប្រពៃណីរបស់ខ្លួន។',
                'Indigenous communities keep their own languages, music and customs.'],
      attractions: [['បឹងយក្សឡោម', 'Yeak Laom Lake'], ['ទឹកធ្លាក់កាតៀង', 'Katieng Waterfall'], ['ឧទ្យានជាតិវីរៈជ័យ', 'Virachey National Park'], ['ទីក្រុងបានលុង', 'Banlung town']],
      food: [['គ្រាប់ស្វាយចន្ទី', 'Cashew nuts'], ['កាហ្វេតំបន់ខ្ពង់រាប', 'Highland coffee'], ['បាយក្រឡាន', 'Sticky rice in bamboo']]
    },
    {
      id: 'stung-treng', km: 'ខេត្តស្ទឹងត្រែង', en: 'Stung Treng', kind: 'province', region: 'highlands', types: ['nature', 'culture'],
      lat: 13.5259, lng: 105.9683, cap: ['ក្រុងស្ទឹងត្រែង', 'Stung Treng'], pop: 165713, area: 11092,
      desc: ['ខេត្តភាគខាងជើងតាមដងទន្លេមេគង្គ ជាចំណុចជួបគ្នានៃទន្លេសេសាន សេកុង និងស្រែពក។',
             'A northern Mekong province where the Sesan, Sekong and Srepok rivers meet.'],
      history: ['ជាខេត្តព្រំដែនជាប់ប្រទេសឡាវ និងជាច្រកទ្វារសំខាន់នៃទន្លេមេគង្គភាគខាងជើង។',
                'A border province next to Laos and an important northern gateway on the Mekong.'],
      geo: ['ទន្លេមេគង្គ សេសាន សេកុង និងស្រែពកជួបគ្នា បង្កើតជាតំបន់ដីសើមដ៏ធំ ដែលជាជម្រកសត្វស្លាប និងត្រី។',
            'The Mekong, Sesan, Sekong and Srepok meet here, creating wetlands that shelter birds and fish.'],
      culture: ['សហគមន៍ និងភូមិតាមដងទន្លេរក្សាជីវភាពនេសាទ និងទេសចរណ៍អេកូ។',
                'Riverside communities keep fishing traditions and welcome ecotourism.'],
      attractions: [['សហគមន៍ព្រះរំកែល', 'Preah Rumkel eco-community'], ['តំបន់ដីសើមមេគង្គ ស្ទឹងត្រែង', 'Mekong Stung Treng wetlands'], ['មាត់ទន្លេស្ទឹងត្រែង', 'Stung Treng riverfront']],
      food: [['ត្រីទន្លេអាំង', 'Grilled river fish'], ['សម្លម្ជូរត្រី', 'Sour fish soup'], ['បាយក្រឡាន', 'Sticky rice in bamboo']]
    },
    {
      id: 'svay-rieng', km: 'ខេត្តស្វាយរៀង', en: 'Svay Rieng', kind: 'province', region: 'plains', types: ['culture', 'nature'],
      lat: 11.0878, lng: 105.7993, cap: ['ក្រុងស្វាយរៀង', 'Svay Rieng'], pop: 525497, area: 2966,
      desc: ['ខេត្តព្រំដែនជាប់ប្រទេសវៀតណាម ដែលមាន "ចំពុះសេក" ស្រែស្រូវ និងក្រុងបាវិត។',
             'A province on the Vietnamese border with the “Parrot’s Beak”, rice fields and the town of Bavet.'],
      history: ['ស្វាយរៀងជាខេត្តភាគអាគ្នេយ៍ ដែលមានផ្នែកមួយលាតចូលទៅក្នុងទឹកដីវៀតណាម ហៅថា "ចំពុះសេក"។',
                'Svay Rieng is a southeastern province with a projection into Vietnam known as the “Parrot’s Beak”.'],
      geo: ['ជាវាលទំនាបរាបស្មើ លិចទឹកតាមរដូវភ្លៀង ជាមួយស្រែស្រូវធំៗ។',
            'A flat plain that floods in the rainy season, with extensive rice fields.'],
      culture: ['ជីវភាពកសិករ ផ្សារព្រំដែន និងវត្តអារាមខ្មែរតាមភូមិ។',
                'Farming life, border markets and Khmer village pagodas.'],
      attractions: [['តំបន់ចំពុះសេក', 'Parrot’s Beak'], ['ក្រុងបាវិត', 'Bavet'], ['ទីរួមខេត្តស្វាយរៀង', 'Svay Rieng town']],
      food: [['នំបញ្ចុក', 'Num banh chok'], ['បាយសាច់ជ្រូក', 'Pork and rice'], ['ត្រីអាំង', 'Grilled fish']]
    },
    {
      id: 'takeo', km: 'ខេត្តតាកែវ', en: 'Takeo', kind: 'province', region: 'plains', types: ['history', 'nature'],
      lat: 10.9908, lng: 104.785, cap: ['ក្រុងដូនកែវ', 'Doun Kaev'], pop: 900914, area: 3563,
      desc: ['ខេត្តដែលមានអង្គរបូរី ភ្នំដា ទន្លេបាទី និងភ្នំជីសូរ។',
             'A province with Angkor Borei, Phnom Da, Tonle Bati and Phnom Chisor.'],
      history: ['អង្គរបូរី និងភ្នំដា ជាតំបន់បុរាណវិទ្យាសំខាន់ទាក់ទងនឹងសម័យនគរភ្នំ ហើយប្រាសាទភ្នំដាមានអាយុកាលចាប់ពីសតវត្សទី ៦-៧។',
                'Angkor Borei and Phnom Da are key archaeological sites linked to the Funan era; the Phnom Da temples date to the 6th–7th century.'],
      geo: ['ជាវាលទំនាបទាបភាគខាងត្បូង មានប្រឡាយបុរាណ វាលស្រែ និងភ្នំតូចៗរាយប៉ាយ។',
            'A low southern plain with ancient canals, rice fields and scattered small hills.'],
      culture: ['ភូមិស្រុកខ្មែរបុរាណ មានវត្តអារាម និងទំនៀមទម្លាប់បុណ្យភ្ជុំបិណ្ឌដ៏រឹងមាំ។',
                'Old Khmer villages with pagodas and strong Pchum Ben traditions.'],
      attractions: [['ភ្នំដា', 'Phnom Da'], ['អង្គរបូរី', 'Angkor Borei'], ['ប្រាសាទតាព្រហ្មបាទី', 'Ta Prohm of Bati'], ['ភ្នំជីសូរ', 'Phnom Chisor']],
      food: [['ម្ហូបតាមបឹងទន្លេបាទី', 'Lakeside dishes at Tonle Bati'], ['បាយសាច់ជ្រូក', 'Pork and rice'], ['នំអន្សម', 'Num ansom']]
    },
    {
      id: 'tbong-khmum', km: 'ខេត្តត្បូងឃ្មុំ', en: 'Tbong Khmum', kind: 'province', region: 'plains', types: ['culture', 'nature'],
      lat: 11.89, lng: 105.65, cap: ['ក្រុងសួង', 'Suong'], pop: 776841, area: 5250,
      desc: ['ខេត្តថ្មីមួយ ដែលមានចម្ការកៅស៊ូធំៗ និងសហគមន៍ខ្មែរ-ចាមរស់នៅជាមួយគ្នា។',
             'One of Cambodia’s newest provinces, with large rubber plantations and Khmer and Cham communities living together.'],
      history: ['ត្បូងឃ្មុំត្រូវបានបង្កើតជាខេត្តក្នុងឆ្នាំ ២០១៣ ដោយបំបែកចេញពីខេត្តកំពង់ចាម។',
                'Tbong Khmum became a province in 2013, separated from Kampong Cham.'],
      geo: ['ជាវាលទំនាបភាគខាងកើតទន្លេមេគង្គ ដែលមានដីក្រហមសម្រាប់ដាំកៅស៊ូ និងដំណាំឧស្សាហកម្ម។',
            'A plain east of the Mekong with red soils used for rubber and other industrial crops.'],
      culture: ['ជាតំបន់ដែលសហគមន៍ចាមមូស្លីម និងខ្មែរពុទ្ធសាសនិករស់នៅរួមគ្នាដោយសុខដុមរមនា។',
                'Cham Muslim and Khmer Buddhist communities live together in harmony.'],
      attractions: [['ចម្ការកៅស៊ូមេមត់', 'Memot rubber plantations'], ['ភូមិចាមតាមដងទន្លេមេគង្គ', 'Cham villages along the Mekong'], ['ផ្សារសួង', 'Suong market']],
      food: [['ម្ហូបចាម', 'Cham-style dishes'], ['ត្រីទន្លេអាំង', 'Grilled river fish'], ['នំអន្សម', 'Num ansom']]
    }
  ];

  /* Popular destinations (cat: temple | nature | beach | city) */
  const DESTINATIONS = [
    { id: 'angkor-wat', prov: 'siem-reap', img: 'siem-reap-2', cat: 'temple', name: ['អង្គរវត្ត', 'Angkor Wat'],
      desc: ['ប្រាសាទដ៏ធំបំផុតនៅលើពិភពលោក ជានិមិត្តរូបនៃជាតិខ្មែរ ហើយលេចឡើងលើទង់ជាតិកម្ពុជា។', 'The world’s largest religious monument and the symbol of Cambodia, shown on the national flag.'] },
    { id: 'bayon', prov: 'siem-reap', img: 'siem-reap-3', cat: 'temple', name: ['ប្រាសាទបាយ័ន', 'Bayon Temple'],
      desc: ['ល្បីដោយមុខថ្មញញឹមរាប់សិបនៅលើប៉មនីមួយៗ ក្នុងក្រុងអង្គរធំ។', 'Famous for the many smiling stone faces on its towers in Angkor Thom.'] },
    { id: 'royal-palace', prov: 'phnom-penh', img: 'phnom-penh', cat: 'city', name: ['ព្រះបរមរាជវាំង', 'Royal Palace'],
      desc: ['ជាទីស្នាក់ព្រះមហាក្សត្រ មានដំបូលមាសបែបខ្មែរ និងវត្តព្រះកែវមរកត។', 'The residence of the King, with golden Khmer rooflines and the Silver Pagoda.'] },
    { id: 'koh-rong', prov: 'preah-sihanouk', img: 'preah-sihanouk-3', cat: 'beach', name: ['កោះរ៉ុង', 'Koh Rong'],
      desc: ['កោះមានខ្សាច់សស្អាត ទឹកថ្លា និងព្រៃឈើក្រាស់ សម្រាប់ជ្រមុជទឹក និងសម្រាកលំហែ។', 'An island of white sand, clear water and dense jungle for snorkelling and relaxing.'] },
    { id: 'bokor', prov: 'kampot', img: 'kampot-2', cat: 'nature', name: ['ភ្នំបូកគោ', 'Bokor Mountain'],
      desc: ['ឧទ្យានជាតិភ្នំត្រជាក់ ដែលមានស្ថានីយ៍លំហែសម័យបារាំងចោលស្ងាត់ និងទេសភាពសមុទ្រ។', 'A cool mountain national park with an abandoned French hill station and sea views.'] },
    { id: 'kep-crab', prov: 'kep', img: 'kep', cat: 'beach', name: ['ផ្សារក្តាមកែប', 'Kep Crab Market'],
      desc: ['ផ្សារសមុទ្រដ៏ល្បី ដែលលក់ក្តាមស្រស់ ហើយអាចញុំាក្តាមឆាម្រេចខ្ចីនៅនឹងកន្លែង។', 'A famous seafood market where fresh crab is sold and cooked with green pepper on the spot.'] },
    { id: 'sambor', prov: 'kampong-thom', img: 'kampong-thom', cat: 'temple', name: ['សំបូរព្រៃគុក', 'Sambor Prei Kuk'],
      desc: ['ក្រុមប្រាសាទឥដ្ឋបុរាណនៃសតវត្សទី ៧ ជាបេតិកភណ្ឌពិភពលោក ក្នុងព្រៃដ៏ស្ងប់ស្ងាត់។', 'Brick temples of the 7th century in a quiet forest, a World Heritage Site.'] },
    { id: 'preah-vihear-temple', prov: 'preah-vihear', img: 'preah-vihear', cat: 'temple', name: ['ប្រាសាទព្រះវិហារ', 'Preah Vihear Temple'],
      desc: ['ប្រាសាទលើច្រាំងថ្មខ្ពស់ក្នុងជួរភ្នំដងរែក ជាបេតិកភណ្ឌពិភពលោក។', 'A cliff-top temple on the Dangrek range and a World Heritage Site.'] },
    { id: 'koh-ker', prov: 'preah-vihear', img: 'preah-vihear-2', cat: 'temple', name: ['ប្រាសាទកោះកេរ', 'Koh Ker'],
      desc: ['រាជធានីបុរាណនៃសតវត្សទី ១០ ដែលមានប្រាសាទពីរ៉ាមីតរាប់ជាន់។', 'A 10th-century capital with a tiered pyramid temple.'] },
    { id: 'bou-sra', prov: 'mondulkiri', img: 'mondulkiri-2', cat: 'nature', name: ['ទឹកធ្លាក់ប៊ូស្រា', 'Bou Sra Waterfall'],
      desc: ['ទឹកធ្លាក់ធំបំផុតមួយនៃប្រទេស ក្នុងតំបន់ព្រៃឈើខ្ពង់រាបមណ្ឌលគិរី។', 'One of the country’s biggest waterfalls, set in the Mondulkiri highland forest.'] },
    { id: 'yeak-laom', prov: 'ratanakiri', img: 'ratanakiri', cat: 'nature', name: ['បឹងយក្សឡោម', 'Yeak Laom Lake'],
      desc: ['បឹងរាងមូលក្នុងមាត់ភ្នំភ្លើងបុរាណ ជាទីសក្ការៈរបស់ជនជាតិទំពួន។', 'A round lake in an ancient volcanic crater, sacred to the Tampuan people.'] },
    { id: 'kratie-dolphins', prov: 'kratie', img: 'kratie', cat: 'nature', name: ['ត្រីផ្សោតទន្លេមេគង្គ', 'Mekong Dolphins'],
      desc: ['ទស្សនាត្រីផ្សោតអៃរ៉ាវ៉ាឌីនៅទន្លេមេគង្គ ក្បែរក្រុងក្រចេះ។', 'See Irrawaddy dolphins in the Mekong near Kratie.'] },
    { id: 'kirirom', prov: 'kampong-speu', img: 'kampong-speu', cat: 'nature', name: ['ឧទ្យានជាតិគិរីរម្យ', 'Kirirom National Park'],
      desc: ['ខ្ពង់រាបព្រៃស្រល់ត្រជាក់ ជិតរាជធានី សម្រាប់ដើរព្រៃ និងសម្រាក។', 'A cool pine plateau close to the capital for hiking and relaxing.'] },
    { id: 'bamboo-train', prov: 'battambang', img: 'battambang', cat: 'city', name: ['រថភ្លើងឫស្សី', 'Bamboo Train'],
      desc: ['ជិះរថភ្លើងឫស្សីតូចៗកាត់វាលស្រែនៅបាត់ដំបង ជាបទពិសោធន៍ប្លែកមួយ។', 'Ride a small bamboo train through the rice fields of Battambang.'] },
    { id: 'tonle-sap', prov: 'kampong-chhnang', img: 'kampong-chhnang', cat: 'nature', name: ['ភូមិអណ្ដែតទឹកទន្លេសាប', 'Tonle Sap Floating Villages'],
      desc: ['ផ្ទះអណ្ដែតលើទឹក សាលា និងផ្សារ ដែលអ្នកស្រុករស់នៅតាមរដូវទឹក។', 'Houses, schools and shops that float with the seasons on Southeast Asia’s largest lake.'] },
    { id: 'banteay-chhmar', prov: 'banteay-meanchey', img: 'banteay-meanchey', cat: 'temple', name: ['ប្រាសាទបន្ទាយឆ្មារ', 'Banteay Chhmar'],
      desc: ['ប្រាសាទដ៏ធំរបស់ព្រះបាទជ័យវរ្ម័នទី ៧ ដែលមានចម្លាក់ជញ្ជាំងវែងអន្លាយ។', 'A great temple of Jayavarman VII with long carved galleries.'] }
  ];

  const FOOD = [
    { id: 'amok', img: 'amok', name: ['អាម៉ុកត្រី', 'Fish Amok'],
      desc: ['ត្រីចំហុយក្នុងស្លឹកចេក លាយគ្រឿងសម្លខ្មែរ និងខ្ទិះដូង ជាម្ហូបជាតិមួយរបស់កម្ពុជា។', 'Fish steamed in banana leaf with kroeung spice paste and coconut milk, a national favourite.'] },
    { id: 'kuyteav', img: 'kuyteav', name: ['គុយទាវ', 'Kuy Teav'],
      desc: ['មីសម្លសាច់ជ្រូក ឬសាច់គោ ជាអាហារពេលព្រឹកដ៏ពេញនិយមរបស់ជនជាតិខ្មែរ។', 'Rice-noodle soup with pork or beef, a beloved Khmer breakfast.'] },
    { id: 'loklak', img: 'loklak', name: ['ឡុកឡាក់', 'Lok Lak'],
      desc: ['សាច់គោឆា បម្រើជាមួយបន្លែ ស៊ុតចៀន និងទឹកជ្រលក់ម្រេចក្រូចឆ្មារ។', 'Stir-fried beef served with salad, a fried egg and a pepper–lime dip.'] },
    { id: 'nombanhchok', img: 'nombanhchok', name: ['នំបញ្ចុក', 'Num Banh Chok'],
      desc: ['មីអង្ករស្រស់ ចាក់សម្លត្រីលាយគ្រឿង និងបន្លែស្រស់ ជាអាហារពេលព្រឹក និងបុណ្យទាន។', 'Fresh rice noodles with fish-based curry and raw vegetables, eaten at breakfast and festivals.'] },
    { id: 'baisachchrouk', img: 'baisachchrouk', name: ['បាយសាច់ជ្រូក', 'Bai Sach Chrouk'],
      desc: ['សាច់ជ្រូកអាំងបម្រើជាមួយបាយ និងបន្លែជ្រក់ ជាអាហារពេលព្រឹកតាមដងផ្លូវ។', 'Grilled pork over rice with pickled vegetables, a classic street-side breakfast.'] },
    { id: 'numansom', img: 'numansom', name: ['នំអន្សម', 'Num Ansom'],
      desc: ['នំបាយដំណើបខ្ចប់ស្លឹកចេក ដាក់សាច់ជ្រូក ឬចេក ជាម្ហូបប្រពៃណីក្នុងបុណ្យភ្ជុំបិណ្ឌ និងចូលឆ្នាំខ្មែរ។', 'Sticky-rice cakes wrapped in banana leaf, traditional at Pchum Ben and Khmer New Year.'] }
  ];

  const CULTURE = [
    { id: 'apsara', img: 'apsara', icon: 'bi-stars', name: ['របាំអប្សរា', 'Apsara Dance'],
      desc: ['របាំបុរាណខ្មែរ ដែលបង្ហាញចលនាដៃ និងម្រាមដៃដ៏ទន់ភ្លន់ ស្រដៀងនឹងរូបចម្លាក់អប្សរានៅអង្គរ។', 'A classical Khmer dance of graceful hand and finger movement, inspired by the apsara carvings of Angkor.'] },
    { id: 'newyear', img: 'newyear', icon: 'bi-droplet-half', name: ['បុណ្យចូលឆ្នាំខ្មែរ', 'Khmer New Year'],
      desc: ['ប្រារព្ធ ៣ ថ្ងៃនៅពាក់កណ្ដាលខែមេសា ដោយមានការទៅវត្ត ប្រគេនទាន និងល្បែងប្រជាប្រិយ។', 'Celebrated for three days in mid-April with temple visits, offerings and traditional games.'] },
    { id: 'pchumben', img: 'pchumben', icon: 'bi-flower1', name: ['បុណ្យភ្ជុំបិណ្ឌ', 'Pchum Ben'],
      desc: ['បុណ្យ ១៥ ថ្ងៃ ដើម្បីឧទ្ទិសកុសលដល់បុព្វបុរស ដែលប្រារព្ធជាធម្មតានៅខែកញ្ញា ឬតុលា។', 'A 15-day festival to honour ancestors, usually held in September or October.'] },
    { id: 'waterfest', img: 'waterfest', icon: 'bi-tsunami', name: ['បុណ្យអុំទូក', 'Water Festival'],
      desc: ['ប្រារព្ធនៅខែតុលា ឬវិច្ឆិកា ជាមួយការប្រណាំងទូកងនៅទន្លេ និងបណ្ដែតប្រទីបនៅភ្នំពេញ។', 'Held in October or November with boat races on the river and floating lanterns in Phnom Penh.'] },
    { id: 'silk', img: 'silk', icon: 'bi-grid-3x3-gap-fill', name: ['សូត្រខ្មែរ', 'Khmer Silk'],
      desc: ['សូត្រត្បាញដោយដៃ ជាមួយលំនាំហូលប្រពៃណី ដែលជាមោទនភាពនៃសិប្បកម្មខ្មែរ។', 'Hand-woven silk with traditional hol patterns, a proud Khmer craft.'] },
    { id: 'music', img: 'music', icon: 'bi-music-note-beamed', name: ['តន្ត្រីប្រពៃណី', 'Traditional Music'],
      desc: ['ភ្លេងពិណពាទ្យ រនាតឯក និងស្រឡៃ ជាសំឡេងតំណាងឱ្យតន្ត្រីប្រពៃណីខ្មែរ។', 'Pinpeat ensembles, the roneat xylophone and the sralai oboe voice Khmer traditional music.'] }
  ];

  const NEWS = [
    { id: 'season', img: 'news-1', tag: ['មគ្គុទេសក៍ធ្វើដំណើរ', 'Travel guide'], min: 3,
      title: ['រដូវល្អបំផុតសម្រាប់ទស្សនាកម្ពុជា', 'The best season to visit Cambodia'],
      desc: ['ដឹងថាពេលណាល្អបំផុតសម្រាប់ប្រាសាទ ឆ្នេរសមុទ្រ និងភ្នំ។', 'Find the right time for temples, beaches and mountains.'],
      body: ['ខែវិច្ឆិកា ដល់ខែកុម្ភៈ ជារដូវត្រជាក់ និងស្ងួត ល្អសម្រាប់ទស្សនាប្រាសាទ និងដើរកម្សាន្តខាងក្រៅ។ ខែមីនា ដល់ខែឧសភា គឺក្ដៅខ្លាំង ដូច្នេះគួរទៅព្រឹក ឬល្ងាច។ រដូវវស្សា (ប្រហែលពីខែឧសភា ដល់តុលា) ធ្វើឱ្យទេសភាពបៃតងស្រស់ ហើយភ្ញៀវក៏តិចជាង ប៉ុន្តែគួរត្រៀមរបស់ការពារភ្លៀង។',
             'November to February is the cool, dry season, ideal for temples and outdoor sightseeing. March to May is very hot, so plan visits for early morning or late afternoon. The rainy season (roughly May to October) turns the landscape lush green with fewer crowds, but pack rain protection.'] },
    { id: 'eco', img: 'news-3', tag: ['ទេសចរណ៍អេកូ', 'Eco travel'], min: 3,
      title: ['ទេសចរណ៍ក្នុងសហគមន៍៖ ជួយអ្នកស្រុក ស្គាល់ធម្មជាតិ', 'Community tourism: meet nature, support locals'],
      desc: ['សហគមន៍ឈីផាត ព្រះរំកែល និងកន្លែងដទៃទៀតដែលទេសចរក្នុងស្រុកគ្រប់គ្រង។', 'Chi Phat, Preah Rumkel and other community-run places to visit.'],
      body: ['ទេសចរណ៍សហគមន៍អនុញ្ញាតឱ្យអ្នកដើរព្រៃ ជិះទូក ឬស្នាក់នៅផ្ទះអ្នកស្រុក ខណៈដែលប្រាក់ចំណូលនៅក្នុងសហគមន៍។ ឈីផាតនៅកោះកុង និងព្រះរំកែលនៅស្ទឹងត្រែង គឺជាឧទាហរណ៍ពីរ។ សូមគោរពទំនៀមទម្លាប់ និងសុំការអនុញ្ញាតមុនថតរូបមនុស្ស។',
             'Community-based tourism lets you hike, paddle or stay with host families while income stays local. Chi Phat in Koh Kong and Preah Rumkel in Stung Treng are two examples. Respect local customs and ask permission before photographing people.'] },
    { id: 'pepper', img: 'news-2', tag: ['អាហារ និងគ្រឿងទេស', 'Food & spice'], min: 2,
      title: ['ម្រេចកំពត៖ គ្រឿងទេសល្បីលើពិភពលោក', 'Kampot pepper: a world-famous spice'],
      desc: ['ហេតុអ្វីម្រេចកំពតពិសេស ហើយត្រូវញុំាវាជាមួយអ្វី។', 'Why Kampot pepper is special and what to eat it with.'],
      body: ['ម្រេចកំពតបានទទួលការការពារសញ្ញាភូមិសាស្ត្រ (GI) ដោយសហភាពអឺរ៉ុបក្នុងឆ្នាំ ២០១៦ ហើយល្បីសម្រាប់រសជាតិក្រអូប។ ត្រូវសាកល្បងក្តាមឆាម្រេចខ្ចីនៅកែប ឬកំពត ហើយទិញម្រេចពីចម្ការផ្ទាល់ជាអនុស្សាវរីយ៍។',
             'Kampot pepper received EU Geographical Indication protection in 2016 and is prized for its aromatic flavour. Try crab with fresh green pepper in Kep or Kampot and buy pepper straight from a farm as a souvenir.'] }
  ];

  const GALLERY = [
    { src: 'siem-reap-2', cap: ['អង្គរវត្ត ពេលថ្ងៃរះ', 'Angkor Wat at sunrise'] },
    { src: 'phnom-penh', cap: ['ព្រះបរមរាជវាំង ភ្នំពេញ', 'The Royal Palace, Phnom Penh'] },
    { src: 'preah-sihanouk', cap: ['ឆ្នេរព្រះសីហនុ', 'Sihanoukville beach'] },
    { src: 'mondulkiri-2', cap: ['ទឹកធ្លាក់មណ្ឌលគិរី', 'Mondulkiri waterfall'] },
    { src: 'kampong-chhnang', cap: ['ភូមិអណ្ដែតទឹកទន្លេសាប', 'Tonle Sap floating village'] },
    { src: 'battambang', cap: ['វាលស្រែបាត់ដំបង', 'Battambang rice fields'] },
    { src: 'kampot-3', cap: ['ស្រែអំបិលកំពត', 'Kampot salt fields'] },
    { src: 'preah-vihear', cap: ['ច្រាំងថ្មព្រះវិហារ', 'Preah Vihear cliff'] },
    { src: 'kep-2', cap: ['ថ្ងៃលិចនៅកែប', 'Sunset in Kep'] },
    { src: 'koh-kong', cap: ['ព្រៃក្រវាញ កោះកុង', 'Koh Kong rainforest'] },
    { src: 'kampong-thom', cap: ['សំបូរព្រៃគុក', 'Sambor Prei Kuk'] },
    { src: 'ratanakiri-3', cap: ['ខ្យល់ត្រជាក់ខ្ពង់រាប', 'Highland mist'] }
  ];

  const TIMELINE = [
    { year: ['សតវត្សទី ១-៦', '1st–6th c.'], t: ['នគរភ្នំ (ហ្វូណន)', 'Funan'], d: ['រដ្ឋដំបូងនៅតំបន់ដីសណ្ដទន្លេមេគង្គ ដែលមានអង្គរបូរីជាតំបន់សំខាន់។', 'An early state on the Mekong delta; Angkor Borei is a key site.'] },
    { year: ['សតវត្សទី ៧', '7th c.'], t: ['ចេនឡា និងអីសានបុរៈ', 'Chenla and Isanapura'], d: ['សំបូរព្រៃគុកជារាជធានីសំខាន់ក្នុងសម័យព្រះបាទឥសានវរ្ម័នទី ១។', 'Sambor Prei Kuk served as the capital under Isanavarman I.'] },
    { year: ['៨០២', '802'], t: ['កំណើតចក្រភពខ្មែរ', 'The Khmer Empire begins'], d: ['ព្រះបាទជ័យវរ្ម័នទី ២ ប្រកាសឯករាជ្យ និងបង្កើតចក្រភពខ្មែរ។', 'Jayavarman II consecrates the Khmer Empire.'] },
    { year: ['សតវត្សទី ១២', '12th c.'], t: ['អង្គរវត្ត', 'Angkor Wat'], d: ['ព្រះបាទសូរ្យវរ្ម័នទី ២ កសាងប្រាសាទអង្គរវត្ត។', 'Suryavarman II builds Angkor Wat.'] },
    { year: ['ចុងសតវត្សទី ១២', 'Late 12th c.'], t: ['អង្គរធំ និងបាយ័ន', 'Angkor Thom and the Bayon'], d: ['ព្រះបាទជ័យវរ្ម័នទី ៧ កសាងក្រុងអង្គរធំ និងប្រាសាទបាយ័ន។', 'Jayavarman VII builds Angkor Thom and the Bayon.'] },
    { year: ['១៨៦៣', '1863'], t: ['ក្រោមអាណាព្យាបាលបារាំង', 'French protectorate'], d: ['កម្ពុជាចូលក្រោមអាណាព្យាបាលបារាំង។', 'Cambodia becomes a French protectorate.'] },
    { year: ['១៨៦៦', '1866'], t: ['ភ្នំពេញជារាជធានី', 'Phnom Penh becomes capital'], d: ['ព្រះបាទនរោត្តមប្ដូរព្រះរាជធានីមកភ្នំពេញ។', 'King Norodom moves the capital to Phnom Penh.'] },
    { year: ['៩ វិច្ឆិកា ១៩៥៣', '9 Nov 1953'], t: ['ឯករាជ្យ', 'Independence'], d: ['កម្ពុជាទទួលបានឯករាជ្យពីបារាំង។ ថ្ងៃនេះជាបុណ្យជាតិរៀងរាល់ឆ្នាំ។', 'Cambodia gains independence from France, marked each year as a national holiday.'] },
    { year: ['១៩៩២', '1992'], t: ['អង្គរចុះបញ្ជីយូណេស្កូ', 'Angkor on the UNESCO list'], d: ['តំបន់អង្គរត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌពិភពលោក។', 'The Angkor area is inscribed as a World Heritage Site.'] }
  ];

  const FAQ = [
    { q: ['តើរដូវណាល្អបំផុតសម្រាប់ទស្សនាកម្ពុជា?', 'When is the best time to visit Cambodia?'],
      a: ['ជាទូទៅខែវិច្ឆិកា ដល់ខែកុម្ភៈ ជារដូវត្រជាក់ និងស្ងួត ដែលល្អបំផុតសម្រាប់ទស្សនាប្រាសាទ។ រដូវវស្សាក៏មានទេសភាពបៃតងស្រស់ដែរ។', 'November to February is generally the cool, dry season and best for temple visits. The rainy season is also beautiful and green.'] },
    { q: ['តើគួរស្លៀកពាក់យ៉ាងណាពេលទៅប្រាសាទ និងវត្ត?', 'What should I wear to temples and pagodas?'],
      a: ['សូមស្លៀកពាក់សមរម្យ គ្របស្មា និងជង្គង់ ហើយដោះស្បែកជើងមុនចូលអគារសក្ការៈ។', 'Dress modestly: cover shoulders and knees, and remove your shoes before entering sacred buildings.'] },
    { q: ['តើប្រាក់អ្វីដែលប្រើនៅកម្ពុជា?', 'Which currency is used in Cambodia?'],
      a: ['រូបិយប័ណ្ណជាតិគឺរៀល (KHR) ប៉ុន្តែដុល្លារអាមេរិកក៏ត្រូវបានប្រើប្រាស់យ៉ាងទូលំទូលាយនៅតំបន់ទេសចរណ៍ដែរ។', 'The national currency is the riel (KHR), and US dollars are also widely used in tourist areas.'] },
    { q: ['តើខ្ញុំគួរចំណាយពេលប៉ុន្មានថ្ងៃនៅអង្គរ?', 'How many days should I spend at Angkor?'],
      a: ['តំបន់អង្គរធំទូលាយ ហេតុនេះគួរមានយ៉ាងតិច ២-៣ ថ្ងៃ ដើម្បីទស្សនាប្រាសាទសំខាន់ៗដោយមិនប្រញាប់។', 'The Angkor area is vast, so allow at least 2–3 days to see the main temples without rushing.'] }
  ];

  const QUICK_FACTS = [
    { icon: 'bi-geo-alt', k: ['រាជធានី', 'Capital'], v: ['ភ្នំពេញ', 'Phnom Penh'] },
    { icon: 'bi-translate', k: ['ភាសាផ្លូវការ', 'Official language'], v: ['ខ្មែរ', 'Khmer'] },
    { icon: 'bi-cash-coin', k: ['រូបិយប័ណ្ណ', 'Currency'], v: ['រៀល (KHR)', 'Riel (KHR)'] },
    { icon: 'bi-clock', k: ['ល្វែងម៉ោង', 'Time zone'], v: ['UTC+7', 'UTC+7'] },
    { icon: 'bi-telephone', k: ['កូដទូរស័ព្ទ', 'Calling code'], v: ['+៨៥៥', '+855'] },
    { icon: 'bi-arrows-fullscreen', k: ['ផ្ទៃក្រឡា', 'Area'], v: ['១៨១,០៣៥ គ.ម²', '181,035 km²'] }
  ];

  global.EC_DATA = {
    SOURCE, REGIONS, TYPES, PROVINCES, DESTINATIONS, FOOD, CULTURE, NEWS, GALLERY, TIMELINE, FAQ, QUICK_FACTS,
    provinceImage: function (id, n) { return 'assets/images/provinces/' + id + (n && n > 1 ? '-' + n : '') + '.svg'; },
    byId: function (id) { return PROVINCES.find(function (p) { return p.id === id; }); }
  };
})(window);

/* ==========================================================================
   Province UI: cards, search + region/type filters, and the detail page.
   Depends on window.EC (script.js) and window.EC_DATA (above).
   ========================================================================== */
(function (global) {
  'use strict';

  const FEATURED = ['phnom-penh', 'siem-reap', 'battambang', 'kampot', 'preah-sihanouk', 'mondulkiri'];

  function ec() { return global.EC; }
  function data() { return global.EC_DATA; }
  function name(p) { return ec().lang === 'km' ? p.km : p.en; }
  function otherName(p) { return ec().lang === 'km' ? p.en : p.km; }

  /* ── Province card (used on home, provinces list and "related") ───── */
  function cardHTML(p, i, instant) {
    const E = ec(), D = data();
    const region = D.REGIONS[p.region];
    const chips = p.attractions.slice(0, 3).map(function (a) { return '<li>' + E.esc(E.pick(a)) + '</li>'; }).join('');
    return '<div class="col-12 col-sm-6 col-lg-4 ' + (instant ? '' : 'reveal') + '" style="--d:' + ((i % 3) * 0.08) + 's">' +
      '<article class="prov-card">' +
        '<a class="prov-img" href="province-detail.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' +
          '<img loading="lazy" src="' + D.provinceImage(p.id) + '" alt="">' +
          '<span class="prov-badge">' + E.esc(E.pick([region.km, region.en])) + '</span>' +
        '</a>' +
        '<div class="prov-body">' +
          '<h3 class="prov-title"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i><span>' + E.esc(p.km) + '</span><span aria-hidden="true">/</span><span class="en">' + E.esc(p.en) + '</span></h3>' +
          '<p class="prov-desc">' + E.esc(E.pick(p.desc)) + '</p>' +
          '<ul class="chip-list" aria-label="' + E.esc(E.t('prov.attractions')) + '">' + chips + '</ul>' +
          '<div class="prov-actions">' +
            '<a class="read-more" href="province-detail.html?id=' + p.id + '">' + E.esc(E.t('prov.readMore')) + ' <i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
            '<button type="button" class="map-btn" data-map-prov="' + p.id + '" aria-label="' + E.esc(E.t('prov.map')) + ' – ' + E.esc(name(p)) + '" title="' + E.esc(E.t('prov.map')) + '"><i class="bi bi-map"></i></button>' +
          '</div>' +
        '</div>' +
      '</article></div>';
  }

  /* ── Explorer: real-time search + region / type filters ───────────── */
  function initExplorer(page) {
    const E = ec(), D = data();
    const grid = E.$('#provGrid');
    if (!grid) return;
    const section = E.$('#provinces');
    const limit = parseInt(section.getAttribute('data-limit'), 10) || 0;
    const input = E.$('#provSearch'), regionBox = E.$('#regionFilters'), typeBox = E.$('#typeFilters');
    const count = E.$('#provCount'), empty = E.$('#provEmpty'), reset = E.$('#provReset'), more = E.$('#provMore');
    const params = new URLSearchParams(location.search);
    const state = { q: '', region: 'all', type: 'all' };
    if (page === 'provinces') {
      state.q = params.get('q') || '';
      if (D.REGIONS[params.get('region')]) state.region = params.get('region');
      if (D.TYPES[params.get('type')]) state.type = params.get('type');
    }
    input.value = state.q;
    let first = true;

    function pill(attr, key, icon, label, active) {
      return '<button type="button" class="filter-pill' + (active ? ' active' : '') + '" data-' + attr + '="' + key + '" aria-pressed="' + active + '"><i class="bi ' + icon + '" aria-hidden="true"></i>' + E.esc(label) + '</button>';
    }
    function renderFilters() {
      regionBox.innerHTML = '<span class="filter-label">' + E.esc(E.t('prov.regionLabel')) + '</span>' +
        pill('region', 'all', 'bi-grid-fill', E.t('prov.all'), state.region === 'all') +
        Object.keys(D.REGIONS).map(function (k) { return pill('region', k, D.REGIONS[k].icon, E.pick([D.REGIONS[k].km, D.REGIONS[k].en]), state.region === k); }).join('');
      typeBox.innerHTML = '<span class="filter-label">' + E.esc(E.t('prov.typeLabel')) + '</span>' +
        pill('type', 'all', 'bi-grid-fill', E.t('prov.all'), state.type === 'all') +
        Object.keys(D.TYPES).map(function (k) { return pill('type', k, D.TYPES[k].icon, E.pick([D.TYPES[k].km, D.TYPES[k].en]), state.type === k); }).join('');
    }
    function matches(p, q) {
      if (!q) return true;
      const r = D.REGIONS[p.region];
      const hay = [p.km, p.en, p.cap[0], p.cap[1], r.km, r.en]
        .concat(p.attractions.reduce(function (a, x) { return a.concat(x); }, []))
        .join(' ').toLowerCase();
      return hay.indexOf(q) > -1;
    }
    function render() {
      const q = state.q.trim().toLowerCase();
      const isDefault = !q && state.region === 'all' && state.type === 'all';
      let list;
      if (limit && isDefault) {
        list = FEATURED.map(D.byId).slice(0, limit);
      } else {
        list = D.PROVINCES.filter(function (p) {
          return (state.region === 'all' || p.region === state.region) &&
                 (state.type === 'all' || p.types.indexOf(state.type) > -1) && matches(p, q);
        });
      }
      grid.innerHTML = list.map(function (p, i) { return cardHTML(p, i, !first); }).join('');
      first = false;
      count.textContent = E.t('prov.count', { n: E.num(list.length), total: E.num(D.PROVINCES.length) });
      empty.classList.toggle('d-none', list.length > 0);
      if (more) more.classList.toggle('d-none', !limit);
      E.reveal(grid);
      if (page === 'provinces' && history.replaceState) {
        const sp = new URLSearchParams();
        if (state.q.trim()) sp.set('q', state.q.trim());
        if (state.region !== 'all') sp.set('region', state.region);
        if (state.type !== 'all') sp.set('type', state.type);
        history.replaceState(null, '', location.pathname + (sp.toString() ? '?' + sp.toString() : ''));
      }
    }
    regionBox.addEventListener('click', function (e) {
      const b = e.target.closest('[data-region]');
      if (!b) return;
      state.region = b.getAttribute('data-region');
      renderFilters(); render();
    });
    typeBox.addEventListener('click', function (e) {
      const b = e.target.closest('[data-type]');
      if (!b) return;
      state.type = b.getAttribute('data-type');
      renderFilters(); render();
    });
    input.addEventListener('input', function () { state.q = input.value; render(); });
    reset.addEventListener('click', function () {
      state.q = ''; state.region = 'all'; state.type = 'all'; input.value = '';
      renderFilters(); render(); input.focus();
    });
    const note = E.$('#sourceNote');
    function renderNote() { if (note) note.textContent = E.pick([D.SOURCE.km, D.SOURCE.en]); }
    renderFilters(); render(); renderNote();
    E.onLang(function () { renderFilters(); render(); renderNote(); });
  }

  /* ── Province detail page ─────────────────────────────────────────── */
  function rank(list, key, id) {
    return list.slice().sort(function (a, b) { return b[key] - a[key]; }).findIndex(function (p) { return p.id === id; }) + 1;
  }

  function initDetail() {
    const E = ec(), D = data();
    const root = E.$('#detailRoot');
    const id = new URLSearchParams(location.search).get('id');
    const p = D.byId(id);

    function notFound() {
      document.title = E.t('det.notFound') + ' | Explore Cambodia';
      root.innerHTML = '<div class="container-xl"><div class="empty-state my-5 py-5"><i class="bi bi-compass"></i><h1 class="h3 mt-3">' + E.esc(E.t('det.notFound')) + '</h1>' +
        '<p>' + E.esc(E.t('det.notFoundText')) + '</p><a class="btn btn-gold" href="provinces.html"><i class="bi bi-arrow-left me-2"></i>' + E.esc(E.t('det.back')) + '</a></div></div>';
    }
    if (!p) { notFound(); E.onLang(notFound); return; }

    function render() {
      const idx = D.PROVINCES.indexOf(p);
      const prev = D.PROVINCES[(idx - 1 + D.PROVINCES.length) % D.PROVINCES.length];
      const next = D.PROVINCES[(idx + 1) % D.PROVINCES.length];
      const region = D.REGIONS[p.region];
      const coords = p.lat + ',' + p.lng;
      const density = Math.round(p.pop / p.area);
      const popRank = rank(D.PROVINCES, 'pop', p.id), areaRank = rank(D.PROVINCES, 'area', p.id);
      const tags = '<span class="tag gold">' + E.esc(E.t(p.kind === 'capital' ? 'det.kindCapital' : 'det.kindProvince')) + '</span> ' +
        '<span class="tag">' + E.esc(E.pick([region.km, region.en])) + '</span> ' +
        p.types.map(function (k) { return '<span class="tag"><i class="bi ' + D.TYPES[k].icon + ' me-1"></i>' + E.esc(E.pick([D.TYPES[k].km, D.TYPES[k].en])) + '</span>'; }).join(' ');
      const fact = function (icon, k, v) {
        return '<div class="col-6 col-lg-3"><div class="fact-card"><i class="bi ' + icon + '"></i><div><div class="k">' + E.esc(k) + '</div><div class="v">' + v + '</div></div></div></div>';
      };
      const block = function (icon, title, body) {
        return '<section class="detail-block reveal"><h2><i class="bi ' + icon + '"></i>' + E.esc(title) + '</h2>' + body + '</section>';
      };
      const attractions = p.attractions.map(function (a, i) {
        const q = a[1] + ', ' + p.en + ', Cambodia';
        return '<div class="col-sm-6"><div class="attr-item"><span class="n">' + E.num(i + 1) + '</span><span>' + E.esc(E.pick(a)) + '</span>' +
          '<a href="' + E.maps.open(q) + '" target="_blank" rel="noopener noreferrer" aria-label="' + E.esc(E.t('prov.map')) + ': ' + E.esc(E.pick(a)) + '" title="' + E.esc(E.t('prov.map')) + '"><i class="bi bi-geo-alt-fill"></i></a></div></div>';
      }).join('');
      const food = p.food.map(function (f) {
        return '<div class="col-sm-4"><div class="food-item"><i class="bi bi-cup-hot-fill"></i><div class="fw-semibold mt-1">' + E.esc(E.pick(f)) + '</div></div></div>';
      }).join('');
      const gal = [1, 2, 3, 4].map(function (n, i) {
        const src = D.provinceImage(p.id, n);
        return '<a class="gallery-item' + (i === 0 ? ' wide tall' : '') + (i === 3 ? ' wide' : '') + '" href="' + src + '" data-lb data-cap-km="' + E.esc(p.km) + '" data-cap-en="' + E.esc(p.en) + '">' +
          '<img loading="lazy" src="' + src + '" alt="' + E.esc(name(p)) + ' ' + n + '"><span class="zoom"><i class="bi bi-arrows-fullscreen"></i></span><span class="cap">' + E.esc(name(p)) + '</span></a>';
      }).join('');
      const related = D.PROVINCES.filter(function (x) { return x.region === p.region && x.id !== p.id; }).slice(0, 3);

      root.innerHTML =
        '<section class="detail-hero"><img src="' + D.provinceImage(p.id) + '" alt="">' +
          '<div class="container-xl">' +
            '<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">' + E.esc(E.t('nav.home')) + '</a></li>' +
            '<li class="breadcrumb-item"><a href="provinces.html">' + E.esc(E.t('nav.provinces')) + '</a></li><li class="breadcrumb-item active" aria-current="page">' + E.esc(name(p)) + '</li></ol></nav>' +
            '<div class="en-name">' + E.esc(otherName(p)) + '</div><h1>' + E.esc(name(p)) + '</h1><div class="d-flex flex-wrap gap-2 mt-2">' + tags + '</div>' +
          '</div></section>' +
        '<section class="section"><div class="container-xl">' +
          '<div class="row g-3 mb-4">' +
            fact('bi-people-fill', E.t('det.pop'), E.num(p.pop)) +
            fact('bi-arrows-fullscreen', E.t('det.area'), E.num(p.area) + ' ' + E.esc(E.t('det.km2'))) +
            fact('bi-graph-up', E.t('det.density'), E.num(density) + ' <small class="fw-normal">' + E.esc(E.t('det.perKm')) + '</small>') +
            fact('bi-geo-alt-fill', E.t('det.seat'), E.esc(E.pick(p.cap))) +
          '</div>' +
          '<div class="row g-4"><div class="col-lg-8">' +
            block('bi-info-circle-fill', E.t('det.overview'), '<p>' + E.esc(E.pick(p.desc)) + '</p>') +
            block('bi-hourglass-split', E.t('det.history'), '<p>' + E.esc(E.pick(p.history)) + '</p>') +
            block('bi-globe-asia-australia', E.t('det.geo'), '<p>' + E.esc(E.pick(p.geo)) + '</p>') +
            block('bi-stars', E.t('det.culture'), '<p>' + E.esc(E.pick(p.culture)) + '</p>') +
            block('bi-camera-fill', E.t('det.attractions'), '<div class="row g-3">' + attractions + '</div>') +
            block('bi-cup-hot-fill', E.t('det.food'), '<p class="text-muted-ec small">' + E.esc(E.t('det.foodNote')) + '</p><div class="row g-3">' + food + '</div>') +
            block('bi-images', E.t('det.gallery'), '<div class="gallery-grid" data-lb-group="detail" style="grid-auto-rows:150px">' + gal + '</div>') +
            block('bi-map-fill', E.t('det.map'),
              '<iframe class="map-frame" title="Google Maps – ' + E.esc(name(p)) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + E.maps.embed(coords, 9) + '"></iframe>' +
              '<div class="d-flex flex-wrap gap-2 mt-3"><a class="btn btn-green" target="_blank" rel="noopener noreferrer" href="' + E.maps.open(coords) + '"><i class="bi bi-box-arrow-up-right me-2"></i>' + E.esc(E.t('det.openMaps')) + '</a>' +
              '<a class="btn btn-gold" target="_blank" rel="noopener noreferrer" href="' + E.maps.dir(coords) + '"><i class="bi bi-signpost-split me-2"></i>' + E.esc(E.t('det.directions')) + '</a></div>') +
          '</div>' +
          '<aside class="col-lg-4"><div class="side-sticky"><section class="detail-block"><h2><i class="bi bi-clipboard-data-fill"></i>' + E.esc(E.t('det.facts')) + '</h2><ul class="info-list">' +
            '<li><span class="k">' + E.esc(E.t('det.type')) + '</span><span class="v">' + E.esc(E.t(p.kind === 'capital' ? 'det.kindCapital' : 'det.kindProvince')) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.seat')) + '</span><span class="v">' + E.esc(E.pick(p.cap)) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.region')) + '</span><span class="v">' + E.esc(E.pick([region.km, region.en])) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.pop')) + '</span><span class="v">' + E.num(p.pop) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.area')) + '</span><span class="v">' + E.num(p.area) + ' ' + E.esc(E.t('det.km2')) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.density')) + '</span><span class="v">' + E.num(density) + ' ' + E.esc(E.t('det.perKm')) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.rankPop')) + '</span><span class="v">' + E.num(popRank) + ' / ' + E.num(D.PROVINCES.length) + '</span></li>' +
            '<li><span class="k">' + E.esc(E.t('det.rankArea')) + '</span><span class="v">' + E.num(areaRank) + ' / ' + E.num(D.PROVINCES.length) + '</span></li>' +
          '</ul><p class="small text-muted-ec mt-3 mb-1"><i class="bi bi-info-circle me-1"></i>' + E.esc(E.t('det.dataNote')) + '</p>' +
          '<p class="small text-muted-ec mb-0">' + E.esc(E.pick([D.SOURCE.km, D.SOURCE.en])) + '</p></section>' +
          '<a class="btn btn-gold w-100" target="_blank" rel="noopener noreferrer" href="' + E.maps.open(coords) + '"><i class="bi bi-geo-alt-fill me-2"></i>' + E.esc(E.t('det.openMaps')) + '</a></div></aside></div>' +
          '<div class="row g-3 nav-prev-next mt-4">' +
            '<div class="col-sm-6"><a href="province-detail.html?id=' + prev.id + '"><i class="bi bi-arrow-left-circle-fill fs-4"></i><span><small class="d-block text-muted-ec fw-normal">' + E.esc(E.t('det.prev')) + '</small>' + E.esc(name(prev)) + '</span></a></div>' +
            '<div class="col-sm-6"><a class="justify-content-end text-end" href="province-detail.html?id=' + next.id + '"><span><small class="d-block text-muted-ec fw-normal">' + E.esc(E.t('det.next')) + '</small>' + E.esc(name(next)) + '</span><i class="bi bi-arrow-right-circle-fill fs-4"></i></a></div>' +
          '</div>' +
          (related.length ? '<div class="section-title mt-5 mb-4"><h2>' + E.esc(E.t('det.related')) + '</h2></div><div class="row g-4">' + related.map(function (x, i) { return cardHTML(x, i); }).join('') + '</div>' : '') +
        '</div></section>';

      document.title = name(p) + ' | ' + otherName(p) + ' – Explore Cambodia';
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', E.pick(p.desc));
      E.reveal(root);
    }
    render();
    E.onLang(render);
  }

  global.EC_PROV = {
    cardHTML: cardHTML,
    init: function (page) {
      if (page === 'index' || page === 'provinces') initExplorer(page);
      if (page === 'detail') initDetail();
    }
  };
})(window);
