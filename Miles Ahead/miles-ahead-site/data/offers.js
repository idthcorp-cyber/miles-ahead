/* Miles Ahead data file.
   Everything that changes when promotions, card rates, fees or the award alert list change lives here,
   so an update only touches this file. Loaded by index.html before the page script.
   Each block keeps the same name and shape it had inside the page. */

const CX='https://www.cathaypacific.com/cx/en_HK/offers/current/2026_yearendbonusmiles.html';

const YE=['moneyback','shopback','esso','mylink','hkmkt','dg','soundwill','hkphil','shell','twist','wyt','studioa','dorsett','towngas','marriott','hilton','ihg','hyatt','shangrila','langham','accor','wharf'];

/* offers to use at the destination */
const YE_SRC='https://www.cathaypacific.com/content/dam/focal-point/cx/holidays/yearend_2026/2026_yearendbonusmiles_tnc_en.pdf';

const PR=[
 {id:'ye10',by:'am',big:'+10%',title:'Year-end bonus on hotel, shopping and other partners',detail:'Register, then convert or earn with eligible partners. Up to 3,000 bonus miles, credited by 31 Mar 2027. Not bank points, MSIG or Blue Cross.',start:'2026-11-09',end:'2027-01-04',reg:1,parts:YE,src:'https://www.cathaypacific.com/content/dam/focal-point/cx/holidays/yearend_2026/2026_yearendbonusmiles_tnc_en.pdf',srcN:'Terms',link:CX,linkN:'Register on Cathay'},
 {id:'slc',by:'p',big:'1 → 1.3',parts:['shangrila'],title:'Shangri-La Circle conversions',detail:'30% more miles than usual when you convert by 31 Dec 2026.',end:'2026-12-31',src:CX,srcN:'Cathay',calc:x=>x>=1000?Math.floor(x*1.3):0},
 {id:'hy',by:'p',big:'2.5 → 1.3',parts:['hyatt'],title:'World of Hyatt conversions',detail:'30% more miles than usual during Cathay’s year-end campaign.',end:'2027-01-04',src:CX,srcN:'Cathay',calc:x=>x>=5000?Math.floor(x/1250)*650:0},
 {id:'hil',by:'p',big:'10,000 → 2,000',parts:['hilton'],title:'Hilton Honors conversions',detail:'Double the usual miles during Cathay’s year-end campaign.',end:'2027-01-04',src:CX,srcN:'Cathay',calc:x=>Math.floor(x/10000)*2000},
 {id:'sb',by:'p',big:'HK$1 → 8',parts:['shopback'],title:'ShopBack cashback',detail:'8 miles per HK$1 on conversions of HK$1,000+ (normally 7). The extra mile arrives within 2 months of the offer ending.',end:'2027-01-04',src:'https://www.cathaypacific.com/content/dam/focal-point/cx/holidays/yearend_2026/2026_yearendbonusmiles_shopback.pdf',srcN:'Terms',calc:x=>x>=1000?Math.floor(x)*8:0},
 {id:'acc',by:'p',big:'+50% points',parts:['accor'],title:'Accor stays',detail:'50% bonus ALL points on a stay completed by 10 Jan 2027. Turn on auto-conversion so the points become miles.',end:'2027-01-10',src:CX,srcN:'Cathay'},
 {id:'wh',by:'p',big:'1,500 miles',parts:['wharf'],title:'Marco Polo and Niccolo packages',detail:'Two-night “Stay & Unwind” (Marco Polo) or “Stay In Style” (Niccolo) packages: 1,500 miles and up to 25% off with breakfast.',end:'2027-01-04',src:CX,srcN:'Cathay'},
 {id:'msig_am',by:'p',big:'25% off + miles',parts:['msig','msig_car'],title:'MSIG travel insurance with your Cathay number',detail:'Enter your Cathay number when you quote online: 25% off plus 1 mile per HK$3. Not with a promo code or MSIG$, but the 25% off is usually worth more. Miles arrive 6–8 weeks after the month you apply.',src:'https://insure.msig.hk/Direct/en/travel-insurance',srcN:'MSIG',link:'https://insure.msig.hk/direct/en/promotion/promo-asiamiles',linkN:'How it works'},
 {id:'chubb_ye',by:'p',big:'+3,000',parts:['cx_ins'],title:'Cathay annual travel insurance (Chubb)',detail:'20% off the first year and 3,000 bonus miles on top. Use code YEAREND26 and your Cathay number on Chubb’s Cathay site. Bonus arrives 6–8 weeks after the usual miles.',start:'2026-11-11',end:'2026-12-20',src:'https://www.cathaypacific.com/content/dam/focal-point/cx/wellness/insurance/Chubb-26Q4-AMT-20off-EN.pdf',srcN:'Terms',link:'https://www.cathaypacific.com/cx/en_HK/offers/current/chubb_amt.html',linkN:'Cathay offer'},
 {id:'em',by:'p',big:'HK$2 = 1 mile',parts:['hsbc_em'],title:'HSBC EveryMile overseas spending',detail:'As low as HK$2 per mile when you register and spend HK$12,000 or more overseas between 1 Oct and 31 Dec 2026.',end:'2026-12-31',src:'https://www.redhotoffers.hsbc.com.hk/en/latest-offers/everymile-spending-offer',srcN:'HSBC'}
];

const FEE={wlb:{k:'per5k',v:50,t:'HK$50 per 5,000 miles',src:'https://www.cmbwinglungbank.com/wlb_corporate/en/personal/credit-card/other-privileges-and-information/bonus-point-program/asia-miles-redemption.html'},ccb:{k:'maybe',t:'CCB charges a redemption fee',src:'https://www.asia.ccb.com/hongkong/personal/credit_cards/asia-miles-redemption-tnc.html'},ccb_p:{k:'maybe',t:'CCB charges a redemption fee',src:'https://www.asia.ccb.com/hongkong/personal/credit_cards/asia-miles-redemption-tnc.html'},
 hsbc:{k:'none',t:'No fee',src:'https://www.redhotoffers.hsbc.com.hk/en/latest-offers/reward-plus-mileage/feature/redeem-miles'},
 hsbc_em:{k:'none',t:'No fee',src:'https://www.redhotoffers.hsbc.com.hk/en/latest-offers/reward-plus-mileage/feature/redeem-miles'},
 sc:{k:'flat',v:300,t:'HK$300 a conversion',src:'https://av.sc.com/hk/edm/sustainability/noc-360rewards/en/index2.html'},
 citi_pm:{k:'none',t:'No fee',src:'https://www.citibank.com.hk/english/credit-cards/pdf/thankyou-rewards/points-transfer-redemption-tnc.pdf'},
 citi_rw:{k:'flat',v:200,t:'HK$200 a conversion',src:'https://www.citibank.com.hk/english/credit-cards/pdf/thankyou-rewards/points-transfer-redemption-tnc.pdf'},
 dbs_bw:{k:'none',t:'No fee',src:'https://www.dbs.com.hk/personal/support/card-redeem-asia-miles-with-new-dbs-dollar-conversion-rate.html'},
 dbs:{k:'per5k',v:100,t:'HK$100 per 5,000 miles',src:'https://www.dbs.com.hk/i-bank/credit-cards/rewards/dbs-mileage'},
 boc:{k:'maybe',t:'Free on Cheers cards; other BOC cards may charge',src:'https://www.moneyhero.com.hk/en/credit-card/products/boc-cheers-visa-signature-card'},
 amex:{k:'maybe',t:'Free on Explorer and Platinum Credit; HK$300 on some cards',src:'https://www.americanexpress.com/en-hk/benefits/membership/'},
 bea:{k:'unk',t:'Fee not published, ask BEA',src:'https://www.cathaypacific.com/cx/en_AE/our-partners/bea.html'},
 bocom:{k:'unk',t:'Fee not published, ask BoCom',src:'https://www.cathaypacific.com/cx/en_AU/our-partners/bank-of-communications.html'},
 shopback:{k:'none',t:'No fee',src:'https://support.shopback.com.hk/hc/en-gb/articles/50031581048595--ShopBack-HK-Cathay-Asia-Miles-Conversion-FAQ'}
};

const LOCAL=[
 {id:'em_os',cc:'*',parts:['hsbc_em'],big:'HK$2 = 1 mile',title:'HSBC EveryMile overseas spending',detail:'As low as HK$2 per mile when you register and spend HK$12,000 or more overseas between 1 Oct and 31 Dec 2026.',end:'2026-12-31',src:'https://www.redhotoffers.hsbc.com.hk/en/latest-offers/everymile-spending-offer',srcN:'HSBC'},
 {id:'citi_os',cc:'*',not:['CN','HK'],parts:['citi_pm'],big:'HK$3 = 1 mile',title:'Citi PremierMiles foreign-currency spending',detail:'HK$3 a mile once a statement month reaches HK$20,000, otherwise HK$4. HK$, RMB and MOP don’t count.',src:'https://www.citibank.com.hk/english/credit-cards/premiermiles-cards',srcN:'Citibank'},
 {id:'shilla',cc:'KR',parts:[],big:'Double miles',title:'Shilla Stay hotels in Korea',detail:'Twice the usual miles on eligible stays completed by 31 Dec 2026, per Cathay’s year-end offers.',end:'2026-12-31',src:'https://www.cathaypacific.com/cx/en_HK/offers/current/2026_yearendbonusmiles.html',srcN:'Cathay'},
 {id:'sunfr',cc:'JP',near:['Sun Frontier Hotels'],parts:[],big:'10% off',title:'Sun Frontier Hotels in Japan',detail:'10% off eligible stays completed by 20 Mar 2027, and the stay earns miles.',end:'2027-03-20',src:'https://www.cathaypacific.com/cx/en_HK/offers/current/2026_yearendbonusmiles.html',srcN:'Cathay'},
 {id:'jp_3x',cc:'JP',near:['RAYARD MIYASHITA PARK','LAZONA Kawasaki Plaza','DiverCity Tokyo Plaza','Mitsui Shopping Park LaLaport'],parts:[],big:'3X miles',title:'Mitsui malls in Japan',detail:'At RAYARD MIYASHITA PARK, LAZONA Kawasaki Plaza, DiverCity Tokyo Plaza and Mitsui Shopping Park LaLaport.',start:'2026-11-01',end:'2027-01-03',src:'https://www.cathaypacific.com/cx/en_HK/our-partners/travel-recommender/japan_miles_rewards.html',srcN:'Cathay'},
 {id:'jp_2x',cc:'JP',at:[[35.03,136.73],[34.74,135.59],[35.65,140.04]],parts:[],big:'2X miles',title:'Three MITSUI OUTLET PARKs',detail:'At Jazz Dream Nagashima (Mie), Osaka Kadoma and Makuhari (Chiba).',start:'2026-11-01',end:'2027-01-31',src:'https://www.cathaypacific.com/cx/en_HK/our-partners/travel-recommender/japan_miles_rewards.html',srcN:'Cathay'},
 {id:'ye_os',cc:['JP','KR','TW','CN','MY','TH','GB'],parts:[],big:'+10% miles',title:'Register for 10% bonus miles at partners',detail:'Register on Cathay’s year-end page, then earn at most partners below by 4 Jan 2027. Up to 3,000 bonus miles.',reg:1,start:'2026-11-09',end:'2027-01-04',src:'https://www.cathaypacific.com/cx/en_HK/offers/current/2026_yearendbonusmiles.html',srcN:'Cathay'},
 {id:'cle_os',cc:['SG','GB'],parts:['cle'],big:'Card Linked Earn',title:'Earn miles by card at partner shops',detail:'Link up to 5 Visa or Mastercard cards to your Cathay account, then pay at partner shops and restaurants. Also runs in Singapore and the UK.',src:'https://www.cathaypacific.com/cx/en_HK/membership/payment/card-linked.html',srcN:'Cathay'}
];

const MERCH={
 JP:'BicCamera, Laox, Keio and Kintetsu department stores, LOTTE Duty Free Ginza, Mitsui Shopping Park LaLaport and Mitsui Outlet Park malls, DiverCity Tokyo Plaza, Rayard Miyashita Park, Haneda Airport Garden, Kabukiza theatre, and hotels such as Hotel JAL City, MIMARU, Okura, Hotel Chinzanso Tokyo and Sun Frontier.',
 KR:'Shinsegae Duty Free, Hotel Lotte, Shilla Stay and LOTTE rent-a-car.',
 TW:'7-ELEVEN OPENPOINT, Shin Kong Mitsukoshi, Mitsui Outlet Park (Linkou, Taichung Port, Tainan), Mitsui Shopping Park LaLaport (Taichung, Nangang), E-DA Outlet Mall, Taiwan Rakuten, and hotels such as Grand Hilai Taipei and The Howard Plaza Hotel Taipei.',
 TH:'Siam Piwat Group’s malls in Bangkok, such as Siam Paragon and ICONSIAM.',
 MY:'Mitsui Outlet Park KLIA Sepang and Mitsui Shopping Park LaLaport BBCC.',
 CN:'Taikoo Li Qiantan in Shanghai, Taikoo Place Beijing, Shenzhen Yitian Holiday Plaza, Jinling Hotels & Resorts, and China Resources points.',
 GB:'The Bicester Collection (Bicester Village) and Heathrow Rewards.',
 FR:'La Vallée Village, part of The Bicester Collection.',ES:'Las Rozas Village and La Roca Village, part of The Bicester Collection.',IE:'Kildare Village, part of The Bicester Collection.',IT:'Fidenza Village, part of The Bicester Collection.',DE:'Wertheim Village and Ingolstadt Village, part of The Bicester Collection.',BE:'Maasmechelen Village, part of The Bicester Collection.'
};

/* ---- Which card to use: HK credit cards and the rates that matter for each kind of spending ----
   c: online | shop (shops in HK) | dine | fun (entertainment) | over (in-store abroad, foreign currency)
   r = cash or rebate %, m = HK$ per Asia Mile, cap = spend that earns the top rate per period, min = monthly spend the card needs,
   tx = smallest single purchase, reg = register first, cc = only these countries, not = not these, share = cap shared across categories.
   Rates come from comparison pages checked on CARDS_ASOF; banks change them often. */
const CARDS_ASOF='16 Dec 2026';

const CSRC={sc_vi:['https://www.sc.com/hk/credit-cards/visa-infinite/terms-and-conditions','Standard Chartered'],sc_pb:['https://www.sc.com/hk/credit-cards/priority-banking/','Standard Chartered'],citi_plus:['https://www1.citibank.com.hk/english/credit-cards/citi-plus-card','Citi'],bocom_gba:['https://www.moneysmart.hk/en/credit-cards/bocom-greater-bay-area-cup-diamond-card','MoneySmart'],wlb_w:['https://www.cmbwinglungbank.com/wlb_corporate/en/personal/credit-card/credit-card-products/CMBWLBWorldMastercard.html','CMB Wing Lung'],wlb_x:['https://ac.cmbwinglungbank.com/wlb_corporate/en/personal/credit-card/credit-card-products/xcite-visa-platinum-card/index.html','CMB Wing Lung'],wlb_am:['https://www.cmbwinglungbank.com/wlb_corporate/en/personal/credit-card/other-privileges-and-information/bonus-point-program/asia-miles-redemption.html','CMB Wing Lung'],icbc_ec:['https://icbc.com.cn/ICBC/%E6%B5%B7%E5%A4%96%E5%88%86%E8%A1%8C/%E5%B7%A5%E9%93%B6%E4%BA%9A%E6%B4%B2/EN/Credit_Cards/Type_of_Cards/elite.htm','ICBC (Asia)'],icbc_gba:['https://www.icbc.com.cn/ICBC/%E6%B5%B7%E5%A4%96%E5%88%86%E8%A1%8C/%E5%B7%A5%E9%93%B6%E4%BA%9A%E6%B4%B2/EN/Credit_Cards/Type_of_Cards/greaterbay.htm','ICBC (Asia)'],icbc_vs:['https://icbc.com.cn/ICBC/%e6%b5%b7%e5%a4%96%e5%88%86%e8%a1%8c/%e5%b7%a5%e9%93%b6%e4%ba%9a%e6%b4%b2/EN/Credit_Cards/Type_of_Cards/VisaSignature.htm','ICBC (Asia)'],icbc_cupd:['https://icbc.com.cn/ICBC/%E6%B5%B7%E5%A4%96%E5%88%86%E8%A1%8C/%E5%B7%A5%E9%93%B6%E4%BA%9A%E6%B4%B2/EN/Credit_Cards/Type_of_Cards/diamondcard.htm','ICBC (Asia)'],icbc_vp:['https://big5.icbc.com.cn/ICBC/%e6%b5%b7%e5%a4%96%e5%88%86%e8%a1%8c/%e5%b7%a5%e9%93%b6%e4%ba%9a%e6%b4%b2/EN/Credit_Cards/Type_of_Cards/hkairlines.htm','ICBC (Asia)'],ocbc_cc:['https://www.ocbc.com.hk/personal-banking/cards/ocbc-credit-card','OCBC'],ocbc_pr:['https://www.ocbc.com.hk/premier-banking/our-solutions/cards/premier-credit-card','OCBC'],boc_hka:['https://www.hongkongairlines.com/en_HK/FFP/earn/partners-BOC','Hong Kong Airlines'],cncbi_hka:['https://www.moneyhero.com.hk/en/credit-card/products/cncbi-hong-kong-airlines-credit-card','MoneyHero'],aeon_jal:['https://www.moneyhero.com.hk/en/credit-card/products/aeon-card-jal-mastercard','MoneyHero'],dsb_ua:['https://dahsing.com/html/en/credit_card/card_products/co_brand/mileage_plus_card.html','Dah Sing'],dsb_ana:['https://www.dahsing.com/pdf/credit_card/cc_anacard_tnc_en.pdf','Dah Sing terms'],dsb_ba:['https://www.moneyhero.com.hk/en/credit-card/products/dah-sing-british-airways-platinum-card','MoneyHero'],
 hkc:['https://www.hongkongcard.com/cards/category/overseas-spending','HongKongCard'],combo:['https://hkcashrebate.com/combo','HKCashRebate'],dine:['https://hkcashrebate.com/dining','HKCashRebate'],online:['https://hkcashrebate.com/online','HKCashRebate'],mrm:['https://www.mrmiles.hk/overseas-card/','MrMiles'],msc:['https://www.moneysmart.hk/zh-hk/credit-cards/citibank/air-miles','MoneySmart'],mso:['https://www.moneysmart.hk/zh-hk/credit-cards/online-shopping','MoneySmart'],msw:['https://www.moneysmart.hk/en/credit-cards/welcome-offer','MoneySmart'],mh:['https://www.moneyhero.com.hk/en/credit-card/comparison/cashback','MoneyHero'],
 p_hsbc:['https://www.hongkongcard.com/cards/provider/hsbc','HongKongCard'],p_sc:['https://www.hongkongcard.com/cards/provider/scb','HongKongCard'],p_dbs:['https://www.hongkongcard.com/cards/provider/dbs','HongKongCard'],dbs_bae:['https://www.dbs.com.hk/iwov-resources/pdf/creditcards/DBS-Black-Card-Conversion-Rates.pdf','DBS'],dbs_cvp:['https://www.dbs.com.hk/personal/promotion/black-mc-cvp','DBS'],boc_cheers:['https://www.bochk.com/dam/boccreditcard/cheers_TnC_TC.pdf','BOC'],sim_w:['https://cdn.thesim.com/89_sim_World_Mastercard_Terms_and_Conditions_of_Cash_Back_TC_20260929_b984e85e01.pdf','sim'],sim_c:['https://cdn.thesim.com//88_sim_Credit_Card_Terms_and_Conditions_of_Cash_Back_Promotion_TC_20260929_3d7fd506e0.pdf','sim'],hsbc_red:['https://www.hsbc.com.hk/credit-cards/products/red/','HSBC'],ccb_eye:['https://www.asia.ccb.com/hongkong/personal/credit_cards/tnc_eye_bp_rebate.html','CCB (Asia)'],hsbc_ryc:['https://www.hsbc.com.hk/credit-cards/rewards/your-choice/','HSBC'],hsbc_vs9:['https://hsbc.com.hk/credit-cards/products/visa-signature','HSBC'],hsbc_pulse:['https://www.hsbc.com.hk/credit-cards/products/unionpay-dual-currency/','HSBC'],hs_mmp:['https://hangseng.com/personal/cards/products/mmpower-card','Hang Seng'],hs_tp:['https://www.hangseng.com/personal/cards/products/travel-plus-card','Hang Seng'],sc_cx:['https://www.sc.com/hk/credit-cards/cathay/ex8kmiles/','Standard Chartered'],sc_simply:['https://www.sc.com/hk/credit-cards/simplycash/','Standard Chartered'],sc_smart:['https://www.sc.com/hk/en/smartcard/','Standard Chartered'],citi_cb:['https://citibank.com.hk/english/credit-cards/cash-back-card','Citi'],citi_rw:['https://citibank.com.hk/english/credit-cards/rewards-card','Citi'],citi_rwu:['https://citibank.com.hk/english/credit-cards/promotions/moneyhero.html','Citi'],citi_pm:['https://www.citibank.com.hk/english/credit-cards/premiermiles-cards','Citi'],citi_pr:['https://citibank.com.hk/english/credit-cards/select-a-credit-card/index.html','Citi'],dbs_em:['https://www.dbs.com.hk/iwov-resources/pdf/creditcards/eminent-tnc-5percent-rebate2026-en.pdf','DBS'],dbs_lf:['https://www.dbs.com.hk/personal/credit-cards/tnc/TnC_SIR_5.html','DBS'],dbs_cv:['https://www.dbs.com.hk/iwov-resources/pdf/creditcards/TnC_CV_SuperWed2026_en_Jul-Dec26.pdf','DBS'],boc_chillo:['https://www.bochk.com/dam/boccreditcard/chillcard/eng/index615.html','BOC'],boc_goo:['https://www.bochk.com/dam/boccreditcard/gocard/eng/index615.html','BOC'],ae_fx:['https://www.americanexpress.com/en-hk/rewards/membership-rewards/about-program','American Express'],ae_acc:['https://www.americanexpress.com/en-hk/benefits/offers/shopping/platinum-membership-rewards-accelerator/index.html','American Express'],bea_w:['https://www.hkbea.com/html/en/bea-credit-card-world-mastercard.html','BEA'],bea_goal_ms:['https://www.moneysmart.hk/en/credit-cards/hkbea-goal-credit-card','MoneySmart'],ccb_t:['https://www.asia.ccb.com/hongkong/personal/credit_cards/tnc_travo_cash_rebate.html','CCB (Asia)'],mox_o:['https://mox.com/promotions/unlimitedcashback/','Mox'],cncbi_m:['https://www.cncbinternational.com/personal/promotions/motion_credit_card/en/index.html','CNCBI'],aeon_wo:['https://www.aeon.com.hk/tc/wakuwo','AEON'],wewa_o:['https://www.wewacard.com/wp-content/uploads/2026/06/WeWa-Cash-Rebate-TC__C20250432.pdf','PrimeCredit'],p_bea:['https://www.hongkongcard.com/cards/provider/bank-of-east-asia','HongKongCard'],p_ae:['https://www.hongkongcard.com/cards/provider/american-express','HongKongCard'],p_ccb:['https://www.hongkongcard.com/cards/provider/china-construction-bank-asia','HongKongCard'],p_prime:['https://www.hongkongcard.com/cards/provider/primecredit','HongKongCard'],p_sim:['https://www.hongkongcard.com/cards/provider/sim','HongKongCard'],
 p_hs:['https://www.moneysmart.hk/zh-hk/credit-cards/hang-seng-bank','MoneySmart'],p_hst:['https://www.moneyhero.com.hk/zh/credit-card/products/hang-seng-travel-visa-signature-card','MoneyHero'],p_citi:['https://www.moneyhero.com.hk/zh/credit-card/provider/citibank','MoneyHero'],p_citi2:['https://www.moneysmart.hk/zh-hk/credit-cards/citibank','MoneySmart'],p_boc:['https://www.moneyhero.com.hk/zh/credit-card/provider/boc','MoneyHero'],p_cncbi:['https://www.moneyhero.com.hk/zh/credit-card/provider/cncbi','MoneyHero'],p_aeon:['https://www.moneyhero.com.hk/zh/credit-card/provider/aeon','MoneyHero'],p_mox:['https://www.moneyhero.com.hk/zh/credit-card/provider/mox','MoneyHero'],p_fubon:['https://www.moneyhero.com.hk/zh/credit-card/provider/fubon','MoneyHero'],p_dsb:['https://www.moneyhero.com.hk/zh/credit-card/provider/dsb','MoneyHero'],
 dbt_mh:['https://www.moneyhero.com.hk/zh/credit-card/blog/%E6%97%85%E8%A1%8C-debit-card-%E6%89%A3%E8%B3%AC%E5%8D%A1-%E5%9B%9E%E8%B4%88-%E6%89%8B%E7%BA%8C%E8%B2%BB-%E5%84%AA%E6%83%A0','MoneyHero'],dbt_mrm:['https://www.mrmiles.hk/debit-card/','MrMiles'],stu_ms:['https://www.moneysmart.hk/zh-hk/credit-cards/student','MoneySmart'],stu_mh:['https://www.moneyhero.com.hk/zh/credit-card/comparison/best-student-credit-cards','MoneyHero']};

const EEA=['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO'];

const BANKS2=[['hsbc','HSBC','hsbc'],['hs','Hang Seng','bk_hs'],['sc','Standard Chartered','sc'],['citi','Citi','citi_pm'],['dbs','DBS','dbs'],['boc','Bank of China (HK)','boc','','BOC'],['amex','American Express','amex'],['bea','BEA','bea'],['ccb','CCB (Asia)','ccb','','CCB'],['mox','Mox','mox'],['cncbi','CNCBI','bk_cncbi'],['aeon','AEON','bk_aeon'],['fubon','Fubon','bk_fubon'],['prime','PrimeCredit','bk_prime'],['sim','sim','bk_sim'],['dsb','Dah Sing','bk_dsb'],['bocom','Bank of Communications (HK)','bocom','','BoCom'],['wlb','CMB Wing Lung','wlb'],['icbc','ICBC (Asia)','icbc','ICBC','ICBC'],['ocbc','OCBC','ocbc','OCBC']];

/* Cards that earn another airline's miles are ranked next to Asia Miles by each programme's general value.
   c = US cents a mile from the named valuation; an Asia Mile is 1.3 cents there (The Points Guy, Dec 2026),
   so a mile of programme p counts as HK$0.08 x c / 1.3 on the cards page. */
const MILEPROG_ASOF='15 Dec 2026';
const MILEPROG={
 am:{n:'Asia Miles',u:'Asia Mile',c:1.3,src:['https://thepointsguy.com/news/monthly-valuations','The Points Guy, Dec 2026']},
 ana:{n:'ANA miles',u:'ANA mile',c:1.3,src:['https://thepointsguy.com/news/monthly-valuations','The Points Guy, Dec 2026']},
 ua:{n:'United miles',u:'United mile',c:1.2,src:['https://thepointsguy.com/news/monthly-valuations','The Points Guy, Dec 2026']},
 avios:{n:'Avios',u:'Avios',c:1.35,src:['https://thepointsguy.com/news/monthly-valuations','The Points Guy, Dec 2026']},
 jal:{n:'JAL miles',u:'JAL mile',c:1.3,src:['https://princeoftravel.com/points/jal-mileage-bank/','Prince of Travel, Oct 2026']},
 hka:{n:'Hong Kong Airlines points',u:'Hong Kong Airlines point',c:0.8,src:['https://upgradedpoints.com/travel/airlines/best-ways-to-earn-hainan-airlines-points/','Upgraded Points, Apr 2026, the low end of its 0.8 to 3 cents']}
};

/* Cards where you choose which spending category gets the bonus. A card names its set with ch. An offer with pk counts only while that option is chosen; one with pkn counts only while it isn't (pk and pkn take an option id or a list of them). per:'card' means each card has its own choice; otherwise one choice covers all the set's cards. def is the option the issuer applies if you never choose. o lists [option id, label]. pool on an offer names a spending limit shared by every card that has it (one limit per customer), so the ranking counts it once. */
const CHOICE={
 rhr:{n:'HSBC Red Hot Rewards',q:'HSBC Red Hot Rewards: where your extra 5X goes',help:'One choice covers all your HSBC cards. If you split the 5X, each category earns less than shown.',none:'Not registered',o:[['dine','Dining (賞滋味)'],['over','Overseas and Mainland (賞世界)'],['shop','Shopping (賞購物)'],['home','Home (賞家居)'],['fun','Lifestyle (賞享受)']],s:'hsbc_ryc'},
 wewa:{n:'WeWa',q:'fun category',per:'card',def:'mobile',o:[['mobile','Phone payments'],['travel','Travel'],['over','Overseas'],['ent','Online entertainment']],s:'wewa_o'}
};
const CARDS=[
 {id:'hsbc_red',b:'hsbc',n:'Red',base:{r:0.4,m:25},e:[{c:'online',r:4,m:2.5,cap:10000,per:'month',note:'Not e-wallet payments.',s:'hsbc_red'}]},
 {id:'hsbc_vs',b:'hsbc',n:'Visa Signature',base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:3.6,m:2.78,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味) plus this card’s extra 1.2%: Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_vs9'},
   {c:'over',r:3.6,m:2.78,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界) plus this card’s extra 1.2%: any spending abroad, in the Mainland or in Macau.',s:'hsbc_vs9'},
   {c:'shop',r:3.6,m:2.78,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物) plus this card’s extra 1.2%: designated department stores, fashion, beauty and bookshops.',s:'hsbc_vs9'},
   {c:'shop',r:3.6,m:2.78,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居) plus this card’s extra 1.2%: designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_vs9'},
   {c:'fun',r:3.6,m:2.78,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受) plus this card’s extra 1.2%: designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_vs9'},
   {c:'dine',r:1.6,m:6.25,pool:'rhr',cap:100000,per:'year',pkn:'dine',note:'This card’s extra 1.2% is automatic in every Red Hot Rewards category. 3.6% if you choose dining (賞滋味).',s:'hsbc_vs9'},
   {c:'over',r:1.6,m:6.25,pool:'rhr',cap:100000,per:'year',pkn:'over',note:'This card’s extra 1.2% is automatic in every Red Hot Rewards category. 3.6% if you choose overseas (賞世界).',s:'hsbc_vs9'},
   {c:'shop',r:1.6,m:6.25,pool:'rhr',cap:100000,per:'year',pkn:['shop','home'],note:'At designated shops, supermarkets and electronics stores. This card’s extra 1.2% is automatic in every Red Hot Rewards category; 3.6% if you choose shopping (賞購物) or home (賞家居).',s:'hsbc_vs9'},
   {c:'fun',r:1.6,m:6.25,pool:'rhr',cap:100000,per:'year',pkn:'fun',note:'At designated cinemas, gyms and entertainment. This card’s extra 1.2% is automatic in every Red Hot Rewards category; 3.6% if you choose lifestyle (賞享受).',s:'hsbc_vs9'}]},
 {id:'hsbc_em',b:'hsbc',n:'EveryMile',base:{r:1,m:5},e:[],note:'HK$2 a mile at designated everyday and travel merchants.'},
 {id:'hsbc_prem',b:'hsbc',n:'Premier Mastercard',base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味): Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_ryc'},
   {c:'over',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界): any spending abroad, in the Mainland or in Macau.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物): designated department stores, fashion, beauty and bookshops.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居): designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_ryc'},
   {c:'fun',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受): designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_ryc'}]},
 {id:'hsbc_pulse',b:'hsbc',n:'Pulse UnionPay Dual Currency Diamond',fx:1,base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味): Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_ryc'},
   {c:'over',r:4.4,m:2.27,capu:1,cc:['CN','MO'],fx:0,reg:1,pk:'over',note:'QR code or phone payments in the Mainland or Macau, with Red Hot Rewards on overseas (賞世界). No fee in RMB or MOP.',s:'hsbc_pulse'},
   {c:'over',r:2.4,m:4.17,capu:1,cc:['CN','MO'],fx:0,pkn:'over',note:'QR code or phone payments in the Mainland or Macau. 4.4% if your Red Hot Rewards are on overseas (賞世界). No fee in RMB or MOP.',s:'hsbc_pulse'},
   {c:'over',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界): any spending abroad, in the Mainland or in Macau.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物): designated department stores, fashion, beauty and bookshops.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居): designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_ryc'},
   {c:'fun',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受): designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_ryc'}]},
 {id:'hsbc_easy',b:'hsbc',n:'easy Credit Card',base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味): Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_ryc'},
   {c:'over',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界): any spending abroad, in the Mainland or in Macau.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物): designated department stores, fashion, beauty and bookshops.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居): designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_ryc'},
   {c:'fun',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受): designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_ryc'}]},
 {id:'hsbc_gold',b:'hsbc',n:'Visa Gold',base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味): Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_ryc'},
   {c:'over',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界): any spending abroad, in the Mainland or in Macau.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物): designated department stores, fashion, beauty and bookshops.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居): designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_ryc'},
   {c:'fun',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受): designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_ryc'}]},
 {id:'hsbc_cup',b:'hsbc',n:'UnionPay Dual Currency',base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味): Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_ryc'},
   {c:'over',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界): any spending abroad, in the Mainland or in Macau.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物): designated department stores, fashion, beauty and bookshops.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居): designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_ryc'},
   {c:'fun',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受): designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_ryc'}]},
 {id:'hsbc_gold_s',b:'hsbc',n:'Visa Gold for Students',k:'student',base:{r:0.4,m:25},ch:'rhr',e:[
   {c:'dine',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'dine',pool:'rhr',note:'Red Hot Rewards on dining (賞滋味): Hong Kong restaurants, not hotel dining or banquets.',s:'hsbc_ryc'},
   {c:'over',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'over',pool:'rhr',note:'Red Hot Rewards on overseas (賞世界): any spending abroad, in the Mainland or in Macau.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'shop',pool:'rhr',note:'Red Hot Rewards on shopping (賞購物): designated department stores, fashion, beauty and bookshops.',s:'hsbc_ryc'},
   {c:'shop',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'home',pool:'rhr',note:'Red Hot Rewards on home (賞家居): designated supermarkets, furniture, electronics and phone companies.',s:'hsbc_ryc'},
   {c:'fun',r:2.4,m:4.17,cap:100000,per:'year',reg:1,pk:'fun',pool:'rhr',note:'Red Hot Rewards on lifestyle (賞享受): designated cinemas, gyms, entertainment, travel agents and transport such as the MTR.',s:'hsbc_ryc'}],note:'2.4% on tuition fees.'},
 {id:'hsbc_debit',b:'hsbc',n:'Mastercard Debit',k:'debit',fx:0,base:{r:0.4},e:[],note:'Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'hsbc_debit_pe',b:'hsbc',n:'Premier Elite Mastercard Debit',k:'debit',fx:0,base:{r:0.5},e:[],note:'Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'hs_mmp',b:'hs',n:'MMPOWER World Mastercard',base:{r:0.4},e:[
   {c:'online',promo:1,r:5,cap:10870,per:'month',min:3000,reg:1,end:'2026-12-31',share:'mmp',note:'Up to 8% at designated merchants such as Amazon, Taobao and Uniqlo. Full-time students don’t need the HK$3,000 a month.',s:'hs_mmp'},
   {c:'over',promo:1,r:4,cap:13889,per:'month',min:3000,reg:1,end:'2026-12-31',share:'mmp',note:'At shops outside Hong Kong. Full-time students don’t need the HK$3,000 a month.',s:'hs_mmp'}]},
 {id:'hs_tp',b:'hs',n:'Travel+ Visa Signature',base:{r:0.4},e:[
   {c:'over',promo:1,r:7,cap:7576,per:'month',min:6000,reg:1,end:'2026-12-31',cc:['JP','KR','TH','CN','TW','MO'],share:'tp',s:'hs_tp'},
   {c:'over',promo:1,r:5,cap:10870,per:'month',min:6000,reg:1,end:'2026-12-31',not:['JP','KR','TH','CN','TW','MO'],share:'tp',s:'hs_tp'},
   {c:'dine',promo:1,r:5,cap:10870,per:'month',min:6000,reg:1,end:'2026-12-31',share:'tp',s:'hs_tp'}]},
 {id:'hs_enjoy',b:'hs',n:'enJoy Visa Platinum',base:{r:0.5},e:[{c:'dine',r:2,note:'At enJoy restaurants (4X yuu points).',s:'p_hs'},{c:'shop',r:1.5,note:'At supermarkets and daily-goods shops in yuu (3X points).',s:'p_hs'}],note:'Earns yuu points.'},
 {id:'hs_muji',b:'hs',n:'MUJI Card',base:{r:0.4},e:[],note:'5% back in MUJI Dollars at MUJI.'},
 {id:'hs_plat',b:'hs',n:'Platinum Card',base:{r:0.4},e:[]},
 {id:'hs_cup',b:'hs',n:'Platinum UnionPay',fx:1.2,base:{r:0.4},e:[]},
 {id:'hs_cuhk_v',b:'hs',n:'CUHK Visa Platinum',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_cuhk_m',b:'hs',n:'CUHK World Mastercard',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_cityu_v',b:'hs',n:'CityU Visa Platinum',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_cityu_m',b:'hs',n:'CityU World Mastercard',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_hkbu_v',b:'hs',n:'HKBU Visa Platinum',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_hkbu_m',b:'hs',n:'HKBU World Mastercard',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_cuscs_v',b:'hs',n:'CUSCS Visa Platinum',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_cuscs_m',b:'hs',n:'CUSCS World Mastercard',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_hsu_v',b:'hs',n:'HSUHK Visa Platinum',k:'uni',base:{r:0.4},e:[],note:'2.4% on tuition, exam fees and local bookshops after you register (up to HK$200 a term).'},
 {id:'hs_debit',b:'hs',n:'Preferred Multi-Currency Debit',k:'debit',fx:0,base:{r:0.4},e:[],note:'For Preferred Banking customers. Pays from your foreign currency balance with no fee, at the bank’s rate. Free cash withdrawals at HSBC group ATMs abroad.'},
 {id:'hs_debit_pr',b:'hs',n:'Prestige Multi-Currency Debit',k:'debit',fx:0,base:{r:0.5},e:[],note:'For Prestige Banking customers. Pays from your foreign currency balance with no fee, at the bank’s rate. Free cash withdrawals at overseas ATMs in and outside the HSBC network (the local bank may add its own charge).'},
 {id:'sc_cx',b:'sc',n:'Cathay Mastercard',base:{m:6},e:[{c:'dine',m:4,note:'Also hotels.',s:'sc_cx'},{c:'over',m:4,s:'sc_cx'}],note:'Cathay and HK Express purchases earn HK$2 a mile.'},
 {id:'sc_cxp',b:'sc',n:'Cathay Mastercard Priority Banking',base:{m:6},e:[{c:'dine',m:4,s:'sc_cx'},{c:'over',m:3,s:'sc_cx'}],note:'Cathay and HK Express purchases earn HK$2 a mile.'},
 {id:'sc_cxpp',b:'sc',n:'Cathay Mastercard Priority Private',base:{m:6},e:[{c:'dine',m:4,s:'sc_cx'},{c:'over',m:2,s:'sc_cx'}],note:'Cathay and HK Express purchases earn HK$2 a mile.'},
 {id:'sc_simply',b:'sc',n:'Simply Cash Visa',base:{r:1.5},e:[{c:'over',r:2,s:'sc_simply'}]},
 {id:'sc_smart',b:'sc',n:'Smart Card',fx:0,base:{r:0.56,min:4000},e:[{c:'shop',r:5,cap:5000,per:'month',min:4000,note:'At designated merchants only.',s:'sc_smart'}],note:'0.56% once you spend HK$4,000 a month, 1.2% from HK$15,000. No foreign currency fee.'},
 {id:'sc_apoint',b:'sc',n:'A. Point Card',base:{},e:[{c:'shop',r:2,s:'p_sc'},{c:'dine',r:2,s:'p_sc'},{c:'online',r:2,s:'p_sc'},{c:'fun',r:2,s:'p_sc'}]},
 {id:'sc_vi',b:'sc',n:'Visa Infinite',base:{m:12.5,s:'sc_vi'},e:[{c:'over',m:8.33,note:'Foreign currency spending abroad earns 3 points per HK$1.',s:'sc_vi'}],note:'2 points per HK$1 in Hong Kong, and points never expire. 25,000 points convert to 1,000 Asia Miles.'},
 {id:'sc_pb',b:'sc',n:'Priority Banking Visa Infinite',base:{m:12.5,s:'sc_pb'},e:[{c:'over',m:8.33,note:'Foreign currency spending abroad earns 3 points per HK$1.',s:'sc_pb'}],note:'For Priority Banking customers. 2 points per HK$1 in Hong Kong. 25,000 points convert to 1,000 Asia Miles.'},
 {id:'sc_debit',b:'sc',n:'Multi-Currency Debit (Easy Banking)',k:'debit',fx:0,base:{r:0.5},e:[],note:'Up to 1% depending on your deposits. Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'sc_debit_pm',b:'sc',n:'Multi-Currency Debit (Premium Banking)',k:'debit',fx:0,base:{r:0.5},e:[],note:'Up to 1% depending on your deposits. Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'sc_debit_p',b:'sc',n:'Multi-Currency Debit (Priority Banking)',k:'debit',fx:0,base:{r:0.5},e:[],note:'Up to 1% depending on your deposits. Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'sc_debit_pp',b:'sc',n:'Multi-Currency Debit (Priority Private)',k:'debit',fx:0,base:{r:0.5},e:[],note:'Up to 1% depending on your deposits. Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'citi_cb',b:'citi',n:'Cash Back',base:{r:1},e:[{c:'dine',r:2,note:'Also hotels in Hong Kong.',s:'citi_cb'},{c:'over',r:2,note:'Foreign currency spending.',s:'citi_cb'}]},
 {id:'citi_rw',b:'citi',n:'Rewards',base:{r:0.4,m:15},e:[
   {c:'shop',r:3,m:1.85,note:'Shopping such as clothing and department stores.',s:'citi_rw'},{c:'fun',r:3,m:1.85,s:'citi_rw'}]},
 {id:'citi_rwu',b:'citi',n:'Rewards UnionPay',base:{r:0.4,m:15},e:[
   {c:'shop',r:3,m:1.85,note:'Shopping such as clothing and department stores.',s:'citi_rwu'},{c:'fun',r:3,m:1.85,s:'citi_rwu'}]},
 {id:'citi_pm',b:'citi',n:'PremierMiles',base:{m:8},e:[{c:'over',m:4,note:'HK$3 a mile in months you spend HK$20,000 or more.',s:'citi_pm'}]},
 {id:'citi_pr',b:'citi',n:'Prestige',base:{m:6},e:[{c:'over',m:4,s:'citi_pr'}]},
 {id:'citi_oct',b:'citi',n:'Octopus Platinum',base:{r:0.5},e:[],note:'Up to 15% back on public transport fares when you spend HK$4,000 a month.'},
 {id:'citi_hktv',b:'citi',n:'HKTVmall Card',base:{m:15},e:[],note:'5% off at HKTVmall on Thursdays.'},
 {id:'citi_plus',b:'citi',n:'Plus Credit Card',base:{r:0.4,m:15,s:'citi_plus'},e:[{c:'online',r:1.2,m:5,note:'Not PayAll. Fitness memberships earn the same.',s:'citi_plus'}],note:'No annual fee.'},
 {id:'citi_club',b:'citi',n:'The Club',base:{r:1},e:[],note:'4% at HKT and The Club partner merchants.'},
 {id:'citi_cb_s',b:'citi',n:'Cash Back (students)',k:'student',base:{r:1},e:[{c:'dine',r:2,s:'stu_ms'},{c:'over',r:2,s:'stu_ms'}]},
 {id:'citi_rw_s',b:'citi',n:'Rewards (students)',k:'student',base:{r:0.4,m:15},e:[{c:'shop',r:2,note:'5X points on phone payments.',s:'p_citi2'}]},
 {id:'citi_oct_s',b:'citi',n:'Octopus (students)',k:'student',base:{r:0.5},e:[],note:'Up to 15% back on public transport fares during promotions.'},
 {id:'citi_debit',b:'citi',n:'Citi Plus Mastercard Debit',k:'debit',fx:0,base:{r:0.5},e:[],note:'1% for the first 6 months after you open Citi Plus. Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'citi_gw',b:'citi',n:'Global Wallet Mastercard Debit',k:'debit',fx:0,base:{},e:[],nr:'it has no cash back or miles offer running'},
 {id:'citi_gw_cp',b:'citi',n:'Citi Priority Global Wallet Debit',k:'debit',fx:0,base:{},e:[],nr:'it has no cash back or miles offer running'},
 {id:'citi_gw_cg',b:'citi',n:'Citigold Global Wallet Debit',k:'debit',fx:0,base:{},e:[],nr:'it has no cash back or miles offer running'},
 {id:'citi_gw_cpc',b:'citi',n:'Citigold Private Client Global Wallet Debit',k:'debit',fx:0,base:{},e:[],nr:'it has no cash back or miles offer running'},
 {id:'dbs_emvs',b:'dbs',n:'Eminent Visa Signature',base:{r:1},e:[{c:'dine',promo:1,r:5,cap:8000,per:'month',tx:300,reg:1,start:'2026-01-01',end:'2026-12-31',note:'Also fitness, sportswear and medical. Not hotel or department-store restaurants.',s:'dbs_em'}]},
 {id:'dbs_empl',b:'dbs',n:'Eminent Platinum',base:{r:1},e:[{c:'dine',promo:1,r:5,cap:4000,per:'month',tx:300,reg:1,start:'2026-01-01',end:'2026-12-31',note:'Also fitness, sportswear and medical. Not hotel or department-store restaurants.',s:'dbs_em'}]},
 {id:'dbs_bw',b:'dbs',n:'Black World Mastercard',base:{m:6},e:[{c:'over',m:4,s:'dbs_cvp'},{c:'over',m:2,promo:1,start:'2026-01-01',end:'2026-12-31',cap:20000,per:'month',min:20000,reg:1,note:'Register in the DBS Card+ app. The extra miles are capped at DBS$2,880 for the year.',s:'dbs_cvp'}]},
 {id:'dbs_bae',b:'dbs',n:'Black American Express Card',base:{m:6},e:[],note:'HK$6 a mile on local and overseas spending.'},
 {id:'dbs_vantage',b:'dbs',n:'Vantage Visa Infinite Privilege',base:{},e:[],nr:'its Hong Kong earn rates weren’t published when this list was made',note:'For DBS Treasures customers.'},
 {id:'dbs_live',b:'dbs',n:'Live Fresh',base:{r:0.4},e:[{c:'online',r:5.4,cap:4000,per:'month',tx:300,reg:1,note:'Online, in the one category you choose in the DBS Card+ app. DBS’s published terms ran to 30 June 2026, so check the app.',s:'dbs_lf'}]},
 {id:'dbs_compass',b:'dbs',n:'COMPASS VISA',base:{r:1},bo:{r:0.4},e:[{c:'shop',promo:1,r:8,cap:2000,per:'month',tx:300,start:'2026-06-03',end:'2026-12-30',note:'Hong Kong supermarkets on Wednesdays only, claimed with InstaRedeem in the DBS Card+ app. Not Alipay, WeChat Pay or PayMe.',s:'dbs_cv'}]},
 {id:'dbs_live_s',b:'dbs',n:'Live Fresh (students)',k:'student',base:{r:0.4},e:[{c:'online',r:5.4,cap:4000,per:'month',tx:300,reg:1,note:'Online, in the one category you choose in the DBS Card+ app. DBS’s published terms ran to 30 June 2026, so check the app.',s:'dbs_lf'}]},
 {id:'dbs_biz',b:'dbs',n:'Visa Business Card',k:'business',base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'boc_cvi',b:'boc',n:'Cheers Visa Infinite',base:{r:0.4},e:[
   {c:'dine',r:4,m:1.5,promo:1,start:'2026-07-01',end:'2026-12-31',cap:10000,per:'month',min:5000,note:'Dining and overseas together are capped at 300,000 points a month. Not via BoC Pay+, AlipayHK or WeChat Pay HK.',s:'boc_cheers'},{c:'over',r:4,m:1.5,promo:1,start:'2026-07-01',end:'2026-12-31',cap:25000,per:'month',min:5000,note:'Dining and overseas together are capped at 300,000 points a month. Not via BoC Pay+, AlipayHK or WeChat Pay HK.',s:'boc_cheers'}]},
 {id:'boc_cvs',b:'boc',n:'Cheers Visa Signature',base:{r:0.4},e:[
   {c:'dine',r:3.2,m:1.9,promo:1,start:'2026-07-01',end:'2026-12-31',cap:7500,per:'month',min:5000,note:'Dining and overseas together are capped at 180,000 points a month. Not via BoC Pay+, AlipayHK or WeChat Pay HK.',s:'boc_cheers'},{c:'over',r:3.2,m:1.9,promo:1,start:'2026-07-01',end:'2026-12-31',cap:18750,per:'month',min:5000,note:'Dining and overseas together are capped at 180,000 points a month. Not via BoC Pay+, AlipayHK or WeChat Pay HK.',s:'boc_cheers'}]},
 {id:'boc_chill',b:'boc',n:'Chill World Mastercard',base:{r:0.4},e:[
   {c:'online',r:5,cap:3260,per:'month',share:'chill',s:'boc_chillo'},{c:'over',r:5,cap:3260,per:'month',share:'chill',s:'boc_chillo'}],note:'Up to 10% at Chill merchants such as streaming services.'},
 {id:'boc_chillp',b:'boc',n:'Chill Platinum Mastercard',base:{r:0.4},e:[
   {c:'online',r:4,cap:4167,per:'month',share:'chillp',s:'boc_chillo'},{c:'over',r:4,cap:4167,per:'month',share:'chillp',s:'boc_chillo'}],note:'Up to 8% at Chill merchants.'},
 {id:'boc_bliss',b:'boc',n:'Bliss Card',fx:1,base:{r:0.4,m:15},e:[{c:'online',r:4,m:1.5,cap:10000,per:'month',note:'6% (HK$1 a mile) at designated online merchants.',s:'p_boc'}]},
 {id:'boc_go',b:'boc',n:'Go UnionPay Diamond',fx:1,base:{r:0.4},e:[{c:'shop',promo:1,r:4,cap:2500,per:'month',min:1500,share:'go',end:'2026-12-31',note:'Phone payments only (BoC Pay+, Apple Pay, Samsung Pay, Huawei Pay).',s:'boc_goo'},{c:'over',promo:1,r:8,cap:1250,per:'month',min:1500,cc:['CN'],fx:0,share:'go',end:'2026-12-31',note:'Phone payments in the Mainland, with no fee.',s:'boc_goo'}]},
 {id:'boc_gop',b:'boc',n:'Go UnionPay Platinum',fx:1,base:{r:0.4},e:[{c:'shop',promo:1,r:2,capu:1,end:'2026-12-31',note:'Phone payments only.',s:'boc_goo'},{c:'over',promo:1,r:4,capu:1,cc:['CN'],fx:0,end:'2026-12-31',note:'Phone payments in the Mainland, with no fee.',s:'boc_goo'}]},
 {id:'boc_sogo',b:'boc',n:'SOGO Visa Signature',base:{r:0.4},e:[{c:'shop',r:5.4,cap:2000,per:'month',note:'Apple Pay, Google Pay or Samsung Pay only.',s:'combo'}]},
 {id:'boc_sogo_p',b:'boc',n:'SOGO Visa Platinum',k:'cobrand',base:{r:0.4},e:[],note:'Offers at SOGO.'},
 {id:'boc_taobao',b:'boc',n:'Taobao World Mastercard',base:{r:0.4},e:[],note:'No handling fee on Taobao.'},
 {id:'boc_icard',b:'boc',n:'i-card',base:{r:0.4},e:[],note:'Extra points online and on tap payments during promotions.'},
 {id:'boc_cup',b:'boc',n:'UnionPay Dual Currency Platinum',fx:0,base:{r:0.4},e:[],note:'No foreign currency fee.'},
 {id:'boc_cupd',b:'boc',n:'UnionPay Dual Currency Diamond',fx:0,base:{r:0.4},e:[],note:'No foreign currency fee.'},
 {id:'boc_hkust',b:'boc',n:'HKUST Visa Platinum',k:'uni',base:{r:0.4},e:[{c:'online',r:2,capu:1,s:'stu_ms'},{c:'shop',r:2,capu:1,note:'Phone payments.',s:'stu_ms'}]},
 {id:'boc_hkust_cup',b:'boc',n:'HKUST UnionPay Platinum',k:'uni',base:{r:0.4},e:[{c:'online',r:2,capu:1,s:'stu_ms'},{c:'shop',r:2,capu:1,note:'Phone payments.',s:'stu_ms'}]},
 {id:'boc_hkmu',b:'boc',n:'HKMU UnionPay Platinum',k:'uni',base:{r:0.4},e:[{c:'online',r:2,capu:1,s:'stu_ms'},{c:'shop',r:2,capu:1,note:'Phone payments.',s:'stu_ms'}]},
 {id:'boc_syu',b:'boc',n:'Shue Yan University Visa Platinum',k:'uni',base:{r:0.4},e:[{c:'online',r:2,capu:1,s:'stu_ms'},{c:'shop',r:2,capu:1,note:'Phone payments.',s:'stu_ms'}]},
 {id:'boc_hc_s',b:'boc',n:'Henderson Club Visa Signature',k:'cobrand',base:{r:0.4},e:[],note:'Henderson Club offers at Henderson Land malls.'},
 {id:'boc_hc_p',b:'boc',n:'Henderson Club Visa Platinum',k:'cobrand',base:{r:0.4},e:[],note:'Henderson Club offers at Henderson Land malls.'},
 {id:'boc_gd_v',b:'boc',n:'GOOD DAY Visa Platinum',k:'cobrand',base:{r:0.4},e:[]},
 {id:'boc_gd_cup',b:'boc',n:'GOOD DAY UnionPay Platinum',k:'cobrand',base:{r:0.4},e:[]},
 {id:'boc_esso',b:'boc',n:'Esso World Mastercard',k:'cobrand',base:{r:0.4},e:[],note:'Fuel offers at Esso.'},
 {id:'boc_sasa',b:'boc',n:'Sasa UnionPay Platinum',k:'cobrand',base:{r:0.4},e:[],note:'Offers at Sasa.'},
 {id:'boc_cmhk',b:'boc',n:'China Mobile UnionPay Diamond',k:'cobrand',base:{r:0.4},e:[],note:'Offers on China Mobile Hong Kong services.'},
 {id:'boc_gby',b:'boc',n:'GBA Youth Card',k:'cobrand',base:{r:0.4},e:[],note:'Up to 10% back on cross-boundary High Speed Rail tickets bought at designated channels.'},
 {id:'boc_hka_s',b:'boc',n:'Hong Kong Airlines Visa Signature',k:'cobrand',pg:'hka',base:{m:5,s:'boc_hka'},e:[{c:'over',m:3,s:'boc_hka'},{c:'online',m:3,s:'boc_hka'}],note:'Hong Kong Airlines tickets bought on its website or app of HK$3,000 or more also earn bonus points until 31 Dec 2026.'},
 {id:'boc_hka_p',b:'boc',n:'Hong Kong Airlines Visa Platinum',k:'cobrand',pg:'hka',base:{m:6,s:'boc_hka'},e:[{c:'over',m:4,s:'boc_hka'},{c:'online',m:4,s:'boc_hka'}],note:'A Hong Kong Airlines ticket of HK$1,000 or more bought on its website or app also earns 1,500 bonus points, once a month, until 31 Dec 2026.'},
 {id:'boc_ha_w',b:'boc',n:'Hospital Authority World Mastercard',k:'cobrand',base:{r:0.4},e:[],note:'For Hospital Authority staff.'},
 {id:'boc_ha_cup',b:'boc',n:'Hospital Authority UnionPay Platinum',k:'cobrand',base:{r:0.4},e:[],note:'For Hospital Authority staff.'},
 {id:'boc_cpa_v',b:'boc',n:'HKICPA Visa Platinum',k:'cobrand',base:{r:0.4},e:[],note:'For Hong Kong Institute of CPAs members.'},
 {id:'boc_cpa_cup',b:'boc',n:'HKICPA UnionPay Platinum',k:'cobrand',base:{r:0.4},e:[],note:'For Hong Kong Institute of CPAs members.'},
 {id:'boc_hkcea',b:'boc',n:'HK Chinese Enterprises Association UnionPay Platinum',k:'cobrand',base:{r:0.4},e:[],note:'For Hong Kong Chinese Enterprises Association members.'},
 {id:'boc_hkgo',b:'boc',n:'Hong Kong Go Visa Platinum',k:'cobrand',base:{r:0.4},e:[],note:'For Hong Kong Federation of Education Workers (HKFEW) members.'},
 {id:'boc_biz_vi',b:'boc',n:'Visa Infinite Business',k:'business',base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'boc_biz_vp',b:'boc',n:'Visa Platinum Business',k:'business',base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'boc_biz_cup',b:'boc',n:'UnionPay Dual Currency Commercial Card',k:'business',base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'boc_debit',b:'boc',n:'Mastercard Debit',k:'debit',fx:0,base:{r:0.5},e:[],note:'Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'boc_debit_pw',b:'boc',n:'Private Wealth Mastercard Debit',k:'debit',fx:0,base:{r:0.5},e:[],note:'For Private Wealth customers. Pays from your foreign currency balance with no fee, at the bank’s rate.'},
 {id:'ae_exp',b:'amex',n:'Explorer',fx:2,base:{},e:[{c:'over',promo:1,m:1.68,cap:10000,per:'quarter',reg:1,start:'2026-07-02',end:'2026-12-31',s:'ae_fx'},{c:'dine',promo:1,m:3,cap:15000,per:'quarter',reg:1,start:'2026-07-02',end:'2026-12-31',share:'aelocal',note:'Hong Kong dollar spending, with the Local Spend Bonus Program.',s:'ae_fx'},{c:'shop',promo:1,m:3,cap:15000,per:'quarter',reg:1,start:'2026-07-02',end:'2026-12-31',share:'aelocal',note:'Hong Kong dollar spending, with the Local Spend Bonus Program.',s:'ae_fx'},{c:'online',promo:1,m:3,cap:15000,per:'quarter',reg:1,start:'2026-07-02',end:'2026-12-31',share:'aelocal',note:'Hong Kong dollar spending, with the Local Spend Bonus Program.',s:'ae_fx'},{c:'fun',promo:1,m:3,cap:15000,per:'quarter',reg:1,start:'2026-07-02',end:'2026-12-31',share:'aelocal',note:'Hong Kong dollar spending, with the Local Spend Bonus Program.',s:'ae_fx'}]},
 {id:'ae_plc',b:'amex',n:'Platinum Credit',fx:2,base:{},e:[{c:'over',m:2,cap:15000,per:'quarter',reg:1,s:'mrm'}]},
 {id:'ae_platc',b:'amex',n:'The Platinum Card (charge)',fx:2,base:{m:7.5},e:[{c:'over',promo:1,m:2,cap:15000,per:'quarter',reg:1,start:'2026-07-01',end:'2027-12-31',note:'Also designated travel and everyday merchants, within the same HK$15,000 a quarter. Anyone who registered before July 2026 has to register again.',s:'ae_acc'}]},
 {id:'ae_blue',b:'amex',n:'Blue Cash',fx:2,base:{r:1.2},e:[]},
 {id:'ae_ess',b:'amex',n:'Essential',fx:2,base:{},e:[],nr:'rates aren’t published by the comparison sites'},
 {id:'ae_gcc',b:'amex',n:'Gold Credit Card',fx:2,base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ae_cc',b:'amex',n:'American Express Credit Card',fx:2,base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ae_gold',b:'amex',n:'Gold Card (charge)',fx:2,base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ae_green',b:'amex',n:'American Express Card (charge)',fx:2,base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ae_penp',b:'amex',n:'Peninsula Platinum Card',k:'cobrand',fx:2,base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ae_peng',b:'amex',n:'Peninsula Gold Card',k:'cobrand',fx:2,base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ae_corp',b:'amex',n:'Corporate Card',k:'business',fx:2,base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'ae_corpg',b:'amex',n:'Gold Corporate Card',k:'business',fx:2,base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'ae_bizg',b:'amex',n:'Gold Business Card',k:'business',fx:2,base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'ae_biz',b:'amex',n:'Business Card',k:'business',fx:2,base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'bea_goal',b:'bea',n:'GOAL',base:{r:0.4},e:[
   {c:'online',r:4.4,cap:5000,per:'month',min:2000,share:'goal',s:'online'},{c:'shop',r:4.4,cap:5000,per:'month',min:2000,share:'goal',note:'Apple Pay and Google Pay. Not supermarkets.',s:'combo'},{c:'fun',r:5.4,cap:4000,per:'month',min:2000,share:'goal',note:'Local theme parks, karaoke, cinemas and ticketing sites.',s:'bea_goal_ms'}]},
 {id:'bea_iti',b:'bea',n:'i-Titanium',base:{r:0.4},e:[
   {c:'online',r:4,cap:8333,per:'month',min:2000,share:'iti',s:'online'},{c:'shop',r:4,cap:8333,per:'month',min:2000,share:'iti',note:'Apple Pay and Google Pay. Not supermarkets.',s:'online'}]},
 {id:'bea_wmc',b:'bea',n:'World Mastercard',base:{r:0.4},e:[
   {c:'dine',promo:1,r:5,cap:10000,per:'month',min:4000,reg:1,start:'2025-04-01',end:'2026-12-31',share:'beaw',note:'Register in BEA Mall.',s:'bea_w'},{c:'over',promo:1,r:5,cap:10000,per:'month',min:4000,reg:1,start:'2025-04-01',end:'2026-12-31',not:EEA,share:'beaw',note:'Nothing in Europe’s EEA countries.',s:'bea_w'}]},
 {id:'bea_cupd',b:'bea',n:'UnionPay Dual Currency Diamond',base:{r:0.4},e:[{c:'over',r:4,capu:1,note:'Foreign currency spending; 4.8% in RMB.',s:'p_bea'},{c:'online',r:4,capu:1,note:'Online in a foreign currency.',s:'p_bea'}]},
 {id:'bea_jcb',b:'bea',n:'JCB Platinum',base:{r:0.4},e:[]},
 {id:'bea_platm',b:'bea',n:'PLATINUM Mastercard',base:{r:0.4},e:[],note:'1 point per HK$1. Also issued as a Visa.'},
 {id:'bea_platv',b:'bea',n:'Visa PLATINUM',base:{r:0.4},e:[],note:'1 point per HK$1. Also issued as a Mastercard.'},
 {id:'bea_sgw',b:'bea',n:'SupremeGold World Mastercard',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'For BEA SupremeGold banking customers.'},
 {id:'bea_aia',b:'bea',n:'AIA Credit Card',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Co-branded with AIA.'},
 {id:'bea_vs',b:'bea',n:'Visa Signature',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'bea_cupp',b:'bea',n:'UnionPay Dual Currency Platinum',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'bea_hku',b:'bea',n:'HKU Card',k:'uni',base:{r:0.4},e:[],note:'Campus and merchant offers.'},
 {id:'bea_polyu',b:'bea',n:'PolyU Card',k:'uni',base:{r:0.4},e:[],note:'Campus and merchant offers.'},
 {id:'bea_lu',b:'bea',n:'Lingnan University Card',k:'uni',base:{r:0.4},e:[],note:'Campus and merchant offers.'},
 {id:'bea_eduhk',b:'bea',n:'EdUHK Card',k:'uni',base:{r:0.4},e:[],note:'Campus and merchant offers.'},
 {id:'bea_space',b:'bea',n:'HKU SPACE Card',k:'uni',base:{r:0.4},e:[],note:'Campus and merchant offers.'},
 {id:'bea_vtc',b:'bea',n:'VTC Card',k:'uni',base:{r:0.4},e:[],note:'Campus and merchant offers.'},
 {id:'ccb_travo',b:'ccb',n:'TRAVO World Mastercard',base:{r:0.4},e:[{c:'over',promo:1,r:4,m:1.5,cap:25000,per:'half',reg:1,start:'2026-07-01',end:'2026-12-31',note:'Foreign currency spending.',s:'ccb_t'},{c:'dine',promo:1,r:2,m:3,cap:12500,per:'half',reg:1,start:'2026-07-01',end:'2026-12-31',s:'ccb_t'}]},
 {id:'ccb_travop',b:'ccb',n:'TRAVO Mastercard',base:{r:0.4},e:[{c:'over',promo:1,r:4,m:1.5,cap:25000,per:'half',reg:1,start:'2026-07-01',end:'2026-12-31',note:'Foreign currency spending.',s:'ccb_t'},{c:'dine',promo:1,r:2,m:3,cap:12500,per:'half',reg:1,start:'2026-07-01',end:'2026-12-31',s:'ccb_t'}]},
 {id:'ccb_eye',b:'ccb',n:'eye+ Visa Signature',base:{r:0.4},e:[{c:'online',r:5,promo:1,cap:8000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eye',note:'7.5X points plus 2% cash back. Not e-wallets.',s:'ccb_eye'},{c:'shop',r:3,promo:1,cap:8000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eye',note:'7.5X points when you tap a Visa card, Apple Pay or Google Pay. Not AlipayHK, PayMe or WeChat Pay.',s:'ccb_eye'},{c:'dine',r:3,promo:1,cap:8000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eye',note:'7.5X points when you tap a Visa card, Apple Pay or Google Pay. Not AlipayHK, PayMe or WeChat Pay.',s:'ccb_eye'},{c:'fun',r:3,promo:1,cap:8000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eye',note:'7.5X points when you tap a Visa card, Apple Pay or Google Pay. Not AlipayHK, PayMe or WeChat Pay.',s:'ccb_eye'}],note:'You earn 1 point per HK$1 and 25,000 points are worth HK$100, so 0.4%. The points can’t be turned into Asia Miles. Spend HK$60,000 in a quarter and register for HK$800 in a foreign currency, for the first 4,000 who register.'},
 {id:'ccb_cup',b:'ccb',n:'UnionPay Dual Currency Platinum',fx:0,base:{r:0.4,m:15},e:[]},
 {id:'ccb_oct',b:'ccb',n:'Octopus Auto Living UnionPay Diamond',base:{r:0.4},e:[],note:'Extra points when you repay a CCB (Asia) car loan with it.'},
 {id:'ccb_eyei',b:'ccb',n:'eye+ Visa Infinite',base:{r:0.4},e:[{c:'online',r:5,promo:1,cap:10000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eyei',note:'7.5X points plus 2% cash back. Not e-wallets.',s:'ccb_eye'},{c:'shop',r:3,promo:1,cap:10000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eyei',note:'7.5X points when you tap a Visa card, Apple Pay or Google Pay. Not AlipayHK, PayMe or WeChat Pay.',s:'ccb_eye'},{c:'dine',r:3,promo:1,cap:10000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eyei',note:'7.5X points when you tap a Visa card, Apple Pay or Google Pay. Not AlipayHK, PayMe or WeChat Pay.',s:'ccb_eye'},{c:'fun',r:3,promo:1,cap:10000,per:'month',min:3000,start:'2026-10-01',end:'2027-03-31',share:'eyei',note:'7.5X points when you tap a Visa card, Apple Pay or Google Pay. Not AlipayHK, PayMe or WeChat Pay.',s:'ccb_eye'}],note:'For Premier Banking and private banking customers. You earn 1 point per HK$1 and 25,000 points are worth HK$100, so 0.4%. The points can’t be turned into Asia Miles. Spend HK$60,000 in a quarter and register for HK$800 in a foreign currency, for the first 4,000 who register.'},
 {id:'ccb_vi',b:'ccb',n:'Visa Infinite',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Airport car transfers and Priority Pass lounges.'},
 {id:'ccb_dp',b:'ccb',n:'UnionPay Diamond Prestige',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Airport lounge access.'},
 {id:'ccb_vp',b:'ccb',n:'Visa Platinum',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ccb_gba',b:'ccb',n:'GBA Virtual UnionPay',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'A virtual card approved in the mobile banking app.'},
 {id:'ccb_octd',b:'ccb',n:'Octopus UnionPay Dual Currency',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'An Octopus card and credit card in one.'},
 {id:'ccb_aiav',b:'ccb',n:'AIA Visa',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ccb_aiam',b:'ccb',n:'AIA Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'ccb_aiad',b:'ccb',n:'AIA UnionPay Diamond',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Pay AIA premiums in 6 to 18 monthly instalments.'},
 {id:'ccb_ci',b:'ccb',n:'Construction Industry UnionPay Dual Currency',k:'cobrand',base:{},e:[],nr:'its 5% rebate is only for registered construction workers'},
 {id:'ccb_pc',b:'ccb',n:'Pui Ching UnionPay Dual Currency',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'mox',b:'mox',n:'Credit (CashBack)',base:{r:1},e:[{c:'shop',r:3,note:'Major supermarkets.',s:'mox_o'}],note:'2% on everything with Mox+.'},
 {id:'mox_am',b:'mox',n:'Credit (Asia Miles)',fx:0,base:{m:8},e:[],note:'HK$5 a mile with Mox+. No foreign currency fee.'},
 {id:'motion',b:'cncbi',n:'Motion',base:{r:0.5},e:[
   {c:'online',r:6,cap:3571,per:'month',min:3800,share:'motion',note:'Not online supermarkets or e-wallets. CNCBI’s published terms run to 30 June 2026, so check it is still on.',s:'cncbi_m'},{c:'dine',r:6,cap:3571,per:'month',min:3800,share:'motion',note:'Not hotel, food-court or bakery outlets, or e-wallets. CNCBI’s published terms run to 30 June 2026, so check it is still on.',s:'cncbi_m'}]},
 {id:'cncbi_gba',b:'cncbi',n:'Greater Bay Area Dual Currency',fx:0,base:{r:0.4},e:[{c:'over',promo:1,r:4,capu:1,cc:['CN'],end:'2026-06-30',note:'In RMB and with UnionPay QuickPass. 10% on single purchases of RMB4,000 or more.',s:'p_cncbi'},{c:'shop',r:4,capu:1,note:'E-wallet payments.',s:'p_cncbi'}]},
 {id:'cncbi_hka',b:'cncbi',n:'Hong Kong Airlines Mastercard',pg:'hka',base:{m:6,s:'cncbi_hka'},e:[{c:'over',m:4,s:'cncbi_hka'},{c:'online',m:4,note:'MoneyHero also lists HK$6 a point for overseas online shopping, so check with CNCBI.',s:'cncbi_hka'}],note:'Hong Kong Airlines purchases earn HK$2 a point.'},
 {id:'cncbi_dch',b:'cncbi',n:'DCH Living Mastercard',k:'cobrand',base:{r:0.4},e:[],note:'15X points at DCH group shops, worth up to 7.4% as DCH Living vouchers.'},
 {id:'cncbi_jd',b:'cncbi',n:'JD Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Co-branded with JD.com.'},
 {id:'cncbi_jewel',b:'cncbi',n:'Jewel World Mastercard',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'No annual fee.'},
 {id:'cncbi_jewele',b:'cncbi',n:'Jewel World Elite Mastercard',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'aeon_w',b:'aeon',n:'WAKUWAKU',base:{r:0.5},e:[
   {c:'online',r:6,cap:3571,per:'month',share:'waku',s:'aeon_wo'},{c:'over',r:6,cap:3571,per:'month',cc:['JP'],share:'waku',s:'aeon_wo'}]},
 {id:'aeon_p',b:'aeon',n:'AEON Mastercard',base:{r:0.4},e:[{c:'dine',r:2,capu:1,reg:1,note:'6% with phone payments; also local transport and AEON stores.',s:'p_aeon'}],note:'One of the AEON Card Purple cards.'},
 {id:'aeon_visa',b:'aeon',n:'AEON Visa',base:{r:0.4},e:[{c:'dine',r:2,capu:1,reg:1,note:'6% with phone payments; also local transport and AEON stores.',s:'p_aeon'}],note:'One of the AEON Card Purple cards.'},
 {id:'aeon_cup',b:'aeon',n:'AEON UnionPay',fx:1,base:{r:0.4},e:[{c:'dine',r:2,capu:1,reg:1,note:'6% with phone payments; also local transport and AEON stores.',s:'p_aeon'}],note:'One of the AEON Card Purple cards.'},
 {id:'aeon_jcb',b:'aeon',n:'AEON JCB',base:{r:0.4},e:[],note:'Up to 10% at AEON stores in Japan until 28 Feb 2027.'},
 {id:'aeon_jal',b:'aeon',n:'JAL Mastercard',pg:'jal',base:{m:8,s:'aeon_jal'},e:[{c:'dine',m:6,s:'aeon_jal'},{c:'over',m:6,cc:['JP'],note:'Spending in Japan.',s:'aeon_jal'}],note:'AEON stores earn HK$7 a mile.'},
 {id:'aeon_spca',b:'aeon',n:'SPCA Mastercard (puppy)',base:{r:0.4},e:[]},
 {id:'aeon_spcac',b:'aeon',n:'SPCA Mastercard (kitten)',base:{r:0.4},e:[]},
 {id:'aeon_drmax',b:'aeon',n:'DR MAX Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'aeon_watami',b:'aeon',n:'Watami Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Co-branded with Watami Japanese restaurants.'},
 {id:'fubon_in',b:'fubon',n:'iN ShopBack Visa Platinum',base:{r:0.4},e:[{c:'online',r:8,cap:3290,per:'month',min:1000,s:'combo'}]},
 {id:'fubon_in1',b:'fubon',n:'iN Visa Platinum (earlier design)',base:{r:0.4},e:[{c:'online',r:8,cap:3290,per:'month',min:1000,note:'Check in the Fubon app that your older iN card earns the same as the iN ShopBack card.',s:'combo'}]},
 {id:'fubon_plat',b:'fubon',n:'Visa Platinum',base:{},e:[],nr:'its rates depend on Fubon’s current overseas promotion'},
 {id:'fubon_vi',b:'fubon',n:'Visa Infinite',base:{},e:[],nr:'its rates depend on Fubon’s current overseas promotion'},
 {id:'fubon_yata',b:'fubon',n:'YATA Visa Platinum',base:{},e:[],nr:'it gives 5% off at YATA supermarkets on Mondays rather than a rebate'},
 {id:'earnmore',b:'prime',n:'EarnMORE UnionPay Diamond',base:{r:2},e:[]},
 {id:'wewa',b:'prime',n:'WeWa Visa Signature',base:{r:0.4},ch:'wewa',e:[
   {c:'shop',r:4,cap:5556,per:'month',min:1500,pk:'mobile',note:'Apple Pay on an iPhone (Visa cards can’t earn it with Android phones), if this card’s category is phone payments (what PrimeCredit gives you if you never choose). PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'over',r:4,cap:5556,per:'month',min:1500,pk:'over',note:'If this card’s category is overseas. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'online',r:4,cap:5556,per:'month',min:1500,pk:'ent',note:'Only streaming, gaming and app-store merchants such as Netflix, Spotify, Disney+, Steam, PlayStation and Apple’s App Store, if this card’s category is online entertainment. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'online',r:4,cap:5556,per:'month',min:1500,pk:'travel',note:'Only airlines, hotel rooms and travel agents, if this card’s category is travel. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'}]},
 {id:'wewa_cup',b:'prime',n:'WeWa UnionPay Diamond',base:{r:0.4},ch:'wewa',e:[
   {c:'shop',r:4,cap:5556,per:'month',min:1500,pk:'mobile',note:'Apple Pay, or UnionPay QuickPass and QR payments in the OmyCard app, if this card’s category is phone payments (what PrimeCredit gives you if you never choose). PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'over',r:4,cap:5556,per:'month',min:1500,pk:'over',note:'If this card’s category is overseas. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'online',r:4,cap:5556,per:'month',min:1500,pk:'ent',note:'Only streaming, gaming and app-store merchants such as Netflix, Spotify, Disney+, Steam, PlayStation and Apple’s App Store, if this card’s category is online entertainment. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'online',r:4,cap:5556,per:'month',min:1500,pk:'travel',note:'Only airlines, hotel rooms and travel agents, if this card’s category is travel. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'}]},
 {id:'earnmore_s',b:'prime',n:'EarnMORE UnionPay Diamond (students)',k:'student',base:{r:2},e:[],note:'Free for the first 5 years for full-time students.'},
 {id:'wewa_s',b:'prime',n:'WeWa Visa Platinum (students)',k:'student',base:{r:0.4},ch:'wewa',e:[
   {c:'shop',r:4,cap:5556,per:'month',min:1500,pk:'mobile',note:'Apple Pay on an iPhone (Visa cards can’t earn it with Android phones), if this card’s category is phone payments (what PrimeCredit gives you if you never choose). PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'over',r:4,cap:5556,per:'month',min:1500,pk:'over',note:'If this card’s category is overseas. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'online',r:4,cap:5556,per:'month',min:1500,pk:'ent',note:'Only streaming, gaming and app-store merchants such as Netflix, Spotify, Disney+, Steam, PlayStation and Apple’s App Store, if this card’s category is online entertainment. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'},
   {c:'online',r:4,cap:5556,per:'month',min:1500,pk:'travel',note:'Only airlines, hotel rooms and travel agents, if this card’s category is travel. PrimeCredit’s published terms ran to 30 September 2026, so check the OmyCard app for the current offer.',s:'wewa_o'}]},
 {id:'sim',b:'sim',n:'World Mastercard',base:{r:0.4},e:[
   {c:'online',r:8,promo:1,start:'2026-10-01',end:'2026-12-31',cap:2500,per:'month',min:1000,tx:500,share:'sim',note:'The HK$1,000 has to be in-store spending. Up to HK$200 back a month and HK$600 for the whole promotion.',s:'sim_w'},{c:'over',r:8,promo:1,start:'2026-10-01',end:'2026-12-31',cap:2500,per:'month',min:1000,share:'sim',note:'The HK$1,000 has to be in-store spending. Up to HK$200 back a month and HK$600 for the whole promotion.',s:'sim_w'}]},
 {id:'sim_c',b:'sim',n:'Credit Card (Platinum Mastercard)',base:{r:0.4},e:[
   {c:'online',r:8,promo:1,start:'2026-10-01',end:'2026-12-31',cap:2500,per:'month',min:1000,tx:500,share:'simc',note:'The HK$1,000 has to be in-store spending. Up to HK$200 back a month and HK$600 for the whole promotion.',s:'sim_c'}],note:'8% on local public transport too, within the same HK$200 a month.'},
 {id:'dsb_one',b:'dsb',n:'ONE+',base:{r:1},e:[]},
 {id:'dsb_myauto',b:'dsb',n:'MyAuto',base:{r:0.4},e:[],note:'Extra points on tunnel fees and car services.'},
 {id:'dsb_one_s',b:'dsb',n:'ONE+ Titanium (students)',k:'student',base:{r:1},e:[]},
 {id:'dsb_ua',b:'dsb',n:'United Airlines World Mastercard',pg:'ua',base:{m:8,s:'dsb_ua'},e:[{c:'over',m:5,s:'dsb_ua'}],note:'United purchases earn HK$5 a mile, and Dah Sing’s list of designated merchants HK$6 a mile.'},
 {id:'dsb_ana',b:'dsb',n:'ANA World Mastercard',pg:'ana',base:{m:8,s:'dsb_ana'},e:[]},
 {id:'dsb_ba',b:'dsb',n:'British Airways Platinum',pg:'avios',base:{m:6,s:'dsb_ba'},e:[{c:'over',m:4,s:'dsb_ba'}],note:'British Airways flights booked on ba.com or at its Hong Kong ticket office earn HK$3 an Avios.'},
 {id:'dsb_vip',b:'dsb',n:'VIP Banking Visa Infinite',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'For Dah Sing VIP Banking customers.'},
 {id:'dsb_cup',b:'dsb',n:'UnionPay Dual Currency Platinum',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_autotoll',b:'dsb',n:'Autotoll UnionPay Diamond',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites',note:'Co-branded with Autotoll.'},
 {id:'dsb_kitty',b:'dsb',n:'Hello Kitty Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_tabo',b:'dsb',n:'Minna no Tabo Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_lscoba',b:'dsb',n:'La Salle College Old Boys’ Association Visa Platinum',k:'cobrand',base:{r:0.4},bo:{r:0.8},e:[],note:'Cash back counts in HK$250 steps, so smaller purchases earn nothing. Double on your birthday.'},
 {id:'dsb_mcs',b:'dsb',n:'Maryknoll Convent School Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_dbs',b:'dsb',n:'出類拔萃 Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_dsoba',b:'dsb',n:'DSOBA Centennial World Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_moomin',b:'dsb',n:'Moomin Visa',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_batman',b:'dsb',n:'Batman Visa',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_astro',b:'dsb',n:'Astro Boy Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_gundam',b:'dsb',n:'Gundam Visa',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_apita',b:'dsb',n:'APITA UNY Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_okashi',b:'dsb',n:'Okashi Land Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_acca',b:'dsb',n:'ACCA Visa Platinum',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_altruist',b:'dsb',n:'Altruist Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_isic',b:'dsb',n:'ISIC Student Mastercard',k:'student',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_itic',b:'dsb',n:'ITIC Teacher Mastercard',k:'cobrand',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_ti',b:'dsb',n:'Titanium Mastercard',base:{},e:[],nr:'its points rate isn’t published by the comparison sites'},
 {id:'dsb_biz',b:'dsb',n:'Business Mastercard',k:'business',base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'dsb_autotoll_b',b:'dsb',n:'Autotoll UnionPay Diamond (company)',k:'business',base:{},e:[],nr:'it’s a business card for company spending'},
 {id:'bocom_gba',b:'bocom',n:'Greater Bay Area UnionPay Dual Currency Diamond',fx:0,base:{r:0.4,m:12,s:'bocom_gba'},e:[{c:'over',r:0.8,m:6,s:'bocom_gba'},{c:'over',r:5,capu:1,cc:['CN','MO','JP','KR','TH','TW'],note:'RMB and MOP spending, and foreign currency spending in Japan, Korea, Thailand and Taiwan. Cap not shown.',s:'bocom_gba'}],note:'No foreign currency fee in the Mainland or abroad. 12 points a mile.'},
 {id:'wlb_w',b:'wlb',n:'World Mastercard',fx:0,base:{m:12,s:'wlb_w'},e:[],note:'The bank says as low as HK$2.4 a mile but doesn’t say on what. No foreign currency fee on purchases abroad in foreign currency.'},
 {id:'wlb_plat',b:'wlb',n:'Platinum Card',base:{m:12,s:'wlb_am'},e:[],note:'Points convert at 12 a mile, in blocks of 1,000 miles.'},
 {id:'wlb_x',b:'wlb',n:'Xcite Visa Platinum',base:{m:12,s:'wlb_x'},e:[],note:'1 point per HK$1. Annual fee waived for 5 years.'},
 {id:'wlb_cup',b:'wlb',n:'UnionPay Dual Currency Platinum',base:{m:12,s:'wlb_am'},e:[],note:'Points convert at 12 a mile.'},
 {id:'icbc_ecw',b:'icbc',n:'Elite Club World Mastercard',fx:1.9,base:{r:1.5,s:'icbc_ec'},e:[],note:'By invitation. 1.8% once you spend HK$200,000 in a year.'},
 {id:'icbc_ecp',b:'icbc',n:'Elite Club Platinum Mastercard',fx:1.9,base:{r:1.5,s:'icbc_ec'},e:[]},
 {id:'icbc_gbad',b:'icbc',n:'Greater Bay Area UnionPay Dual Currency Diamond',fx:1.9,base:{r:1.5,s:'icbc_gba'},e:[],note:'No reward at supermarkets, petrol, transport or hospitals.'},
 {id:'icbc_gbaw',b:'icbc',n:'Greater Bay Area World Mastercard',fx:1.9,base:{r:0.5,s:'icbc_gba'},e:[]},
 {id:'icbc_vs',b:'icbc',n:'Visa Signature',fx:1.9,base:{r:0.5,s:'icbc_vs'},e:[]},
 {id:'icbc_vp',b:'icbc',n:'Visa Platinum',fx:1.9,base:{r:0.5,s:'icbc_vp'},e:[],note:'Replaced the Hong Kong Airlines Visa Platinum.'},
 {id:'icbc_cupd',b:'icbc',n:'UnionPay Dual Currency Diamond',fx:1.9,base:{r:0.5,s:'icbc_cupd'},e:[]},
 {id:'ocbc_cc',b:'ocbc',n:'Credit Card',base:{r:0.5,s:'ocbc_cc'},e:[{c:'dine',r:0.8,s:'ocbc_cc'},{c:'over',r:0.8,s:'ocbc_cc'}],note:'Mastercard, Visa or UnionPay. 5% extra at Amazon, Klook, KKday, Taobao and other named sites in months you spend HK$5,000.'},
 {id:'ocbc_pr',b:'ocbc',n:'Premier Credit Card',base:{r:0.5,s:'ocbc_pr'},e:[{c:'dine',r:0.8,s:'ocbc_pr'},{c:'over',r:0.8,s:'ocbc_pr'}],note:'For OCBC Premier customers. 5% extra at named online sites in months you spend HK$5,000 there.'},
];

/* Cash on top of the miles for a return trip starting in Hong Kong, HK$ per person.
   Departure tax: Civil Aviation Department (from 1 Oct 2025, age 12+). Security charge and airport construction fee: Airport Authority.
   Fuel surcharges per flight: Cathay (from 1 Aug 2026, unchanged on 30 Nov 2026) and HK Express (tickets from 1 Dec 2026). */
const HKFEE={apdt:200,psc:65,acf:{s:[90,160],l:[160,180]}};

const FEE_ASOF='Fuel surcharges checked on 4 Dec 2026; airlines change them every few weeks.';

/* Cathay fuel surcharge per flight for trips starting in Hong Kong: cn = Chinese Mainland; long = South West Pacific, North America, Europe, Middle East and Africa; sa = South Asian Sub-Continent and Kazakhstan; other = everything else */
const CXFUEL={cn:198,long:1362,sa:633,other:339};

/* HK Express fuel surcharge per flight from Hong Kong: by country, with airport exceptions */
const UOFUEL={CN:198,TW:149,PH:149,JP:318,KR:318,MY:318,VN:149,TH:232};

const UOFUEL_X={ISG:149,OKA:232,CJU:232,BKI:232,PQC:232,HKT:318};

const ALERT0={listed:'2026-12-04',checked:'2026-12-12',items:[
 {to:'LAX',s:'2026-11-26',e:'2026-12-29',m:27000,cur:1},
 {to:'KHH',s:'2026-12-05',e:'2027-01-31',m:7000,cur:1},
 {to:'WUH',s:'2026-12-05',e:'2027-01-31',m:7000,cur:1},
 {to:'KTM',s:'2026-12-08',e:'2027-01-31',m:13000,cur:1},
 {to:'MXP',s:'2026-12-26',e:'2027-01-29',m:27000,cur:1},
 {to:'MUC',s:'2026-11-23',e:'2027-01-30',m:27000,when:'late-November'},
 {to:'JFK',s:'2026-11-24',e:'2027-01-31',m:38000,when:'late-November'},
 {to:'SGN',s:'2026-11-25',e:'2027-01-29',m:9000,when:'late-November'},
 {to:'TAO',s:'2026-11-25',e:'2027-01-31',m:9000,when:'late-November'},
 {to:'NKG',s:'2026-11-26',e:'2027-01-31',m:7000,when:'late-November'},
 {to:'SFO',s:'2026-11-30',e:'2026-12-30',m:27000,when:'late-November'},
 {to:'ALA',s:'2027-01-19',e:'2027-03-30',m:13000,when:'late-November'},
 {to:'PEK',s:'2026-11-04',e:'2026-12-31',m:9000,when:'late-October'},
 {to:'TFU',s:'2026-11-09',e:'2026-12-21',m:9000,when:'late-October'},
 {to:'XIY',s:'2026-11-17',e:'2026-12-21',m:9000,when:'late-October'},
 {to:'KUL',s:'2026-11-17',e:'2026-12-23',m:9000,when:'late-October'},
 {to:'LAX',s:'2026-11-04',e:'2026-12-31',m:27000,when:'late-October'}]};

/* Airport lounges: which cards get you in, ranked by how many people you can bring free.
   g = most people you can bring free on one visit; sh = 1 when each guest uses up one of your own visits or passes;
   v = visits a year for sorting (999 = no yearly limit); end = last day the benefit runs, if it has one. */
const LOUNGE_ASOF='15 Dec 2026';
const LOUNGE=[
 {ids:['sc_cxpp'],g:9,sh:1,v:10,prog:'Cathay Pacific First and Business class lounges',visits:'2 First and 8 Business class passes a card year',cond:'Each person uses one pass, so you can bring up to 9 guests if you use all 10 passes together. For Priority Private customers.',src:[['https://pay.cathaypacific.com/en_HK/exclusive-offers/cathay-travel-privileges.html','Cathay'],['https://www.cathaypacific.com/cx/en_HK/faqs/standard-chartered-cathay-mastercard/do-i-need-one-lounge-pass-or-each-per-person.html','Cathay FAQ']]},
 {ids:['ccb_dp'],g:9,sh:1,v:10,end:'2026-12-31',prog:'UnionPay lounges (LoungeKey)',visits:'10 visits per card until 31 Dec 2026',cond:'Guests can come in with you, and extra visits cost US$35 a person, so each guest uses one of your 10.',src:[['https://premium.unionpayintl.com/hk/diamond/prestige/airport-lounge-access.html','UnionPay']]},
 {ids:['sc_cxp'],g:3,sh:1,v:4,prog:'Cathay Pacific Business class lounges',visits:'4 passes a card year',cond:'Each person uses one pass, so you can bring up to 3 guests if you use all 4 together. For Priority Banking customers.',src:[['https://pay.cathaypacific.com/en_HK/exclusive-offers/cathay-travel-privileges.html','Cathay'],['https://www.cathaypacific.com/cx/en_HK/faqs/standard-chartered-cathay-mastercard/do-i-need-one-lounge-pass-or-each-per-person.html','Cathay FAQ']]},
 {ids:['ae_platc'],g:1,v:999,prog:'Centurion, Plaza Premium and Priority Pass lounges',visits:'No yearly limit (Plaza Premium once a day)',cond:'1 guest free on top of your own visit. More guests: 30% off at Plaza Premium, Priority Pass rate elsewhere. Priority Pass needs enrolling first.',src:[['https://www.americanexpress.com/hk/en/plaza-network','Amex'],['https://www.americanexpress.com/hk/en/benefits/the-platinum-card/priority-pass.html','Amex Priority Pass']]},
 {ids:['boc_cvi','boc_cvs'],g:1,sh:1,v:8,prog:'BOC’s chosen airport lounges (not Plaza Premium)',visits:'2 visits a quarter after HK$15,000 spending in it',cond:'Visits can be shared with friends and family, one visit per person, children included. HK$250 a person after that. Visits from Jul to Dec 2026 last until 30 Jun 2027.',src:[['https://www.moneyhero.com.hk/zh/credit-card/blog/帶親友一齊cheers-免費入lounge-高級餐廳買一送一','MoneyHero, 16 Nov 2026']]},
 {ids:['citi_pr'],g:0,v:999,prog:'Priority Pass lounges',visits:'No limit for you (principal cardholder)',cond:'Guests pay: US$35 each at Priority Pass, HK$250 at Plaza Premium. Enrol with Citi’s invitation code.',src:[['https://www1.citibank.com.hk/english/credit-cards/prestige-card','Citi'],['https://www.moneyhero.com.hk/en/credit-card/blog/airport-lounge-credit-card','MoneyHero, 3 Dec 2026']]},
 {ids:['citi_pm'],g:0,v:12,prog:'Plaza Premium lounges',visits:'12 a calendar year, for you and each supplementary cardholder',cond:'Spend HK$5,000 within 30 days after each visit, or pay HK$250. Guests HK$250 each.',src:[['https://www.citibank.com.hk/english/credit-cards/premiermiles-cards','Citi']]},
 {ids:['ae_exp'],g:0,v:8,prog:'Plaza Premium lounges',visits:'3 a year, 8 after HK$30,000 spending in the year',cond:'Once a day. Supplementary cards get 1, or 2 after the same spending. Guests pay.',src:[['https://www.americanexpress.com/hk/en/plaza-network','Amex']]},
 {ids:['hsbc_em'],g:0,v:6,prog:'Plaza Premium and other lounges, or a free airport meal',visits:'6 in the current promotion',cond:'Spend HK$4,000 within 60 days after each visit, or pay HK$250. Friends with you get 20% off.',src:[['https://www.hsbc.com.hk/credit-cards/airport-lounge-access-credit-card/','HSBC'],['https://www.moneyhero.com.hk/en/credit-card/blog/airport-lounge-credit-card','MoneyHero, 3 Dec 2026']]},
 {ids:['dsb_vip'],g:0,v:2,end:'2026-12-31',prog:'Priority Pass lounges',visits:'2 visits in 2026',cond:'Needs HK$1,000,000 with Dah Sing that month, or HK$10,000 spending the month after. Guests HK$250 each.',src:[['https://www.dahsing.com/html/en/credit_card/card_products/generic/visa_infinite_priority_lounge.html','Dah Sing']]},
 {ids:['ccb_vi'],g:0,v:999,end:'2026-12-31',prog:'Priority Pass lounges',visits:'Free in your first card year, then after HK$60,000 spending',cond:'Only cards applied for before 31 Dec 2025. The service ends on 1 Jan 2027. Guests pay.',src:[['https://www.asia.ccb.com/hongkong/personal/credit_cards/premier-infinite-priority-pass-tnc.html','CCB (Asia)']]},
 {ids:['wewa'],g:0,v:3,prog:'Airport lounges',visits:'3 a year',cond:'Comparison site figure. PrimeCredit’s own terms weren’t found, so check guests and conditions with them.',src:[['https://www.moneyhero.com.hk/en/credit-card/products/wewa-unionpay-diamond-card','MoneyHero']]},
 {ids:['dsb_ua'],g:0,v:4,prog:'United Club, and DragonPass lounges at a member price',visits:'1 United Club pass after each quarter you spend HK$40,000',cond:'DragonPass lounges cost US$32 a person through the Mastercard Travel Pass app.',src:[['https://dahsing.com/html/en/credit_card/card_products/co_brand/mileage_plus_card.html','Dah Sing']]}
];

/* Citibank Global Wallet promotion, read on Citi's Global Wallet page on 15 Dec 2026 */
const CITIGW={asof:'15 Dec 2026',name:'Winter Citibank Global Wallet Foreign Currency Spending Offer',
 phases:[['2026-11-30','2027-01-10'],['2027-01-11','2027-02-28']],
 tiers:[['HK$10,000','HK$500 Trip.com hotel credit','first 1,000 people a phase'],['HK$50,000','HK$2,500 Trip.com hotel credit','first 40 people a phase'],['HK$300,000 across both phases','a 999.9 gold Citi debit card (about HK$60,000)','the 3 biggest spenders']],
 last:'Last winter’s offer (1 Dec 2025 to 31 Mar 2026) paid up to 10% cash back. This round has no cash back.',
 src:'https://www.citibank.com.hk/english/personal-banking/global-wallet/'};

/* Visa and Mastercard network offers for Hong Kong cardholders, shortlisted for travel.
   Tiers: Visa vip (Infinite Privilege/Private), vi (Infinite), vs (Signature), vp (Platinum), vg (Gold), v (any Visa);
   Mastercard wl (World Legend), we (World Elite), w (World), m (any Mastercard).
   min: the lowest tier that qualifies (none = every card on that network).
   val: what the offer is worth by tier; a card takes the first value at or below its own tier. */
const NETPROMO_ASOF='16 Dec 2026';
const NETMAP={hsbc_red:{n:'mc',t:'m'},hsbc_em:{n:'visa',t:'vs'},citi_pm:{n:'mc',t:'w'},citi_pr:{n:'mc',t:'we'},
 citi_gw_cp:{n:'mc',t:'m'},citi_gw_cg:{n:'mc',t:'m'},citi_gw_cpc:{n:'mc',t:'m'},mox:{n:'mc',t:'m'},mox_am:{n:'mc',t:'m'},dsb_ba:{n:'visa',t:'vp'}};
const NETPROMO=[
 {id:'gigsky',net:'visa',t:'GigSky travel eSIM',start:'2026-12-09',end:'2029-11-30',
  val:{vip:'50GB free',vi:'25GB free',vs:'3GB free',vp:'1GB free',vg:'1GB free',v:'1GB free'},
  p:['Free data, once','Extra passes 30% off'],
  d:['Free global eSIM data by card tier: Infinite Private 100GB and Infinite Privilege 50GB for 365 days, Visa Infinite 25GB for 365 days, Signature 3GB for 15 days, Platinum 1GB for 15 days, Gold and Classic 1GB for 7 days.','Extra GigSky passes are 30% off (20% off on Gold and Classic). Claim it through Visa’s offer page.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/gigsky/181738',sn:'Visa'},
 {id:'agoda',net:'mc',t:'Agoda hotels',end:'2027-03-31',
  val:{wl:'20% off',we:'16% off',w:'12% off',m:'8% off'},
  p:['Stay by 31 Dec 27'],
  d:['World Legend 20% off (up to US$80), World Elite 16% (up to US$60), World 12% (up to US$45), other Mastercards 8% (up to US$25).','Book through Agoda’s Mastercard page and pay with the card. Only hotels showing the promotion banner, prepaid or book-now-pay-later rooms. A minimum spend applies on each booking page.'],
  src:'https://specials.priceless.com/zh-hk/offers/Agoda?Oid=202503210003',sn:'Mastercard'},
 {id:'hotelscom',net:'mc',t:'Hotels.com',end:'2027-01-31',
  val:{w:'HK$260 off',m:'HK$100 off'},
  p:['Stay by 30 Jun 27','Limited codes'],
  d:['World Legend, World Elite and World cards: HK$260 off a booking of HK$2,000 or more. Any Mastercard: HK$100 off HK$880 or more, or 8% off.','Hong Kong or Macau issued cards. The codes are on Mastercard’s offer page.'],
  src:'https://specials.priceless.com/zh-hk/offers/Hotels_com_(%E9%A6%99%E6%B8%AF)?Oid=202509020004',sn:'Mastercard'},
 {id:'expedia',net:'mc',t:'Expedia hotels',start:'2026-07-01',end:'2027-01-31',
  val:{w:'13% off',m:'10% off'},
  p:['Stay by 30 Jun 27','Monthly quota'],
  d:['World Legend, World Elite and World cards: up to 13% off selected hotels on HK$1,700 or more, up to HK$500 off. Any Mastercard: up to 10% off, up to HK$240.','Hong Kong or Macau issued cards. The codes are on Mastercard’s offer page.'],
  src:'https://specials.priceless.com/zh-hk/offers/Expedia_(%E9%A6%99%E6%B8%AF)?Oid=202402060004',sn:'Mastercard'},
 {id:'accorgc',net:'mc',t:'Accor hotels in Greater China',start:'2026-11-10',end:'2027-12-31',
  val:{m:'20% off'},
  p:['Mainland, HK, Macau','2+ nights 20%, 1 night 15%'],
  d:['15% off one night or 20% off two or more nights at taking-part Accor hotels (such as Fairmont, Sofitel, Pullman and Novotel) in the Mainland, Hong Kong and Macau.','Book through Accor’s own website or app as an Accor member, pay with the Mastercard and show it at check-in.'],
  src:'https://specials.priceless.com/zh-hk/offers/Accor_Properties_in_Great_China?Oid=202512030001',sn:'Mastercard'},
 {id:'ubertaxi',net:'mc',t:'Uber Taxi to or from HKIA',start:'2026-12-09',end:'2027-02-28',
  val:{m:'20% off'},
  p:['Up to HK$50 off','One ride','Limited codes'],
  d:['20% off one Uber Taxi ride to or from Hong Kong airport, up to HK$50, paying with a Mastercard in the Uber app.','Add the code from Mastercard’s offer page in the Uber app. First come, first served.'],
  src:'https://specials.priceless.com/zh-hk/offers/Uber_Taxi?Oid=202612070003',sn:'Mastercard'},
 {id:'hopegoo',net:'visa',t:'HopeGoo flights and hotels',end:'2027-02-28',
  val:{v:'2% off'},
  p:['Up to HK$50 a booking','Monthly quota'],
  d:['An extra 2% off flights, hotels and high-speed rail on HopeGoo, up to HK$50 a booking, with a code from Visa’s offer page.','6,000 uses a month and 18,000 in total.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/hopegoo/181744',sn:'Visa'},
 {id:'dragonpass',net:'visa',min:'vi',t:'Airport Fast Track (Dragonpass)',start:'2026-07-16',end:'2027-12-31',
  val:{vi:'50% off'},
  p:['Visa Infinite'],
  d:['Half price on airport Fast Track security lanes booked through Dragonpass, for Visa Infinite cards.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/dragonpass/179718',sn:'Visa'},
 {id:'lotte_au',net:'visa',min:'vs',t:'Lotte Duty Free, Melbourne and Brisbane airports',start:'2026-12-01',end:'2027-11-30',
  val:{vi:'AUD50 off',vs:'AUD20 off'},
  p:['In store'],
  d:['Visa Infinite: AUD50 off when you spend AUD250. Visa Signature: AUD20 off when you spend AUD200.','Show and pay with the same card at the Melbourne or Brisbane airport stores. Asia Pacific issued cards.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/lotte-duty-free-australia/181552',sn:'Visa'},
 {id:'parkhyatt',net:'visa',min:'vi',t:'Park Hyatt, mainland China',end:'2027-10-30',
  val:{vi:'Breakfast for 2'},
  p:['2 cocktails a stay','Stay by 31 Oct 27'],
  d:['Visa Infinite: daily breakfast for two and two cocktails each stay at participating Park Hyatt hotels in mainland China. Infinite Privilege adds a room upgrade and 4pm checkout; Private adds airport transfers on 2+ nights.','Book at least a day ahead with the Visa code, stay by 31 Oct 2027, and pay with the card.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/park-hyatt/181550',sn:'Visa'},
 {id:'vlhc',net:'visa',t:'Visa Luxury Hotel Collection',end:'2027-12-31',
  val:{v:'1 night free'},
  p:['Selected hotels'],
  d:['One free night at selected luxury hotels and resorts. Visa’s page doesn’t say which card tiers qualify; the booking site checks your card.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/visa-luxury-hotel-collection-vlhc/175068',sn:'Visa'},
 {id:'mc_onf',net:'mc',t:'Mastercard One Night Free',end:'2027-12-31',
  val:{m:'1 night free'},
  p:['Selected hotels'],
  d:['One free night at selected luxury hotels and resorts. Mastercard’s page checks which cards qualify when you pick your card.'],
  src:'https://specials.priceless.com/zh-hk/offers/Mastercard_One_Night_Free?Oid=202512110001',sn:'Mastercard'},
 {id:'luxesc',net:'visa',min:'vi',t:'Luxury Escapes LuxPlus+',start:'2026-12-15',end:'2027-12-14',
  val:{vi:'12 months free'},
  p:['Member prices'],
  d:['Visa Infinite: a free 12-month LuxPlus+ membership on Luxury Escapes, with member-only travel prices. Redeem with the code on Visa’s page.'],
  src:'https://www.visa.com.hk/zh_hk/visa-offers-and-perks/luxury-escapes/181952',sn:'Visa'}
];
