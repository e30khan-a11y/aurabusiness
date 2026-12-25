/* ==========================================================================
   AuraFinance Global — Country Packs (25+ Nations) & 16-Language Localization
   Supports: AU, US, IN, ID, CN, PK, BR, NG, BD, MX, JP, PH, VN, DE, UK, FR,
             IT, ES, CA, TR, IR, AE, SA, KR, NZ + Custom International
   ========================================================================== */
(function () {
  'use strict';

  const COUNTRIES = {
    AU: {
      code: 'AU', flag: '🇦🇺', name: 'Australia', nativeName: 'Australia',
      currency: 'AUD', symbol: 'A$', locale: 'en-AU', speechLocale: 'en-AU',
      zeroDecimals: false, fxToUsd: 0.65,
      defaultLang: 'en', taxAuthority: 'ATO', taxName: 'GST', taxRate: 10,
      incomeTaxEstRate: 24, retirementName: 'Superannuation', retirementShort: 'Super', retirementRate: 12,
      gstThreshold: 75000, fyEndLabel: 'June 30 (EOFY)',
      bizIdLabel: 'ABN (11 Digits)', bizIdPlaceholder: '12 345 678 901',
      paymentLabel: 'PayID / BSB & Account', paymentPlaceholder: 'name@domain.com.au or BSB 062-000',
      careModuleTitle: 'NDIS Hub', toolkitTitle: 'AU Toolkit', taxNavTitle: 'Tax & BAS',
      fyLabel: 'ATO FY25–26 Ready', mileageRate: 0.88, mileageUnit: 'km',
      wfhRate: 0.70, wfhUnit: 'hr', greeting: 'Welcome, Mate!',
      sampleMerchants: ['Woolworths', 'Coles', 'Ampol Fuel', 'Bunnings', 'Cafe Coffee']
    },
    US: {
      code: 'US', flag: '🇺🇸', name: 'United States', nativeName: 'United States',
      currency: 'USD', symbol: '$', locale: 'en-US', speechLocale: 'en-US',
      zeroDecimals: false, fxToUsd: 1.0,
      defaultLang: 'en', taxAuthority: 'IRS', taxName: 'Sales Tax', taxRate: 8,
      incomeTaxEstRate: 22, retirementName: '401(k) / IRA / HSA', retirementShort: '401(k)', retirementRate: 10,
      gstThreshold: 100000, fyEndLabel: 'Dec 31 (Tax Year)',
      bizIdLabel: 'EIN / Tax ID', bizIdPlaceholder: '12-3456789',
      paymentLabel: 'Zelle / ACH Routing', paymentPlaceholder: 'email@domain.com or ACH',
      careModuleTitle: 'Caregiver & Health Billing', toolkitTitle: 'US Tax & 1099 Kit', taxNavTitle: 'IRS & 1099 Tax',
      fyLabel: 'IRS 1099 / Schedule C', mileageRate: 0.70, mileageUnit: 'mi',
      wfhRate: 5.00, wfhUnit: 'sqft', greeting: 'Welcome back!',
      sampleMerchants: ['Walmart', 'Target', 'Shell Gas', 'Home Depot', 'Starbucks']
    },
    IN: {
      code: 'IN', flag: '🇮🇳', name: 'India', nativeName: 'भारत (India)',
      currency: 'INR', symbol: '₹', locale: 'en-IN', speechLocale: 'en-IN',
      zeroDecimals: false, fxToUsd: 0.0118,
      defaultLang: 'hi', taxAuthority: 'Income Tax / GST', taxName: 'GST', taxRate: 18,
      incomeTaxEstRate: 15, retirementName: 'EPF / NPS / PPF', retirementShort: 'EPF/NPS', retirementRate: 12,
      gstThreshold: 2000000, fyEndLabel: 'March 31 (FY)',
      bizIdLabel: 'GSTIN / PAN', bizIdPlaceholder: '22AAAAA0000A1Z5',
      paymentLabel: 'UPI ID / IFSC & Bank', paymentPlaceholder: 'name@upi or IFSC',
      careModuleTitle: 'Care & Services Billing', toolkitTitle: 'India GST & ITR Kit', taxNavTitle: 'ITR & GST',
      fyLabel: 'India FY25–26 · GST 18%', mileageRate: 12, mileageUnit: 'km',
      wfhRate: 80, wfhUnit: 'hr', greeting: 'Namaste!',
      sampleMerchants: ['BigBasket', 'DMart', 'IndianOil', 'Blinkit', 'Chai / Cafe']
    },
    ID: {
      code: 'ID', flag: '🇮🇩', name: 'Indonesia', nativeName: 'Indonesia',
      currency: 'IDR', symbol: 'Rp ', locale: 'id-ID', speechLocale: 'id-ID',
      zeroDecimals: true, fxToUsd: 0.000061,
      defaultLang: 'id', taxAuthority: 'DJP Pajak', taxName: 'PPN', taxRate: 11,
      incomeTaxEstRate: 15, retirementName: 'BPJS TK / DPLK', retirementShort: 'BPJS', retirementRate: 5.7,
      gstThreshold: 4800000000, fyEndLabel: '31 Des (SPT Tahunan)',
      bizIdLabel: 'NPWP (16 Digit)', bizIdPlaceholder: '01.234.567.8-901.000',
      paymentLabel: 'QRIS / Rekening BCA-Mandiri', paymentPlaceholder: 'BCA 1234567890 / QRIS',
      careModuleTitle: 'Layanan & Shift Jasa', toolkitTitle: 'Pajak & Driver ID', taxNavTitle: 'SPT & PPN',
      fyLabel: 'DJP PPN 11% Ready', mileageRate: 2500, mileageUnit: 'km',
      wfhRate: 15000, wfhUnit: 'hr', greeting: 'Selamat Datang!',
      sampleMerchants: ['Indomaret', 'Alfamart', 'Pertamina', 'GoFood', 'Kopi Kenangan']
    },
    CN: {
      code: 'CN', flag: '🇨🇳', name: 'China', nativeName: '中国 (China)',
      currency: 'CNY', symbol: '¥', crossSymbol: 'CN¥', locale: 'zh-CN', speechLocale: 'zh-CN',
      zeroDecimals: false, fxToUsd: 0.138,
      defaultLang: 'zh', taxAuthority: '税务局', taxName: 'VAT (增值税)', taxRate: 6,
      incomeTaxEstRate: 15, retirementName: '社保 / 公积金', retirementShort: '社保', retirementRate: 12,
      gstThreshold: 5000000, fyEndLabel: '12月31日',
      bizIdLabel: '纳税人识别号 (Tax ID)', bizIdPlaceholder: '91110000XXXXXXXXXX',
      paymentLabel: '支付宝 / 微信支付 / 银行卡', paymentPlaceholder: 'Alipay / WeChat Pay',
      careModuleTitle: '服务工时与账单', toolkitTitle: '中国财税工具', taxNavTitle: '个税与增值税',
      fyLabel: '中国税务 · 发票就绪', mileageRate: 2.0, mileageUnit: 'km',
      wfhRate: 15, wfhUnit: 'hr', greeting: '欢迎回来！',
      sampleMerchants: ['盒马鲜生', '京东', '中石化加油', '美团外卖', '瑞幸咖啡']
    },
    PK: {
      code: 'PK', flag: '🇵🇰', name: 'Pakistan', nativeName: 'پاکستان (Pakistan)',
      currency: 'PKR', symbol: 'Rs ', locale: 'en-PK', speechLocale: 'en-PK',
      zeroDecimals: true, fxToUsd: 0.0036,
      defaultLang: 'en', taxAuthority: 'FBR', taxName: 'GST', taxRate: 18,
      incomeTaxEstRate: 12, retirementName: 'VPS / Provident Fund', retirementShort: 'Savings', retirementRate: 10,
      gstThreshold: 10000000, fyEndLabel: 'June 30 (FBR FY)',
      bizIdLabel: 'NTN / STRN', bizIdPlaceholder: '1234567-8',
      paymentLabel: 'Raast / IBAN / JazzCash / Easypaisa', paymentPlaceholder: 'PK36XXXX... or Raast',
      careModuleTitle: 'Services & Care Billing', toolkitTitle: 'Pakistan FBR Kit', taxNavTitle: 'FBR Tax & GST',
      fyLabel: 'FBR Tax Ready', mileageRate: 45, mileageUnit: 'km',
      wfhRate: 250, wfhUnit: 'hr', greeting: 'Assalam-o-Alaikum!',
      sampleMerchants: ['Imtiaz Super Market', 'Metro', 'PSO Fuel', 'Foodpanda', 'Chai']
    },
    BR: {
      code: 'BR', flag: '🇧🇷', name: 'Brazil', nativeName: 'Brasil',
      currency: 'BRL', symbol: 'R$', locale: 'pt-BR', speechLocale: 'pt-BR',
      zeroDecimals: false, fxToUsd: 0.175,
      defaultLang: 'pt', taxAuthority: 'Receita Federal', taxName: 'ISS/ICMS', taxRate: 12,
      incomeTaxEstRate: 15, retirementName: 'INSS / Previdência', retirementShort: 'INSS', retirementRate: 11,
      gstThreshold: 81000, fyEndLabel: '31 Dez (IRPF)',
      bizIdLabel: 'CPF / CNPJ', bizIdPlaceholder: '12.345.678/0001-99',
      paymentLabel: 'Chave PIX / Conta', paymentPlaceholder: 'email@pix.com.br',
      careModuleTitle: 'Serviços e Plantões', toolkitTitle: 'Kit MEI & IRPF', taxNavTitle: 'IRPF & Impostos',
      fyLabel: 'Receita / MEI · PIX Ready', mileageRate: 1.50, mileageUnit: 'km',
      wfhRate: 12, wfhUnit: 'hr', greeting: 'Bem-vindo!',
      sampleMerchants: ['Carrefour BR', 'Pão de Açúcar', 'Posto Shell', 'iFood', 'Padaria']
    },
    NG: {
      code: 'NG', flag: '🇳🇬', name: 'Nigeria', nativeName: 'Nigeria',
      currency: 'NGN', symbol: '₦', locale: 'en-NG', speechLocale: 'en-NG',
      zeroDecimals: true, fxToUsd: 0.00064,
      defaultLang: 'en', taxAuthority: 'FIRS', taxName: 'VAT', taxRate: 7.5,
      incomeTaxEstRate: 15, retirementName: 'Pension (RSA)', retirementShort: 'Pension', retirementRate: 8,
      gstThreshold: 25000000, fyEndLabel: 'Dec 31 (FIRS)',
      bizIdLabel: 'TIN / CAC RC#', bizIdPlaceholder: '12345678-0001',
      paymentLabel: 'NUBAN Bank / Paystack', paymentPlaceholder: '0123456789 (GTBank/OPay)',
      careModuleTitle: 'Services & Care Billing', toolkitTitle: 'Nigeria FIRS Kit', taxNavTitle: 'Tax & VAT 7.5%',
      fyLabel: 'FIRS VAT 7.5% Ready', mileageRate: 250, mileageUnit: 'km',
      wfhRate: 1500, wfhUnit: 'hr', greeting: 'Welcome!',
      sampleMerchants: ['Shoprite NG', 'Jumia', 'TotalEnergies', 'Bolt', 'Supermarket']
    },
    BD: {
      code: 'BD', flag: '🇧🇩', name: 'Bangladesh', nativeName: 'বাংলাদেশ (Bangladesh)',
      currency: 'BDT', symbol: '৳', locale: 'en-IN', speechLocale: 'en-IN',
      zeroDecimals: true, fxToUsd: 0.0084,
      defaultLang: 'en', taxAuthority: 'NBR', taxName: 'VAT', taxRate: 15,
      incomeTaxEstRate: 10, retirementName: 'DPS / Provident Fund', retirementShort: 'DPS', retirementRate: 10,
      gstThreshold: 30000000, fyEndLabel: 'June 30 (NBR FY)',
      bizIdLabel: 'BIN / e-TIN', bizIdPlaceholder: '001234567-0101',
      paymentLabel: 'bKash / Nagad / Bank', paymentPlaceholder: 'bKash 017XXXXXXXX',
      careModuleTitle: 'Services & Shift Log', toolkitTitle: 'Bangladesh NBR Kit', taxNavTitle: 'NBR Tax & VAT',
      fyLabel: 'NBR VAT 15% Ready', mileageRate: 20, mileageUnit: 'km',
      wfhRate: 120, wfhUnit: 'hr', greeting: 'Welcome!',
      sampleMerchants: ['Shwapno', 'Chaldal', 'Fuel Station', 'Pathao', 'Tea & Snacks']
    },
    MX: {
      code: 'MX', flag: '🇲🇽', name: 'Mexico', nativeName: 'México',
      currency: 'MXN', symbol: 'MX$', locale: 'es-MX', speechLocale: 'es-MX',
      zeroDecimals: false, fxToUsd: 0.050,
      defaultLang: 'es', taxAuthority: 'SAT', taxName: 'IVA', taxRate: 16,
      incomeTaxEstRate: 16, retirementName: 'IMSS / AFORE', retirementShort: 'AFORE', retirementRate: 8,
      gstThreshold: 3500000, fyEndLabel: '31 Dic (SAT / CFDI)',
      bizIdLabel: 'RFC / CFDI (SAT)', bizIdPlaceholder: 'XAXX010101000',
      paymentLabel: 'CLABE / SPEI', paymentPlaceholder: '18 dígitos CLABE',
      careModuleTitle: 'Servicios y Turnos', toolkitTitle: 'Herramientas SAT', taxNavTitle: 'ISR & IVA 16%',
      fyLabel: 'SAT · CFDI / IVA 16%', mileageRate: 5.5, mileageUnit: 'km',
      wfhRate: 40, wfhUnit: 'hr', greeting: '¡Bienvenido!',
      sampleMerchants: ['Walmart MX', 'OXXO', 'Pemex', 'Uber Eats', 'Café']
    },
    JP: {
      code: 'JP', flag: '🇯🇵', name: 'Japan', nativeName: '日本 (Japan)',
      currency: 'JPY', symbol: '¥', crossSymbol: 'JP¥', locale: 'ja-JP', speechLocale: 'ja-JP',
      zeroDecimals: true, fxToUsd: 0.0065,
      defaultLang: 'ja', taxAuthority: '国税庁 (NTA)', taxName: '消費税', taxRate: 10,
      incomeTaxEstRate: 20, retirementName: 'iDeCo / NISA', retirementShort: 'iDeCo', retirementRate: 10,
      gstThreshold: 10000000, fyEndLabel: '12月31日 (確定申告)',
      bizIdLabel: 'インボイス登録番号 (T#)', bizIdPlaceholder: 'T1234567890123',
      paymentLabel: '銀行振込 / PayPay', paymentPlaceholder: '三菱UFJ銀行 普通 1234567',
      careModuleTitle: '介護・シフト請求', toolkitTitle: '日本 確定申告ツール', taxNavTitle: '確定申告・消費税',
      fyLabel: 'インボイス制度対応', mileageRate: 30, mileageUnit: 'km',
      wfhRate: 200, wfhUnit: 'hr', greeting: 'おかえりなさい！',
      sampleMerchants: ['セブン-イレブン', 'イオン', 'ENEOS', 'Amazon JP', 'スターバックス']
    },
    PH: {
      code: 'PH', flag: '🇵🇭', name: 'Philippines', nativeName: 'Philippines',
      currency: 'PHP', symbol: '₱', locale: 'en-PH', speechLocale: 'en-PH',
      zeroDecimals: false, fxToUsd: 0.0172,
      defaultLang: 'en', taxAuthority: 'BIR', taxName: 'VAT', taxRate: 12,
      incomeTaxEstRate: 15, retirementName: 'SSS / Pag-IBIG MP2', retirementShort: 'SSS/MP2', retirementRate: 8,
      gstThreshold: 3000000, fyEndLabel: 'Dec 31 (BIR)',
      bizIdLabel: 'BIR TIN', bizIdPlaceholder: '123-456-789-000',
      paymentLabel: 'GCash / Maya / InstaPay', paymentPlaceholder: 'GCash 0917XXXXXXX',
      careModuleTitle: 'Care & Freelance Log', toolkitTitle: 'Philippines BIR Kit', taxNavTitle: 'BIR Tax & VAT',
      fyLabel: 'BIR VAT 12% Ready', mileageRate: 15, mileageUnit: 'km',
      wfhRate: 60, wfhUnit: 'hr', greeting: 'Mabuhay!',
      sampleMerchants: ['SM Supermarket', '7-Eleven PH', 'Petron', 'GrabFood', 'Coffee']
    },
    VN: {
      code: 'VN', flag: '🇻🇳', name: 'Vietnam', nativeName: 'Việt Nam',
      currency: 'VND', symbol: '₫', locale: 'vi-VN', speechLocale: 'vi-VN',
      zeroDecimals: true, fxToUsd: 0.000039,
      defaultLang: 'vi', taxAuthority: 'Tổng cục Thuế', taxName: 'VAT (GTGT)', taxRate: 10,
      incomeTaxEstRate: 10, retirementName: 'BHXH / Tiết kiệm', retirementShort: 'BHXH', retirementRate: 8,
      gstThreshold: 100000000, fyEndLabel: '31/12 (Quyết toán)',
      bizIdLabel: 'Mã số thuế (MST)', bizIdPlaceholder: '0123456789',
      paymentLabel: 'VietQR / Tài khoản ngân hàng', paymentPlaceholder: 'Vietcombank / MoMo',
      careModuleTitle: 'Quản lý Ca & Dịch vụ', toolkitTitle: 'Công cụ Thuế VN', taxNavTitle: 'Thuế TNCN & VAT',
      fyLabel: 'Thuế VN · VAT 10%', mileageRate: 4000, mileageUnit: 'km',
      wfhRate: 25000, wfhUnit: 'hr', greeting: 'Xin chào!',
      sampleMerchants: ['WinMart', 'Shopee', 'Petrolimex', 'GrabFood', 'Highlands Coffee']
    },
    DE: {
      code: 'DE', flag: '🇩🇪', name: 'Germany', nativeName: 'Deutschland',
      currency: 'EUR', symbol: '€', locale: 'de-DE', speechLocale: 'de-DE',
      zeroDecimals: false, fxToUsd: 1.08,
      defaultLang: 'de', taxAuthority: 'Finanzamt', taxName: 'MwSt', taxRate: 19,
      incomeTaxEstRate: 25, retirementName: 'Rente / ETF Sparplan', retirementShort: 'Rente/ETF', retirementRate: 10,
      gstThreshold: 25000, fyEndLabel: '31. Dez (Steuerjahr)',
      bizIdLabel: 'USt-IdNr / Steuernummer', bizIdPlaceholder: 'DE123456789',
      paymentLabel: 'IBAN / SEPA', paymentPlaceholder: 'DE89 3704 0044 0532 0130 00',
      careModuleTitle: 'Pflege & Dienstleistung', toolkitTitle: 'DE Steuer-Toolkit', taxNavTitle: 'EÜR & MwSt 19%',
      fyLabel: 'Finanzamt · MwSt 19%', mileageRate: 0.30, mileageUnit: 'km',
      wfhRate: 6.00, wfhUnit: 'day', greeting: 'Willkommen!',
      sampleMerchants: ['REWE', 'EDEKA', 'Aral Tankstelle', 'Lidl', 'Bäckerei']
    },
    UK: {
      code: 'UK', flag: '🇬🇧', name: 'United Kingdom', nativeName: 'United Kingdom',
      currency: 'GBP', symbol: '£', locale: 'en-GB', speechLocale: 'en-GB',
      zeroDecimals: false, fxToUsd: 1.27,
      defaultLang: 'en', taxAuthority: 'HMRC', taxName: 'VAT', taxRate: 20,
      incomeTaxEstRate: 20, retirementName: 'Pension / ISA', retirementShort: 'Pension', retirementRate: 8,
      gstThreshold: 90000, fyEndLabel: 'April 5 (HMRC Year)',
      bizIdLabel: 'UTR / VAT Number', bizIdPlaceholder: 'GB123456789',
      paymentLabel: 'Sort Code & Account (Faster Payments)', paymentPlaceholder: '20-00-00 / 12345678',
      careModuleTitle: 'Care & Support Billing', toolkitTitle: 'UK HMRC Toolkit', taxNavTitle: 'HMRC & VAT 20%',
      fyLabel: 'HMRC Self Assessment · MTD', mileageRate: 0.45, mileageUnit: 'mi',
      wfhRate: 6.00, wfhUnit: 'wk', greeting: 'Welcome back!',
      sampleMerchants: ['Tesco', 'Sainsbury’s', 'BP Fuel', 'Screwfix', 'Pret A Manger']
    },
    FR: {
      code: 'FR', flag: '🇫🇷', name: 'France', nativeName: 'France',
      currency: 'EUR', symbol: '€', locale: 'fr-FR', speechLocale: 'fr-FR',
      zeroDecimals: false, fxToUsd: 1.08,
      defaultLang: 'fr', taxAuthority: 'URSSAF / Impôts', taxName: 'TVA', taxRate: 20,
      incomeTaxEstRate: 22, retirementName: 'PER / Retraite', retirementShort: 'PER', retirementRate: 10,
      gstThreshold: 37500, fyEndLabel: '31 Déc (Année Fiscale)',
      bizIdLabel: 'SIRET / N° TVA', bizIdPlaceholder: 'FR12345678901',
      paymentLabel: 'IBAN / SEPA', paymentPlaceholder: 'FR76 3000 6000 0112...',
      careModuleTitle: 'Services à la Personne', toolkitTitle: 'Outils URSSAF FR', taxNavTitle: 'Impôts & TVA 20%',
      fyLabel: 'URSSAF · TVA 20%', mileageRate: 0.52, mileageUnit: 'km',
      wfhRate: 2.70, wfhUnit: 'day', greeting: 'Bienvenue !',
      sampleMerchants: ['Carrefour', 'Monoprix', 'TotalEnergies', 'Leroy Merlin', 'Boulangerie']
    },
    IT: {
      code: 'IT', flag: '🇮🇹', name: 'Italy', nativeName: 'Italia',
      currency: 'EUR', symbol: '€', locale: 'it-IT', speechLocale: 'it-IT',
      zeroDecimals: false, fxToUsd: 1.08,
      defaultLang: 'it', taxAuthority: 'Agenzia Entrate', taxName: 'IVA', taxRate: 22,
      incomeTaxEstRate: 20, retirementName: 'INPS / Previdenza', retirementShort: 'INPS', retirementRate: 10,
      gstThreshold: 85000, fyEndLabel: '31 Dic (Anno Fiscale)',
      bizIdLabel: 'Partita IVA', bizIdPlaceholder: 'IT12345678901',
      paymentLabel: 'IBAN / SEPA', paymentPlaceholder: 'IT60 X054 2811 1010...',
      careModuleTitle: 'Assistenza e Servizi', toolkitTitle: 'Strumenti P.IVA IT', taxNavTitle: 'Tasse & IVA 22%',
      fyLabel: 'Partita IVA · 22%', mileageRate: 0.40, mileageUnit: 'km',
      wfhRate: 3.00, wfhUnit: 'day', greeting: 'Benvenuto!',
      sampleMerchants: ['Esselunga', 'Conad', 'Eni Station', 'Amazon IT', 'Bar Caffè']
    },
    ES: {
      code: 'ES', flag: '🇪🇸', name: 'Spain', nativeName: 'España',
      currency: 'EUR', symbol: '€', locale: 'es-ES', speechLocale: 'es-ES',
      zeroDecimals: false, fxToUsd: 1.08,
      defaultLang: 'es', taxAuthority: 'AEAT (Hacienda)', taxName: 'IVA', taxRate: 21,
      incomeTaxEstRate: 20, retirementName: 'Plan de Pensiones', retirementShort: 'Pensión', retirementRate: 10,
      gstThreshold: 85000, fyEndLabel: '31 Dic (Ejercicio)',
      bizIdLabel: 'NIF / CIF', bizIdPlaceholder: 'B12345678',
      paymentLabel: 'IBAN / Bizum', paymentPlaceholder: 'ES91 2100 0418...',
      careModuleTitle: 'Cuidados y Servicios', toolkitTitle: 'Kit Autónomo ES', taxNavTitle: 'IRPF & IVA 21%',
      fyLabel: 'AEAT · IVA 21%', mileageRate: 0.26, mileageUnit: 'km',
      wfhRate: 3.00, wfhUnit: 'day', greeting: '¡Bienvenido!',
      sampleMerchants: ['Mercadona', 'Carrefour ES', 'Repsol', 'Leroy Merlin', 'Cafetería']
    },
    CA: {
      code: 'CA', flag: '🇨🇦', name: 'Canada', nativeName: 'Canada',
      currency: 'CAD', symbol: 'C$', locale: 'en-CA', speechLocale: 'en-CA',
      zeroDecimals: false, fxToUsd: 0.72,
      defaultLang: 'en', taxAuthority: 'CRA', taxName: 'GST/HST', taxRate: 13,
      incomeTaxEstRate: 22, retirementName: 'RRSP / TFSA', retirementShort: 'RRSP/TFSA', retirementRate: 10,
      gstThreshold: 30000, fyEndLabel: 'Dec 31 (CRA Tax Year)',
      bizIdLabel: 'CRA Business # (BN)', bizIdPlaceholder: '12345 6789 RT0001',
      paymentLabel: 'Interac e-Transfer / EFT', paymentPlaceholder: 'pay@domain.ca (Interac)',
      careModuleTitle: 'Care & Support Billing', toolkitTitle: 'Canada CRA Toolkit', taxNavTitle: 'CRA & GST/HST',
      fyLabel: 'CRA · GST/HST ($30k)', mileageRate: 0.72, mileageUnit: 'km',
      wfhRate: 2.00, wfhUnit: 'day', greeting: 'Welcome back!',
      sampleMerchants: ['Loblaws', 'Costco CA', 'Petro-Canada', 'Canadian Tire', 'Tim Hortons']
    },
    TR: {
      code: 'TR', flag: '🇹🇷', name: 'Turkey', nativeName: 'Türkiye',
      currency: 'TRY', symbol: '₺', locale: 'tr-TR', speechLocale: 'tr-TR',
      zeroDecimals: false, fxToUsd: 0.028,
      defaultLang: 'tr', taxAuthority: 'GİB', taxName: 'KDV', taxRate: 20,
      incomeTaxEstRate: 20, retirementName: 'BES (Emeklilik)', retirementShort: 'BES', retirementRate: 10,
      gstThreshold: 1000000, fyEndLabel: '31 Aralık (Mali Yıl)',
      bizIdLabel: 'VKN / TCKN', bizIdPlaceholder: '1234567890',
      paymentLabel: 'IBAN / FAST', paymentPlaceholder: 'TR33 0006 1005...',
      careModuleTitle: 'Bakım ve Hizmet Takibi', toolkitTitle: 'TR Vergi & Şoför', taxNavTitle: 'Vergi & KDV %20',
      fyLabel: 'GİB · KDV %20 Hazır', mileageRate: 12, mileageUnit: 'km',
      wfhRate: 50, wfhUnit: 'hr', greeting: 'Hoş Geldiniz!',
      sampleMerchants: ['Migros', 'BİM', 'Opet', 'Yemeksepeti', 'Kahve Dünyası']
    },
    IR: {
      code: 'IR', flag: '🇮🇷', name: 'Iran', nativeName: 'ایران (Iran)',
      currency: 'IRT', symbol: 'تومان', symbolPosition: 'suffix', locale: 'fa-IR', speechLocale: 'fa-IR',
      zeroDecimals: true, fxToUsd: 0.000012,
      defaultLang: 'fa', taxAuthority: 'امور مالیاتی', taxName: 'ارزش افزوده', taxRate: 10,
      incomeTaxEstRate: 10, retirementName: 'پس‌انداز / طلا و صندوق', retirementShort: 'طلا/صندوق', retirementRate: 15,
      gstThreshold: 1500000000, fyEndLabel: '۲۹ اسفند (سال مالی)',
      bizIdLabel: 'شناسه ملی / کد اقتصادی', bizIdPlaceholder: '14001234567',
      paymentLabel: 'شماره شبا / کارت‌به‌کارت', paymentPlaceholder: 'IR06 0170 0000...',
      careModuleTitle: 'خدمات و شیفت مراقبتی', toolkitTitle: 'ابزار مالی و رانندگان ایران', taxNavTitle: 'مالیات و ارزش افزوده',
      fyLabel: 'تومان · تقویم شمسی آماده', mileageRate: 8500, mileageUnit: 'km',
      wfhRate: 60000, wfhUnit: 'hr', greeting: 'خوش آمدید!',
      sampleMerchants: ['هایپراستار', 'افق کوروش', 'پمپ بنزین', 'اسنپ‌فود', 'کافه'],
      supportsJalali: true
    },
    AE: {
      code: 'AE', flag: '🇦🇪', name: 'UAE', nativeName: 'الإمارات (UAE)',
      currency: 'AED', symbol: 'AED ', nativeSymbol: 'د.إ', nativeSymbolPosition: 'suffix', locale: 'en-AE', speechLocale: 'ar-AE',
      zeroDecimals: false, fxToUsd: 0.272,
      defaultLang: 'ar', taxAuthority: 'FTA', taxName: 'VAT', taxRate: 5,
      incomeTaxEstRate: 0, retirementName: 'End-of-Service / Savings', retirementShort: 'Savings', retirementRate: 10,
      gstThreshold: 375000, fyEndLabel: 'Dec 31 (FTA · 0% Income Tax)',
      bizIdLabel: 'TRN (15 Digits)', bizIdPlaceholder: '100123456789003',
      paymentLabel: 'IBAN / Aani Instant', paymentPlaceholder: 'AE07 0331 2345...',
      careModuleTitle: 'Care & Service Billing', toolkitTitle: 'UAE VAT 5% Kit', taxNavTitle: 'FTA VAT 5%',
      fyLabel: 'UAE FTA · 0% Income Tax', mileageRate: 1.5, mileageUnit: 'km',
      wfhRate: 15, wfhUnit: 'hr', greeting: 'مرحباً بك!',
      sampleMerchants: ['Carrefour UAE', 'Spinneys', 'ADNOC', 'Talabat', 'Coffee']
    },
    SA: {
      code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', nativeName: 'السعودية (KSA)',
      currency: 'SAR', symbol: 'SAR ', nativeSymbol: '﷼', nativeSymbolPosition: 'suffix', locale: 'en-SA', speechLocale: 'ar-SA',
      zeroDecimals: false, fxToUsd: 0.266,
      defaultLang: 'ar', taxAuthority: 'ZATCA', taxName: 'VAT', taxRate: 15,
      incomeTaxEstRate: 0, retirementName: 'GOSI / Savings', retirementShort: 'GOSI', retirementRate: 10,
      gstThreshold: 375000, fyEndLabel: 'Dec 31 (ZATCA · 0% Income Tax)',
      bizIdLabel: 'VAT / CR Number', bizIdPlaceholder: '300123456789003',
      paymentLabel: 'IBAN / STC Pay', paymentPlaceholder: 'SA03 8000 0000...',
      careModuleTitle: 'Services & Care Log', toolkitTitle: 'KSA ZATCA Kit', taxNavTitle: 'ZATCA VAT 15%',
      fyLabel: 'ZATCA · VAT 15%', mileageRate: 1.5, mileageUnit: 'km',
      wfhRate: 15, wfhUnit: 'hr', greeting: 'أهلاً بك!',
      sampleMerchants: ['Tamimi Markets', 'Panda', 'Aramco Fuel', 'HungerStation', 'Coffee']
    },
    KR: {
      code: 'KR', flag: '🇰🇷', name: 'South Korea', nativeName: '대한민국 (Korea)',
      currency: 'KRW', symbol: '₩', locale: 'ko-KR', speechLocale: 'ko-KR',
      zeroDecimals: true, fxToUsd: 0.00072,
      defaultLang: 'ko', taxAuthority: '국세청 (NTS)', taxName: '부가세 (VAT)', taxRate: 10,
      incomeTaxEstRate: 15, retirementName: '국민연금 / IRP', retirementShort: 'IRP', retirementRate: 9,
      gstThreshold: 104000000, fyEndLabel: '12월 31일 (종합소득세)',
      bizIdLabel: '사업자등록번호', bizIdPlaceholder: '123-45-67890',
      paymentLabel: '계좌이체 / KakaoPay', paymentPlaceholder: '국민은행 123-456-7890',
      careModuleTitle: '돌봄·프리랜서 청구', toolkitTitle: '한국 세무·운전 도구', taxNavTitle: '종합소득세·부가세',
      fyLabel: '국세청 부가세 10%', mileageRate: 300, mileageUnit: 'km',
      wfhRate: 3000, wfhUnit: 'hr', greeting: '환영합니다!',
      sampleMerchants: ['이마트', '쿠팡', 'GS칼텍스', '배달의민족', '스타벅스']
    },
    NZ: {
      code: 'NZ', flag: '🇳🇿', name: 'New Zealand', nativeName: 'New Zealand',
      currency: 'NZD', symbol: 'NZ$', locale: 'en-NZ', speechLocale: 'en-NZ',
      zeroDecimals: false, fxToUsd: 0.59,
      defaultLang: 'en', taxAuthority: 'IRD', taxName: 'GST', taxRate: 15,
      incomeTaxEstRate: 20, retirementName: 'KiwiSaver', retirementShort: 'KiwiSaver', retirementRate: 6,
      gstThreshold: 60000, fyEndLabel: 'March 31 (IRD FY)',
      bizIdLabel: 'NZBN / GST #', bizIdPlaceholder: '123-456-789',
      paymentLabel: 'NZ Bank Account', paymentPlaceholder: '01-0123-0123456-00',
      careModuleTitle: 'Care & Support Billing', toolkitTitle: 'NZ IRD Toolkit', taxNavTitle: 'IRD & GST 15%',
      fyLabel: 'IRD · GST 15% Ready', mileageRate: 1.04, mileageUnit: 'km',
      wfhRate: 0.80, wfhUnit: 'hr', greeting: 'Kia ora!',
      sampleMerchants: ['Woolworths NZ', 'PAK’nSAVE', 'Z Energy', 'Mitre 10', 'Cafe']
    },
    GLOBAL: {
      code: 'GLOBAL', flag: '🌍', name: 'Global / Custom', nativeName: 'International',
      currency: 'USD', symbol: '$', locale: 'en-US', speechLocale: 'en-US',
      zeroDecimals: false, fxToUsd: 1.0,
      defaultLang: 'en', taxAuthority: 'Local Tax', taxName: 'VAT / Tax', taxRate: 10,
      incomeTaxEstRate: 15, retirementName: 'Retirement & Savings', retirementShort: 'Savings', retirementRate: 10,
      gstThreshold: 50000, fyEndLabel: 'Dec 31 (Fiscal Year)',
      bizIdLabel: 'Business / Tax ID', bizIdPlaceholder: 'TAX-ID-001',
      paymentLabel: 'Bank IBAN / Payment Link', paymentPlaceholder: 'IBAN / SWIFT / Pay Link',
      careModuleTitle: 'Care & Services Billing', toolkitTitle: 'Tax & Driver Toolkit', taxNavTitle: 'Tax & VAT/GST',
      fyLabel: 'Global Finance OS', mileageRate: 0.50, mileageUnit: 'km',
      wfhRate: 1.00, wfhUnit: 'hr', greeting: 'Welcome!',
      sampleMerchants: ['Supermarket', 'Online Store', 'Fuel Station', 'Hardware Store', 'Coffee Shop']
    }
  };

  // Extra major currencies for Multi-Currency Wallets (CHF, PLN, SEK, NOK, DKK, CZK, SGD, HKD, THB, MYR, ZAR)
  const EXTRA_FX_CURRENCIES = {
    CHF: { currency: 'CHF', symbol: 'CHF ', locale: 'de-CH', zeroDecimals: false, fxToUsd: 1.13 },
    PLN: { currency: 'PLN', symbol: 'zł ', locale: 'pl-PL', zeroDecimals: false, fxToUsd: 0.25 },
    SEK: { currency: 'SEK', symbol: 'kr ', locale: 'sv-SE', zeroDecimals: false, fxToUsd: 0.095 },
    NOK: { currency: 'NOK', symbol: 'kr ', locale: 'nb-NO', zeroDecimals: false, fxToUsd: 0.093 },
    DKK: { currency: 'DKK', symbol: 'kr ', locale: 'da-DK', zeroDecimals: false, fxToUsd: 0.145 },
    CZK: { currency: 'CZK', symbol: 'Kč ', locale: 'cs-CZ', zeroDecimals: false, fxToUsd: 0.043 },
    SGD: { currency: 'SGD', symbol: 'S$', locale: 'en-SG', zeroDecimals: false, fxToUsd: 0.74 },
    HKD: { currency: 'HKD', symbol: 'HK$', locale: 'en-HK', zeroDecimals: false, fxToUsd: 0.128 },
    THB: { currency: 'THB', symbol: '฿', locale: 'th-TH', zeroDecimals: false, fxToUsd: 0.029 },
    MYR: { currency: 'MYR', symbol: 'RM ', locale: 'ms-MY', zeroDecimals: false, fxToUsd: 0.225 },
    ZAR: { currency: 'ZAR', symbol: 'R ', locale: 'en-ZA', zeroDecimals: false, fxToUsd: 0.055 }
  };

  // Comprehensive 16-Language Dictionary for Global Pack, Wallet Pro & Core Navigation
  const GLOBAL_I18N = {
    'Wallet Pro': { fa:'کیف‌پول حرفه‌ای', ar:'المحفظة المتقدمة', hi:'वॉलेट प्रो', id:'Dompet Pro', de:'Wallet Pro', fr:'Portefeuille Pro', es:'Billetera Pro', pt:'Carteira Pro', it:'Portafoglio Pro', zh:'高级钱包', ja:'ウォレットPro', ko:'월렛 프로', vi:'Ví Pro', tr:'Cüzdan Pro', ru:'Кошелёк Pro' },
    'Daily Safe-to-Spend': { fa:'سقف مجاز خرج روزانه', ar:'حد الإنفاق اليومي الآمن', hi:'दैनिक सुरक्षित खर्च', id:'Batas Aman Harian', de:'Tägliches Budget', fr:'Budget quotidien sûr', es:'Gasto diario seguro', pt:'Gasto diário seguro', it:'Spesa giornaliera sicura', zh:'每日可安全支配', ja:'1日の使用可能額', ko:'일일 안전 지출', vi:'Chi tiêu an toàn/ngày', tr:'Günlük Harcanabilir', ru:'Безопасный дневной лимит' },
    'Multi-Currency Wallets': { fa:'کیف‌پول‌های چندارزی', ar:'محافظ متعددة العملات', hi:'मल्टी-करेंसी वॉलेट', id:'Dompet Multi-Mata Uang', de:'Mehrwährungs-Konten', fr:'Comptes multi-devises', es:'Cuentas multidivisa', pt:'Carteiras Multimoeda', it:'Conti Multivaluta', zh:'多币种钱包', ja:'マルチ通貨ウォレット', ko:'다중 통화 지갑', vi:'Ví Đa Tiền Tệ', tr:'Çoklu Döviz Cüzdanları', ru:'Мультивалютные счета' },
    'Transfer Between Accounts': { fa:'انتقال بین حساب‌ها', ar:'تحويل بين الحسابات', hi:'खातों के बीच ट्रांसफर', id:'Transfer Antar Rekening', de:'Umbuchung zwischen Konten', fr:'Virement entre comptes', es:'Transferencia entre cuentas', pt:'Transferência entre Contas', it:'Trasferimento tra Conti', zh:'账户间转账', ja:'口座間振替', ko:'계좌 간 이체', vi:'Chuyển khoản nội bộ', tr:'Hesaplar Arası Transfer', ru:'Перевод между счетами' },
    'Planned Bills & Subscriptions': { fa:'قبوض و اشتراک‌های دوره‌ای', ar:'الفواتير والاشتراكات المجدولة', hi:'नियोजित बिल और सब्सक्रिप्शन', id:'Tagihan & Langganan Rutin', de:'Geplante Zahlungen & Abos', fr:'Factures et abonnements', es:'Pagos y suscripciones', pt:'Contas e Assinaturas', it:'Bollette e Abbonamenti', zh:'周期账单与订阅', ja:'定期支払い・サブスク', ko:'정기 결제 및 구독', vi:'Hóa đơn & Gói định kỳ', tr:'Planlı Faturalar ve Abonelikler', ru:'Плановые счета и подписки' },
    'Split Transaction': { fa:'تقسیم تراکنش (چند دسته)', ar:'تقسيم المعاملة', hi:'लेनदेन विभाजित करें', id:'Bagi Transaksi (Split)', de:'Transaktion aufteilen', fr:'Diviser la transaction', es:'Dividir transacción', pt:'Dividir Transação', it:'Dividi Transazione', zh:'拆分交易', ja:'取引の分割', ko:'거래 분할', vi:'Chia nhỏ giao dịch', tr:'İşlemi Böl', ru:'Разделить операцию' },
    'Debt & Loan Payoff': { fa:'بدهی، طلب و تسویه وام', ar:'الديون وسداد القروض', hi:'कर्ज़ और लोन भुगतान', id:'Utang, Piutang & Cicilan', de:'Schulden & Tilgungsplaner', fr:'Dettes et remboursement', es:'Deudas y préstamos', pt:'Dívidas e Empréstimos', it:'Debiti e Prestiti', zh:'债务与贷款还款', ja:'ローン・借入返済', ko:'부채 및 대출 상환', vi:'Quản lý Nợ & Khoản vay', tr:'Borç ve Kredi Takibi', ru:'Долги и кредиты' },
    'Quick Templates & Auto-Rules': { fa:'قالب‌های سریع و قوانین خودکار', ar:'قوالب سريعة وقواعد تلقائية', hi:'क्विक टेम्पलेट और ऑटो-नियम', id:'Template Cepat & Aturan Otomatis', de:'Vorlagen & Auto-Regeln', fr:'Modèles et règles auto', es:'Plantillas y reglas auto', pt:'Modelos e Regras Auto', it:'Modelli e Regole Auto', zh:'快捷模板与自动规则', ja:'クイック登録と自動ルール', ko:'빠른 템플릿 및 자동 규칙', vi:'Mẫu nhanh & Quy tắc tự động', tr:'Hızlı Şablonlar ve Kurallar', ru:'Шаблоны и авто-правила' },
    'Warranty & Receipt Vault': { fa:'آرشیو گارانتی و رسیدها', ar:'خزنة الضمانات والإيصالات', hi:'वारंटी और रसीद वॉल्ट', id:'Arsip Garansi & Struk', de:'Garantie- & Beleg-Tresor', fr:'Coffre garanties et reçus', es:'Bóveda de garantías', pt:'Cofre de Garantias', it:'Archivio Garanzie', zh:'质保与收据库', ja:'保証書・レシート保管庫', ko:'보증서 및 영수증 보관함', vi:'Lưu trữ Bảo hành & Hóa đơn', tr:'Garanti ve Fiş Kasası', ru:'Гарантии и чеки' },
    'Country & Currency Pack': { fa:'بسته کشور و واحد پول', ar:'حزمة الدولة والعملة', hi:'देश और मुद्रा पैक', id:'Paket Negara & Mata Uang', de:'Land & Währung', fr:'Pays et devise', es:'País y moneda', pt:'País e Moeda', it:'Paese e Valuta', zh:'国家与货币包', ja:'国と通貨パック', ko:'국가 및 통화 팩', vi:'Gói Quốc gia & Tiền tệ', tr:'Ülke ve Para Birimi', ru:'Страна и валюта' },
    'Smart Insights': { fa:'تحلیل هوشمند هزینه‌ها', ar:'رؤى ذكية للإنفاق', hi:'स्मार्ट खर्च अंतर्दृष्टि', id:'Wawasan Keuangan Cerdas', de:'Smarte Ausgaben-Analyse', fr:'Analyses intelligentes', es:'Análisis inteligente', pt:'Insights Inteligentes', it:'Analisi Intelligente', zh:'智能消费洞察', ja:'スマート支出分析', ko:'스마트 지출 분석', vi:'Phân tích chi tiêu thông minh', tr:'Akıllı Harcama Analizi', ru:'Умная аналитика' },
    'Choose your country to adapt currency, tax rules (GST/VAT/PPN/IRS/ATO), invoice fields & retirement tools.': { fa:'کشور خود را انتخاب کنید تا واحد پول، قوانین مالیاتی، فاکتورها و ابزار بازنشستگی متناسب تنظیم شوند.', ar:'اختر دولتك لضبط العملة والضرائب وحقول الفواتير وأدوات التقاعد.', hi:'मुद्रा, कर नियम (GST/VAT/ITR), चालान और बचत उपकरण सेट करने के लिए अपना देश चुनें।', id:'Pilih negara Anda untuk menyesuaikan mata uang, aturan pajak (PPN/GST/VAT), faktur & pensiun.', de:'Wählen Sie Ihr Land für Währung, Steuern (MwSt/VAT), Rechnungen & Vorsorge.', fr:'Choisissez votre pays pour adapter devise, taxes (TVA/GST), factures et retraite.', es:'Elige tu país para adaptar moneda, impuestos (IVA/GST), facturas y pensión.', pt:'Escolha seu país para adaptar moeda, impostos, faturas e previdência.', it:'Scegli il tuo paese per adattare valuta, tasse (IVA), fatture e previdenza.', zh:'选择国家/地区以自动适配货币、税务、发票与养老金工具。', ja:'国を選択して通貨・税金・請求書・資産形成ツールを最適化します。', ko:'통화, 세금, 청구서 및 연금 도구를 맞추려면 국가를 선택하세요.', vi:'Chọn quốc gia để điều chỉnh tiền tệ, thuế (VAT/GST), hóa đơn & hưu trí.', tr:'Para birimi, vergi (KDV/VAT), fatura ve emeklilik araçlarını uyarlamak için ülkenizi seçin.', ru:'Выберите страну для настройки валюты, налогов, счетов и накоплений.' },
    'Search country or currency (e.g. India, Indonesia, EUR, Iran, Brazil)...': { fa:'جستجوی کشور یا واحد پول (مثلاً ایران، هند، اندونزی، یورو)...', ar:'ابحث عن دولة أو عملة (مثل الإمارات، السعودية، مصر، يورو)...', hi:'देश या मुद्रा खोजें (जैसे India, INR, Indonesia, EUR)...', id:'Cari negara atau mata uang (mis. Indonesia, IDR, India, EUR)...', de:'Land oder Währung suchen (z.B. Deutschland, EUR, CHF)...', fr:'Rechercher pays ou devise (ex. France, Canada, EUR)...', es:'Buscar país o moneda (ej. España, México, EUR)...', pt:'Buscar país ou moeda (ex. Brasil, BRL, EUR)...', it:'Cerca paese o valuta (es. Italia, EUR, USD)...', zh:'搜索国家或货币（例如：中国、日本、美元、欧元）...', ja:'国または通貨を検索（例：日本、JPY、USD）...', ko:'국가 또는 통화 검색 (예: 대한민국, KRW, USD)...', vi:'Tìm quốc gia hoặc tiền tệ (VD: Việt Nam, VND, USD)...', tr:'Ülke veya para birimi ara (örn. Türkiye, TRY, EUR)...', ru:'Поиск страны или валюты (например, EUR, USD, TRY)...' },
    'Also switch app language automatically to country default': { fa:'تغییر خودکار زبان برنامه به زبان پیش‌فرض کشور', ar:'تغيير لغة التطبيق تلقائياً إلى لغة الدولة', hi:'ऐप की भाषा स्वतः देश की डिफ़ॉल्ट भाषा में बदलें', id:'Ubah bahasa aplikasi otomatis sesuai negara', de:'App-Sprache automatisch an das Land anpassen', fr:'Changer automatiquement la langue selon le pays', es:'Cambiar automáticamente el idioma según el país', pt:'Alterar idioma do app automaticamente pelo país', it:'Cambia automaticamente la lingua in base al paese', zh:'自动将应用语言切换为该国家默认语言', ja:'アプリの言語も国のデフォルトに自動切替する', ko:'앱 언어도 국가 기본 언어로 자동 전환', vi:'Tự động chuyển ngôn ngữ theo quốc gia', tr:'Uygulama dilini otomatik olarak ülke diline çevir', ru:'Автоматически переключать язык под страну' },
    'Custom Currency / Tax Override (Optional — works for any country worldwide)': { fa:'تنظیم دستی واحد پول / مالیات (اختیاری — برای همه کشورهای جهان)', ar:'تخصيص العملة / الضريبة يدوياً (اختياري)', hi:'कस्टम मुद्रा / कर सेटिंग (वैकल्पिक)', id:'Atur Mata Uang / Pajak Kustom (Opsional)', de:'Benutzerdefinierte Währung / Steuer (Optional)', fr:'Devise / Taxe personnalisée (Optionnel)', es:'Moneda / Impuesto personalizado (Opcional)', pt:'Moeda / Imposto personalizado (Opcional)', it:'Valuta / Tassa personalizzata (Opzionale)', zh:'自定义货币 / 税率（可选）', ja:'カスタム通貨・税率設定（任意）', ko:'사용자 지정 통화 / 세율 (선택 사항)', vi:'Tùy chỉnh Tiền tệ / Thuế (Tùy chọn)', tr:'Özel Para Birimi / Vergi Oranı (İsteğe Bağlı)', ru:'Своя валюта / налог (необязательно)' },
    'Save Custom Settings': { fa:'ذخیره تنظیمات سفارشی', ar:'حفظ الإعدادات المخصصة', hi:'कस्टम सेटिंग सहेजें', id:'Simpan Pengaturan Kustom', de:'Eigene Einstellungen speichern', fr:'Enregistrer les réglages', es:'Guardar ajustes', pt:'Salvar configurações', it:'Salva impostazioni', zh:'保存自定义设置', ja:'カスタム設定を保存', ko:'사용자 설정 저장', vi:'Lưu cài đặt tùy chỉnh', tr:'Özel Ayarları Kaydet', ru:'Сохранить настройки' },
    'Reset Overrides': { fa:'بازنشانی به پیش‌فرض', ar:'إعادة ضبط الافتراضي', hi:'रीसेट करें', id:'Reset ke Default', de:'Zurücksetzen', fr:'Réinitialiser', es:'Restablecer', pt:'Redefinir', it:'Ripristina', zh:'恢复默认', ja:'リセット', ko:'초기화', vi:'Đặt lại mặc định', tr:'Sıfırla', ru:'Сбросить' },
    'Use Jalali (Shamsi) Persian Calendar Dates': { fa:'نمایش تاریخ‌های شمسی (جلالی)', ar:'استخدام التقويم الشمسي (الجلالي)', hi:'जلالी (फ़ारसी) कैलेंडर तिथियाँ उपयोग करें', id:'Gunakan Tanggal Kalender Jalali (Persia)', de:'Persischen Jalali-Kalender verwenden', fr:'Utiliser le calendrier persan (Jalali)', es:'Usar calendario persa (Jalali)', pt:'Usar calendário persa (Jalali)', it:'Usa calendario persiano (Jalali)', zh:'使用波斯历（太阳历）日期', ja:'イラン暦（ジャラーリー暦）を使用', ko:'이란 달력(잘랄리) 날짜 사용', vi:'Dùng lịch Ba Tư (Jalali)', tr:'Hicri Şemsi (Celali) Takvim Kullan', ru:'Использовать персидский календарь' },
    'Welcome to AuraFinance Global': { fa:'به AuraFinance جهانی خوش آمدید', ar:'مرحباً بك في AuraFinance العالمي', hi:'AuraFinance ग्लोबल में स्वागत है', id:'Selamat Datang di AuraFinance Global', de:'Willkommen bei AuraFinance Global', fr:'Bienvenue sur AuraFinance Global', es:'Bienvenido a AuraFinance Global', pt:'Bem-vindo ao AuraFinance Global', it:'Benvenuto in AuraFinance Global', zh:'欢迎使用 AuraFinance 全球版', ja:'AuraFinance グローバルへようこそ', ko:'AuraFinance 글로벌에 오신 것을 환영합니다', vi:'Chào mừng đến với AuraFinance Toàn cầu', tr:'AuraFinance Global’e Hoş Geldiniz', ru:'Добро пожаловать в AuraFinance Global' },
    'Change Country': { fa:'تغییر کشور', ar:'تغيير الدولة', hi:'देश बदलें', id:'Ganti Negara', de:'Land ändern', fr:'Changer de pays', es:'Cambiar país', pt:'Mudar país', it:'Cambia paese', zh:'切换国家', ja:'国を変更', ko:'국가 변경', vi:'Đổi quốc gia', tr:'Ülke Değiştir', ru:'Сменить страну' },
    'Open Wallet Pro': { fa:'باز کردن کیف‌پول حرفه‌ای', ar:'فتح المحفظة المتقدمة', hi:'वॉलेट प्रो खोलें', id:'Buka Dompet Pro', de:'Wallet Pro öffnen', fr:'Ouvrir Portefeuille Pro', es:'Abrir Billetera Pro', pt:'Abrir Carteira Pro', it:'Apri Portafoglio Pro', zh:'打开高级钱包', ja:'ウォレットProを開く', ko:'월렛 프로 열기', vi:'Mở Ví Pro', tr:'Cüzdan Pro’yu Aç', ru:'Открыть Кошелёк Pro' },
    'Budget': { fa:'بودجه', ar:'الميزانية', hi:'बजट', id:'Anggaran', de:'Budget', fr:'Budget', es:'Presupuesto', pt:'Orçamento', it:'Budget', zh:'预算', ja:'予算', ko:'예산', vi:'Ngân sách', tr:'Bütçe', ru:'Бюджет' },
    '/ day': { fa:'/ روز', ar:'/ يوم', hi:'/ दिन', id:'/ hari', de:'/ Tag', fr:'/ jour', es:'/ día', pt:'/ dia', it:'/ giorno', zh:'/ 天', ja:'/ 日', ko:'/ 일', vi:'/ ngày', tr:'/ gün', ru:'/ день' },
    'days left in month': { fa:'روز مانده تا پایان ماه', ar:'يوماً متبقياً في الشهر', hi:'दिन महीने में शेष', id:'hari tersisa bulan ini', de:'Tage im Monat übrig', fr:'jours restants ce mois', es:'días restantes del mes', pt:'dias restantes no mês', it:'giorni rimasti nel mese', zh:'天（本月剩余）', ja:'日（今月残り）', ko:'일 남음 (이번 달)', vi:'ngày còn lại trong tháng', tr:'gün kaldı (bu ay)', ru:'дн. до конца месяца' },
    'Multi-Wallet Total': { fa:'مجموع کیف‌پول‌ها', ar:'إجمالي المحافظ', hi:'कुल मल्टी-वॉलेट', id:'Total Semua Dompet', de:'Gesamt alle Konten', fr:'Total multi-comptes', es:'Total cuentas', pt:'Total Carteiras', it:'Totale Conti', zh:'多币种总资产', ja:'全ウォレット合計', ko:'전체 지갑 합계', vi:'Tổng các ví', tr:'Toplam Cüzdan', ru:'Итого по счетам' },
    '1-Tap Quick Log': { fa:'ثبت سریع با ۱ کلیک', ar:'تسجيل سريع بنقرة', hi:'1-टैप त्वरित लॉग', id:'Catat Cepat 1-Ketuk', de:'1-Klick Schnellbuchung', fr:'Saisie rapide 1-clic', es:'Registro rápido 1 toque', pt:'Registro rápido 1 toque', it:'Registrazione rapida', zh:'一键快捷记账', ja:'ワンタップ記録', ko:'원탭 빠른 기록', vi:'Ghi nhanh 1 chạm', tr:'Tek Tıkla Kaydet', ru:'Быстрая запись' },
    'Primary Currency': { fa:'واحد پول اصلی', ar:'العملة الأساسية', hi:'मुख्य मुद्रा', id:'Mata Uang Utama', de:'Hauptwährung', fr:'Devise principale', es:'Moneda principal', pt:'Moeda principal', it:'Valuta principale', zh:'主货币', ja:'基準通貨', ko:'기본 통화', vi:'Tiền tệ chính', tr:'Ana Para Birimi', ru:'Основная валюта' },
    'Add New Wallet / Account': { fa:'افزودن کیف‌پول / حساب جدید', ar:'إضافة محفظة / حساب جديد', hi:'नया वॉलेट / खाता जोड़ें', id:'Tambah Dompet / Rekening Baru', de:'Neues Konto hinzufügen', fr:'Ajouter un compte', es:'Añadir nueva cuenta', pt:'Adicionar Nova Carteira', it:'Aggiungi Nuovo Conto', zh:'添加新钱包 / 账户', ja:'新しい口座を追加', ko:'새 지갑 / 계좌 추가', vi:'Thêm Ví / Tài khoản mới', tr:'Yeni Cüzdan / Hesap Ekle', ru:'Добавить счёт' },
    'Add Wallet': { fa:'افزودن کیف‌پول', ar:'إضافة محفظة', hi:'वॉलेट जोड़ें', id:'Tambah Dompet', de:'Konto hinzufügen', fr:'Ajouter compte', es:'Añadir cuenta', pt:'Adicionar', it:'Aggiungi', zh:'添加钱包', ja:'口座を追加', ko:'지갑 추가', vi:'Thêm Ví', tr:'Cüzdan Ekle', ru:'Добавить счёт' },
    'From Account': { fa:'از حساب', ar:'من حساب', hi:'खाते से', id:'Dari Rekening', de:'Von Konto', fr:'Du compte', es:'Desde cuenta', pt:'Da conta', it:'Dal conto', zh:'转出账户', ja:'出金元口座', ko:'출금 계좌', vi:'Từ tài khoản', tr:'Gönderen Hesap', ru:'Со счёта' },
    'To Account': { fa:'به حساب', ar:'إلى حساب', hi:'खाते में', id:'Ke Rekening', de:'Auf Konto', fr:'Vers le compte', es:'Hacia cuenta', pt:'Para conta', it:'Al conto', zh:'转入账户', ja:'入金先口座', ko:'입금 계좌', vi:'Đến tài khoản', tr:'Alıcı Hesap', ru:'На счёт' },
    'Amount': { fa:'مبلغ', ar:'المبلغ', hi:'राशि', id:'Jumlah', de:'Betrag', fr:'Montant', es:'Importe', pt:'Valor', it:'Importo', zh:'金额', ja:'金額', ko:'금액', vi:'Số tiền', tr:'Tutar', ru:'Сумма' },
    'Transfer Now': { fa:'انجام انتقال', ar:'تحويل الآن', hi:'अभी ट्रांसफर करें', id:'Transfer Sekarang', de:'Jetzt umbuchen', fr:'Transférer', es:'Transferir ahora', pt:'Transferir agora', it:'Trasferisci ora', zh:'立即转账', ja:'今すぐ振替', ko:'지금 이체', vi:'Chuyển ngay', tr:'Şimdi Transfer Et', ru:'Перевести' },
    'Recent Transfers': { fa:'انتقال‌های اخیر', ar:'التحويلات الأخيرة', hi:'हाल के ट्रांसफर', id:'Riwayat Transfer', de:'Letzte Umbuchungen', fr:'Virements récents', es:'Transferencias recientes', pt:'Transferências Recentes', it:'Trasferimenti Recenti', zh:'最近转账记录', ja:'最近の振替履歴', ko:'최근 이체 내역', vi:'Chuyển khoản gần đây', tr:'Son Transferler', ru:'Последние переводы' },
    'Mark Paid': { fa:'ثبت پرداخت', ar:'تحديد كمدفوع', hi:'भुगतान दर्ज करें', id:'Tandai Lunas', de:'Als bezahlt markieren', fr:'Marquer payé', es:'Marcar pagado', pt:'Marcar pago', it:'Segna pagato', zh:'标记已付', ja:'支払済にする', ko:'결제 완료', vi:'Đánh dấu đã trả', tr:'Ödendi İşaretle', ru:'Отметить оплаченным' },
    'Paid this month': { fa:'این ماه پرداخت شده', ar:'مدفوع هذا الشهر', hi:'इस माह भुगतान किया', id:'Lunas bulan ini', de:'Diesen Monat bezahlt', fr:'Payé ce mois', es:'Pagado este mes', pt:'Pago este mês', it:'Pagato questo mese', zh:'本月已付', ja:'今月支払済', ko:'이번 달 결제 완료', vi:'Đã trả tháng này', tr:'Bu ay ödendi', ru:'Оплачено в этом месяце' },
    'Add Planned Bill': { fa:'افزودن قبض / اشتراک', ar:'إضافة فاتورة مجدولة', hi:'नियोजित बिल जोड़ें', id:'Tambah Tagihan Rutin', de:'Geplante Zahlung hinzufügen', fr:'Ajouter une facture', es:'Añadir pago programado', pt:'Adicionar Conta', it:'Aggiungi Bolletta', zh:'添加周期账单', ja:'定期支払いを追加', ko:'정기 결제 추가', vi:'Thêm hóa đơn định kỳ', tr:'Planlı Fatura Ekle', ru:'Добавить плановый счёт' },
    'Post Split to Ledger': { fa:'ثبت تقسیم در دفتر کل', ar:'ترحيل التقسيم للدفتر', hi:'विभाजन लेजर में जोड़ें', id:'Catat Split ke Buku Kas', de:'Aufteilung buchen', fr:'Enregistrer la division', es:'Guardar división', pt:'Lançar Divisão', it:'Registra Divisione', zh:'记入总账', ja:'分割して記帳', ko:'분할 거래 저장', vi:'Lưu vào Sổ giao dịch', tr:'Bölünmüş İşlemi Kaydet', ru:'Записать разделение' },
    'Add Split Row': { fa:'افزودن ردیف جدید', ar:'إضافة صف تقسيم', hi:'पंक्ति जोड़ें', id:'Tambah Baris Split', de:'Zeile hinzufügen', fr:'Ajouter une ligne', es:'Añadir fila', pt:'Adicionar linha', it:'Aggiungi riga', zh:'添加拆分行', ja:'行を追加', ko:'항목 추가', vi:'Thêm dòng chia', tr:'Satır Ekle', ru:'Добавить строку' },
    'Balanced!': { fa:'تراز شد!', ar:'متوازن!', hi:'संतुलित!', id:'Seimbang!', de:'Ausgeglichen!', fr:'Équilibré !', es:'¡Cuadrado!', pt:'Equilibrado!', it:'Bilanciato!', zh:'已平衡！', ja:'一致しました！', ko:'일치함!', vi:'Đã cân bằng!', tr:'Dengelendi!', ru:'Сходится!' },
    'Personal IOUs & Debts': { fa:'بدهی‌ها و طلب‌های شخصی', ar:'الديون والمستحقات الشخصية', hi:'व्यक्तिगत कर्ज़ और उधार', id:'Utang & Piutang Pribadi', de:'Schulden & Forderungen', fr:'Dettes et créances', es:'Deudas y préstamos', pt:'Dívidas e Empréstimos', it:'Debiti e Crediti', zh:'个人借贷与欠款', ja:'借入・貸付リスト', ko:'개인 채무 및 채권', vi:'Sổ Nợ & Cho vay', tr:'Kişisel Borç ve Alacaklar', ru:'Личные долги' },
    'I Owe': { fa:'بدهکارم', ar:'أدين به', hi:'मुझे देना है', id:'Saya Berutang', de:'Ich schulde', fr:'Je dois', es:'Debo', pt:'Eu devo', it:'Devo', zh:'我欠他人', ja:'借入', ko:'갚을 돈', vi:'Tôi nợ', tr:'Borcum', ru:'Я должен' },
    'Owed to Me': { fa:'طلبکارم', ar:'مستحق لي', hi:'मुझे लेना है', id:'Piutang Saya', de:'Mir geschuldet', fr:'On me doit', es:'Me deben', pt:'Me devem', it:'Mi devono', zh:'他人欠我', ja:'貸付', ko:'받을 돈', vi:'Người khác nợ tôi', tr:'Alacağım', ru:'Мне должны' },
    'Add Debt / IOU': { fa:'افزودن بدهی / طلب', ar:'إضافة دين / مستحق', hi:'कर्ज़ / उधार जोड़ें', id:'Tambah Utang / Piutang', de:'Eintrag hinzufügen', fr:'Ajouter dette / prêt', es:'Añadir deuda', pt:'Adicionar Dívida', it:'Aggiungi Debito', zh:'添加借贷记录', ja:'借入・貸付を追加', ko:'부채/채권 추가', vi:'Thêm khoản nợ', tr:'Borç / Alacak Ekle', ru:'Добавить долг' },
    'Loan / Credit Card Payoff Simulator': { fa:'شبیه‌ساز تسویه وام و کارت اعتباری', ar:'محاكي سداد القروض والبطاقات', hi:'लोन / क्रेडिट कार्ड भुगतान सिम्युलेटर', id:'Simulator Pelunasan Pinjaman & KPR', de:'Kredit- & Tilgungsrechner', fr:'Simulateur de remboursement', es:'Simulador de pago de deudas', pt:'Simulador de Quitação', it:'Simulatore Estinzione Prestito', zh:'贷款与信用卡还款模拟器', ja:'ローン・カード返済シミュレーター', ko:'대출 / 카드 상환 시뮬레이터', vi:'Mô phỏng Trả nợ / Thẻ tín dụng', tr:'Kredi ve Borç Ödeme Simülatörü', ru:'Калькулятор погашения кредита' },
    'Calculate Savings': { fa:'محاسبه صرفه‌جویی', ar:'حساب التوفير', hi:'बचत की गणना करें', id:'Hitung Penghematan', de:'Ersparnis berechnen', fr:'Calculer l’économie', es:'Calcular ahorro', pt:'Calcular Economia', it:'Calcola Risparmio', zh:'计算节省金额', ja:'節約額を計算', ko:'절감액 계산', vi:'Tính tiền tiết kiệm', tr:'Tasarrufu Hesapla', ru:'Рассчитать экономию' },
    'Auto-Categorization Rules': { fa:'قوانین دسته‌بندی خودکار', ar:'قواعد التصنيف التلقائي', hi:'ऑटो-कैटेगरी नियम', id:'Aturan Kategori Otomatis', de:'Auto-Kategorisierung', fr:'Règles de catégorisation', es:'Reglas automáticas', pt:'Regras Automáticas', it:'Regole Automatiche', zh:'自动分类规则', ja:'自動カテゴリ分類ルール', ko:'자동 분류 규칙', vi:'Quy tắc phân loại tự động', tr:'Otomatik Kategori Kuralları', ru:'Авто-категоризация' },
    'Add Rule': { fa:'افزودن قانون', ar:'إضافة قاعدة', hi:'नियम जोड़ें', id:'Tambah Aturan', de:'Regel hinzufügen', fr:'Ajouter règle', es:'Añadir regla', pt:'Adicionar Regra', it:'Aggiungi Regola', zh:'添加规则', ja:'ルールを追加', ko:'규칙 추가', vi:'Thêm quy tắc', tr:'Kural Ekle', ru:'Добавить правило' },
    'Universal Bank CSV Import': { fa:'ورود فایل CSV تمام بانک‌های جهان', ar:'استيراد كشف حساب CSV العالمي', hi:'यूनिवर्सल बैंक CSV आयात', id:'Impor Mutasi Bank CSV Universal', de:'Universeller Bank-CSV-Import', fr:'Import CSV bancaire universel', es:'Importar CSV bancario universal', pt:'Importar Extrato CSV Universal', it:'Importa CSV Bancario Universale', zh:'全球银行 CSV 账单导入', ja:'銀行CSVインポート', ko:'은행 CSV 일괄 가져오기', vi:'Nhập sao kê ngân hàng CSV', tr:'Evrensel Banka CSV İçe Aktar', ru:'Универсальный импорт CSV' },
    'Add Item Warranty': { fa:'افزودن گارانتی کالا', ar:'إضافة ضمان منتج', hi:'वारंटी जोड़ें', id:'Tambah Garansi Barang', de:'Garantie hinzufügen', fr:'Ajouter une garantie', es:'Añadir garantía', pt:'Adicionar Garantia', it:'Aggiungi Garanzia', zh:'添加商品质保', ja:'保証書を追加', ko:'보증서 추가', vi:'Thêm bảo hành sản phẩm', tr:'Garanti Ekle', ru:'Добавить гарантию' },
    'Expired': { fa:'منقضی شده', ar:'منتهي الصلاحية', hi:'समाप्त', id:'Kedaluwarsa', de:'Abgelaufen', fr:'Expiré', es:'Vencido', pt:'Expirado', it:'Scaduto', zh:'已过期', ja:'期限切れ', ko:'만료됨', vi:'Hết hạn', tr:'Süresi Doldu', ru:'Истекла' },
    'Overdue': { fa:'عقب‌افتاده', ar:'متأخر', hi:'बकाया', id:'Terlambat', de:'Überfällig', fr:'En retard', es:'Vencido', pt:'Atrasado', it:'Scaduto', zh:'已逾期', ja:'期限超過', ko:'연체', vi:'Quá hạn', tr:'Gecikmiş', ru:'Просрочено' },
    'Settle': { fa:'تسویه شد', ar:'تسوية', hi:'चुकता करें', id:'Lunas', de:'Begleichen', fr:'Régler', es:'Saldar', pt:'Quitar', it:'Salda', zh:'结清', ja:'完済', ko:'정산', vi:'Đã thanh toán', tr:'Kapat', ru:'Погасить' },
    'Reopen': { fa:'بازگشایی', ar:'إعادة فتح', hi:'फिर खोलें', id:'Buka Lagi', de:'Wieder öffnen', fr:'Rouvrir', es:'Reabrir', pt:'Reabrir', it:'Riapri', zh:'重新打开', ja:'再開', ko:'다시 열기', vi:'Mở lại', tr:'Yeniden Aç', ru:'Открыть снова' },
    'Business & Tax': { fa:'کسب‌وکار و مالیات', ar:'الأعمال والضرائب', hi:'व्यवसाय और कर', id:'Bisnis & Pajak', de:'Geschäft & Steuern', fr:'Entreprise & Impôts', es:'Negocios e Impuestos', pt:'Negócios e Impostos', it:'Business e Tasse', zh:'商业与税务', ja:'ビジネス・税金', ko:'비즈니스 및 세무', vi:'Kinh doanh & Thuế', tr:'İşletme ve Vergi', ru:'Бизнес и налоги' },
    'Tax Vault': { fa:'صندوق مالیات', ar:'خزنة الضرائب', hi:'टैक्स वॉल्ट', id:'Tabungan Pajak', de:'Steuer-Rücklage', fr:'Coffre fiscal', es:'Reserva fiscal', pt:'Reserva Fiscal', it:'Fondo Tasse', zh:'税务储备金', ja:'税金積立', ko:'세금 적립금', vi:'Quỹ dự phòng thuế', tr:'Vergi Kasası', ru:'Налоговый резерв' },
    'Retirement Vault': { fa:'صندوق بازنشستگی', ar:'خزنة التقاعد', hi:'रिटायरमेंट वॉल्ट', id:'Tabungan Pensiun', de:'Vorsorge-Rücklage', fr:'Coffre retraite', es:'Reserva pensión', pt:'Reserva Previdência', it:'Fondo Previdenza', zh:'养老储备金', ja:'老後積立', ko:'연금 적립금', vi:'Quỹ hưu trí', tr:'Emeklilik Kasası', ru:'Пенсионный резерв' },
    'Tax & VAT': { fa:'مالیات و ارزش افزوده', ar:'الضرائب وضريبة القيمة المضافة', hi:'टैक्स और GST', id:'Pajak & PPN', de:'Steuern & MwSt', fr:'Impôts & TVA', es:'Impuestos e IVA', pt:'Impostos', it:'Tasse e IVA', zh:'税务与增值税', ja:'税金・消費税', ko:'세금 및 부가세', vi:'Thuế & VAT', tr:'Vergi ve KDV', ru:'Налоги и НДС' },
    'Tax Toolkit': { fa:'ابزار مالیاتی و رانندگان', ar:'أدوات الضرائب والسائقين', hi:'टैक्स और ड्राइवर किट', id:'Alat Pajak & Driver', de:'Steuer-Toolkit', fr:'Outils fiscaux', es:'Kit fiscal', pt:'Kit Fiscal', it:'Strumenti Fiscali', zh:'财税工具箱', ja:'確定申告ツール', ko:'세무 도구함', vi:'Công cụ Thuế', tr:'Vergi Araçları', ru:'Налоговые инструменты' },
    'Care & Services': { fa:'خدمات و شیفت مراقبتی', ar:'فواتير الرعاية والخدمات', hi:'केयर और सेवा बिलिंग', id:'Layanan & Shift Jasa', de:'Pflege & Dienstleistung', fr:'Services à la personne', es:'Cuidados y servicios', pt:'Serviços e Plantões', it:'Assistenza e Servizi', zh:'护理与服务账单', ja:'介護・サービス請求', ko:'돌봄·서비스 청구', vi:'Dịch vụ & Ca làm', tr:'Bakım ve Hizmet', ru:'Услуги и смены' },
    'Retirement & Savings': { fa:'بازنشستگی و پس‌انداز', ar:'التقاعد والادخار', hi:'बचत और रिटायरमेंट', id:'Pensiun & Tabungan', de:'Rente & Vorsorge', fr:'Retraite & Épargne', es:'Pensión y Ahorro', pt:'Previdência e Poupança', it:'Previdenza e Risparmio', zh:'养老金与储蓄', ja:'老後・資産形成', ko:'연금 및 저축', vi:'Hưu trí & Tiết kiệm', tr:'Emeklilik ve Birikim', ru:'Пенсия и накопления' },
    'Dashboard': { id:'Beranda', ko:'대시보드', vi:'Tổng quan' },
    'Ledger': { id:'Buku Kas', ko:'거래 내역', vi:'Sổ giao dịch' },
    'Wallet Hub': { id:'Pusat Dompet', ko:'월렛 허브', vi:'Trung tâm Ví' },
    'Reconcile': { id:'Rekonsiliasi', ko:'은행 대조', vi:'Đối chiếu' },
    'Family & Partner': { id:'Keluarga & Pasangan', ko:'가족 및 파트너', vi:'Gia đình & Đối tác' },
    'Voice Invoices': { id:'Faktur Suara', ko:'음성 청구서', vi:'Hóa đơn Giọng nói' },
    'Business Suite': { id:'Paket Bisnis', ko:'비즈니스 스위트', vi:'Bộ Công cụ Kinh doanh' },
    'Investments': { id:'Investasi', ko:'투자', vi:'Đầu tư' },
    'Planning & Net Worth': { id:'Perencanaan & Kekayaan', ko:'자산 계획', vi:'Kế hoạch & Tài sản ròng' },
    'Settings': { id:'Pengaturan', ko:'설정', vi:'Cài đặt' },
    'Feedback': { id:'Masukan', ko:'피드백', vi:'Góp ý' },
    'Add Transaction': { id:'Tambah Transaksi', ko:'거래 추가', vi:'Thêm giao dịch' },
    'Save': { id:'Simpan', ko:'저장', vi:'Lưu' },
    'Cancel': { id:'Batal', ko:'취소', vi:'Hủy' },
    'Personal': { id:'Pribadi', ko:'개인', vi:'Cá nhân' },
    'Business': { id:'Bisnis', ko:'비즈니스', vi:'Kinh doanh' },
    'Safe-to-Spend': { id:'Aman Dibelanjakan', ko:'사용 가능 금액', vi:'An toàn để chi' },
    'Income Tax Vault': { id:'Tabungan Pajak', ko:'소득세 적립', vi:'Quỹ Thuế TNCN' },
    'Overview': { id:'Ringkasan', ko:'개요', vi:'Tổng quan' },
    'Wealth': { id:'Kekayaan', ko:'자산', vi:'Tài sản' },
    'System': { id:'Sistem', ko:'시스템', vi:'Hệ thống' }
  };

  // Accurate Gregorian -> Jalali (Persian/Shamsi) date converter for Iran users
  function toJalali(isoDateStr) {
    try {
      const clean = String(isoDateStr || '').slice(0, 10);
      const d = /^\d{4}-\d{2}-\d{2}$/.test(clean) ? new Date(clean + 'T12:00:00') : new Date();
      let gy = d.getFullYear(), gm = d.getMonth() + 1, gd = d.getDate();
      const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
      let jy = gy <= 1600 ? 0 : 979;
      gy -= gy <= 1600 ? 621 : 1600;
      const gy2 = gm > 2 ? gy + 1 : gy;
      let days = (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
      jy += 33 * Math.floor(days / 12053);
      days %= 12053;
      jy += 4 * Math.floor(days / 1461);
      days %= 1461;
      if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
      const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
      const jd = 1 + (days < 186 ? (days % 31) : ((days - 186) % 30));
      return `${jy}/${String(jm).padStart(2, '0')}/${String(jd).padStart(2, '0')}`;
    } catch (_) {
      return isoDateStr || '';
    }
  }

  function todayLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function detectCountryFromBrowser() {
    const params = new URLSearchParams(window.location.search || '');
    const q = (params.get('country') || params.get('region') || '').toUpperCase();
    if (q && COUNTRIES[q]) return q;

    const saved = (localStorage.getItem('aura_country_v1') || '').toUpperCase();
    if (saved && COUNTRIES[saved]) return saved;

    const host = (window.location.hostname || '').toLowerCase();
    if (host.includes('aurafinance-aus')) return 'AU';
    if (host.includes('aurafinance-usa')) return 'US';

    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      const lang = (navigator.language || '').toLowerCase();
      if (tz.startsWith('australia/')) return 'AU';
      if (tz.startsWith('asia/kolkata') || tz.startsWith('asia/calcutta') || lang.startsWith('hi') || lang === 'en-in') return 'IN';
      if (tz.startsWith('asia/jakarta') || tz.startsWith('asia/makassar') || tz.startsWith('asia/jayapura') || lang.startsWith('id')) return 'ID';
      if (tz.startsWith('asia/shanghai') || tz.startsWith('asia/chongqing') || tz.startsWith('asia/urumqi') || tz.startsWith('asia/hong_kong') || lang.startsWith('zh-cn') || lang.startsWith('zh-hans')) return 'CN';
      if (tz.startsWith('asia/karachi') || lang === 'en-pk') return 'PK';
      if (tz.startsWith('asia/dhaka')) return 'BD';
      if (tz.startsWith('america/sao_paulo') || tz.startsWith('america/fortaleza') || tz.startsWith('america/recife') || tz.startsWith('america/bahia') || tz.startsWith('america/manaus') || tz.startsWith('america/belem') || lang === 'pt-br') return 'BR';
      if (tz.startsWith('africa/lagos')) return 'NG';
      if (tz.startsWith('america/mexico_city') || tz.startsWith('america/monterrey') || tz.startsWith('america/cancun') || tz.startsWith('america/tijuana') || tz.startsWith('america/chihuahua') || lang === 'es-mx') return 'MX';
      if (tz.startsWith('asia/tokyo') || lang.startsWith('ja')) return 'JP';
      if (tz.startsWith('asia/manila') || lang === 'en-ph') return 'PH';
      if (tz.startsWith('asia/ho_chi_minh') || tz.startsWith('asia/saigon') || lang.startsWith('vi')) return 'VN';
      if (tz.startsWith('europe/berlin') || tz.startsWith('europe/vienna') || tz.startsWith('europe/zurich') || lang.startsWith('de')) return 'DE';
      if (tz.startsWith('europe/london') || tz.startsWith('europe/belfast') || lang === 'en-gb') return 'UK';
      // Canada — check ALL Canadian IANA zones & en-ca/fr-ca BEFORE generic america/ US fallback!
      if (lang === 'en-ca' || lang === 'fr-ca' ||
          /^america\/(toronto|vancouver|montreal|edmonton|winnipeg|halifax|st_johns|regina|moncton|whitehorse|yellowknife|iqaluit|glace_bay|dawson_creek|thunder_bay|swift_current|goose_bay|rankin_inlet)/.test(tz)) {
        return 'CA';
      }
      if (tz.startsWith('europe/paris') || tz.startsWith('europe/brussels') || lang.startsWith('fr')) return 'FR';
      if (tz.startsWith('europe/rome') || lang.startsWith('it')) return 'IT';
      if (tz.startsWith('europe/madrid') || lang.startsWith('es')) return 'ES';
      if (tz.startsWith('europe/istanbul') || tz.startsWith('asia/istanbul') || lang.startsWith('tr')) return 'TR';
      if (tz.startsWith('asia/tehran') || lang.startsWith('fa')) return 'IR';
      if (tz.startsWith('asia/dubai') || lang === 'ar-ae') return 'AE';
      if (tz.startsWith('asia/riyadh') || lang === 'ar-sa') return 'SA';
      if (tz.startsWith('asia/seoul') || lang.startsWith('ko')) return 'KR';
      if (tz.startsWith('pacific/auckland') || lang === 'en-nz') return 'NZ';
      if (tz.startsWith('europe/amsterdam') || tz.startsWith('europe/lisbon') || tz.startsWith('europe/dublin')) return 'DE';
      if (tz.startsWith('america/') || tz.startsWith('pacific/honolulu')) return 'US';
    } catch (_) {}
    return 'GLOBAL';
  }

  function getCustomOverrides() {
    try { return JSON.parse(localStorage.getItem('aura_country_custom_v1') || '{}') || {}; } catch (_) { return {}; }
  }

  function getActiveCountry() {
    const code = detectCountryFromBrowser();
    const base = COUNTRIES[code] || COUNTRIES.GLOBAL;
    const ov = getCustomOverrides();
    const useJalali = (ov && ov.useJalali !== undefined) ? !!ov.useJalali : !!base.supportsJalali;
    if (!ov || !Object.keys(ov).length) {
      return { ...base, useJalali };
    }
    const customCurr = (ov.customCurrencyCode || '').trim().toUpperCase();
    return {
      ...base,
      name: (ov.customName || '').trim() || base.name,
      currency: customCurr || base.currency,
      symbol: (ov.customSymbol || '').trim() || base.symbol,
      taxRate: ov.customTaxRate !== '' && ov.customTaxRate != null ? Number(ov.customTaxRate) : base.taxRate,
      mileageUnit: ov.customMileageUnit || base.mileageUnit,
      useJalali
    };
  }

  function getCurrencyMeta(currencyCodeOverride) {
    if (!currencyCodeOverride) return getActiveCountry();
    const code = String(currencyCodeOverride).toUpperCase();
    const active = getActiveCountry();
    if (active.currency === code) return active;
    const match = Object.values(COUNTRIES).find((x) => x.currency === code);
    if (match) return match;
    if (EXTRA_FX_CURRENCIES[code]) return EXTRA_FX_CURRENCIES[code];
    return {
      currency: code,
      symbol: code + ' ',
      locale: 'en-US',
      zeroDecimals: ['IDR', 'JPY', 'KRW', 'VND', 'IRT', 'PKR', 'NGN', 'BDT'].includes(code),
      fxToUsd: 1.0
    };
  }

  function getAllCurrencies() {
    const map = {};
    Object.values(COUNTRIES).forEach((c) => {
      if (!map[c.currency]) map[c.currency] = { currency: c.currency, symbol: c.crossSymbol || c.symbol, fxToUsd: c.fxToUsd, zeroDecimals: !!c.zeroDecimals };
    });
    Object.keys(EXTRA_FX_CURRENCIES).forEach((k) => {
      if (!map[k]) map[k] = EXTRA_FX_CURRENCIES[k];
    });
    return map;
  }

  function formatMoney(val, currencyCodeOverride = null, opts = {}) {
    const num = Number(val) || 0;
    const c = getCurrencyMeta(currencyCodeOverride);
    const uiLang = localStorage.getItem('aurastock_lang') || 'en';
    const sign = num < 0 ? '-' : '';
    const abs = Math.abs(num);
    const locale = c.locale || 'en-US';
    let formatted;
    try {
      formatted = c.zeroDecimals
        ? Math.round(abs).toLocaleString(locale)
        : abs.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } catch (_) {
      formatted = c.zeroDecimals
        ? Math.round(abs).toLocaleString('en-US')
        : abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    const useNativeAr = (uiLang === 'ar' && c.nativeSymbol);
    const sym = opts.crossCurrency && c.crossSymbol
      ? c.crossSymbol
      : (useNativeAr ? c.nativeSymbol : c.symbol);
    const pos = useNativeAr ? (c.nativeSymbolPosition || 'suffix') : (c.symbolPosition || 'prefix');
    if (pos === 'suffix') {
      return `${sign}${formatted} ${sym.trim()}`;
    }
    return `${sign}${sym}${formatted}`;
  }

  // Compact chart formatter so Rp 150,000,000 or 25,000,000 Toman never overflows SVG axis
  function formatShortMoney(val) {
    const num = Number(val) || 0;
    const c = getActiveCountry();
    const sign = num < 0 ? '-' : '';
    const abs = Math.abs(num);
    const sym = (c.symbolPosition === 'suffix') ? '' : c.symbol.trim();
    const suffixSym = (c.symbolPosition === 'suffix') ? '' : '';
    if (abs >= 1e9) return `${sign}${sym}${(abs / 1e9).toFixed(1)}B${suffixSym}`;
    if (abs >= 1e6) return `${sign}${sym}${(abs / 1e6).toFixed(1)}M${suffixSym}`;
    if (abs >= 1e3) return `${sign}${sym}${(abs / 1e3).toFixed(1)}k${suffixSym}`;
    return `${sign}${sym}${Math.round(abs)}${suffixSym}`;
  }

  // Round scaled demo numbers to clean, realistic local increments
  function smartRound(val, zeroDecimals) {
    const n = Number(val) || 0;
    if (n <= 0) return 0;
    if (!zeroDecimals && n < 100) return Math.round(n * 2) / 2;
    if (n < 500) return Math.round(n / 5) * 5;
    if (n < 5000) return Math.round(n / 50) * 50;
    if (n < 50000) return Math.round(n / 500) * 500;
    if (n < 500000) return Math.round(n / 5000) * 5000;
    if (n < 5000000) return Math.round(n / 50000) * 50000;
    return Math.round(n / 500000) * 500000;
  }

  function scaleFromUsd(usdAmount, country) {
    const c = country || getActiveCountry();
    const rate = c.fxToUsd || 1;
    return smartRound(usdAmount / rate, !!c.zeroDecimals);
  }

  function formatDisplayDate(isoDate) {
    const c = getActiveCountry();
    if (!isoDate) return '';
    if (c.useJalali) return toJalali(isoDate);
    return String(isoDate).slice(0, 10);
  }

  function tGlobal(enKey, langOverride) {
    const lang = langOverride || localStorage.getItem('aurastock_lang') || 'en';
    if (lang === 'en') return enKey;
    const entry = GLOBAL_I18N[enKey];
    if (entry && entry[lang]) return entry[lang];
    return enKey;
  }

  // Return localized sidebar label respecting user's UI language vs country pack
  function getLocalizedPackLabels(c, lang) {
    const uiLang = lang || localStorage.getItem('aurastock_lang') || 'en';
    const isNativeOrEn = (uiLang === 'en' || uiLang === c.defaultLang);
    if (c.code === 'AU') {
      return {
        useDefaultI18n: uiLang !== 'en',
        care: c.careModuleTitle,
        toolkit: c.toolkitTitle,
        tax: c.taxNavTitle,
        retire: c.retirementName,
        bizHeader: 'Australia Business & Tax'
      };
    }
    if (isNativeOrEn && uiLang === c.defaultLang) {
      return {
        useDefaultI18n: false,
        care: c.careModuleTitle,
        toolkit: c.toolkitTitle,
        tax: c.taxNavTitle,
        retire: c.retirementName,
        bizHeader: `${c.flag} ${c.name} · ${tGlobal('Business & Tax', uiLang)}`
      };
    }
    return {
      useDefaultI18n: false,
      care: uiLang === 'en' ? (c.defaultLang === 'en' ? c.careModuleTitle : `${c.name} Care & Services`) : tGlobal('Care & Services', uiLang),
      toolkit: uiLang === 'en' ? (c.defaultLang === 'en' ? c.toolkitTitle : `${c.name} Tax Toolkit`) : `${c.flag} ${tGlobal('Tax Toolkit', uiLang)}`,
      tax: uiLang === 'en' ? `${c.taxAuthority} · ${c.taxName}` : `${tGlobal('Tax & VAT', uiLang)} (${c.taxRate}%)`,
      retire: uiLang === 'en' ? (c.defaultLang === 'en' ? c.retirementName : `${c.retirementShort} / Retirement`) : tGlobal('Retirement & Savings', uiLang),
      bizHeader: `${c.flag} ${c.name} · ${tGlobal('Business & Tax', uiLang)}`
    };
  }

  // =========================================================================
  // UNIVERSAL BANK CSV PARSER (RFC-4180 + EU ; + IDR/EU 1.500.000,00 + Indian
  // 1,00,000.50 + Persian/Arabic digits + DB/CR + Date exclusion!)
  // =========================================================================
  function normalizeDigits(str) {
    return String(str || '')
      .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
  }

  function parseCsvRow(line, sep) {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === sep && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function looksLikeDateCell(raw) {
    const s = normalizeDigits(raw).trim();
    if (!s) return false;
    if (/^\d{4}[\/.\-]\d{1,2}[\/.\-]\d{1,2}/.test(s)) return true;
    if (/^\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}/.test(s)) return true;
    if (/^\d{1,2}[\-\s][A-Za-z]{3}[\-\s]\d{2,4}$/.test(s)) return true;
    return false;
  }

  function parseDateCell(raw) {
    const s = normalizeDigits(raw).trim();
    if (!s) return null;
    let m;
    // YYYY-MM-DD or YYYY/MM/DD or YYYY.MM.DD (ignore Jalali 13xx/14xx as ISO, keep fallback today)
    if ((m = s.match(/^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})/))) {
      const yr = parseInt(m[1], 10);
      if (yr >= 1990 && yr <= 2100) {
        return `${m[1]}-${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}`;
      }
      return todayLocal();
    }
    // DD/MM/YYYY or DD.MM.YYYY or MM/DD/YYYY
    if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/))) {
      let a = parseInt(m[1], 10);
      let b = parseInt(m[2], 10);
      let yr = parseInt(m[3], 10);
      if (yr < 100) yr += 2000;
      const c = getActiveCountry();
      let day = a, mon = b;
      if (c.code === 'US' && a <= 12 && b <= 31) { mon = a; day = b; }
      else if (b > 12 && a <= 12) { mon = a; day = b; }
      if (mon >= 1 && mon <= 12 && day >= 1 && day <= 31 && yr >= 1990 && yr <= 2100) {
        return `${yr}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      }
    }
    // DD-MMM-YYYY (e.g. 15-Jun-2026)
    const months = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12 };
    if ((m = s.match(/^(\d{1,2})[\-\s]([A-Za-z]{3})[\-\s](\d{2,4})$/))) {
      const mon = months[m[2].toLowerCase()];
      let yr = parseInt(m[3], 10);
      if (yr < 100) yr += 2000;
      if (mon) return `${yr}-${String(mon).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`;
    }
    return null;
  }

  function parseNumberCell(raw) {
    if (raw == null) return null;
    const orig = normalizeDigits(raw).trim();
    if (!orig || looksLikeDateCell(orig)) return null;
    // Reject pure long reference/account IDs (>= 10 digits with no punctuation/currency)
    if (/^\d{10,}$/.test(orig)) return null;

    let isNeg = false;
    let s = orig;
    if (/\b(dr|db|debit)\b/i.test(s)) isNeg = true;
    if (/^\(.*\)$/.test(s)) { isNeg = true; s = s.slice(1, -1); }
    // Strip currency symbols & letters (preserve decimal dots & commas!)
    s = s.replace(/د\.إ|تومان/g, '').replace(/[A-Za-z$€£¥₹₩₫₦₱৳₺﷼\s\u00A0]/g, '');
    if (!s || !/\d/.test(s)) return null;
    if (s.startsWith('-')) { isNeg = true; s = s.slice(1); }
    else if (s.startsWith('+')) { s = s.slice(1); }
    if (!/^[\d.,]+$/.test(s)) return null;

    const hasDot = s.includes('.');
    const hasComma = s.includes(',');
    if (hasDot && hasComma) {
      // Whichever appears last is the decimal separator
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
        // European / Indonesian / Turkish: 1.500.000,50
        s = s.replace(/\./g, '').replace(',', '.');
      } else {
        // US / UK / India: 1,00,000.50
        s = s.replace(/,/g, '');
      }
    } else if (hasComma) {
      const parts = s.split(',');
      // Single comma with 1-2 trailing digits => decimal comma (-45,90)
      if (parts.length === 2 && parts[1].length >= 1 && parts[1].length <= 2) {
        s = parts[0] + '.' + parts[1];
      } else {
        // Thousands separator (1,00,000 or 150,000)
        s = s.replace(/,/g, '');
      }
    } else if (hasDot) {
      const parts = s.split('.');
      // Multiple dots (1.500.000) or single dot followed by exactly 3 digits in zero-decimal / EU context (150.000)
      const c = getActiveCountry();
      if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3 && (c.zeroDecimals || ['DE', 'FR', 'ES', 'IT', 'TR', 'BR', 'ID', 'VN'].includes(c.code)))) {
        s = s.replace(/\./g, '');
      }
    }
    const num = parseFloat(s);
    if (!Number.isFinite(num) || num === 0) return null;
    return isNeg ? -Math.abs(num) : num;
  }

  function parseBankCsv(text) {
    const rawLines = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (rawLines.length < 2) return [];

    // Auto-detect delimiter from first 5 non-empty lines
    const sample = rawLines.slice(0, 6).join('\n');
    const semiCount = (sample.match(/;/g) || []).length;
    const commaCount = (sample.match(/,/g) || []).length;
    const tabCount = (sample.match(/\t/g) || []).length;
    const sep = tabCount > semiCount && tabCount > commaCount ? '\t' : (semiCount > commaCount ? ';' : ',');

    // Find header row (handles Indian/EU bank statements with metadata lines above header)
    let headerIdx = 0;
    let dateIdx = -1, descIdx = -1, amtIdx = -1, debitIdx = -1, creditIdx = -1, typeIdx = -1, balIdx = -1;
    for (let i = 0; i < Math.min(rawLines.length, 12); i++) {
      const cols = parseCsvRow(rawLines[i], sep).map((c) => c.toLowerCase());
      if (cols.length < 2) continue;
      const dI = cols.findIndex((c) => /date|datum|fecha|data|تاریخ|tanggal|날짜|ngày|日付/.test(c));
      const aI = cols.findIndex((c) => /amount|betrag|montant|importe|valor|importo|مبلغ|jumlah|금액|số tiền|金額/.test(c));
      const drI = cols.findIndex((c) => /debit|withdrawal|outflow|soll|keluar|بدهکار|출금/.test(c));
      const crI = cols.findIndex((c) => /credit|deposit|inflow|haben|masuk|بستانکار|입금/.test(c));
      if (dI !== -1 && (aI !== -1 || drI !== -1 || crI !== -1)) {
        headerIdx = i;
        dateIdx = dI;
        amtIdx = aI;
        debitIdx = drI;
        creditIdx = crI;
        descIdx = cols.findIndex((c) => /desc|narration|memo|merchant|payee|detail|particular|verwendungszweck|libell|keterangan|شرح|내용|nội dung/.test(c));
        typeIdx = cols.findIndex((c) => /^(type|dr\/cr|db\/cr|d\/c|mutasi)$/.test(c));
        balIdx = cols.findIndex((c) => /balance|saldo|مانده|잔액|số dư/.test(c));
        break;
      }
    }

    const startRow = (dateIdx !== -1 || amtIdx !== -1 || debitIdx !== -1) ? headerIdx + 1 : (looksLikeDateCell(parseCsvRow(rawLines[0], sep)[0]) ? 0 : 1);
    const results = [];
    const fallbackDate = todayLocal();

    for (let i = startRow; i < rawLines.length; i++) {
      const cols = parseCsvRow(rawLines[i], sep);
      if (cols.length < 2) continue;

      let txDate = null;
      if (dateIdx !== -1 && cols[dateIdx]) txDate = parseDateCell(cols[dateIdx]);
      if (!txDate) {
        for (let k = 0; k < cols.length; k++) {
          const parsed = parseDateCell(cols[k]);
          if (parsed) { txDate = parsed; break; }
        }
      }

      let amount = null;
      if (debitIdx !== -1 || creditIdx !== -1) {
        const dr = debitIdx !== -1 ? parseNumberCell(cols[debitIdx]) : null;
        const cr = creditIdx !== -1 ? parseNumberCell(cols[creditIdx]) : null;
        if (dr != null && Math.abs(dr) > 0) amount = -Math.abs(dr);
        else if (cr != null && Math.abs(cr) > 0) amount = Math.abs(cr);
      }
      if (amount == null && amtIdx !== -1) {
        amount = parseNumberCell(cols[amtIdx]);
      }
      if (amount == null) {
        // Fallback scan: skip date, balance, and description columns
        for (let k = 0; k < cols.length; k++) {
          if (k === dateIdx || k === balIdx || k === descIdx) continue;
          const n = parseNumberCell(cols[k]);
          if (n != null) { amount = n; break; }
        }
      }
      if (amount == null || !Number.isFinite(amount) || amount === 0) continue;

      // Apply DB/CR indicator column if present
      if (typeIdx !== -1 && cols[typeIdx]) {
        const flag = cols[typeIdx].toLowerCase();
        if (/^(db|dr|debit|d|out)$/.test(flag)) amount = -Math.abs(amount);
        else if (/^(cr|credit|c|in)$/.test(flag)) amount = Math.abs(amount);
      }

      let desc = (descIdx !== -1 && cols[descIdx]) ? cols[descIdx] : '';
      if (!desc) {
        desc = cols.find((v, idx) => idx !== dateIdx && idx !== amtIdx && idx !== debitIdx && idx !== creditIdx && idx !== balIdx && v.length > 2 && !looksLikeDateCell(v) && parseNumberCell(v) == null) || 'Bank Import';
      }

      results.push({
        description: desc.slice(0, 80),
        amount,
        date: txDate || fallbackDate
      });
    }
    return results;
  }

  window.AURA_COUNTRIES = COUNTRIES;
  window.AURA_GLOBAL_I18N = GLOBAL_I18N;
  window.AuraGlobal = {
    COUNTRIES,
    EXTRA_FX_CURRENCIES,
    getActiveCountry,
    getCurrencyMeta,
    getAllCurrencies,
    getCustomOverrides,
    getLocalizedPackLabels,
    saveCustomOverrides(ov) {
      try { localStorage.setItem('aura_country_custom_v1', JSON.stringify(ov || {})); } catch (_) {}
    },
    setCountry(code, autoSyncLang = false) {
      const key = COUNTRIES[code] ? code : 'GLOBAL';
      try { localStorage.setItem('aura_country_v1', key); } catch (_) {}
      if (autoSyncLang && COUNTRIES[key].defaultLang && typeof window.changeLanguage === 'function') {
        window.changeLanguage(COUNTRIES[key].defaultLang);
      }
      window.dispatchEvent(new CustomEvent('aura:country-changed', { detail: getActiveCountry() }));
    },
    formatMoney,
    formatShortMoney,
    scaleFromUsd,
    smartRound,
    formatDisplayDate,
    toJalali,
    todayLocal,
    parseBankCsv,
    t: tGlobal
  };
})();
