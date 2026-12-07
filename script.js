/* ==========================================================================
   Explore Cambodia – ដំណើរកម្ពុជា  |  Core site script (vanilla JS)
   1 Config · 2 Translations · 3 Helpers · 4 i18n/theme · 5 Layout shell
   6 Widgets (counters, reveal, lightbox, map, search, toast, forms)
   7 Page modules (home, tourism, about, contact) · 8 Boot
   Province explorer + province detail live in provinces.js
   ========================================================================== */
(function () {
  'use strict';

  /* ── 1. Config ─────────────────────────────────────────────────────── */
  const CONFIG = {
    DEFAULT_LANG: 'km',
    // Optional: set to your backend URL (POST, JSON) to send contact messages to a server.
    // When empty, messages are stored in the visitor's browser (localStorage) as a demo.
    FORM_ENDPOINT: ''
  };

  /* ── 2. Translations  [key, Khmer, English] ────────────────────────── */
  const ROWS = [
    ['a11y.skip', 'រំលងទៅមាតិកា', 'Skip to content'],
    // navigation
    ['nav.home', 'ទំព័រដើម', 'Home'],
    ['nav.provinces', 'រាជធានី និងខេត្ត', 'Provinces'],
    ['nav.tourism', 'តំបន់ទេសចរណ៍', 'Tourism'],
    ['nav.culture', 'វប្បធម៌ និងប្រវត្តិសាស្ត្រ', 'Culture & History'],
    ['nav.news', 'ព័ត៌មានថ្មីៗ', 'News'],
    ['nav.about', 'អំពីយើង', 'About Us'],
    ['nav.contact', 'ទំនាក់ទំនង', 'Contact'],
    ['nav.allProvinces', 'រាជធានី-ខេត្តទាំងអស់', 'All provinces'],
    ['nav.allDest', 'តំបន់ទេសចរណ៍ទាំងអស់', 'All destinations'],
    ['nav.plan', 'រៀបចំដំណើរកម្សាន្ត', 'Plan your trip'],
    ['nav.traditions', 'ប្រពៃណី និងបុណ្យទាន', 'Traditions & festivals'],
    ['nav.food', 'អាហារប្រពៃណីខ្មែរ', 'Khmer cuisine'],
    ['nav.history', 'ប្រវត្តិសាស្ត្រកម្ពុជា', 'History of Cambodia'],
    ['nav.gallery', 'វិចិត្រសាលរូបភាព', 'Photo gallery'],
    ['nav.search', 'ស្វែងរក', 'Search'],
    ['nav.theme', 'ប្តូរពណ៌ងងឹត/ភ្លឺ', 'Toggle dark / light mode'],
    ['nav.language', 'ភាសា', 'Language'],
    ['nav.menu', 'ម៉ឺនុយ', 'Menu'],
    ['lang.km', 'ខ្មែរ', 'Khmer'],
    ['lang.en', 'English', 'English'],
    ['cat.all', 'ទាំងអស់', 'All'],
    ['cat.temple', 'ប្រាសាទ', 'Temples'],
    ['cat.nature', 'ធម្មជាតិ', 'Nature'],
    ['cat.beach', 'ឆ្នេរ និងកោះ', 'Beaches & islands'],
    ['cat.city', 'ទីក្រុង និងសកម្មភាព', 'City & activities'],
    // common
    ['common.prev', 'មុន', 'Previous'],
    ['common.next', 'បន្ទាប់', 'Next'],
    ['common.close', 'បិទ', 'Close'],
    ['common.loading', 'កំពុងផ្ទុក...', 'Loading...'],
    ['common.top', 'ត្រឡប់ទៅលើ', 'Back to top'],
    // hero
    ['hero.title', 'ស្វែងយល់ពីសម្រស់កម្ពុជា', 'Discover the Beauty of Cambodia'],
    ['hero.lead', 'គេហទំព័រទេសចរណ៍ និងការអប់រំអំពីរាជធានី និងខេត្តទាំងអស់នៃប្រទេសកម្ពុជា សម្រាប់ស្វែងយល់ពីប្រវត្តិសាស្ត្រ វប្បធម៌ ធម្មជាតិ មរតក និងទិដ្ឋភាពទេសចរណ៍ដ៏ស្រស់ស្អាត។', 'A tourism and learning guide to every capital and province of Cambodia: explore history, culture, nature, heritage and beautiful destinations.'],
    ['hero.cta', 'ចាប់ផ្តើមរុករក', 'Start exploring'],
    ['hero.carousel', 'កម្មវិធីបញ្ចាំងរូបភាពកម្ពុជា', 'Cambodia image slideshow'],
    ['hero.s1', 'អង្គរវត្ត ពេលថ្ងៃរះ · សៀមរាប', 'Angkor Wat at sunrise · Siem Reap'],
    ['hero.s2', 'ព្រះបរមរាជវាំង · ភ្នំពេញ', 'Royal Palace · Phnom Penh'],
    ['hero.s3', 'ភូមិអណ្ដែតទឹក · បឹងទន្លេសាប', 'Floating village · Tonle Sap'],
    ['hero.s4', 'ឆ្នេរសមុទ្រកម្ពុជា', 'The Cambodian coast'],
    ['hero.s5', 'ខ្ពង់រាប · មណ្ឌលគិរី', 'Highlands · Mondulkiri'],
    // stats
    ['stats.total', 'រាជធានី-ខេត្ត', 'Capital & provinces'],
    ['stats.provinces', 'ខេត្ត', 'Provinces'],
    ['stats.capital', 'រាជធានី', 'Capital city'],
    // provinces
    ['prov.title', 'រុករករាជធានី និងខេត្ត', 'Explore Provinces'],
    ['prov.sub', 'ស្វែងរកព័ត៌មានអំពីរាជធានី និងខេត្តទាំង ២៥ នៃប្រទេសកម្ពុជា ទីកន្លែងទេសចរណ៍ ប្រវត្តិសាស្ត្រ វប្បធម៌ និងការអប់រំ។', 'Find information on all 25 capital and provinces of Cambodia: attractions, history, culture and learning.'],
    ['prov.search', 'ស្វែងរករាជធានី ឬខេត្ត...', 'Search a province or place...'],
    ['prov.filterRegion', 'ត្រងតាមតំបន់', 'Filter by region'],
    ['prov.filterType', 'ត្រងតាមប្រភេទ', 'Filter by type'],
    ['prov.regionLabel', 'តំបន់៖', 'Region:'],
    ['prov.typeLabel', 'ប្រភេទ៖', 'Type:'],
    ['prov.all', 'ទាំងអស់', 'All'],
    ['prov.reset', 'កំណត់ឡើងវិញ', 'Reset'],
    ['prov.emptyTitle', 'រកមិនឃើញលទ្ធផល', 'No results found'],
    ['prov.emptyText', 'សូមសាកល្បងពាក្យផ្សេង ឬកំណត់តម្រងឡើងវិញ។', 'Try a different word or reset the filters.'],
    ['prov.viewAll', 'មើលរាជធានី-ខេត្តទាំងអស់', 'View all provinces'],
    ['prov.readMore', 'អានបន្ថែម', 'Read more'],
    ['prov.map', 'មើលលើផែនទី Google', 'View on Google Maps'],
    ['prov.count', 'បង្ហាញ {n} ក្នុងចំណោម {total}', 'Showing {n} of {total}'],
    ['prov.attractions', 'តំបន់ទេសចរណ៍ដ៏ល្បី', 'Famous attractions'],
    // destinations / sections
    ['dest.title', 'គោលដៅទេសចរណ៍ពេញនិយម', 'Popular Destinations'],
    ['dest.sub', 'ទីកន្លែងដែលអ្នកមិនគួរខកខាននៅក្នុងដំណើរកម្ពុជារបស់អ្នក។', 'Places you shouldn’t miss on your trip to Cambodia.'],
    ['dest.more', 'មើលគោលដៅទាំងអស់', 'See all destinations'],
    ['dest.province', 'ខេត្ត', 'Province'],
    ['food.title', 'អាហារប្រពៃណីខ្មែរ', 'Traditional Cambodian Food'],
    ['food.sub', 'រសជាតិដែលតំណាងឱ្យមុខម្ហូបខ្មែរ។', 'Flavours that define Khmer cuisine.'],
    ['culture.title', 'វប្បធម៌ និងប្រពៃណីខ្មែរ', 'Cambodian Culture & Traditions'],
    ['culture.sub', 'ពីរបាំបុរាណ ដល់បុណ្យទានធំៗ ដែលរក្សាអត្តសញ្ញាណជាតិ។', 'From classical dance to great festivals that keep the national identity alive.'],
    ['culture.history', 'មើលប្រវត្តិសាស្ត្រកម្ពុជា', 'Explore Cambodian history'],
    ['gallery.title', 'វិចិត្រសាលរូបភាព', 'Photo Gallery'],
    ['gallery.sub', 'ចុចលើរូបភាពដើម្បីមើលធំ។', 'Click an image to view it larger.'],
    ['news.title', 'ព័ត៌មាន និងមគ្គុទេសក៍ទេសចរណ៍ថ្មីៗ', 'Latest Tourism News & Guides'],
    ['news.sub', 'អត្ថបទណែនាំ និងគន្លឹះសម្រាប់រៀបចំដំណើរកម្សាន្តរបស់អ្នក។', 'Guides and tips to help you plan your trip.'],
    ['news.read', 'អានអត្ថបទ', 'Read article'],
    ['news.min', '{n} នាទីអាន', '{n} min read'],
    ['cta.title', 'ត្រៀមខ្លួនរុករកកម្ពុជាហើយឬនៅ?', 'Ready to explore Cambodia?'],
    ['cta.text', 'ផ្ញើសំណួរ ឬសំណូមពរមកយើង ហើយយើងនឹងជួយអ្នករៀបចំដំណើររបស់អ្នក។', 'Send us a question or suggestion and we’ll help you plan your journey.'],
    ['cta.btn', 'ទាក់ទងយើង', 'Get in touch'],
    // tourism page
    ['tour.title', 'តំបន់ទេសចរណ៍', 'Tourism Destinations'],
    ['tour.sub', 'ប្រាសាទ ធម្មជាតិ ឆ្នេរសមុទ្រ និងបទពិសោធន៍ដែលមិនគួរខកខាន។', 'Temples, nature, beaches and experiences you shouldn’t miss.'],
    ['tour.search', 'ស្វែងរកគោលដៅ...', 'Search destinations...'],
    ['tour.filter', 'ត្រងតាមប្រភេទ', 'Filter by category'],
    ['tour.count', 'បង្ហាញ {n} គោលដៅ', 'Showing {n} destinations'],
    ['tour.regionsTitle', 'រុករកតាមតំបន់', 'Explore by Region'],
    ['tour.regionsSub', 'កម្ពុជាមានតំបន់ធម្មជាតិ និងវប្បធម៌ចម្រុះ។', 'Cambodia has diverse natural and cultural regions.'],
    ['tour.regionLink', 'មើលខេត្តក្នុងតំបន់', 'View provinces'],
    ['tour.provCount', '{n} ខេត្ត-រាជធានី', '{n} provinces'],
    ['tour.seasonTitle', 'រដូវល្អសម្រាប់ធ្វើដំណើរ', 'When to Travel'],
    ['tour.seasonSub', 'ជ្រើសរើសរដូវតាមសកម្មភាពដែលអ្នកចូលចិត្ត។', 'Pick the season that suits your plans.'],
    ['tour.s1t', 'រដូវត្រជាក់ (វិច្ឆិកា–កុម្ភៈ)', 'Cool season (Nov–Feb)'],
    ['tour.s1d', 'អាកាសធាតុស្ងួត និងរីករាយ ល្អបំផុតសម្រាប់ទស្សនាប្រាសាទ។', 'Dry and pleasant weather, best for visiting temples.'],
    ['tour.s2t', 'រដូវក្ដៅ (មីនា–ឧសភា)', 'Hot season (Mar–May)'],
    ['tour.s2d', 'ក្ដៅខ្លាំង សមស្របសម្រាប់ឆ្នេរសមុទ្រ និងទឹកធ្លាក់។', 'Very hot, so head to beaches and waterfalls.'],
    ['tour.s3t', 'រដូវវស្សា (ឧសភា–តុលា)', 'Rainy season (May–Oct)'],
    ['tour.s3d', 'ទេសភាពបៃតងស្រស់ ភ្ញៀវតិច និងតម្លៃសមរម្យ។', 'Lush landscapes, fewer crowds and good value.'],
    // about page
    ['about.title', 'អំពីយើង', 'About Us'],
    ['about.sub', 'យើងជួយអ្នកឱ្យស្គាល់ និងស្រលាញ់កម្ពុជាកាន់តែខ្លាំង។', 'We help you get to know and love Cambodia.'],
    ['about.eyebrow', 'ដំណើរកម្ពុជា', 'Explore Cambodia'],
    ['about.h2', 'ផ្លូវទៅកាន់សម្រស់ និងវប្បធម៌ខ្មែរ', 'Your guide to Khmer beauty and culture'],
    ['about.p1', 'Explore Cambodia ជាគេហទំព័រណែនាំទេសចរណ៍ និងការអប់រំ ដែលប្រមូលព័ត៌មានអំពីរាជធានី និងខេត្តទាំង ២៥ ទាំងប្រវត្តិសាស្ត្រ ភូមិសាស្ត្រ វប្បធម៌ អាហារ និងទីកន្លែងទេសចរណ៍។', 'Explore Cambodia is a tourism and education guide that brings together history, geography, culture, food and attractions for all 25 capital and provinces.'],
    ['about.p2', 'ទិន្នន័យប្រជាជនយកមកពីជំរឿនប្រជាជនឆ្នាំ ២០១៩ របស់វិទ្យាស្ថានជាតិស្ថិតិ។', 'Population figures come from the 2019 census of the National Institute of Statistics.'],
    ['about.whyTitle', 'ហេតុអ្វីជ្រើសរើស Explore Cambodia', 'Why Explore Cambodia'],
    ['about.f1t', 'គ្របដណ្ដប់ទូទាំងប្រទេស', 'Nationwide coverage'],
    ['about.f1d', 'រាជធានី និងខេត្តទាំង ២៥ ជាមួយផែនទី និងព័ត៌មានលម្អិត។', 'All 25 capital and provinces with maps and detailed information.'],
    ['about.f2t', 'ពីរភាសា', 'Bilingual'],
    ['about.f2d', 'ប្តូររវាងភាសាខ្មែរ និងភាសាអង់គ្លេសបានភ្លាមៗ។', 'Switch between Khmer and English instantly.'],
    ['about.f3t', 'ទិន្នន័យជាក់ស្ដែង', 'Real data'],
    ['about.f3d', 'ចំនួនប្រជាជន និងផ្ទៃក្រឡាផ្អែកលើជំរឿនផ្លូវការ។', 'Population and area based on official census figures.'],
    ['about.f4t', 'សមស្របគ្រប់ឧបករណ៍', 'Works everywhere'],
    ['about.f4d', 'ឆ្លើយតបល្អលើទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។', 'Responsive on phones, tablets and desktops.'],
    ['about.factsTitle', 'ការពិតរហ័សអំពីកម្ពុជា', 'Cambodia at a Glance'],
    ['history.title', 'ប្រវត្តិសាស្ត្រកម្ពុជា', 'History of Cambodia'],
    ['history.sub', 'ព្រឹត្តិការណ៍សំខាន់ៗដែលបានបង្កើតរូបរាងប្រទេសកម្ពុជា។', 'Key moments that shaped Cambodia.'],
    ['faq.title', 'សំណួរដែលសួរញឹកញាប់', 'Frequently Asked Questions'],
    // contact page
    ['contact.title', 'ទំនាក់ទំនង', 'Contact Us'],
    ['contact.sub', 'មានសំណួរ ឬចង់ឱ្យយើងជួយរៀបចំដំណើរ? សូមផ្ញើសារមកយើង។', 'Questions, or need help planning a trip? Send us a message.'],
    ['contact.infoTitle', 'ព័ត៌មានទំនាក់ទំនង', 'Contact information'],
    ['contact.address', 'អាសយដ្ឋាន', 'Address'],
    ['contact.addressV', 'ភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា', 'Phnom Penh, Kingdom of Cambodia'],
    ['contact.email', 'អ៊ីមែល', 'Email'],
    ['contact.phone', 'ទូរស័ព្ទ', 'Phone'],
    ['contact.hours', 'ម៉ោងធ្វើការ', 'Opening hours'],
    ['contact.hoursV', 'ច័ន្ទ–សុក្រ ម៉ោង ៨:០០–១៧:០០', 'Mon–Fri, 8:00–17:00'],
    ['contact.formTitle', 'ផ្ញើសារមកយើង', 'Send us a message'],
    ['contact.formSub', 'សូមបំពេញទម្រង់ខាងក្រោម។', 'Please fill in the form below.'],
    ['contact.name', 'ឈ្មោះពេញ', 'Full name'],
    ['contact.emailLabel', 'អាសយដ្ឋានអ៊ីមែល', 'Email address'],
    ['contact.phoneLabel', 'លេខទូរស័ព្ទ', 'Phone number'],
    ['contact.optional', '(មិនបង្ខំ)', '(optional)'],
    ['contact.subject', 'ប្រធានបទ', 'Subject'],
    ['contact.subjectPick', 'ជ្រើសរើសប្រធានបទ', 'Choose a subject'],
    ['contact.s1', 'សួរអំពីដំណើរកម្សាន្ត', 'Trip enquiry'],
    ['contact.s2', 'ព័ត៌មានទេសចរណ៍', 'Travel information'],
    ['contact.s3', 'កិច្ចសហការ', 'Partnership'],
    ['contact.s4', 'ផ្សេងៗ', 'Other'],
    ['contact.message', 'សារ', 'Message'],
    ['contact.consent', 'ខ្ញុំយល់ព្រមឱ្យទាក់ទងមកខ្ញុំវិញអំពីសាររបស់ខ្ញុំ', 'I agree to be contacted about my message'],
    ['contact.send', 'ផ្ញើសារ', 'Send message'],
    ['contact.sending', 'កំពុងផ្ញើ...', 'Sending...'],
    ['contact.success', 'សាររបស់អ្នកត្រូវបានផ្ញើ។ សូមអរគុណ!', 'Your message has been sent. Thank you!'],
    ['contact.errName', 'សូមបញ្ចូលឈ្មោះយ៉ាងតិច ២ តួអក្សរ', 'Please enter at least 2 characters'],
    ['contact.errEmail', 'សូមបញ្ចូលអ៊ីមែលឱ្យត្រឹមត្រូវ', 'Please enter a valid email address'],
    ['contact.errPhone', 'លេខទូរស័ព្ទមិនត្រឹមត្រូវ', 'Invalid phone number'],
    ['contact.errSubject', 'សូមជ្រើសរើសប្រធានបទ', 'Please choose a subject'],
    ['contact.errMessage', 'សារត្រូវមានយ៉ាងតិច ១០ តួអក្សរ', 'Message must be at least 10 characters'],
    ['contact.errConsent', 'សូមយល់ព្រមមុនពេលផ្ញើ', 'Please agree before sending'],
    // footer + toasts
    ['footer.about', 'ស្វែងយល់ពីសម្រស់ ប្រវត្តិសាស្ត្រ និងវប្បធម៌នៃរាជធានី និងខេត្តទាំង ២៥ របស់កម្ពុជា។', 'Discover the beauty, history and culture of Cambodia’s 25 capital and provinces.'],
    ['footer.links', 'តំណរហ័ស', 'Quick links'],
    ['footer.places', 'គោលដៅពេញនិយម', 'Popular places'],
    ['footer.contact', 'ទំនាក់ទំនង', 'Contact'],
    ['footer.newsletter', 'ទទួលព័ត៌មានថ្មីៗ', 'Stay updated'],
    ['footer.newsletterText', 'បញ្ចូលអ៊ីមែលរបស់អ្នក ដើម្បីចុះឈ្មោះទទួលគន្លឹះធ្វើដំណើរ។', 'Enter your email to subscribe to travel tips.'],
    ['footer.emailPh', 'អ៊ីមែលរបស់អ្នក', 'Your email'],
    ['footer.subscribe', 'ចុះឈ្មោះ', 'Subscribe'],
    ['footer.follow', 'តាមដានយើង', 'Follow us'],
    ['footer.rights', 'រក្សាសិទ្ធិគ្រប់យ៉ាង។', 'All rights reserved.'],
    ['toast.subscribed', 'ចុះឈ្មោះបានជោគជ័យ!', 'Subscribed successfully!'],
    ['toast.invalidEmail', 'សូមបញ្ចូលអ៊ីមែលឱ្យត្រឹមត្រូវ', 'Please enter a valid email'],
    ['toast.sent', 'សារត្រូវបានផ្ញើ', 'Message sent'],
    ['toast.invalidForm', 'សូមពិនិត្យព័ត៌មានក្នុងទម្រង់', 'Please check the form fields'],
    ['toast.error', 'មានបញ្ហា សូមសាកល្បងម្ដងទៀត', 'Something went wrong, please try again'],
    // search + map modals
    ['search.title', 'ស្វែងរក', 'Search'],
    ['search.placeholder', 'វាយឈ្មោះខេត្ត ឬទីកន្លែង...', 'Type a province or place...'],
    ['search.hint', 'វាយដើម្បីស្វែងរកខេត្ត និងគោលដៅទេសចរណ៍', 'Type to search provinces and destinations'],
    ['search.none', 'រកមិនឃើញលទ្ធផល', 'No results'],
    ['search.all', 'មើលលទ្ធផលទាំងអស់ក្នុងបញ្ជីខេត្ត', 'See all results in the province list'],
    ['search.destination', 'គោលដៅ', 'Destination'],
    ['map.title', 'ទីតាំងលើ Google Maps', 'Location on Google Maps'],
    ['map.open', 'បើកក្នុង Google Maps', 'Open in Google Maps'],
    ['map.directions', 'ណែនាំផ្លូវ', 'Get directions'],
    // province detail
    ['det.notFound', 'រកមិនឃើញខេត្តនេះ', 'Province not found'],
    ['det.notFoundText', 'តំណដែលអ្នកបានចូលមិនត្រឹមត្រូវ។ សូមជ្រើសរើសខេត្តពីបញ្ជី។', 'That link isn’t valid. Please choose a province from the list.'],
    ['det.back', 'ត្រឡប់ទៅបញ្ជីខេត្ត', 'Back to provinces'],
    ['det.overview', 'ព័ត៌មានទូទៅ', 'General information'],
    ['det.history', 'ប្រវត្តិសាស្ត្រ', 'History'],
    ['det.geo', 'ភូមិសាស្ត្រ', 'Geography'],
    ['det.culture', 'វប្បធម៌ក្នុងតំបន់', 'Local culture'],
    ['det.attractions', 'តំបន់ទេសចរណ៍ដ៏ល្បី', 'Famous tourist attractions'],
    ['det.food', 'អាហារប្រពៃណី', 'Traditional food'],
    ['det.gallery', 'វិចិត្រសាលរូបភាព', 'Image gallery'],
    ['det.map', 'ទីតាំងលើផែនទី', 'Location on the map'],
    ['det.facts', 'ព័ត៌មានសង្ខេប', 'Key facts'],
    ['det.type', 'ប្រភេទ', 'Type'],
    ['det.seat', 'ទីរួមខេត្ត', 'Seat'],
    ['det.pop', 'ចំនួនប្រជាជន (២០១៩)', 'Population (2019)'],
    ['det.area', 'ផ្ទៃក្រឡា', 'Area'],
    ['det.density', 'ដង់ស៊ីតេប្រជាជន', 'Population density'],
    ['det.region', 'តំបន់', 'Region'],
    ['det.rankPop', 'លំដាប់តាមប្រជាជន', 'Population rank'],
    ['det.rankArea', 'លំដាប់តាមផ្ទៃក្រឡា', 'Area rank'],
    ['det.kindCapital', 'រាជធានី', 'Capital city'],
    ['det.kindProvince', 'ខេត្ត', 'Province'],
    ['det.perKm', 'នាក់/គ.ម²', 'people/km²'],
    ['det.km2', 'គ.ម²', 'km²'],
    ['det.people', 'នាក់', 'people'],
    ['det.dataNote', 'ចំនួនប្រជាជនជាចំនួនជាក់ស្ដែង (de facto) នៅពេលធ្វើជំរឿន។ ដង់ស៊ីតេគណនាពីប្រជាជន ÷ ផ្ទៃក្រឡា។', 'Population is the de facto count at the census. Density is calculated as population ÷ area.'],
    ['det.openMaps', 'បើកក្នុង Google Maps', 'Open in Google Maps'],
    ['det.directions', 'ណែនាំផ្លូវ', 'Directions'],
    ['det.prev', 'ខេត្តមុន', 'Previous province'],
    ['det.next', 'ខេត្តបន្ទាប់', 'Next province'],
    ['det.related', 'ខេត្តផ្សេងទៀតក្នុងតំបន់', 'More in this region'],
    ['det.viewOnMap', 'មើលលើផែនទី', 'View on map'],
    ['det.foodNote', 'មុខម្ហូបដែលគេនិយមញុំានៅតំបន់នេះ។', 'Dishes commonly enjoyed in this area.']
  ];

  const I18N = { km: {}, en: {} };
  ROWS.forEach(function (r) { I18N.km[r[0]] = r[1]; I18N.en[r[0]] = r[2]; });

  /* ── 3. Helpers ────────────────────────────────────────────────────── */
  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  const esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  const store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = function () { return window.EC_DATA || {}; };
  const KH_DIGITS = '០១២៣៤៥៦៧៨៩';
  // Contact + social settings (editable from admin.html)
  const SITE = {
    email: 'info@explorecambodia.example', phone: '+855 12 345 678',
    facebook: 'https://www.facebook.com/', instagram: 'https://www.instagram.com/', youtube: 'https://www.youtube.com/',
    tiktok: 'https://www.tiktok.com/', telegram: 'https://t.me/'
  };
  var api;

  let lang = store.get('ec-lang', CONFIG.DEFAULT_LANG) === 'en' ? 'en' : 'km';
  const langListeners = [];

  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]);
    if (s === undefined) s = I18N.en[key];
    if (s === undefined) s = key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function pick(pair) { return Array.isArray(pair) ? (lang === 'km' ? pair[0] : pair[1]) : pair; }
  function num(v) {
    var s = typeof v === 'number' ? v.toLocaleString('en-US') : String(v);
    return lang === 'km' ? s.replace(/\d/g, function (d) { return KH_DIGITS[d]; }) : s;
  }
  function onLang(fn) { langListeners.push(fn); }

  function applyI18n(root) {
    root = root || document;
    $$('[data-i18n]', root).forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]', root).forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]', root).forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]', root).forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]', root).forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
    $$('[data-km]', root).forEach(function (el) { el.textContent = lang === 'km' ? el.getAttribute('data-km') : el.getAttribute('data-en'); });
  }

  const PAGE_TITLES = {
    index: ['Explore Cambodia – ដំណើរកម្ពុជា', 'Explore Cambodia – Discover the Beauty of Cambodia'],
    provinces: ['រាជធានី និងខេត្ត | Explore Cambodia', 'Provinces | Explore Cambodia'],
    tourism: ['តំបន់ទេសចរណ៍ | Explore Cambodia', 'Tourism | Explore Cambodia'],
    about: ['អំពីយើង | Explore Cambodia', 'About Us | Explore Cambodia'],
    contact: ['ទំនាក់ទំនង | Explore Cambodia', 'Contact | Explore Cambodia']
  };

  function setLang(next, silent) {
    lang = next === 'en' ? 'en' : 'km';
    store.set('ec-lang', lang);
    document.documentElement.lang = lang;
    var pt = PAGE_TITLES[document.body.dataset.page];
    if (pt) document.title = pick(pt);
    applyI18n();
    var label = $('#langLabel');
    if (label) label.textContent = t('lang.' + lang);
    $$('[data-lang-set]').forEach(function (b) {
      var on = b.getAttribute('data-lang-set') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-current', on ? 'true' : 'false');
    });
    if (!silent) langListeners.forEach(function (fn) { try { fn(lang); } catch (e) { console.error(e); } });
  }

  /* Theme */
  function setTheme(mode) {
    document.documentElement.setAttribute('data-bs-theme', mode);
    store.set('ec-theme', mode);
    var btn = $('#themeToggle');
    if (btn) {
      btn.innerHTML = mode === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
      btn.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
    }
  }
  function initTheme() {
    setTheme(document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light');
    var btn = $('#themeToggle');
    if (btn) btn.addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ── 4. Map helpers ────────────────────────────────────────────────── */
  function mapQuery(q) { return typeof q === 'string' ? q : (q.lat + ',' + q.lng); }
  const maps = {
    embed: function (q, z) { return 'https://maps.google.com/maps?q=' + encodeURIComponent(mapQuery(q)) + '&z=' + (z || 10) + '&output=embed'; },
    open: function (q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery(q)); },
    dir: function (q) { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapQuery(q)); }
  };

  /* ── 5. Layout shell (navbar, footer, modals, floating widgets) ───── */
  function navHTML() {
    var page = document.body.dataset.page;
    var act = function () { return Array.prototype.indexOf.call(arguments, page) > -1 ? ' active' : ''; };
    var data = D();
    var regionItems = Object.keys(data.REGIONS || {}).map(function (k) {
      var r = data.REGIONS[k];
      return '<li><a class="dropdown-item" href="provinces.html?region=' + k + '"><i class="bi ' + r.icon + '"></i><span data-km="' + esc(r.km) + '" data-en="' + esc(r.en) + '"></span></a></li>';
    }).join('');
    var catIcons = { temple: 'bi-bank', nature: 'bi-tree', beach: 'bi-umbrella', city: 'bi-buildings' };
    var catItems = Object.keys(catIcons).map(function (c) {
      return '<li><a class="dropdown-item" href="tourism.html?cat=' + c + '"><i class="bi ' + catIcons[c] + '"></i><span data-i18n="cat.' + c + '"></span></a></li>';
    }).join('');
    return '' +
      '<nav class="navbar navbar-expand-xxl sticky-top site-nav" aria-label="Main">' +
      '<div class="container-xl">' +
      '<a class="navbar-brand" href="index.html" aria-label="Explore Cambodia"><img src="assets/images/logo.svg" alt="">' +
      '<span class="brand-text"><strong>ដំណើរកម្ពុជា</strong><small>EXPLORE CAMBODIA</small></span></a>' +
      '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" data-i18n-aria="nav.menu"><i class="bi bi-list fs-2"></i></button>' +
      '<div class="collapse navbar-collapse" id="mainNav">' +
      '<ul class="navbar-nav mx-auto mb-2 mb-xxl-0">' +
      '<li class="nav-item"><a class="nav-link' + act('index') + '" href="index.html" data-i18n="nav.home"></a></li>' +
      '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle' + act('provinces', 'detail') + '" href="provinces.html" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-i18n="nav.provinces"></a>' +
      '<ul class="dropdown-menu"><li><a class="dropdown-item" href="provinces.html"><i class="bi bi-grid-fill"></i><span data-i18n="nav.allProvinces"></span></a></li><li><hr class="dropdown-divider"></li>' + regionItems + '</ul></li>' +
      '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle' + act('tourism') + '" href="tourism.html" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-i18n="nav.tourism"></a>' +
      '<ul class="dropdown-menu"><li><a class="dropdown-item" href="tourism.html"><i class="bi bi-compass-fill"></i><span data-i18n="nav.allDest"></span></a></li><li><hr class="dropdown-divider"></li>' + catItems +
      '<li><hr class="dropdown-divider"></li><li><a class="dropdown-item" href="tourism.html#plan"><i class="bi bi-calendar2-check"></i><span data-i18n="nav.plan"></span></a></li></ul></li>' +
      '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="index.html#culture" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-i18n="nav.culture"></a>' +
      '<ul class="dropdown-menu"><li><a class="dropdown-item" href="index.html#culture"><i class="bi bi-stars"></i><span data-i18n="nav.traditions"></span></a></li>' +
      '<li><a class="dropdown-item" href="index.html#food"><i class="bi bi-cup-hot"></i><span data-i18n="nav.food"></span></a></li>' +
      '<li><a class="dropdown-item" href="about.html#history"><i class="bi bi-hourglass-split"></i><span data-i18n="nav.history"></span></a></li>' +
      '<li><a class="dropdown-item" href="index.html#gallery"><i class="bi bi-images"></i><span data-i18n="nav.gallery"></span></a></li></ul></li>' +
      '<li class="nav-item"><a class="nav-link" href="index.html#news" data-i18n="nav.news"></a></li>' +
      '<li class="nav-item"><a class="nav-link' + act('about') + '" href="about.html" data-i18n="nav.about"></a></li>' +
      '<li class="nav-item"><a class="nav-link' + act('contact') + '" href="contact.html" data-i18n="nav.contact"></a></li>' +
      '</ul>' +
      '<div class="nav-tools">' +
      '<button class="icon-btn" id="searchBtn" type="button" data-bs-toggle="modal" data-bs-target="#searchModal" data-i18n-aria="nav.search" data-i18n-title="nav.search"><i class="bi bi-search"></i></button>' +
      '<button class="icon-btn" id="themeToggle" type="button" data-i18n-aria="nav.theme" data-i18n-title="nav.theme"></button>' +
      '<div class="dropdown"><button class="btn lang-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" data-i18n-aria="nav.language"><span id="langLabel"></span></button>' +
      '<ul class="dropdown-menu dropdown-menu-end">' +
      '<li><button class="dropdown-item" type="button" data-lang-set="km">ខ្មែរ</button></li>' +
      '<li><button class="dropdown-item" type="button" data-lang-set="en">English</button></li></ul></div>' +
      '</div></div></div></nav>';
  }

  function footerHTML() {
    var data = D();
    var places = ['siem-reap', 'phnom-penh', 'preah-sihanouk', 'kampot', 'mondulkiri', 'kep'].map(function (id) {
      var p = data.byId && data.byId(id);
      return p ? '<li><a href="province-detail.html?id=' + id + '" data-km="' + esc(p.km) + '" data-en="' + esc(p.en) + '"></a></li>' : '';
    }).join('');
    return '' +
      '<footer class="site-footer pt-5"><div class="container-xl"><div class="row g-4 pb-4">' +
      '<div class="col-lg-4"><div class="footer-brand d-flex align-items-center gap-2 mb-3"><img src="assets/images/logo.svg" alt=""><div><strong>ដំណើរកម្ពុជា</strong><small>EXPLORE CAMBODIA</small></div></div>' +
      '<p data-i18n="footer.about"></p><h4 class="mt-4 mb-2 fs-6" data-i18n="footer.follow"></h4>' +
      '<div class="social">' +
      [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok'], ['telegram', 'Telegram']].map(function (n) {
        return '<a href="' + esc(SITE[n[0]]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + n[1] + '"><i class="bi bi-' + n[0] + '"></i></a>';
      }).join('') +
      '</div></div>' +
      '<div class="col-6 col-lg-2"><h4 data-i18n="footer.links"></h4><ul class="footer-links">' +
      '<li><a href="index.html" data-i18n="nav.home"></a></li><li><a href="provinces.html" data-i18n="nav.provinces"></a></li><li><a href="tourism.html" data-i18n="nav.tourism"></a></li>' +
      '<li><a href="about.html#history" data-i18n="nav.history"></a></li><li><a href="index.html#news" data-i18n="nav.news"></a></li><li><a href="about.html" data-i18n="nav.about"></a></li><li><a href="contact.html" data-i18n="nav.contact"></a></li></ul></div>' +
      '<div class="col-6 col-lg-2"><h4 data-i18n="footer.places"></h4><ul class="footer-links">' + places + '</ul></div>' +
      '<div class="col-lg-4"><h4 data-i18n="footer.newsletter"></h4><p data-i18n="footer.newsletterText"></p>' +
      '<form id="newsletterForm" class="newsletter" novalidate><div class="input-group"><input type="email" class="form-control" id="nlEmail" required autocomplete="email" data-i18n-ph="footer.emailPh" data-i18n-aria="footer.emailPh">' +
      '<button class="btn btn-gold" type="submit"><i class="bi bi-send-fill me-1"></i><span data-i18n="footer.subscribe"></span></button></div></form>' +
      '<ul class="list-unstyled mt-4 mb-0 small"><li><i class="bi bi-geo-alt-fill text-warning me-2"></i><span data-i18n="contact.addressV"></span></li>' +
      '<li><i class="bi bi-envelope-fill text-warning me-2"></i><a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a></li>' +
      '<li><i class="bi bi-telephone-fill text-warning me-2"></i><a href="tel:' + esc(SITE.phone.replace(/[^\d+]/g, '')) + '">' + esc(SITE.phone) + '</a></li></ul></div>' +
      '</div></div>' +
      '<div class="footer-bottom"><div class="container-xl d-flex flex-wrap justify-content-between gap-2"><span>© <span id="yr"></span> Explore Cambodia – ដំណើរកម្ពុជា. <span data-i18n="footer.rights"></span></span>' +
      '<span><i class="bi bi-heart-fill text-warning"></i> Cambodia <a class="admin-link" href="admin.html" aria-label="Admin" title="Admin"><i class="bi bi-lock-fill"></i></a></span></div></div></footer>';
  }

  function modalsHTML() {
    return '' +
      // search
      '<div class="modal fade" id="searchModal" tabindex="-1" aria-labelledby="searchTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-dialog-scrollable"><div class="modal-content">' +
      '<div class="modal-header border-0 pb-0"><h2 class="modal-title h5" id="searchTitle" data-i18n="search.title"></h2><button type="button" class="btn-close" data-bs-dismiss="modal" data-i18n-aria="common.close"></button></div>' +
      '<div class="modal-body"><div class="search-wrap mb-3"><i class="bi bi-search"></i><input id="globalSearch" type="search" autocomplete="off" data-i18n-ph="search.placeholder" data-i18n-aria="search.placeholder"></div><div id="searchResults" role="listbox"></div></div></div></div></div>' +
      // map
      '<div class="modal fade" id="mapModal" tabindex="-1" aria-labelledby="mapTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content">' +
      '<div class="modal-header"><h2 class="modal-title h5" id="mapTitle"><i class="bi bi-geo-alt-fill text-warning me-2"></i><span id="mapName"></span></h2><button type="button" class="btn-close" data-bs-dismiss="modal" data-i18n-aria="common.close"></button></div>' +
      '<div class="modal-body"><iframe id="mapFrame" class="map-frame" title="Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
      '<div class="modal-footer"><a id="mapOpen" class="btn btn-green" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right me-2"></i><span data-i18n="map.open"></span></a>' +
      '<a id="mapDir" class="btn btn-gold" target="_blank" rel="noopener noreferrer"><i class="bi bi-signpost-split me-2"></i><span data-i18n="map.directions"></span></a></div></div></div></div>' +
      // lightbox
      '<div class="modal fade" id="lightbox" tabindex="-1" aria-label="Gallery" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-xl"><div class="modal-content p-3 position-relative">' +
      '<button type="button" class="btn-close btn-close-white ms-auto mb-2" data-bs-dismiss="modal" data-i18n-aria="common.close"></button>' +
      '<button class="lb-nav lb-prev" type="button" id="lbPrev" data-i18n-aria="common.prev"><i class="bi bi-chevron-left"></i></button>' +
      '<img id="lbImg" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><button class="lb-nav lb-next" type="button" id="lbNext" data-i18n-aria="common.next"><i class="bi bi-chevron-right"></i></button>' +
      '<div class="lb-cap" id="lbCap"></div><div class="lb-count" id="lbCount"></div></div></div></div>' +
      // news article
      '<div class="modal fade" id="newsModal" tabindex="-1" aria-labelledby="newsTitle" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable"><div class="modal-content">' +
      '<div class="ratio ratio-21x9"><img id="newsImg" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" style="object-fit:cover;border-radius:20px 20px 0 0"></div>' +
      '<div class="modal-header border-0"><div><span class="tag gold" id="newsTag"></span><h2 class="modal-title h4 mt-2" id="newsTitle"></h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" data-i18n-aria="common.close"></button></div>' +
      '<div class="modal-body pt-0"><p id="newsBody" class="mb-0"></p></div></div></div></div>' +
      '<div class="toast-container position-fixed top-0 end-0 p-3" id="toasts"></div>' +
      '<button class="back-top" id="backTop" type="button" data-i18n-aria="common.top" data-i18n-title="common.top"><i class="bi bi-arrow-up"></i></button>';
  }

  function renderShell() {
    var h = $('#site-header'), f = $('#site-footer');
    if (h) h.innerHTML = navHTML();
    if (f) f.innerHTML = footerHTML();
    document.body.insertAdjacentHTML('beforeend', modalsHTML());
    var yr = $('#yr');
    if (yr) yr.textContent = new Date().getFullYear();
    $$('[data-site="email"]').forEach(function (a) { a.textContent = SITE.email; a.href = 'mailto:' + SITE.email; });
    $$('[data-site="phone"]').forEach(function (a) { a.textContent = SITE.phone; a.href = 'tel:' + SITE.phone.replace(/[^\d+]/g, ''); });
    $$('[data-lang-set]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-set')); });
    });
    // close mobile menu after choosing a link
    $$('#mainNav a.nav-link:not(.dropdown-toggle), #mainNav a.dropdown-item').forEach(function (a) {
      a.addEventListener('click', function () {
        var c = $('#mainNav');
        if (c && c.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(c).hide();
      });
    });
  }

  /* ── 6. Widgets ────────────────────────────────────────────────────── */
  function initNavScroll() {
    var nav = $('.site-nav'), top = $('#backTop');
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle('scrolled', y > 8);
      if (top) top.classList.toggle('show', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
  }

  /* Smooth in-page scrolling (offset handled by CSS scroll-margin-top) */
  function initSmoothAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  }

  /* Scroll-reveal */
  var revealIO = null;
  function observeReveals(root) {
    var els = $$('.reveal:not(.visible)', root || document);
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('visible'); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); revealIO.unobserve(en.target); } });
      }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    }
    els.forEach(function (el) { revealIO.observe(el); });
  }

  /* Animated counters */
  function initCounters() {
    var els = $$('.counter');
    if (!els.length) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0, dur = 1600, start = null;
      if (reduceMotion) { el._val = target; el.textContent = num(target); return; }
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el._val = Math.round(target * eased);
        el.textContent = num(el._val);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    els.forEach(function (el) { el._val = 0; el.textContent = num(0); });
    if (!('IntersectionObserver' in window)) { els.forEach(run); } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
      }, { threshold: .5 });
      els.forEach(function (el) { io.observe(el); });
    }
    onLang(function () { els.forEach(function (el) { el.textContent = num(el._val || 0); }); });
  }

  /* Toast */
  function toast(msg, type) {
    var box = $('#toasts');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast align-items-center border-0 text-bg-' + (type || 'success');
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<div class="d-flex"><div class="toast-body"><i class="bi bi-' + (type === 'danger' ? 'exclamation-triangle-fill' : 'check-circle-fill') + ' me-2"></i>' + esc(msg) + '</div>' +
      '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>';
    box.appendChild(el);
    var inst = new bootstrap.Toast(el, { delay: 3500 });
    el.addEventListener('hidden.bs.toast', function () { el.remove(); });
    inst.show();
  }

  /* Lightbox (image gallery modal) */
  var lb = { items: [], i: 0 };
  function lbRender() {
    var it = lb.items[lb.i];
    if (!it) return;
    $('#lbImg').src = it.src;
    $('#lbImg').alt = pick(it.cap);
    $('#lbCap').textContent = pick(it.cap);
    $('#lbCount').textContent = num(lb.i + 1) + ' / ' + num(lb.items.length);
    var single = lb.items.length < 2;
    $('#lbPrev').classList.toggle('d-none', single);
    $('#lbNext').classList.toggle('d-none', single);
  }
  function lbStep(d) { lb.i = (lb.i + d + lb.items.length) % lb.items.length; lbRender(); }
  function openLightbox(items, index) {
    lb.items = items; lb.i = index || 0; lbRender();
    bootstrap.Modal.getOrCreateInstance($('#lightbox')).show();
  }
  function initLightbox() {
    $('#lbPrev').addEventListener('click', function () { lbStep(-1); });
    $('#lbNext').addEventListener('click', function () { lbStep(1); });
    $('#lightbox').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') lbStep(1);
      if (e.key === 'ArrowLeft') lbStep(-1);
    });
    var sx = 0;
    $('#lbImg').addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    $('#lbImg').addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40 && lb.items.length > 1) lbStep(dx < 0 ? 1 : -1);
    }, { passive: true });
    onLang(function () { if ($('#lightbox').classList.contains('show')) lbRender(); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-lb]');
      if (!a) return;
      e.preventDefault();
      var group = a.closest('[data-lb-group]') || document;
      var anchors = $$('[data-lb]', group);
      var items = anchors.map(function (x) {
        return { src: x.getAttribute('href'), cap: [x.getAttribute('data-cap-km') || '', x.getAttribute('data-cap-en') || ''] };
      });
      openLightbox(items, anchors.indexOf(a));
    });
  }

  /* Google Maps modal */
  function openMap(opts) {
    // opts: { name:[km,en], q: 'lat,lng' | 'text', zoom }
    $('#mapName').textContent = pick(opts.name);
    $('#mapFrame').src = maps.embed(opts.q, opts.zoom || 10);
    $('#mapOpen').href = maps.open(opts.q);
    $('#mapDir').href = maps.dir(opts.q);
    bootstrap.Modal.getOrCreateInstance($('#mapModal')).show();
  }
  function initMapModal() {
    var m = $('#mapModal');
    m.addEventListener('hidden.bs.modal', function () { $('#mapFrame').src = 'about:blank'; });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-map-prov]');
      if (b) {
        var p = D().byId(b.getAttribute('data-map-prov'));
        if (p) openMap({ name: [p.km, p.en], q: p.lat + ',' + p.lng, zoom: 10 });
        return;
      }
      b = e.target.closest && e.target.closest('[data-map-dest]');
      if (b) {
        var d = D().DESTINATIONS.find(function (x) { return x.id === b.getAttribute('data-map-dest'); });
        if (d) openMap({ name: d.name, q: d.name[1] + ', Cambodia', zoom: 13 });
      }
    });
  }

  /* Global search modal */
  function initSearch() {
    var modal = $('#searchModal'), input = $('#globalSearch'), out = $('#searchResults');
    var data = D();
    function norm(s) { return String(s).toLowerCase(); }
    function results(q) {
      q = norm(q.trim());
      if (!q) return [];
      var list = [];
      data.PROVINCES.forEach(function (p) {
        var hay = [p.km, p.en, p.cap[0], p.cap[1]].concat(p.attractions.reduce(function (a, x) { return a.concat(x); }, [])).map(norm).join(' ');
        if (hay.indexOf(q) > -1) list.push({ href: 'province-detail.html?id=' + p.id, img: data.provinceImage(p.id), title: lang === 'km' ? p.km : p.en, sub: lang === 'km' ? p.en : p.km });
      });
      data.DESTINATIONS.forEach(function (d) {
        var hay = (d.name[0] + ' ' + d.name[1]).toLowerCase();
        if (hay.indexOf(q) > -1) {
          var p = data.byId(d.prov);
          list.push({ href: 'province-detail.html?id=' + d.prov, img: destSrc(d), title: pick(d.name), sub: t('search.destination') + ' · ' + (lang === 'km' ? p.km : p.en) });
        }
      });
      return list;
    }
    function render() {
      var q = input.value;
      if (!q.trim()) { out.innerHTML = '<p class="text-muted-ec text-center my-4">' + esc(t('search.hint')) + '</p>'; return; }
      var list = results(q);
      if (!list.length) { out.innerHTML = '<p class="text-muted-ec text-center my-4"><i class="bi bi-search-heart fs-3 d-block text-warning"></i>' + esc(t('search.none')) + '</p>'; return; }
      out.innerHTML = list.slice(0, 8).map(function (r, i) {
        return '<a class="search-result" role="option" href="' + r.href + '"><img src="' + r.img + '" alt=""><span><strong>' + esc(r.title) + '</strong><br><small class="text-muted-ec">' + esc(r.sub) + '</small></span></a>';
      }).join('') + '<a class="d-block text-center mt-2 read-more justify-content-center" href="provinces.html?q=' + encodeURIComponent(q.trim()) + '">' + esc(t('search.all')) + ' <i class="bi bi-arrow-right"></i></a>';
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      var items = $$('.search-result', out), cur = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[cur + 1] || items[0] || input).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (cur > 0 ? items[cur - 1] : input).focus(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[0]) location.href = items[0].getAttribute('href');
        else if (input.value.trim()) location.href = 'provinces.html?q=' + encodeURIComponent(input.value.trim());
      }
    });
    out.addEventListener('keydown', function (e) {
      var items = $$('.search-result', out), cur = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[cur + 1] || items[cur]).focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (cur > 0 ? items[cur - 1] : input).focus(); }
    });
    modal.addEventListener('shown.bs.modal', function () { input.focus(); render(); });
    modal.addEventListener('hidden.bs.modal', function () { input.value = ''; });
    onLang(function () { if (modal.classList.contains('show')) render(); });
  }

  /* Forms */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^\+?[0-9\s\-().]{8,18}$/;
  function mark(el, ok) { el.classList.toggle('is-invalid', !ok); el.classList.toggle('is-valid', ok && (el.value || el.checked)); return ok; }
  const rules = {
    cName: function (el) { return el.value.trim().length >= 2; },
    cEmail: function (el) { return EMAIL_RE.test(el.value.trim()); },
    cPhone: function (el) { return !el.value.trim() || PHONE_RE.test(el.value.trim()); },
    cSubject: function (el) { return !!el.value; },
    cMessage: function (el) { return el.value.trim().length >= 10; },
    cConsent: function (el) { return el.checked; }
  };
  function pushLocal(key, rec) {
    try {
      var arr = JSON.parse(store.get(key, '[]'));
      arr.push(rec);
      store.set(key, JSON.stringify(arr.slice(-50)));
    } catch (e) { /* ignore */ }
  }
  function initContact() {
    var form = $('#contactForm');
    if (!form) return;
    var fields = Object.keys(rules).map(function (id) { return $('#' + id); });
    var msg = $('#cMessage'), counter = $('#msgCount'), alertBox = $('#contactAlert'), btn = $('#cSubmit');
    fields.forEach(function (el) {
      var ev = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(ev, function () { mark(el, rules[el.id](el)); });
      el.addEventListener('blur', function () { mark(el, rules[el.id](el)); });
    });
    msg.addEventListener('input', function () { counter.textContent = msg.value.length + '/' + msg.maxLength; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alertBox.classList.add('d-none');
      var firstBad = null;
      fields.forEach(function (el) { if (!mark(el, rules[el.id](el)) && !firstBad) firstBad = el; });
      if (firstBad) { firstBad.focus(); toast(t('toast.invalidForm'), 'danger'); return; }
      var payload = {
        name: $('#cName').value.trim(), email: $('#cEmail').value.trim(), phone: $('#cPhone').value.trim(),
        subject: $('#cSubject').value, message: msg.value.trim(), lang: lang, sentAt: new Date().toISOString()
      };
      var label = btn.querySelector('span'), icon = btn.querySelector('i');
      btn.disabled = true; icon.className = 'loader-dots me-2'; label.textContent = t('contact.sending');
      var done = function (ok) {
        btn.disabled = false; icon.className = 'bi bi-send-fill me-2'; label.textContent = t('contact.send');
        if (!ok) { toast(t('toast.error'), 'danger'); return; }
        form.reset();
        fields.forEach(function (el) { el.classList.remove('is-valid', 'is-invalid'); });
        counter.textContent = '0/' + msg.maxLength;
        alertBox.classList.remove('d-none');
        alertBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        toast(t('toast.sent'));
      };
      if (CONFIG.FORM_ENDPOINT) {
        fetch(CONFIG.FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
          .then(function (r) { done(r.ok); }).catch(function () { done(false); });
      } else {
        pushLocal('ec-messages', payload);
        setTimeout(function () { done(true); }, 700);
      }
    });
  }
  function initNewsletter() {
    var form = $('#newsletterForm');
    if (!form) return;
    var input = $('#nlEmail');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!EMAIL_RE.test(input.value.trim())) { input.classList.add('is-invalid'); input.focus(); toast(t('toast.invalidEmail'), 'danger'); return; }
      input.classList.remove('is-invalid');
      pushLocal('ec-subscribers', { email: input.value.trim(), at: new Date().toISOString() });
      form.reset();
      toast(t('toast.subscribed'));
    });
    input.addEventListener('input', function () { input.classList.remove('is-invalid'); });
  }

  /* ── 7. Page modules ───────────────────────────────────────────────── */
  function destSrc(d) {
    if (d.imgKey) return api.img(d.imgKey);
    return D().provinceImage(d.prov, parseInt((d.img.match(/-(\d)$/) || [0, 1])[1], 10));
  }
  function galSrc(x) {
    if (x.imgKey) return api.img(x.imgKey);
    var m = x.src.match(/^(.*?)(?:-(\d))?$/);
    return D().provinceImage(m[1], m[2] ? parseInt(m[2], 10) : 1);
  }
  function destCard(d) {
    var p = D().byId(d.prov);
    return '<div class="col-md-6 col-lg-4 reveal"><article class="ec-card"><div class="media"><span class="tag gold">' + esc(t('cat.' + d.cat)) + '</span>' +
      '<img loading="lazy" src="' + esc(destSrc(d)) + '" alt="' + esc(pick(d.name)) + '"></div>' +
      '<div class="body"><h3>' + esc(pick(d.name)) + '</h3><p>' + esc(pick(d.desc)) + '</p>' +
      '<div class="meta"><a class="read-more" href="province-detail.html?id=' + d.prov + '"><i class="bi bi-geo-alt-fill"></i>' + esc(lang === 'km' ? p.km : p.en) + '</a>' +
      '<button class="map-btn" type="button" data-map-dest="' + d.id + '" aria-label="' + esc(t('prov.map')) + '" title="' + esc(t('prov.map')) + '"><i class="bi bi-map"></i></button></div></div></article></div>';
  }
  function renderHome() {
    var data = D();
    var g = $('#destGrid');
    if (g) { g.innerHTML = data.DESTINATIONS.slice(0, 6).map(destCard).join(''); }
    var f = $('#foodGrid');
    if (f) f.innerHTML = data.FOOD.map(function (x, i) {
      return '<div class="col-sm-6 col-lg-4 reveal" style="--d:' + (i % 3) * .08 + 's"><article class="ec-card"><div class="media"><img loading="lazy" src="' + esc(api.img('assets/images/food/' + x.img + '.svg')) + '" alt="' + esc(pick(x.name)) + '"></div>' +
        '<div class="body"><h3>' + esc(pick(x.name)) + '</h3><p class="mb-0">' + esc(pick(x.desc)) + '</p></div></article></div>';
    }).join('');
    var c = $('#cultureGrid');
    if (c) c.innerHTML = data.CULTURE.map(function (x, i) {
      return '<div class="col-md-6 col-lg-4 reveal" style="--d:' + (i % 3) * .08 + 's"><article class="ec-card culture-card"><div class="media"><img loading="lazy" src="' + esc(api.img('assets/images/culture/' + x.img + '.svg')) + '" alt="' + esc(pick(x.name)) + '"><span class="ico"><i class="bi ' + x.icon + '"></i></span></div>' +
        '<div class="body pt-4"><h3>' + esc(pick(x.name)) + '</h3><p class="mb-0">' + esc(pick(x.desc)) + '</p></div></article></div>';
    }).join('');
    var gal = $('#galleryGrid');
    if (gal) {
      var wide = [0, 5, 7, 10], tall = [0, 3, 8];
      gal.innerHTML = data.GALLERY.map(function (x, i) {
        var src = galSrc(x);
        return '<a class="gallery-item reveal' + (wide.indexOf(i) > -1 ? ' wide' : '') + (tall.indexOf(i) > -1 ? ' tall' : '') + '" href="' + esc(src) + '" data-lb data-cap-km="' + esc(x.cap[0]) + '" data-cap-en="' + esc(x.cap[1]) + '">' +
          '<img loading="lazy" src="' + esc(src) + '" alt="' + esc(pick(x.cap)) + '"><span class="zoom"><i class="bi bi-arrows-fullscreen"></i></span><span class="cap">' + esc(pick(x.cap)) + '</span></a>';
      }).join('');
    }
    var n = $('#newsGrid');
    if (n) n.innerHTML = data.NEWS.map(function (x, i) {
      return '<div class="col-md-6 col-lg-4 reveal" style="--d:' + i * .08 + 's"><article class="ec-card"><div class="media"><span class="tag">' + esc(pick(x.tag)) + '</span><img loading="lazy" src="' + esc(api.img('assets/images/news/' + x.img + '.svg')) + '" alt=""></div>' +
        '<div class="body"><h3>' + esc(pick(x.title)) + '</h3><p>' + esc(pick(x.desc)) + '</p>' +
        '<div class="meta"><span class="text-muted-ec small"><i class="bi bi-clock me-1"></i>' + esc(t('news.min', { n: num(x.min) })) + '</span>' +
        '<button class="read-more btn btn-link p-0" type="button" data-news="' + x.id + '">' + esc(t('news.read')) + ' <i class="bi bi-arrow-right"></i></button></div></div></article></div>';
    }).join('');
    observeReveals();
  }
  function initHome() {
    renderHome();
    onLang(renderHome);
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-news]');
      if (!b) return;
      var x = D().NEWS.find(function (n) { return n.id === b.getAttribute('data-news'); });
      if (!x) return;
      $('#newsImg').src = api.img('assets/images/news/' + x.img + '.svg');
      $('#newsTag').textContent = pick(x.tag);
      $('#newsTitle').textContent = pick(x.title);
      $('#newsBody').textContent = pick(x.body);
      bootstrap.Modal.getOrCreateInstance($('#newsModal')).show();
    });
  }

  function initTourism() {
    var data = D(), params = new URLSearchParams(location.search);
    var state = { cat: params.get('cat') || 'all', q: params.get('q') || '' };
    if (['all', 'temple', 'nature', 'beach', 'city'].indexOf(state.cat) < 0) state.cat = 'all';
    var filters = $('#destFilters'), search = $('#destSearch'), grid = $('#destGridAll'), count = $('#destCount'), empty = $('#destEmpty');
    search.value = state.q;
    var icons = { all: 'bi-grid-fill', temple: 'bi-bank', nature: 'bi-tree-fill', beach: 'bi-umbrella-fill', city: 'bi-buildings-fill' };
    function renderFilters() {
      filters.innerHTML = Object.keys(icons).map(function (c) {
        return '<button type="button" class="filter-pill' + (state.cat === c ? ' active' : '') + '" data-cat="' + c + '" aria-pressed="' + (state.cat === c) + '"><i class="bi ' + icons[c] + '"></i>' + esc(t('cat.' + c)) + '</button>';
      }).join('');
    }
    function render() {
      var q = state.q.trim().toLowerCase();
      var list = data.DESTINATIONS.filter(function (d) {
        var okCat = state.cat === 'all' || d.cat === state.cat;
        var p = data.byId(d.prov);
        var hay = (d.name[0] + ' ' + d.name[1] + ' ' + d.desc[0] + ' ' + d.desc[1] + ' ' + p.km + ' ' + p.en).toLowerCase();
        return okCat && (!q || hay.indexOf(q) > -1);
      });
      grid.innerHTML = list.map(destCard).join('');
      count.textContent = t('tour.count', { n: num(list.length) });
      empty.classList.toggle('d-none', list.length > 0);
      observeReveals();
    }
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      renderFilters(); render();
    });
    search.addEventListener('input', function () { state.q = search.value; render(); });
    // regions
    var rc = $('#regionCards');
    function renderRegions() {
      rc.innerHTML = Object.keys(data.REGIONS).map(function (k, i) {
        var r = data.REGIONS[k];
        var names = data.PROVINCES.filter(function (p) { return p.region === k; });
        return '<div class="col-md-6 col-lg-3 reveal" style="--d:' + i * .08 + 's"><div class="feature-box"><div class="ico"><i class="bi ' + r.icon + '"></i></div><h3>' + esc(pick([r.km, r.en])) + '</h3>' +
          '<p>' + esc(t('tour.provCount', { n: num(names.length) })) + '</p><a class="read-more justify-content-center" href="provinces.html?region=' + k + '">' + esc(t('tour.regionLink')) + ' <i class="bi bi-arrow-right"></i></a></div></div>';
      }).join('');
      observeReveals();
    }
    renderFilters(); render(); renderRegions();
    onLang(function () { renderFilters(); render(); renderRegions(); });
  }

  function initAbout() {
    var data = D();
    var qf = $('#quickFacts'), tl = $('#timeline'), faq = $('#faqList');
    function render() {
      qf.innerHTML = data.QUICK_FACTS.map(function (x, i) {
        return '<div class="col-12 col-sm-6 col-lg-4 reveal" style="--d:' + (i % 3) * .06 + 's"><div class="fact-card"><i class="bi ' + x.icon + '"></i><div><div class="k">' + esc(pick(x.k)) + '</div><div class="v">' + esc(pick(x.v)) + '</div></div></div></div>';
      }).join('');
      tl.innerHTML = data.TIMELINE.map(function (x) {
        return '<li class="reveal"><span class="yr">' + esc(pick(x.year)) + '</span><h3>' + esc(pick(x.t)) + '</h3><p>' + esc(pick(x.d)) + '</p></li>';
      }).join('');
      var openIdx = faq.querySelector('.accordion-collapse.show');
      var keep = openIdx ? openIdx.id : 'faq0';
      faq.innerHTML = data.FAQ.map(function (x, i) {
        var id = 'faq' + i, show = id === keep;
        return '<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button' + (show ? '' : ' collapsed') + '" type="button" data-bs-toggle="collapse" data-bs-target="#' + id + '" aria-expanded="' + show + '" aria-controls="' + id + '">' + esc(pick(x.q)) + '</button></h3>' +
          '<div id="' + id + '" class="accordion-collapse collapse' + (show ? ' show' : '') + '" data-bs-parent="#faqList"><div class="accordion-body">' + esc(pick(x.a)) + '</div></div></div>';
      }).join('');
      observeReveals();
    }
    render();
    onLang(render);
  }

  /* ── 8. Boot ───────────────────────────────────────────────────────── */
  api = window.EC = {
    I18N: I18N, SITE: SITE, setLang: setLang, img: function (p) { return p; },
    CONFIG: CONFIG, $: $, $$: $$, esc: esc, t: t, pick: pick, num: num, onLang: onLang, maps: maps,
    reveal: observeReveals, toast: toast, openMap: openMap, openLightbox: openLightbox, store: store,
    get lang() { return lang; }
  };

  function start() {
    renderShell();
    setLang(lang, true);
    initTheme();
    initNavScroll();
    initSmoothAnchors();
    initLightbox();
    initMapModal();
    initSearch();
    initNewsletter();
    initCounters();
    var page = document.body.dataset.page;
    if (page === 'index') initHome();
    if (page === 'tourism') initTourism();
    if (page === 'about') initAbout();
    if (page === 'contact') initContact();
    if (window.EC_PROV) window.EC_PROV.init(page);
    observeReveals();
    // deep-link to a section after dynamic content exists
    if (location.hash.length > 1) {
      var target = $(decodeURIComponent(location.hash));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 60);
    }
  }
  // wait for admin/published data (overrides.js) before rendering anything
  function boot() { (window.EC_READY || Promise.resolve()).then(start, start); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
