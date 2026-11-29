/**
 * KhedutRise Site-Wide Bilingual Engine (English <-> Gujarati)
 * - Supports explicit [data-en] / [data-gu] / [data-ph-en] / [data-ph-gu] attributes
 * - Automatically translates all static text nodes, form labels, buttons, inputs,
 *   dropdown options (preserving option values!), placeholders, and titles site-wide
 * - Fully reversible (stores exact original English via WeakMap & element dataset)
 */
(function () {
    'use strict';

    // Exact English (normalized whitespace) -> Gujarati dictionary across all 35 KhedutRise pages
    var DICT = {
        // ===== MASTER HEADER, NAV, AUTH, NOTIFICATIONS, PROFILE & FOOTER =====
        "Smart Farming. Better Future.": "સ્માર્ટ ખેતી. ઉજ્જવળ ભવિષ્ય.",
        "Empowering farmers with smarter technology, better markets and connected agricultural services.": "ખેડૂતોને આધુનિક ટેક્નોલોજી, શ્રેષ્ઠ બજાર અને કૃષિ સેવાઓથી સશક્ત બનાવવું.",
        "Home": "હોમ",
        "Marketplace": "બજાર",
        "APMC Rates": "APMC ભાવ",
        "Land Portal": "જમીન પોર્ટલ",
        "About Us": "અમારા વિશે",
        "Contact": "સંપર્ક",
        "Contact Us": "અમારો સંપર્ક કરો",
        "Dashboard": "ડેશબોર્ડ",
        "My Crops": "મારા પાક",
        "Sell Harvest": "પાક વેચો",
        "Tractor Rentals": "ટ્રેક્ટર ભાડે",
        "Tractors & Machinery": "ટ્રેક્ટર અને મશીનરી",
        "My Bookings": "મારા બુકિંગ",
        "Profile Settings": "પ્રોફાઇલ સેટિંગ્સ",
        "Profile": "પ્રોફાઇલ",
        "Profile & Settings": "પ્રોફાઇલ અને સેટિંગ્સ",
        "My Purchases": "મારી ખરીદી",
        "Order Tracking": "ઓર્ડર ટ્રેકિંગ",
        "Agri Services": "કૃષિ સેવાઓ",
        "Platform Management": "પ્લેટફોર્મ મેનેજમેન્ટ",
        "Analytics": "એનાલિટિક્સ",
        "Platform Analytics": "પ્લેટફોર્મ એનાલિટિક્સ",
        "Settings": "સેટિંગ્સ",
        "Login": "લોગિન",
        "Register": "નોંધણી",
        "LOGOUT": "લોગઆઉટ",
        "Logout": "લોગઆઉટ",
        "Notifications": "સૂચનાઓ",
        "Clear All": "બધું સાફ કરો",
        "All Caught Up!": "બધી સૂચનાઓ વાંચી લીધી!",
        "No new notifications": "કોઈ નવી સૂચના નથી",
        "No new notifications at this time.": "આ સમયે કોઈ નવી સૂચના નથી.",
        "KhedutRise Live Updates": "KhedutRise લાઇવ અપડેટ્સ",
        "Weather": "હવામાન",
        "New Listing": "નવી યાદી",
        "Today": "આજે",
        "2 hrs ago": "2 કલાક પહેલાં",
        "Cotton hits ₹7,250/Q": "કપાસ ₹7,250/ક્વિન્ટલ સુધી પહોંચ્યો",
        "Highest rate recorded at Gondal APMC yard today.": "આજે ગોંડલ APMC યાર્ડમાં સૌથી ઊંચો ભાવ નોંધાયો.",
        "View APMC Rates": "APMC ભાવ જુઓ",
        "Rain probability 78%": "વરસાદની શક્યતા 78%",
        "Rain expected tomorrow — complete groundnut irrigation early.": "આવતીકાલે વરસાદની શક્યતા — મગફળીનું પિયત વહેલું પૂરું કરો.",
        "Check Forecast": "હવામાન આગાહી જુઓ",
        "Premium Groundnut Grade A": "પ્રીમિયમ મગફળી ગ્રેડ A",
        "Newly listed harvest available by verified farmers in Rajkot.": "રાજકોટના ચકાસાયેલ ખેડૂતો દ્વારા નવો પાક ઉપલબ્ધ છે.",
        "Browse Market": "બજાર જુઓ",
        "Guest User": "મહેમાન વપરાશકર્તા",
        "Guest Preview Mode:": "મહેમાન પ્રીવ્યુ મોડ:",
        "Browsing Public Mode": "પબ્લિક બ્રાઉઝિંગ મોડ",
        "Verified Farmer": "ચકાસાયેલ ખેડૂત",
        "Verified Buyer": "ચકાસાયેલ ખરીદનાર",
        "Machinery Operator": "મશીનરી ઓપરેટર",
        "Super Administrator": "સુપર એડમિનિસ્ટ્રેટર",
        "Farmer Dashboard": "ખેડૂત ડેશબોર્ડ",
        "My Farm & Plots": "મારા ખેતર અને પ્લોટ",
        "Buyer Dashboard": "ખરીદનાર ડેશબોર્ડ",
        "My Wishlist": "મારી વિશલિસ્ટ",
        "Admin Portal Login": "એડમિન પોર્ટલ લોગિન",
        "Admin Dashboard": "એડમિન ડેશબોર્ડ",
        "Admin Login": "એડમિન લોગિન",
        "Register (Choose Role)": "નોંધણી (ભૂમિકા પસંદ કરો)",
        "About KhedutRise": "KhedutRise વિશે",
        "Help & Support": "મદદ અને સપોર્ટ",
        "Platform": "પ્લેટફોર્મ",
        "For Farmers": "ખેડૂતો માટે",
        "For Buyers": "ખરીદનારાઓ માટે",
        "APMC Live Market": "APMC લાઇવ બજાર",
        "Services": "સેવાઓ",
        "Soil Lab Testing": "માટી લેબ પરીક્ષણ",
        "Crop Insurance": "પાક વીમો અને હવામાન",
        "Company": "કંપની",
        "Our Mission": "અમારું મિશન",
        "Support": "સપોર્ટ",
        "Help Center": "હેલ્પ સેન્ટર",
        "FAQs": "વારંવાર પૂછાતા પ્રશ્નો",
        "Contact Support": "સપોર્ટનો સંપર્ક કરો",
        "© 2026 KhedutRise. All rights reserved.": "© 2026 KhedutRise. બધા અધિકારો અનામત.",
        "Privacy Policy": "ગોપનીયતા નીતિ",
        "Terms of Service": "સેવાની શરતો",
        "You are exploring this page in read-only mode. To perform actions, buy, sell, or book, please": "તમે આ પેજ રીડ-ઓન્લી મોડમાં જોઈ રહ્યા છો. ખરીદી, વેચાણ કે બુકિંગ કરવા માટે કૃપા કરીને",
        "Register (Choose Role)": "નોંધણી (ભૂમિકા પસંદ કરો)",
        "or": "અથવા",

        // ===== HOMEPAGE (Default.aspx) =====
        "Empowering Farmers.": "ખેડૂતોને સશક્ત બનાવો.",
        "Connecting Opportunities.": "તકોને જોડો.",
        "KhedutRise brings farmers, agricultural markets, products, land and essential services together in one connected platform.": "KhedutRise ખેડૂતો, કૃષિ બજારો, ઉત્પાદનો, જમીન અને આવશ્યક સેવાઓને એક જ પ્લેટફોર્મ પર જોડે છે.",
        "Get Started": "શરૂ કરો",
        "Explore Marketplace": "બજાર જુઓ",
        "About KhedutRise • Gujarat's Digital Agri Platform": "KhedutRise વિશે • ગુજરાતનું ડિજિટલ એગ્રી પ્લેટફોર્મ",
        "Empowering Gujarat's Agricultural Ecosystem": "ગુજરાતના કૃષિ ઇકોસિસ્ટમને સશક્ત બનાવો",
        "is a dedicated digital agri-commerce platform designed to connect farmers directly with wholesale buyers, transparent APMC market prices, farm machinery rentals, and verified agricultural land — ensuring fair pricing, zero middleman exploitation, and digital prosperity for every farmer.": "એ એક સમર્પિત ડિજિટલ એગ્રી-કોમર્સ પ્લેટફોર્મ છે જે ખેડૂતોને જથ્થાબંધ ખરીદનારાઓ, પારદર્શક APMC બજાર ભાવ, કૃષિ મશીનરી ભાડા અને ચકાસાયેલ ખેતીની જમીન સાથે સીધા જોડે છે — દરેક ખેડૂત માટે યોગ્ય ભાવ, શૂન્ય વચેટિયા શોષણ અને ડિજિટલ સમૃદ્ધિ સુનિશ્ચિત કરે છે.",
        "Farmers Onboarded": "નોંધાયેલા ખેડૂતો",
        "Across 33 Gujarat Districts": "ગુજરાતના 33 જિલ્લાઓમાં",
        "Products Listed": "યાદી થયેલ ઉત્પાદનો",
        "Cotton, Groundnut & Cumin": "કપાસ, મગફળી અને જીરું",
        "Live APMC Markets": "લાઇવ APMC બજારો",
        "Rajkot, Gondal, Unjha Mandis": "રાજકોટ, ગોંડલ, ઊંઝા યાર્ડ",
        "Tractor & Harvester Rentals": "ટ્રેક્ટર અને હાર્વેસ્ટર ભાડે",
        "Direct Farmer Trade": "ખેડૂતનો સીધો વેપાર",
        "Daily Mandi Updates": "દૈનિક મંડી ભાવ અપડેટ",
        "On-Demand Machinery": "માંગ મુજબ મશીનરી",
        "Verified Farm Listings": "ચકાસાયેલ ખેતી યાદીઓ",
        "Live APMC Rates": "લાઇવ APMC ભાવ",
        "Real-time market rates from Gujarat yards.": "ગુજરાતના માર્કેટ યાર્ડના તાજા ભાવ.",
        "Check APMC Rates >": "APMC ભાવ તપાસો >",
        "Farmer Marketplace": "ખેડૂત બજાર",
        "Direct trade platform for cotton, groundnut & seeds.": "કપાસ, મગફળી અને બિયારણના સીધા વેપારનું પ્લેટફોર્મ.",
        "Explore Crops >": "પાક જુઓ >",
        "Land Buy & Sell": "જમીન ખરીદ અને વેચાણ",
        "Verified agricultural land listings near highways.": "હાઇવે નજીકની ચકાસાયેલ ખેતીની જમીનની યાદી.",
        "View Land Listings >": "જમીન યાદી જુઓ >",

        // ===== AUTHENTICATION: LOGIN, SELECT ROLE, REGISTER, VERIFY OTP, FORGOT PASSWORD =====
        "KhedutRise Portal": "KhedutRise પોર્ટલ",
        "Welcome Back": "ફરી સ્વાગત છે",
        "Sign in securely to your KhedutRise account to access live APMC mandi rates, direct harvest contracts, tractor rentals, and escrow protection.": "તાજા APMC મંડી ભાવ, સીધા પાક કરાર, ટ્રેક્ટર ભાડે અને એસ્ક્રો સુરક્ષા મેળવવા સુરક્ષિત રીતે સાઇન ઇન કરો.",
        "Secure Role-Based Authentication": "સુરક્ષિત ભૂમિકા-આધારિત પ્રમાણીકરણ",
        "ACCOUNT SIGN IN": "એકાઉન્ટ સાઇન ઇન",
        "Sign In to": "સાઇન ઇન કરો:",
        "Enter your registered email and password to access your dashboard.": "તમારું ડેશબોર્ડ ખોલવા નોંધાયેલ ઇ-મેઇલ અને પાસવર્ડ દાખલ કરો.",
        "REGISTERED EMAIL ADDRESS": "નોંધાયેલ ઇ-મેઇલ સરનામું",
        "PASSWORD": "પાસવર્ડ",
        "Forgot Password?": "પાસવર્ડ ભૂલી ગયા?",
        "Remember my email on this device": "આ ઉપકરણ પર મારો ઇ-મેઇલ યાદ રાખો",
        "Sign In": "સાઇન ઇન",
        "Don't have an account yet?": "હજી સુધી એકાઉન્ટ નથી?",
        "Register as Farmer, Buyer or Operator →": "ખેડૂત, ખરીદનાર અથવા ઓપરેટર તરીકે નોંધો →",
        "Email address is required.": "ઇ-મેઇલ સરનામું જરૂરી છે.",
        "Please enter a valid email address.": "કૃપા કરીને માન્ય ઇ-મેઇલ સરનામું દાખલ કરો.",
        "Password is required.": "પાસવર્ડ જરૂરી છે.",

        "Account Required:": "એકાઉન્ટ જરૂરી છે:",
        "Please select your role below to register, or": "નોંધણી કરવા નીચે તમારી ભૂમિકા પસંદ કરો, અથવા",
        "Sign In to your existing account": "તમારા હાલના એકાઉન્ટમાં સાઇન ઇન કરો",
        "to proceed.": "આગળ વધવા માટે.",
        "How would you like to use": "તમે કઈ રીતે ઉપયોગ કરવા માંગો છો:",
        "Choose your customized workspace configuration to proceed onboarding.": "આગળ વધવા માટે તમારું કાર્યક્ષેત્ર (ભૂમિકા) પસંદ કરો.",
        "FARMER": "ખેડૂત",
        "Manage your farm, sell your produce and, access agricultural markets and services.": "તમારા ખેતરનું સંચાલન કરો, પાક વેચો અને કૃષિ બજાર તથા સેવાઓ મેળવો.",
        "• Farm Management & Soil Profiles": "• ખેતર વ્યવસ્થાપન અને માટી પ્રોફાઇલ",
        "• APMC Live Rates & Weather Alerts": "• APMC લાઇવ ભાવ અને હવામાન એલર્ટ",
        "• Land Listings & Tractor Bookings": "• જમીન યાદીઓ અને ટ્રેક્ટર બુકિંગ",
        "Register as Farmer": "ખેડૂત તરીકે નોંધો",
        "BUYER": "ખરીદનાર",
        "Discover and purchase agricultural products directly, from verified farmers.": "ચકાસાયેલ ખેડૂતો પાસેથી સીધા કૃષિ ઉત્પાદનો શોધો અને ખરીદો.",
        "• Browse Cotton & Groundnut Catalogs": "• કપાસ અને મગફળીના કેટલોગ જુઓ",
        "• Secure Escrow Checkout System": "• સુરક્ષિત એસ્ક્રો ચેકઆઉટ સિસ્ટમ",
        "• Direct Farmers Chat Integration": "• ખેડૂતો સાથે સીધો સંપર્ક",
        "Register as Buyer": "ખરીદનાર તરીકે નોંધો",
        "OPERATOR": "ઓપરેટર",
        "Provide tractor & equipment services to local farmers.": "સ્થાનિક ખેડૂતોને ટ્રેક્ટર અને કૃષિ સાધનોની સેવા આપો.",
        "• Machinery Rent Listings Creation": "• મશીનરી ભાડાની યાદી બનાવો",
        "• Track Active Service Bookings": "• સક્રિય સેવા બુકિંગ ટ્રેક કરો",
        "• Verified Payouts & Earnings Log": "• ચકાસાયેલ ચુકવણી અને કમાણી વિગતો",
        "Register as Operator": "ઓપરેટર તરીકે નોંધો",
        "Already have a KhedutRise account?": "પહેલેથી KhedutRise એકાઉન્ટ છે?",
        "Sign In Here →": "અહીં સાઇન ઇન કરો →",
        "Sign In to your account": "તમારા એકાઉન્ટમાં સાઇન ઇન કરો",
        "Already registered?": "પહેલેથી નોંધાયેલ છો?",

        "Farmer Registration": "ખેડૂત નોંધણી",
        "STEP 1 OF 2 • PROFILE CREATION": "પગલું 1 / 2 • પ્રોફાઇલ માહિતી",
        "Create Your Farmer Account": "તમારું ખેડૂત એકાઉન્ટ બનાવો",
        "Please fill in your authentic farming details. All fields marked with": "તમારી સાચી ખેતીની વિગતો ભરો.",
        "are required.": "ચિહ્નિત વિગતો ફરજિયાત છે.",
        "Sell crops directly at fair APMC rates, rent modern tractors, and get soil test advisories.": "યોગ્ય APMC ભાવે સીધો પાક વેચો, આધુનિક ટ્રેક્ટર ભાડે લો અને માટી પરીક્ષણ સલાહ મેળવો.",
        "Zero middleman commission": "શૂન્ય વચેટિયા કમિશન",
        "Live APMC Mandi updates": "લાઇવ APMC મંડી અપડેટ્સ",
        "Guaranteed escrow payments": "સુરક્ષિત એસ્ક્રો ચુકવણી",
        "FULL NAME": "પૂરું નામ",
        "Full name is required.": "પૂરું નામ જરૂરી છે.",
        "MOBILE NUMBER": "મોબાઇલ નંબર",
        "Mobile number is required.": "મોબાઇલ નંબર જરૂરી છે.",
        "Please enter a valid 10-digit Indian mobile number.": "કૃપા કરીને માન્ય 10-અંકનો ભારતીય મોબાઇલ નંબર દાખલ કરો.",
        "PRIMARY CROP": "મુખ્ય પાક",
        "Primary crop is required.": "મુખ્ય પાક જરૂરી છે.",
        "FARM AREA (ACRES)": "ખેતરનું ક્ષેત્રફળ (એકર)",
        "Farm area is required.": "ખેતરનું ક્ષેત્રફળ જરૂરી છે.",
        "CREATE PASSWORD": "પાસવર્ડ બનાવો",
        "CONFIRM PASSWORD": "પાસવર્ડની પુષ્ટિ કરો",
        "Please confirm password.": "કૃપા કરીને પાસવર્ડની પુષ્ટિ કરો.",
        "Passwords do not match.": "પાસવર્ડ મળતા નથી.",
        "FARMING INTERESTS & SERVICES": "ખેતીની રુચિ અને સેવાઓ",
        "Sell Harvest": "પાક વેચવો",
        "Check APMC Mandi Rates": "APMC મંડી ભાવ તપાસવા",
        "Tractor & Harvester Booking": "ટ્રેક્ટર અને હાર્વેસ્ટર બુકિંગ",
        "LAND 7/12 ROR / AADHAAR VERIFICATION (OPTIONAL)": "જમીન 7/12 ઉતારો / આધાર ચકાસણી (વૈકલ્પિક)",
        "Upload 7/12 land document or government ID for verified farmer badge": "ચકાસાયેલ ખેડૂત બેજ માટે 7/12 દસ્તાવેજ અથવા સરકારી ID અપલોડ કરો",
        "EMAIL VERIFICATION": "ઇ-મેઇલ ચકાસણી",
        "Enter your email address. We will send a 6-digit OTP to verify it before creating your account.": "તમારું ઇ-મેઇલ દાખલ કરો. એકાઉન્ટ બનાવતા પહેલાં ચકાસણી માટે 6-અંકનો OTP મોકલીશું.",
        "Send OTP": "OTP મોકલો",
        "Send OTP to Email": "ઇ-મેઇલ પર OTP મોકલો",
        "Verify OTP": "OTP ચકાસો",
        "Create Farmer Account": "ખેડૂત એકાઉન્ટ બનાવો",
        "Email verified successfully!": "ઇ-મેઇલ સફળતાપૂર્વક ચકાસાયો!",
        "Email verified successfully! You can now create your account.": "ઇ-મેઇલ સફળતાપૂર્વક ચકાસાયો! હવે તમે તમારું એકાઉન્ટ બનાવી શકો છો.",

        "Buyer & Trader Portal": "ખરીદનાર અને વેપારી પોર્ટલ",
        "Source Direct from Farmers": "ખેડૂતો પાસેથી સીધી ખરીદી કરો",
        "Connect directly with verified Gujarati farmers. Secure transparent wholesale crop contracts with escrow security.": "ગુજરાતના ચકાસાયેલ ખેડૂતો સાથે સીધા જોડાઓ અને એસ્ક્રો સુરક્ષા સાથે પારદર્શક જથ્થાબંધ ખરીદી કરો.",
        "Verified harvest grade testing": "ચકાસાયેલ પાક ગુણવત્તા પરીક્ષણ",
        "Integrated farm logistics": "એકીકૃત કૃષિ લોજિસ્ટિક્સ",
        "Automated GST invoices": "ઓટોમેટેડ GST બિલ",
        "STEP 1 OF 2 • COMMERCIAL BUYER ONBOARDING": "પગલું 1 / 2 • ખરીદનાર નોંધણી",
        "Create Your Buyer Account": "તમારું ખરીદનાર એકાઉન્ટ બનાવો",
        "CONTACT / TRADER NAME": "સંપર્ક / વેપારીનું નામ",
        "BUSINESS MOBILE NUMBER": "વ્યવસાય મોબાઇલ નંબર",
        "BUSINESS EMAIL": "વ્યવસાય ઇ-મેઇલ",
        "BUSINESS TYPE": "વ્યવસાયનો પ્રકાર",
        "Select Business Type": "વ્યવસાયનો પ્રકાર પસંદ કરો",
        "Grain Wholesaler": "અનાજ જથ્થાબંધ વેપારી",
        "Oil & Pulse Miller": "તેલ અને કઠોળ મિલર",
        "Food Processing Industry": "ફૂડ પ્રોસેસિંગ ઉદ્યોગ",
        "Agricultural Exporter": "કૃષિ નિકાસકાર",
        "Retail Chain": "રિટેલ ચેઇન",
        "COMMODITIES OF INTEREST": "ખરીદી માટેના પાક",
        "GSTIN / APMC LICENSE NO": "GSTIN / APMC લાઇસન્સ નં.",
        "VERIFY BUSINESS EMAIL": "વ્યવસાય ઇ-મેઇલ ચકાસો",
        "Create Buyer Account": "ખરીદનાર એકાઉન્ટ બનાવો",

        "Machinery Registry": "મશીનરી રજિસ્ટ્રી",
        "Operator Registry": "ઓપરેટર રજિસ્ટ્રી",
        "List your tractors, rotavators, and harvesters. Connect with nearby farmers needing field services.": "તમારા ટ્રેક્ટર, રોટાવેટર અને હાર્વેસ્ટરની યાદી મૂકો અને નજીકના ખેડૂતો સાથે જોડાઓ.",
        "Targeted local village radius": "સ્થાનિક ગામડાઓમાં સેવા વિસ્તાર",
        "Direct booking schedules": "સીધું બુકિંગ શેડ્યૂલ",
        "Fair hourly or per-acre earnings": "કલાક કે એકર મુજબ યોગ્ય કમાણી",
        "STEP 1 OF 2 • MACHINERY OPERATOR ONBOARDING": "પગલું 1 / 2 • મશીનરી ઓપરેટર નોંધણી",
        "Register as Machinery Operator": "મશીનરી ઓપરેટર તરીકે નોંધો",
        "OPERATOR FULL NAME": "ઓપરેટરનું પૂરું નામ",
        "EQUIPMENT / TRACTOR MODEL": "સાધન / ટ્રેક્ટર મોડલ",
        "HOURLY RENTAL RATE (INR)": "કલાક દીઠ ભાડાનો દર (₹)",
        "ATTACHMENTS AVAILABLE": "ઉપલબ્ધ સાધનો / ઓજારો",
        "SERVICE VILLAGE RADIUS": "સેવા વિસ્તાર (ગામ/કિમી)",
        "DRIVER LICENSE & TRACTOR RC (OPTIONAL)": "ડ્રાઇવિંગ લાઇસન્સ અને ટ્રેક્ટર RC (વૈકલ્પિક)",
        "Create Operator Account": "ઓપરેટર એકાઉન્ટ બનાવો",

        "Email Verification": "ઇ-મેઇલ ચકાસણી",
        "Step 2 of 2 • Two-Step Security Authentication": "પગલું 2 / 2 • સુરક્ષા ચકાસણી",
        "We have sent a 6-digit verification code to:": "અમે 6-અંકનો ચકાસણી કોડ અહીં મોકલ્યો છે:",
        "Enter 6-Digit Verification Code": "6-અંકનો ચકાસણી કોડ દાખલ કરો",
        "Verify & Complete": "ચકાસો અને પૂર્ણ કરો",
        "Didn't receive the email?": "ઇ-મેઇલ મળ્યો નથી?",
        "Resend Verification Code": "ચકાસણી કોડ ફરી મોકલો",
        "Back to Sign In": "સાઇન ઇન પર પાછા જાઓ",

        "Password Recovery": "પાસવર્ડ પુનઃપ્રાપ્તિ",
        "Secure Email OTP Verification": "સુરક્ષિત ઇ-મેઇલ OTP ચકાસણી",
        "Forgot Your Password?": "પાસવર્ડ ભૂલી ગયા છો?",
        "Enter your registered email address below. We'll send you a 6-digit verification code to securely reset your password.": "તમારો નોંધાયેલ ઇ-મેઇલ દાખલ કરો. પાસવર્ડ રીસેટ કરવા અમે 6-અંકનો OTP મોકલીશું.",
        "Send Verification Code": "ચકાસણી કોડ મોકલો",
        "Remember your password? Back to Sign In": "પાસવર્ડ યાદ આવી ગયો? સાઇન ઇન પર જાઓ",
        "Verification Code Sent": "ચકાસણી કોડ મોકલાઈ ગયો",
        "We have sent a 6-digit password reset code to:": "અમે 6-અંકનો પાસવર્ડ રીસેટ કોડ અહીં મોકલ્યો છે:",
        "Enter 6-Digit Code": "6-અંકનો કોડ દાખલ કરો",
        "NEW PASSWORD": "નવો પાસવર્ડ",
        "CONFIRM NEW PASSWORD": "નવા પાસવર્ડની પુષ્ટિ કરો",
        "Verify & Update Password": "ચકાસો અને પાસવર્ડ અપડેટ કરો",
        "Didn't receive the code?": "કોડ મળ્યો નથી?",
        "Cancel and return to Sign In": "રદ કરો અને સાઇન ઇન પર જાઓ",

        // ===== MARKETPLACE, PRODUCT DETAILS, APMC, LAND PORTAL =====
        "Agricultural Marketplace": "કૃષિ બજાર",
        "Browse Agricultural Marketplace": "કૃષિ બજાર જુઓ",
        "Direct procurement from verified farmers across Gujarat APMCs — 0% middlemen commission.": "ગુજરાતના ચકાસાયેલ ખેડૂતો પાસેથી સીધી ખરીદી — 0% વચેટિયા કમિશન.",
        "COMMODITY CATEGORY": "પાકની શ્રેણી",
        "All Crops": "બધા પાક",
        "Cotton": "કપાસ",
        "Groundnut": "મગફળી",
        "Wheat": "ઘઉં",
        "Vegetables": "શાકભાજી",
        "Spices (Cumin)": "મસાલા (જીરું)",
        "SORT BY PRICE": "ભાવ પ્રમાણે ગોઠવો",
        "Latest Listings First": "નવી યાદી પહેલા",
        "Price: Low to High": "ભાવ: ઓછાથી વધુ",
        "Price: High to Low": "ભાવ: વધુથી ઓછા",
        "Filter Products": "પાક ફિલ્ટર કરો",
        "Apply Filter": "ફિલ્ટર લાગુ કરો",
        "Buy Now": "હવે ખરીદો",
        "View Details": "વિગતો જુઓ",
        "Available:": "ઉપલબ્ધ:",
        "Quintals": "ક્વિન્ટલ",
        "/ Quintal": "/ ક્વિન્ટલ",
        "Verified": "ચકાસાયેલ",
        "Loading Listings...": "યાદી લોડ થઈ રહી છે...",
        "No Crop Listings Found": "કોઈ પાક યાદી મળી નથી",

        "Product Details": "ઉત્પાદનની વિગતો",
        "VERIFIED FARMER SELLER": "ચકાસાયેલ ખેડૂત વિક્રેતા",
        "AVAILABLE STOCK": "ઉપલબ્ધ જથ્થો",
        "PRICE PER QUINTAL": "ક્વિન્ટલ દીઠ ભાવ",
        "QUALITY GRADE": "ગુણવત્તા ગ્રેડ",
        "Order & Purchase Request": "ઓર્ડર અને ખરીદી વિનંતી",
        "PURCHASE QUANTITY (Q)": "ખરીદી જથ્થો (ક્વિન્ટલ)",
        "DELIVERY DESTINATION / ADDRESS": "ડિલિવરી સરનામું",
        "PAYMENT METHOD": "ચુકવણીની રીત",
        "Confirm Purchase & Place Order": "ખરીદીની પુષ્ટિ કરો અને ઓર્ડર આપો",
        "KhedutRise Escrow Protection": "KhedutRise એસ્ક્રો સુરક્ષા",
        "Payments are held securely in Escrow until you confirm crop physical arrival and quality inspection.": "પાકની ડિલિવરી અને ગુણવત્તા ચકાસણી ન થાય ત્યાં સુધી તમારી ચુકવણી એસ્ક્રોમાં સુરક્ષિત રહે છે.",
        "Product Listing Not Found": "ઉત્પાદન યાદી મળી નથી",

        "Live APMC Market Rates": "લાઇવ APMC બજાર ભાવ",
        "Track real-time bidding rates across regulated Gujarat mandis.": "ગુજરાતના નિયંત્રિત APMC યાર્ડના લાઇવ હરાજી ભાવ ટ્રેક કરો.",
        "SWITCH GUJARAT APMC MANDI YARD:": "ગુજરાત APMC માર્કેટ યાર્ડ બદલો:",
        "Search commodity (e.g. Groundnut)...": "પાક શોધો (દા.ત. મગફળી)...",
        "Today's Live Commodity Auction Rates": "આજના લાઇવ પાક હરાજી ભાવ",
        "COMMODITY": "પાક / કોમોડિટી",
        "MARKET YARD": "માર્કેટ યાર્ડ",
        "VARIETY / GRADE": "જાત / ગ્રેડ",
        "MIN PRICE": "લઘુત્તમ ભાવ",
        "MAX PRICE": "મહત્તમ ભાવ",
        "MODAL / AVG": "સરેરાશ ભાવ",
        "ARRIVALS (TONS)": "આવક (ટન)",
        "View Market Details": "બજાર વિગતો જુઓ",
        "Reset": "રીસેટ",

        "Agricultural Land Marketplace": "ખેતીની જમીન ખરીદ-વેચાણ પોર્ટલ",
        "Discover fertile agricultural land or list your own property.": "ફળદ્રુપ ખેતીની જમીન શોધો અથવા તમારી જમીનની યાદી પ્રકાશિત કરો.",
        "Post Agricultural Land Listing": "ખેતીની જમીનની યાદી મૂકો",
        "PROPERTY TITLE": "જમીનનું શીર્ષક",
        "AREA (ACRES)": "ક્ષેત્રફળ (એકર)",
        "AREA IN ACRES": "એકરમાં ક્ષેત્રફળ",
        "EXPECTED PRICE": "અપેક્ષિત કિંમત",
        "SOIL TYPE": "જમીનનો પ્રકાર",
        "WATER SOURCE": "પાણીનો સ્ત્રોત",
        "LOCATION / TALUKA": "સ્થળ / તાલુકો",
        "Publish Land Listing": "જમીન યાદી પ્રકાશિત કરો",
        "Available Farmland Listings": "ઉપલબ્ધ ખેતીની જમીન",
        "Contact Owner": "માલિકનો સંપર્ક કરો",
        "List Your Land": "તમારી જમીન મૂકો",
        "No Farmland Listings Found": "કોઈ ખેતીની જમીનની યાદી મળી નથી",

        // ===== TRACTOR RENTALS, BOOKING CONFIRM, AGRI SERVICES, WEATHER, COMMUNITY =====
        "Rent Verified High-HP Tractors & Harvesters": "ચકાસાયેલ ટ્રેક્ટર અને હાર્વેસ્ટર ભાડે લો",
        "Find reliable high-horsepower tractors, harvesters, and implements from verified local owners.": "સ્થાનિક ચકાસાયેલ માલિકો પાસેથી વિશ્વસનીય ટ્રેક્ટર અને કૃષિ સાધનો મેળવો.",
        "Search Equipment": "સાધન શોધો",
        "Book Rental Now": "હવે ભાડે બુક કરો",
        "Book Now": "બુક કરો",
        "Available Attachments": "ઉપલબ્ધ સાધનો",
        "Common Tractor Attachments": "સામાન્ય ટ્રેક્ટર ઓજારો",
        "/ Hour": "/ કલાક",
        "Operator & Equipment Guarantee": "ઓપરેટર અને સાધનની ખાતરી",
        "Machinery Booking Confirmation": "મશીનરી બુકિંગ પુષ્ટિ",
        "Confirm your schedule, field address, and payment method.": "તમારો સમય, ખેતરનું સરનામું અને ચુકવણી રીત કન્ફર્મ કરો.",
        "DURATION (HOURS)": "સમયગાળો (કલાક)",
        "FARM DELIVERY ADDRESS": "ખેતરનું સરનામું",
        "Confirm Booking": "બુકિંગ કન્ફર્મ કરો",
        "Estimated Total": "અંદાજિત કુલ રકમ",

        "Soil Testing & Agri Services": "માટી પરીક્ષણ અને કૃષિ સેવાઓ",
        "Get essential services to manage your farm efficiently.": "તમારા ખેતરના અસરકારક સંચાલન માટે જરૂરી કૃષિ સેવાઓ મેળવો.",
        "Request Agri Service": "કૃષિ સેવા વિનંતી કરો",
        "SELECT SERVICE": "સેવા પસંદ કરો",
        "FARMER / CONTACT NAME": "ખેડૂત / સંપર્ક નામ",
        "PREFERRED VISIT DATE & LOCATION": "પસંદગીની તારીખ અને સ્થળ",
        "Confirm Service Request": "સેવા વિનંતી કન્ફર્મ કરો",
        "GPS Farmland Boundary Survey": "GPS ખેતર સીમા માપણી",
        "Digital Soil Testing Service": "ડિજિટલ માટી પરીક્ષણ સેવા",
        "Irrigation Setup": "પિયત વ્યવસ્થા સેટઅપ",

        "Upcoming 3-Day Agro Forecast": "આગામી 3-દિવસની કૃષિ હવામાન આગાહી",
        "SELECT GUJARAT DISTRICT:": "ગુજરાતનો જિલ્લો પસંદ કરો:",
        "AGRONOMIC AI CROP ADVISORY": "AI કૃષિ અને પાક સલાહ",
        "TOMORROW": "આવતીકાલે",
        "DAY AFTER": "પરમદિવસે",
        "DAY 3": "ત્રીજો દિવસ",

        "Farmer Discussions & Insights": "ખેડૂત ચર્ચાઓ અને અનુભવો",
        "Farm Weather & AI Community Insights": "ખેતી હવામાન અને કોમ્યુનિટી સલાહ",
        "Ask Community Question": "સમુદાયને પ્રશ્ન પૂછો",
        "All Topics": "બધા વિષયો",
        "Organic Farming": "સજીવ ખેતી",
        "Mandi & APMC": "મંડી અને APMC",
        "Machinery & Tools": "મશીનરી અને સાધનો",
        "Irrigation & Water": "પિયત અને પાણી",
        "Post Question to Farmer Community": "ખેડૂત સમુદાયમાં પ્રશ્ન મૂકો",
        "TOPIC / QUESTION TITLE": "વિષય / પ્રશ્નનું શીર્ષક",
        "CATEGORY": "શ્રેણી",
        "DETAILED QUESTION OR OBSERVATION": "વિગતવાર પ્રશ્ન અથવા માહિતી",
        "Post Question to Community": "પ્રશ્ન પ્રકાશિત કરો",
        "Trending Community Discussions": "લોકપ્રિય ચર્ચાઓ",

        // ===== ABOUT & CONTACT =====
        "Bridging the Gap Between Farmers & Buyers": "ખેડૂતો અને ખરીદનારાઓ વચ્ચેનો સેતુ",
        "Empowering Gujarat Agriculture with Modern Intelligence": "આધુનિક ટેક્નોલોજીથી ગુજરાતની ખેતીને સશક્ત બનાવવું",
        "Our Vision & Story": "અમારી દ્રષ્ટિ અને કહાની",
        "Platform Milestones": "પ્લેટફોર્મની સિદ્ધિઓ",
        "Send Us a Message": "અમને સંદેશ મોકલો",
        "Fill out the form below. We will get back to you within 24 business hours.": "નીચેનું ફોર્મ ભરો. અમારી ટીમ 24 કલાકમાં તમારો સંપર્ક કરશે.",
        "INQUIRY CATEGORY": "પૂછપરછનો વિષય",
        "MESSAGE / INQUIRY DETAILS": "સંદેશ / વિગતો",
        "Submit Message": "સંદેશ મોકલો",
        "Our Offices & Support Channels": "અમારી ઓફિસ અને સપોર્ટ",
        "HEADQUARTERS & AGRI HUB": "મુખ્ય મથક અને કૃષિ હબ",
        "TOLL-FREE HELPLINE": "ટોલ-ફ્રી હેલ્પલાઇન",
        "OFFICIAL EMAIL": "સત્તાવાર ઇ-મેઇલ",

        // ===== FARMER & BUYER DASHBOARDS & SUB-PAGES =====
        "Here is your live farm operations and agricultural marketplace activity summary.": "અહીં તમારા ખેતર અને કૃષિ બજારની તાજી પ્રવૃત્તિઓનો સારાંશ છે.",
        "TOTAL CULTIVATED AREA": "કુલ વાવેતર વિસ્તાર",
        "CURRENT CROP": "હાલનો પાક",
        "ACTIVE ORDERS": "સક્રિય ઓર્ડર",
        "MY BOOKINGS": "મારા બુકિંગ",
        "TOTAL SALES": "કુલ વેચાણ",
        "Quick Farm Actions": "ઝડપી ખેતી ક્રિયાઓ",
        "Add / Manage Farm Plots": "ખેતર પ્લોટ ઉમેરો / સંભાળો",
        "Book Tractor Rental": "ટ્રેક્ટર ભાડે બુક કરો",
        "Ready to Sell Your Harvest?": "તમારો પાક વેચવા તૈયાર છો?",
        "List your farm produce directly to wholesale grain buyers and food processors.": "તમારી ખેત પેદાશો સીધા જથ્થાબંધ ખરીદનારાઓને વેચો.",
        "FINANCIAL SUMMARY": "નાણાકીય સારાંશ",
        "Farming Expenses & Revenue Trends": "ખેતી ખર્ચ અને આવક",
        "Save Plot": "પ્લોટ સાચવો",
        "Add New Farm Plot": "નવો ખેતર પ્લોટ ઉમેરો",
        "My Farmland GPS & Plots": "મારી જમીન અને પ્લોટ વિગતો",
        "My Cultivated Crops & Farm Plots": "મારા વાવેલા પાક અને પ્લોટ",
        "Sell Your Agricultural Product": "તમારો કૃષિ પાક વેચો",
        "PRODUCT / CROP NAME": "ઉત્પાદન / પાકનું નામ",
        "QUANTITY (QUINTALS)": "જથ્થો (ક્વિન્ટલ)",
        "PRICE (INR / QUINTAL)": "ભાવ (₹ / ક્વિન્ટલ)",
        "VILLAGE / DISTRICT": "ગામ / જિલ્લો",
        "Publish Crop Listing": "પાકની યાદી પ્રકાશિત કરો",
        "Publish To Marketplace": "બજારમાં પ્રકાશિત કરો",
        "Live Listing Preview (Buyer's view)": "લાઇવ પ્રીવ્યુ (ખરીદનારને કેવું દેખાશે)",

        "ACTIVE ESCROW ORDERS": "સક્રિય એસ્ક્રો ઓર્ડર",
        "TOTAL DIRECT PURCHASES": "કુલ સીધી ખરીદી",
        "SAVED CROPS": "સાચવેલા પાક",
        "Recent Orders Overview": "તાજેતરના ઓર્ડર",
        "View All": "બધા જુઓ",
        "Browse All Available Crops": "બધા ઉપલબ્ધ પાક જુઓ",
        "My Purchases": "મારી ખરીદીઓ",
        "Manage and track your agricultural crop direct purchases from verified farmers.": "ચકાસાયેલ ખેડૂતો પાસેથી કરેલી સીધી ખરીદી ટ્રેક કરો.",
        "My Bookings & Service History": "મારા બુકિંગ અને સેવા ઇતિહાસ",
        "Track your verified agricultural machinery reservations and payment records.": "તમારા મશીનરી બુકિંગ અને ચુકવણી રેકોર્ડ ટ્રેક કરો.",
        "My Saved Crops & Wishlist": "મારા સાચવેલા પાક (વિશલિસ્ટ)",
        "Your Wishlist is Empty": "તમારી વિશલિસ્ટ ખાલી છે",
        "Back to Dashboard": "ડેશબોર્ડ પર પાછા જાઓ",
        "Back to My Purchases": "મારી ખરીદી પર પાછા જાઓ",

        // ===== PROFILE SETTINGS =====
        "My Profile & Settings": "મારી પ્રોફાઇલ અને સેટિંગ્સ",
        "Manage your personal information, contact numbers, and security credentials.": "તમારી વ્યક્તિગત માહિતી, સંપર્ક નંબર અને પાસવર્ડ અપડેટ કરો.",
        "PERSONAL INFORMATION": "વ્યક્તિગત માહિતી",
        "EMAIL ADDRESS": "ઇ-મેઇલ સરનામું",
        "PREFERRED LANGUAGE": "પસંદગીની ભાષા",
        "Save Changes": "ફેરફારો સાચવો",
        "Verify New Email Address": "નવો ઇ-મેઇલ ચકાસો",
        "Confirm New Email": "નવો ઇ-મેઇલ કન્ફર્મ કરો",
        "Cancel": "રદ કરો",
        "Security & Password": "સુરક્ષા અને પાસવર્ડ",
        "CURRENT PASSWORD": "હાલનો પાસવર્ડ",
        "Update Password": "પાસવર્ડ અપડેટ કરો",
        "Reset Password": "પાસવર્ડ રીસેટ કરો",

        // ===== ADMIN CONSOLE =====
        "Admin Console": "એડમિન કન્સોલ",
        "ADMIN CONSOLE": "એડમિન કન્સોલ",
        "Executive Admin Dashboard": "એક્ઝિક્યુટિવ એડમિન ડેશબોર્ડ",
        "Platform Moderation & Management": "પ્લેટફોર્મ મોડરેશન અને મેનેજમેન્ટ",
        "Platform Settings & Configuration": "પ્લેટફોર્મ સેટિંગ્સ",
        "KhedutRise Telemetry & Business Analytics": "બિઝનેસ એનાલિટિક્સ અને આંકડા",
        "TOTAL ACCOUNTS": "કુલ એકાઉન્ટ્સ",
        "VERIFIED USERS": "ચકાસાયેલ વપરાશકર્તાઓ",
        "PENDING KYC": "બાકી KYC",
        "ACTIVE LISTINGS": "સક્રિય યાદીઓ",
        "LIVE ECOSYSTEM GMV": "કુલ વ્યાપાર મૂલ્ય (GMV)",
        "Approve": "મંજૂર કરો",
        "Reject": "નામંજૂર કરો",
        "Save Platform Settings": "પ્લેટફોર્મ સેટિંગ્સ સાચવો",
        "Sign In to Admin Console": "એડમિન કન્સોલમાં સાઇન ઇન કરો",
        "Verify OTP & Access Console": "OTP ચકાસો અને કન્સોલ ખોલો",
        "ADMIN EMAIL ADDRESS": "એડમિન ઇ-મેઇલ સરનામું",
        "ADMIN PASSWORD": "એડમિન પાસવર્ડ",

        // ===== COMMON TABLE HEADERS & STATUSES =====
        "ORDER ID": "ઓર્ડર ID",
        "BOOKING ID": "બુકિંગ ID",
        "BOOKING DATE": "બુકિંગ તારીખ",
        "ORDER DATE": "ઓર્ડર તારીખ",
        "DATE": "તારીખ",
        "STATUS": "સ્થિતિ",
        "ACTION": "ક્રિયા",
        "AMOUNT": "રકમ",
        "PRICE": "કિંમત",
        "QUANTITY": "જથ્થો",
        "LOCATION": "સ્થળ",
        "FARMER": "ખેડૂત",
        "FARMER NAME": "ખેડૂતનું નામ",
        "CROP": "પાક",
        "PLOT NAME": "પ્લોટનું નામ",
        "AREA": "વિસ્તાર",
        "STAGE": "તબક્કો",
        "ROLE": "ભૂમિકા",
        "DETAILS": "વિગતો",
        "Pending": "બાકી",
        "PENDING": "બાકી",
        "Approved": "મંજૂર",
        "APPROVED": "મંજૂર",
        "Rejected": "નામંજૂર",
        "REJECTED": "નામંજૂર",
        "Order Placed": "ઓર્ડર મુકાયો",
        "Escrow Funded": "એસ્ક્રો જમા",
        "Shipped": "રવાના થયેલ",
        "Out for Delivery": "ડિલિવરી માટે નીકળેલ",
        "Delivered": "ડિલિવર થયેલ",
        "Confirmed": "કન્ફર્મ",
        "Total:": "કુલ:",
        "View All Yards": "બધા યાર્ડ જુઓ",
        "View Full Analytics": "સંપૂર્ણ એનાલિટિક્સ જુઓ",
        "View All Registered Users": "બધા નોંધાયેલ વપરાશકર્તાઓ જુઓ",

        // ===== EXTENDED ALL-PAGE UI STRINGS =====
        "All": "બધા",
        "All Moderation": "બધું મોડરેશન",
        "All Auctions": "બધી હરાજી",
        "All Crops": "બધા પાક",
        "About": "વિશે",
        "Join": "જોડાઓ",
        "Accounts & Moderation List": "એકાઉન્ટ્સ અને મોડરેશન યાદી",
        "ACTIVE CROPS SOWN": "વાવેલા સક્રિય પાક",
        "Active Farmers": "સક્રિય ખેડૂતો",
        "Active Growth": "સક્રિય વૃદ્ધિ",
        "Active Plots": "સક્રિય પ્લોટ",
        "ACTIVE RENTALS": "સક્રિય ભાડા",
        "Add More Crops": "વધુ પાક ઉમેરો",
        "Add Plot": "પ્લોટ ઉમેરો",
        "+ Add Or Update Farmland Plots": "+ ખેતર પ્લોટ ઉમેરો અથવા અપડેટ કરો",
        "+ Register A Farm Plot": "+ નવો ખેતર પ્લોટ નોંધો",
        "ADMINISTRATOR EMAIL": "એડમિનિસ્ટ્રેટર ઇ-મેઇલ",
        "ADMIN SESSION TIMEOUT": "એડમિન સત્ર સમયમર્યાદા",
        "Admin email is required.": "એડમિન ઇ-મેઇલ જરૂરી છે.",
        "Admin password is required.": "એડમિન પાસવર્ડ જરૂરી છે.",
        "Aggregated listing volume, inventory in Quintals, and average market price": "કુલ યાદી જથ્થો (ક્વિન્ટલમાં) અને સરેરાશ બજાર ભાવ",
        "Agri Community & Weather": "કૃષિ સમુદાય અને હવામાન",
        "Agricultural platform oversight, user moderation and real-time operations": "કૃષિ પ્લેટફોર્મ દેખરેખ, વપરાશકર્તા મોડરેશન અને લાઇવ કામગીરી",
        "Agricultural Services": "કૃષિ સેવાઓ",
        "Agriculture Line (8 Hrs Day Feed)": "ખેતીવાડી લાઇન (8 કલાક દિવસ વીજળી)",
        "Agronomic AI Decision Support": "AI કૃષિ નિર્ણય સહાય",
        "Agronomical Details & Soil Profile": "કૃષિ વિગતો અને માટી પ્રોફાઇલ",
        "Ahmedabad (Central Gujarat)": "અમદાવાદ (મધ્ય ગુજરાત)",
        "Ahmedabad APMC": "અમદાવાદ APMC",
        "Rajkot (Saurashtra)": "રાજકોટ (સૌરાષ્ટ્ર)",
        "Rajkot APMC": "રાજકોટ APMC",
        "Rajkot APMC Market Yard": "રાજકોટ APMC માર્કેટ યાર્ડ",
        "Gondal APMC": "ગોંડલ APMC",
        "Gondal APMC Market Yard": "ગોંડલ APMC માર્કેટ યાર્ડ",
        "Unjha APMC (Main Mandi)": "ઊંઝા APMC (મુખ્ય મંડી)",
        "Junagadh (Gir Foothills)": "જૂનાગઢ (ગીર વિસ્તાર)",
        "Mehsana (North Gujarat)": "મહેસાણા (ઉત્તર ગુજરાત)",
        "Surat (South Gujarat)": "સુરત (દક્ષિણ ગુજરાત)",
        "All auctions governed under the Gujarat Agricultural Produce Markets Act. Guaranteed payment receipt upon harvest weighment.": "બધી હરાજી ગુજરાત કૃષિ ઉત્પન્ન બજાર અધિનિયમ હેઠળ સંચાલિત છે. વજન પછી ખાતરીપૂર્વકની ચુકવણી.",
        "All registered tractors and drivers are vetted with valid agricultural driving permits and clean maintenance records.": "બધા નોંધાયેલા ટ્રેક્ટર અને ડ્રાઇવરો માન્ય પરવાનગી અને યોગ્ય જાળવણી સાથે ચકાસાયેલા છે.",
        "Alluvial Loam Soil": "કાંપની ગોરાડુ માટી",
        "Deep Black Cotton Soil": "કાળી કસદાર કપાસની જમીન",
        "Fertile Red Soil": "ફળદ્રુપ લાલ માટી",
        "Clayey Loam (Deep Fertile Soil)": "ચીકણી ગોરાડુ (ઊંડી ફળદ્રુપ જમીન)",
        "Analytics & Config": "એનાલિટિક્સ અને સેટિંગ્સ",
        "APMC YARD NAME": "APMC યાર્ડનું નામ",
        "APPROVAL ACTIONS": "મંજૂરી ક્રિયાઓ",
        "Approve or reject agricultural plots and farmland lease listings": "ખેતીના પ્લોટ અને જમીન ભાડાપટ્ટાની યાદી મંજૂર કે નામંજૂર કરો",
        "Approve or reject farmer harvest listings before they appear in APMC Marketplace": "APMC બજારમાં દેખાય તે પહેલાં ખેડૂત પાક યાદી મંજૂર કે નામંજૂર કરો",
        "Authorized personnel only. Protected administrative environment with Email OTP verification.": "ફક્ત અધિકૃત કર્મચારીઓ માટે. ઇ-મેઇલ OTP ચકાસણી સાથે સુરક્ષિત એડમિન વાતાવરણ.",
        "Auto-Approve Farmers with Valid 7/12 Land Records": "માન્ય 7/12 જમીન રેકોર્ડ ધરાવતા ખેડૂતોને સ્વતઃ મંજૂરી આપો",
        "Auto-Approve Verified Farmer Crop Listings under ₹50,000": "₹50,000 થી ઓછી ચકાસાયેલ ખેડૂત પાક યાદીને સ્વતઃ મંજૂરી",
        "AVERAGE GROUNDNUT RATE": "સરેરાશ મગફળીનો ભાવ",
        "AVG PRICE": "સરેરાશ ભાવ",
        "AVG PRICE / QUINTAL": "સરેરાશ ભાવ / ક્વિન્ટલ",
        "Backup Database Now": "ડેટાબેઝ બેકઅપ લો",
        "Basic system identity and public contact details": "મૂળભૂત સિસ્ટમ ઓળખ અને જાહેર સંપર્ક વિગતો",
        "Book an on-site expert visit to your farm.": "તમારા ખેતરની સ્થળ મુલાકાત માટે નિષ્ણાત બુક કરો.",
        "Boom Sprayer": "બૂમ સ્પ્રેયર",
        "Borewell": "બોરવેલ",
        "Cultivator": "કલ્ટિવેટર",
        "Disc Harrow": "ડિસ્ક હેરો",
        "Front Loader": "ફ્રન્ટ લોડર",
        "Laser Leveler": "લેસર લેવલર",
        "MB Plough": "MB હળ",
        "Ridger / Bund Former": "રિજર / પાળિયા બનાવનાર",
        "Rotavator": "રોટાવેટર",
        "Seed Drill": "વાવણીયો (સીડ ડ્રિલ)",
        "Breaks and tills soil, ideal for cotton, wheat & vegetable beds": "માટી પોચી કરે છે — કપાસ, ઘઉં અને શાકભાજી માટે ઉત્તમ",
        "Secondary tillage to break clods and prepare seedbed": "ઢેફાં ભાંગીને વાવણી માટે જમીન તૈયાર કરે છે",
        "Deep primary tillage; turns soil, buries weeds and crop residue": "ઊંડી ખેડ માટે — નીંદણ અને પાકના અવશેષ દબાવે છે",
        "Creates furrows for irrigation channels and earthen bunds": "પિયતના પાળા અને ચાસ બનાવવા માટે",
        "Precision row sowing of wheat, cumin, mustard & oilseeds": "ઘઉં, જીરું, રાયડો અને તેલીબિયાંની ચોક્કસ વાવણી",
        "Wide-coverage pesticide & fertiliser spraying for large fields": "મોટા ખેતરોમાં દવા અને ખાતર છંટકાવ માટે",
        "GPS-guided land levelling for paddy and sugarcane fields": "ડાંગર અને શેરડીના ખેતરો માટે GPS સમતળીકરણ",
        "Lifting and loading loose material, manure, sand and gravel": "ખાતર, માટી અને અનાજ ભરવા અને ઉપાડવા માટે",
        "Browse Available Machinery": "ઉપલબ્ધ મશીનરી જુઓ",
        "Browse Marketplace": "બજાર જુઓ",
        "Buyers": "ખરીદનારાઓ",
        "Buyers & Traders:": "ખરીદનારાઓ અને વેપારીઓ:",
        "Farmers": "ખેડૂતો",
        "Farmers:": "ખેડૂતો:",
        "Machinery Operators:": "મશીનરી ઓપરેટરો:",
        "Farmers, Buyers & Operators": "ખેડૂતો, ખરીદનારાઓ અને ઓપરેટરો",
        "Farmers & Buyers": "ખેડૂતો અને ખરીદનારાઓ",
        "BUYER IDENTITY": "ખરીદનાર ઓળખ",
        "Cash on Field Delivery (Pay to Operator)": "ખેતર પર ડિલિવરી વખતે રોકડ (ઓપરેટરને ચુકવણી)",
        "UPI Payment / QR Code": "UPI ચુકવણી / QR કોડ",
        "Change Credentials": "ઓળખપત્ર બદલો",
        "Clear Cache": "કેશ સાફ કરો",
        "Clear Sky": "ચોખ્ખું આકાશ",
        "Partly Cloudy": "આંશિક વાદળછાયું",
        "COMMODITIES TRADED": "વેપાર થયેલ પાક",
        "Configure automated verification thresholds and alert triggers": "સ્વચાલિત ચકાસણી મર્યાદા અને એલર્ટ સેટ કરો",
        "CONTACT DESK / AUCTION HELPLINE": "સંપર્ક ડેસ્ક / હરાજી હેલ્પલાઇન",
        "Contact KhedutRise Support": "KhedutRise સપોર્ટનો સંપર્ક કરો",
        "Contact Provider": "સેવા પ્રદાતાનો સંપર્ક કરો",
        "Contact Support / Farmer": "સપોર્ટ / ખેડૂતનો સંપર્ક કરો",
        "Core Console": "મુખ્ય કન્સોલ",
        "CROP & CATEGORY": "પાક અને શ્રેણી",
        "Crop Catalog": "પાક કેટલોગ",
        "Crop Category Analytics (SQL Window Function Analysis)": "પાક શ્રેણી એનાલિટિક્સ",
        "Crop Listings Moderation": "પાક યાદી મોડરેશન",
        "Crop Logistics & Truck Transport": "પાક લોજિસ્ટિક્સ અને ટ્રક પરિવહન",
        "Crop Marketplace & Orders": "પાક બજાર અને ઓર્ડર",
        "Crop Photo": "પાકનો ફોટો",
        "Crop Transport": "પાક પરિવહન",
        "Crops & Sowing": "પાક અને વાવણી",
        "Crops List": "પાકની યાદી",
        "CURRENT GROWTH STAGE": "વર્તમાન વૃદ્ધિ તબક્કો",
        "Germination": "અંકુરણ",
        "Sowing": "વાવણી",
        "Vegetative": "વાનસ્પતિક વૃદ્ધિ",
        "Flowering": "ફૂલ અવસ્થા",
        "Harvest": "લણણી / કાપણી",
        "Database Maintenance & Snapshots": "ડેટાબેઝ જાળવણી અને સ્નેપશોટ",
        "Default System Credentials": "ડિફોલ્ટ સિસ્ટમ વિગતો",
        "DELIVERY HUB LOCATION": "ડિલિવરી હબ સ્થળ",
        "Direct booking with local verified machinery operators and fleet owners.": "સ્થાનિક ચકાસાયેલ મશીનરી ઓપરેટરો સાથે સીધું બુકિંગ.",
        "Direct communications submitted via Contact Portal": "સંપર્ક પોર્ટલ દ્વારા મળેલા સીધા સંદેશાઓ",
        "Direct harvest listing from verified Gujarat agricultural farms. Zero middleman commission.": "ગુજરાતના ચકાસાયેલ ખેતરોમાંથી સીધો પાક. શૂન્ય વચેટિયા કમિશન.",
        "Direct transaction telemetry between Buyers and Farmers": "ખરીદનારા અને ખેડૂતો વચ્ચે સીધો વ્યવહાર ડેટા",
        "Direct User Messages": "સીધા વપરાશકર્તા સંદેશા",
        "Drip & Sprinkler": "ટપક અને ફુવારા પિયત",
        "Solar Powered Tube Well (Drip Connected)": "સોલાર ટ્યુબવેલ (ટપક સાથે જોડાયેલ)",
        "Tubewell (Solar Connected)": "ટ્યુબવેલ (સોલાર જોડાણ)",
        "Narmada Canal Link": "નર્મદા કેનાલ લિંક",
        "Ecosystem distribution by registered account type": "નોંધાયેલ એકાઉન્ટ પ્રકાર મુજબ વિતરણ",
        "Ecosystem GMV": "ઇકોસિસ્ટમ GMV",
        "Empowering over 50,000 farmers in Gujarat with fair pricing and verified services.": "ગુજરાતના 50,000+ ખેડૂતોને યોગ્ય ભાવ અને ચકાસાયેલ સેવાઓથી સશક્ત બનાવવું.",
        "Enable Maintenance Mode (System Downtime)": "મેઇન્ટેનન્સ મોડ ચાલુ કરો",
        "End-to-End Cryptographic Session Security": "એન્ડ-ટુ-એન્ડ ક્રિપ્ટોગ્રાફિક સત્ર સુરક્ષા",
        "Enterprise Governance": "એન્ટરપ્રાઇઝ ગવર્નન્સ",
        "Escrow & Logistics Fee": "એસ્ક્રો અને લોજિસ્ટિક્સ ફી",
        "ESCROW STATUS": "એસ્ક્રો સ્થિતિ",
        "ESTIMATED NET MARGIN:": "અંદાજિત ચોખ્ખો નફો (%):",
        "ESTIMATED PRICING": "અંદાજિત કિંમત",
        "FARM DETAILS": "ખેતરની વિગતો",
        "Farm Documents": "ખેતરના દસ્તાવેજો",
        "FARM LOCATION": "ખેતરનું સ્થળ",
        "FARMER / SELLER": "ખેડૂત / વિક્રેતા",
        "Farmland Growth Stages": "ખેતર પાક વૃદ્ધિના તબક્કા",
        "Farmland Listings & Registration": "જમીન યાદી અને નોંધણી",
        "FAVORITE FARMERS": "મનપસંદ ખેડૂતો",
        "Founded in 2026 in Rajkot, Gujarat, KhedutRise was born with a single mission:": "2026 માં રાજકોટ, ગુજરાત ખાતે સ્થપાયેલ, KhedutRise એક જ મિશન સાથે શરૂ થયું:",
        "to eliminate exploitation in agricultural trading by putting control back in the hands of farmers.": "ખેડૂતોના હાથમાં નિયંત્રણ આપી કૃષિ વેપારમાં થતું શોષણ દૂર કરવું.",
        "Fresh From Farmers": "ખેતરથી સીધું તાજું",
        "Full Community Forum": "સંપૂર્ણ કોમ્યુનિટી ફોરમ",
        "General Platform Configuration": "સામાન્ય પ્લેટફોર્મ સેટિંગ્સ",
        "General Support & Inquiries": "સામાન્ય સપોર્ટ અને પૂછપરછ",
        "Governed by Gujarat APMC regulatory trade compliances.": "ગુજરાત APMC વેપાર નિયમો મુજબ સંચાલિત.",
        "Government Regulated Gujarat Agricultural Mandi": "સરકાર માન્ય ગુજરાત કૃષિ ઉત્પન્ન બજાર",
        "GPS Boundary": "GPS સીમા માપણી",
        "GPS Land Boundary Survey (₹1,200)": "GPS જમીન સીમા માપણી (₹1,200)",
        "Irrigation Setup Consultation (₹800)": "પિયત વ્યવસ્થા સલાહ (₹800)",
        "Soil Testing Lab Visit (₹450)": "માટી પરીક્ષણ લેબ મુલાકાત (₹450)",
        "Grade A": "ગ્રેડ A",
        "Grade A - Premium Export Quality": "ગ્રેડ A - પ્રીમિયમ નિકાસ ગુણવત્તા",
        "Grade B - Good Standard Mandi Grade": "ગ્રેડ B - સારો સ્ટાન્ડર્ડ મંડી ગ્રેડ",
        "Grade C - Regular Commercial Grade": "ગ્રેડ C - સામાન્ય કોમર્શિયલ ગ્રેડ",
        "Gujarat APMC Trade Rule:": "ગુજરાત APMC વેપાર નિયમ:",
        "Harvest Orders & Escrow Ledger": "પાક ઓર્ડર અને એસ્ક્રો ખાતું",
        "HIGHEST COTTON PRICE": "સૌથી વધુ કપાસનો ભાવ",
        "Historical Reservation Logs": "જૂના બુકિંગ રેકોર્ડ્સ",
        "INQUIRIES": "પૂછપરછો",
        "KYC STATUS": "KYC સ્થિતિ",
        "Lab Visit": "લેબ મુલાકાત",
        "Land Listings": "જમીન યાદી",
        "Land Listings Moderation": "જમીન યાદી મોડરેશન",
        "Land Survey": "જમીન માપણી",
        "LAND TITLE & LOCATION": "જમીનનું શીર્ષક અને સ્થળ",
        "Live Database Sync": "લાઇવ ડેટાબેઝ સિંક",
        "Live escrow milestone tracking and physical dispatch verification.": "લાઇવ એસ્ક્રો ટ્રેકિંગ અને ડિસ્પેચ ચકાસણી.",
        "Live farm monitoring, sowing cycles, and expected harvests for your fields.": "ખેતરોની લાઇવ દેખરેખ, વાવણી ચક્ર અને અંદાજિત લણણી.",
        "Live hyper-local agro-meteorology and AI-powered agronomic decision support for Gujarat farmers.": "ગુજરાતના ખેડૂતો માટે સ્થાનિક હવામાન અને AI આધારિત ખેતી સલાહ.",
        "Live hyper-local agro-weather advisories and peer discussions among Gujarati farmers & agronomists.": "ગુજરાતના ખેડૂતો અને કૃષિ નિષ્ણાતો વચ્ચે હવામાન સલાહ અને ચર્ચા.",
        "Live Mandi Rates": "લાઇવ મંડી ભાવ",
        "Live review and governance of farmers, grain traders, crops and agricultural plots": "ખેડૂતો, વેપારીઓ, પાક અને ખેતર પ્લોટની લાઇવ સમીક્ષા",
        "Live Site": "લાઇવ સાઇટ",
        "LIVE UPDATES ACTIVE": "લાઇવ અપડેટ્સ સક્રિય",
        "Logistics & Delivery": "લોજિસ્ટિક્સ અને ડિલિવરી",
        "MACHINERY FLEET": "મશીનરી કાફલો",
        "Machinery Transport Charge": "મશીનરી પરિવહન ચાર્જ",
        "MAINTENANCE MODE": "મેઇન્ટેનન્સ મોડ",
        "Manage Orders": "ઓર્ડર મેનેજ કરો",
        "MARKET COMMISSION FEE (%)": "બજાર કમિશન ફી (%)",
        "MARKET PRICE DROPS": "બજાર ભાવ ઘટાડો",
        "MARKETS TRACKED": "ટ્રેક થયેલ બજારો",
        "Measure Land Area": "જમીનનું ક્ષેત્રફળ માપો",
        "Moderation": "મોડરેશન",
        "Moderation & Approval Policies": "મોડરેશન અને મંજૂરી નીતિઓ",
        "MODERATION ACTIONS": "મોડરેશન ક્રિયાઓ",
        "Monthly Purchase Analytics": "માસિક ખરીદી વિશ્લેષણ",
        "Multi-tier Role-Based Access Control": "સુરક્ષિત ભૂમિકા-આધારિત ઍક્સેસ નિયંત્રણ",
        "NEXT HARVEST CYCLE": "આગામી કાપણી ચક્ર",
        "No Accounts Found": "કોઈ એકાઉન્ટ મળ્યા નથી",
        "No active community discussions yet.": "હજી સુધી કોઈ સક્રિય ચર્ચા નથી.",
        "No commodity rate telemetry reported for this market yard today.": "આજે આ માર્કેટ યાર્ડ માટે કોઈ ભાવ માહિતી ઉપલબ્ધ નથી.",
        "No Crop Purchases Found": "કોઈ પાક ખરીદી મળી નથી",
        "No Equipment Bookings Found": "કોઈ સાધન બુકિંગ મળ્યું નથી",
        "No Equipment Listings Found": "કોઈ મશીનરી યાદી મળી નથી",
        "No Farm Plots Registered Yet": "હજી કોઈ ખેતર પ્લોટ નોંધાયેલ નથી",
        "No new support inquiries submitted yet.": "હજી કોઈ નવી સપોર્ટ પૂછપરછ આવી નથી.",
        "OFFICIAL ADMIN EMAIL": "સત્તાવાર એડમિન ઇ-મેઇલ",
        "Open Form": "ફોર્મ ખોલો",
        "OPERATOR": "ઓપરેટર",
        "ORDERS PLACED": "મુકેલા ઓર્ડર",
        "Orders Transaction Value": "ઓર્ડર વ્યવહાર મૂલ્ય",
        "Payment is recorded safely. Produce verified on arrival.": "ચુકવણી સુરક્ષિત રીતે નોંધાઈ છે. આવ્યે ગુણવત્તા ચકાસાશે.",
        "per Quintal (100 kg)": "પ્રતિ ક્વિન્ટલ (100 કિગ્રા)",
        "Personal Details Form": "વ્યક્તિગત વિગતો ફોર્મ",
        "Plots Registry Table": "પ્લોટ રજિસ્ટ્રી ટેબલ",
        "PORTAL NAME": "પોર્ટલનું નામ",
        "Post a Question or Advisory": "પ્રશ્ન અથવા સલાહ પોસ્ટ કરો",
        "PRICE / Q": "ભાવ / ક્વિ.",
        "PRIMARY APMC MARKET": "મુખ્ય APMC બજાર",
        "PRIVACY & SECURITY": "ગોપનીયતા અને સુરક્ષા",
        "Product Information Form": "ઉત્પાદન માહિતી ફોર્મ",
        "PROVIDER": "પ્રદાતા",
        "Quick Launch Actions": "ઝડપી ક્રિયાઓ",
        "RANK": "ક્રમ",
        "Ranked by Volume": "જથ્થા મુજબ ક્રમ",
        "Recent Platform Orders & Escrow Pipeline": "તાજેતરના પ્લેટફોર્મ ઓર્ડર અને એસ્ક્રો",
        "Recent User Inquiries": "તાજેતરની પૂછપરછો",
        "RECORDED PLOTS": "નોંધાયેલ પ્લોટ",
        "Registrations Approval & Moderation": "નોંધણી મંજૂરી અને મોડરેશન",
        "RENTALS REVENUE": "ભાડાની આવક",
        "Requires Review": "સમીક્ષા જરૂરી",
        "Resend OTP": "OTP ફરી મોકલો",
        "Reset to Defaults": "ડિફોલ્ટ પર રીસેટ કરો",
        "RESTRICTED ACCESS": "મર્યાદિત પ્રવેશ",
        "Schedule & Field Details": "સમય અને ખેતર વિગતો",
        "SECURE DIRECT ESCROW WORKFLOW": "સુરક્ષિત સીધી એસ્ક્રો પ્રક્રિયા",
        "Sell Product": "ઉત્પાદન વેચો",
        "SERVICE TYPE": "સેવાનો પ્રકાર",
        "SOIL & WATER": "માટી અને પાણી",
        "Stock:": "જથ્થો:",
        "Subtotal": "પેટા કુલ",
        "SUPPORT HELPLINE": "સપોર્ટ હેલ્પલાઇન",
        "System Admin": "સિસ્ટમ એડમિન",
        "System Live & Operational": "સિસ્ટમ લાઇવ અને કાર્યરત",
        "System Security & Database Maintenance": "સિસ્ટમ સુરક્ષા અને ડેટાબેઝ જાળવણી",
        "System Settings": "સિસ્ટમ સેટિંગ્સ",
        "TODAY'S ESTIMATED ARRIVALS": "આજની અંદાજિત આવક",
        "TOTAL ARRIVALS TODAY": "આજની કુલ આવક",
        "TOTAL ITEMS": "કુલ વસ્તુઓ",
        "Total Paid (in Escrow)": "કુલ ચુકવણી (એસ્ક્રોમાં)",
        "TOTAL PRICE": "કુલ કિંમત",
        "TOTAL SPENT ON SERVICES": "સેવાઓ પર કુલ ખર્ચ",
        "TOTAL VALUE": "કુલ મૂલ્ય",
        "TOTAL VOLUME": "કુલ જથ્થો",
        "Track Order": "ઓર્ડર ટ્રેક કરો",
        "Tractor & Agricultural Equipment": "ટ્રેક્ટર અને કૃષિ સાધનો",
        "Trade Crop": "પાક વેપાર",
        "Two-Factor Email OTP Verification": "બે-સ્તરીય ઇ-મેઇલ OTP ચકાસણી",
        "Unified Administrative Portal": "એકીકૃત એડમિન પોર્ટલ",
        "Updated Daily": "રોજ અપડેટ થાય છે",
        "USER & CONTACT": "વપરાશકર્તા અને સંપર્ક",
        "USER ACCOUNT": "વપરાશકર્તા એકાઉન્ટ",
        "User Ecosystem Demographics": "વપરાશકર્તા વિતરણ",
        "Valid for 5 mins": "5 મિનિટ માટે માન્ય",
        "Varieties": "જાતો",
        "Verified Arrival": "ચકાસાયેલ આવક",
        "Verified Escrow Protection System": "ચકાસાયેલ એસ્ક્રો સુરક્ષા સિસ્ટમ",
        "Verified Machinery": "ચકાસાયેલ મશીનરી",
        "Verified Service Providers": "ચકાસાયેલ સેવા પ્રદાતાઓ",
        "Verify & Send Email OTP": "ચકાસો અને ઇ-મેઇલ OTP મોકલો",
        "View All Available Produce": "બધો ઉપલબ્ધ પાક જુઓ",
        "View All Machinery": "બધી મશીનરી જુઓ",
        "WISHLIST STOCK ITEMS": "વિશલિસ્ટમાં રહેલા પાક",
        "YARD MODAL PRICE INDEX": "યાર્ડ સરેરાશ ભાવ સૂચકાંક",
        "You have not reserved any tractors or agricultural machinery yet.": "તમે હજી સુધી કોઈ ટ્રેક્ટર કે મશીનરી બુક કરી નથી.",
        "You have not saved any crop products to your wishlist yet.": "તમે હજી સુધી કોઈ પાક વિશલિસ્ટમાં સાચવ્યો નથી.",
        "You haven't added any active farm plot or sowing records to your account.": "તમે હજી સુધી કોઈ ખેતર પ્લોટ કે વાવણી રેકોર્ડ ઉમેર્યો નથી.",
        "You haven't placed any harvest crop orders yet.": "તમે હજી સુધી કોઈ પાક ઓર્ડર આપ્યો નથી.",
        "-- Select Inquiry Category --": "-- પૂછપરછનો વિષય પસંદ કરો --",
        "We never share your credentials or ask for your OTP over phone/chat.": "અમે ક્યારેય ફોન કે ચેટ પર તમારો પાસવર્ડ કે OTP પૂછતા નથી.",
        "Through integrated Escrow Protection, transparent live APMC market data, and P2P tractor rentals, we build trust in every transaction.": "એસ્ક્રો સુરક્ષા, પારદર્શક APMC બજાર ડેટા અને ટ્રેક્ટર ભાડા દ્વારા અમે દરેક વ્યવહારમાં વિશ્વાસ બનાવીએ છીએ.",
        "English": "અંગ્રેજી (English)",
        "Gujarati": "ગુજરાતી (Gujarati)",
        "Hindi": "હિન્દી (Hindi)"
    };

    // Placeholders dictionary (key = normalized placeholder)
    var PH_DICT = {
        "name@example.com": "name@example.com",
        "yourname@example.com": "yourname@example.com",
        "Enter account password": "તમારો પાસવર્ડ દાખલ કરો",
        "Enter admin password": "એડમિન પાસવર્ડ દાખલ કરો",
        "Enter current password": "હાલનો પાસવર્ડ દાખલ કરો",
        "Minimum 6 characters": "ઓછામાં ઓછા 6 અક્ષરો",
        "Min 6 characters": "ઓછામાં ઓછા 6 અક્ષરો",
        "Enter new password (min 6 characters)": "નવો પાસવર્ડ (ઓછામાં ઓછા 6 અક્ષરો)",
        "Re-enter password": "પાસવર્ડ ફરી દાખલ કરો",
        "Re-enter new password": "નવો પાસવર્ડ ફરી દાખલ કરો",
        "Enter 6-digit OTP": "6-અંકનો OTP દાખલ કરો",
        "Search commodity (e.g. Groundnut)...": "પાક શોધો (દા.ત. મગફળી)...",
        "Search tractor model or village location (e.g. Massey, Rajkot, Swaraj)...": "ટ્રેક્ટર મોડલ કે ગામ શોધો (દા.ત. Massey, Rajkot)...",
        "Search user or city...": "વપરાશકર્તા અથવા શહેર શોધો...",
        "10-digit mobile (e.g. 9825012345)": "10-અંકનો મોબાઇલ (દા.ત. 9825012345)",
        "10-digit mobile number": "10-અંકનો મોબાઇલ નંબર",
        "Enter full name": "પૂરું નામ દાખલ કરો",
        "Enter your full name": "તમારું પૂરું નામ દાખલ કરો",
        "Your name": "તમારું નામ",
        "Warehouse / Yard address in Gujarat": "ગુજરાતમાં ગોડાઉન / યાર્ડનું સરનામું",
        "Please describe your question or requirement in detail (minimum 10 characters)...": "તમારો પ્રશ્ન અથવા જરૂરિયાત વિગતવાર લખો..."
    };

    // Partial / Dynamic Prefix & Pattern Translators
    var PATTERNS = [
        { re: /^All\s*\((\d+)\)$/i, gu: function (m) { return "બધા (" + m[1] + ")"; } },
        { re: /^Pending\s*\((\d+)\)$/i, gu: function (m) { return "બાકી (" + m[1] + ")"; } },
        { re: /^Verified\s*\((\d+)\)$/i, gu: function (m) { return "ચકાસાયેલ (" + m[1] + ")"; } },
        { re: /^Rejected\s*\((\d+)\)$/i, gu: function (m) { return "નામંજૂર (" + m[1] + ")"; } },
        { re: /^Approved\s*\((\d+)\)$/i, gu: function (m) { return "મંજૂર (" + m[1] + ")"; } },
        { re: /^(\d+(?:\.\d+)?)\s*Acres?$/i, gu: function (m) { return m[1] + " એકર"; } },
        { re: /^(\d+(?:\.\d+)?)\s*Quintals?$/i, gu: function (m) { return m[1] + " ક્વિન્ટલ"; } },
        { re: /^(\d+)\s*Hours?$/i, gu: function (m) { return m[1] + " કલાક"; } },
        { re: /^(\d+)\s*Active$/i, gu: function (m) { return m[1] + " સક્રિય"; } },
        { re: /^(\d+)\s*Bookings?$/i, gu: function (m) { return m[1] + " બુકિંગ"; } },
        { re: /^(\d+)\s*Items?$/i, gu: function (m) { return m[1] + " વસ્તુઓ"; } },
        { re: /^(\d+)\s*Commodities$/i, gu: function (m) { return m[1] + " પાકો"; } },
        { re: /^(\d+)\s*Gujarat Yards$/i, gu: function (m) { return m[1] + " ગુજરાત યાર્ડ"; } },
        { re: /^Good Morning,\s*(.+)$/i, gu: function (m) { return "સુપ્રભાત, " + m[1]; } },
        { re: /^Welcome,\s*(.+)$/i, gu: function (m) { return "સ્વાગત છે, " + m[1]; } },
        { re: /^New (\w+) Account Verification$/i, gu: function (m) { return "નવું " + roleToGu(m[1]) + " એકાઉન્ટ ચકાસણી"; } },
        { re: /^Two-Step Sign In Verification \((\w+)\)$/i, gu: function (m) { return "બે-પગલાં સાઇન ઇન ચકાસણી (" + roleToGu(m[1]) + ")"; } },
        { re: /^Account Email Activation \((\w+)\)$/i, gu: function (m) { return "એકાઉન્ટ ઇ-મેઇલ સક્રિયકરણ (" + roleToGu(m[1]) + ")"; } },
        { re: /^Back to (\w+) Registration$/i, gu: function (m) { return roleToGu(m[1]) + " નોંધણી પર પાછા જાઓ"; } }
    ];

    function roleToGu(r) {
        if (!r) return "";
        var lo = r.toLowerCase();
        if (lo === "farmer") return "ખેડૂત";
        if (lo === "buyer") return "ખરીદનાર";
        if (lo === "operator") return "ઓપરેટર";
        if (lo === "admin") return "એડમિન";
        return r;
    }

    var origTextMap = new WeakMap();
    var currentLang = "en";

    function norm(s) {
        return (s || "").replace(/\s+/g, " ").trim();
    }

    function translateStrToGu(raw) {
        var n = norm(raw);
        if (!n) return raw;

        if (Object.prototype.hasOwnProperty.call(DICT, n)) {
            return preserveEdgeSpaces(raw, DICT[n]);
        }

        for (var i = 0; i < PATTERNS.length; i++) {
            var m = n.match(PATTERNS[i].re);
            if (m) {
                return preserveEdgeSpaces(raw, PATTERNS[i].gu(m));
            }
        }
        return null;
    }

    function preserveEdgeSpaces(raw, translated) {
        var lead = raw.match(/^\s*/)[0];
        var trail = raw.match(/\s*$/)[0];
        return lead + translated + trail;
    }

    function shouldSkipElement(el) {
        if (!el || el.nodeType !== 1) return true;
        var tag = el.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "TEXTAREA") return true;
        if (el.id === "krLangToggle" || el.closest && el.closest("#krLangToggle")) return true;
        if (el.hasAttribute && el.hasAttribute("data-no-i18n")) return true;
        return false;
    }

    function applyExplicitAttributes(lang) {
        var els = document.querySelectorAll("[data-en]");
        for (var i = 0; i < els.length; i++) {
            var el = els[i];
            if (el.dataset.krOrigEn === undefined) {
                el.dataset.krOrigEn = el.getAttribute("data-en") || "";
            }
            var txt = lang === "gu"
                ? (el.getAttribute("data-gu") || el.dataset.krOrigEn)
                : el.dataset.krOrigEn;

            if (el.tagName === "INPUT" && (el.type === "submit" || el.type === "button")) {
                el.value = txt;
            } else {
                el.textContent = txt;
            }
        }

        var phEls = document.querySelectorAll("[data-ph-en]");
        for (var j = 0; j < phEls.length; j++) {
            var pel = phEls[j];
            var pTxt = lang === "gu"
                ? (pel.getAttribute("data-ph-gu") || pel.getAttribute("data-ph-en"))
                : pel.getAttribute("data-ph-en");
            if (pTxt) pel.placeholder = pTxt;
        }
    }

    function applyDictionaryWalk(lang) {
        // 1. Walk Text Nodes cleanly (skip elements already managed by data-en)
        var walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function (node) {
                    var parent = node.parentElement;
                    if (!parent || shouldSkipElement(parent)) return NodeFilter.FILTER_REJECT;
                    if (parent.hasAttribute("data-en") || (parent.closest && parent.closest("[data-en]"))) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (!norm(node.nodeValue)) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        var node;
        while ((node = walker.nextNode())) {
            if (!origTextMap.has(node)) {
                origTextMap.set(node, node.nodeValue);
            }
            var orig = origTextMap.get(node);
            if (lang === "en") {
                if (node.nodeValue !== orig) node.nodeValue = orig;
            } else {
                var tr = translateStrToGu(orig);
                if (tr !== null && node.nodeValue !== tr) {
                    node.nodeValue = tr;
                }
            }
        }

        // 2. Submit & Button <input> values (keeping ASP.NET __doPostBack IDs/names untouched)
        var inputs = document.querySelectorAll("input[type='submit'], input[type='button']");
        for (var i = 0; i < inputs.length; i++) {
            var inp = inputs[i];
            if (shouldSkipElement(inp) || inp.hasAttribute("data-en")) continue;
            if (inp.dataset.krOrigVal === undefined) {
                inp.dataset.krOrigVal = inp.value || "";
            }
            if (lang === "en") {
                inp.value = inp.dataset.krOrigVal;
            } else {
                var vTr = translateStrToGu(inp.dataset.krOrigVal);
                if (vTr !== null) inp.value = vTr;
            }
        }

        // 3. Input placeholders
        var phInputs = document.querySelectorAll("input[placeholder], textarea[placeholder]");
        for (var k = 0; k < phInputs.length; k++) {
            var pi = phInputs[k];
            if (shouldSkipElement(pi) || pi.hasAttribute("data-ph-en")) continue;
            if (pi.dataset.krOrigPh === undefined) {
                pi.dataset.krOrigPh = pi.placeholder || "";
            }
            if (lang === "en") {
                pi.placeholder = pi.dataset.krOrigPh;
            } else {
                var nPh = norm(pi.dataset.krOrigPh);
                if (Object.prototype.hasOwnProperty.call(PH_DICT, nPh)) {
                    pi.placeholder = PH_DICT[nPh];
                } else {
                    var phTr = translateStrToGu(pi.dataset.krOrigPh);
                    if (phTr !== null) pi.placeholder = phTr;
                }
            }
        }

        // 4. Dropdown <option> visible labels ONLY (never touch option.value!)
        var opts = document.querySelectorAll("select option");
        for (var m = 0; m < opts.length; m++) {
            var opt = opts[m];
            if (shouldSkipElement(opt)) continue;
            if (opt.dataset.krOrigOpt === undefined) {
                opt.dataset.krOrigOpt = opt.text || "";
            }
            if (lang === "en") {
                opt.text = opt.dataset.krOrigOpt;
            } else {
                var oTr = translateStrToGu(opt.dataset.krOrigOpt);
                if (oTr !== null) opt.text = oTr;
            }
        }
    }

    function updateToggleButtons(lang) {
        var btnEn = document.getElementById("btnLangEn");
        var btnGu = document.getElementById("btnLangGu");
        if (btnEn && btnGu) {
            btnEn.classList.toggle("active", lang === "en");
            btnGu.classList.toggle("active", lang === "gu");
        }
        document.documentElement.lang = (lang === "gu") ? "gu" : "en";
    }

    function persistLang(lang) {
        try { localStorage.setItem("krLang", lang); } catch (e) { }
        try { document.cookie = "krLang=" + lang + "; path=/; max-age=31536000"; } catch (e) { }
    }

    function getSavedLang() {
        try {
            var s = localStorage.getItem("krLang");
            if (s === "gu" || s === "en") return s;
        } catch (e) { }
        try {
            var m = document.cookie.match(/(?:^|;\s*)krLang=(en|gu)/);
            if (m) return m[1];
        } catch (e) { }
        return "en";
    }

    function applyLanguage(lang) {
        currentLang = (lang === "gu") ? "gu" : "en";
        applyExplicitAttributes(currentLang);
        applyDictionaryWalk(currentLang);
        updateToggleButtons(currentLang);
        persistLang(currentLang);
    }

    // Expose public switcher & helper so Guest Guard can inspect original English text
    window.krSetLang = function (lang) {
        applyLanguage(lang);
    };

    window.krGetOriginalEnglish = function (el) {
        if (!el) return "";
        if (el.dataset && el.dataset.krOrigEn) return el.dataset.krOrigEn;
        if (el.dataset && el.dataset.krOrigVal) return el.dataset.krOrigVal;
        if (el.hasAttribute && el.hasAttribute("data-en")) return el.getAttribute("data-en") || "";
        var innerEn = el.querySelector ? el.querySelector("[data-en]") : null;
        if (innerEn) return innerEn.getAttribute("data-en") || "";
        if (el.tagName === "INPUT" && (el.type === "submit" || el.type === "button")) {
            return (el.dataset && el.dataset.krOrigVal) ? el.dataset.krOrigVal : (el.value || "").trim();
        }
        var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var buf = "";
        var t;
        while ((t = w.nextNode())) {
            buf += origTextMap.has(t) ? origTextMap.get(t) : t.nodeValue;
        }
        return (buf || el.innerText || el.value || "").trim();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            applyLanguage(getSavedLang());
        });
    } else {
        applyLanguage(getSavedLang());
    }
})();
