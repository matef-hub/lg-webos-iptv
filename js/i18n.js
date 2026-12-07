/* oTTo - UI languages. English is the source and the fallback:
   any string missing from AR shows in English, so nothing ever breaks. */
(function(){
var AR={
/* top bar and tabs */
"Home":"الرئيسية","Live TV":"البث المباشر","Movies":"أفلام","Series":"مسلسلات","Multi Screen":"تعدد الشاشات","Search":"بحث","Settings":"الإعدادات",
"User: ":"المستخدم: ","No user yet":"لا يوجد مستخدم",
"Recently viewed":"المشاهدة حديثًا","On air right now":"على الهواء الآن","Your film library":"مكتبة أفلامك","Seasons and episodes":"المواسم والحلقات","Saved by you":"اللي حفظته","Favorite":"المفضلة","Edit sections":"ترتيب الأقسام","OK opens the full list":"OK يفتح القائمة كاملة",
/* hero and rows */
"Continue watching":"متابعة المشاهدة","Popular movies":"أفلام رائجة","Featured series":"مسلسل مميز","Live now":"مباشر الآن","Featured movie":"فيلم مميز",
"Top rated":"الأعلى تقييماً","Recently added":"أضيف حديثاً","Newest":"الأحدث","More like this":"مشابه لهذا",
"↻  Start over":"↻  من البداية","ⓘ  More info":"ⓘ  المزيد","View all\n":"عرض الكل\n","Show more\n":"عرض المزيد\n","Show more  (":"عرض المزيد  (",
" min left":" دقيقة متبقية"," left":" متبقٍ",
/* types and labels */
"Movie":"فيلم","Episode":"حلقة","Live":"مباشر","Hidden":"مخفي","Events":"الفعاليات","Guide":"الدليل","Channels":"القنوات","Favourites":"المفضلة",
"Category: ":"الفئة: ","Sort: ":"الترتيب: ","Sort by":"ترتيب حسب","Original order":"الترتيب الأصلي","Provider order":"ترتيب المزود","A to Z":"من أ إلى ي","Year (newest first)":"السنة (الأحدث أولاً)","Categories and list (default)":"فئات وقائمة (افتراضي)","Tile grid (old)":"شبكة مصغرات (قديم)",
"Now: ":"الآن: ","Next: ":"التالي: ","No programme guide for this channel":"لا يوجد دليل برامج لهذه القناة",
/* search */
"Search channels":"بحث في القنوات","Search channels, movies and series":"ابحث في القنوات والأفلام والمسلسلات","New search":"بحث جديد","Clear search":"مسح البحث","Clear":"مسح","Any rating":"أي تقييم","All categories":"كل التصنيفات","Clear filters":"مسح الفلاتر","Nothing matches these filters.":"لا نتائج بهذه الفلاتر.",
"Type at least 2 letters. Press OK on the box to open the keyboard.":"اكتب حرفين على الأقل. اضغط OK على المربع لفتح لوحة المفاتيح.",
" results. Press Down to browse.":" نتيجة. اضغط أسفل للتصفح.",
"Nothing found for ":"لا نتائج لـ ","\". Try fewer letters.":"\". جرّب حروفاً أقل.",
/* metadata + pagination (matef fork) */
"Metadata":"البيانات الوصفية","Posters and ratings (TMDB/OMDb)":"البوسترات والتقييمات (TMDB/OMDb)",
"Free API keys. They stay on this TV and are never shared. TMDB gives posters and Arabic synopsis; OMDb gives IMDb ratings. Leave empty to use the provider's own data.":"مفاتيح API مجانية. تبقى على هذا التلفزيون ولا تُشارك مع أحد. TMDB للبوسترات والقصة بالعربية، وOMDb لتقييم IMDb. اتركها فارغة لاستخدام بيانات المزود.",
"TMDB API key":"مفتاح TMDB","OMDb API key":"مفتاح OMDb","Save keys":"حفظ المفاتيح","Keys saved":"تم حفظ المفاتيح",
"Get a free TMDB key at themoviedb.org (account -> Settings -> API) and a free OMDb key at omdbapi.com/apikey.aspx.":"احصل على مفتاح TMDB مجاني من themoviedb.org (الحساب ثم الإعدادات ثم API) ومفتاح OMDb مجاني من omdbapi.com/apikey.aspx.",
"Page ":"الصفحة "," of ":" من ","Next page":"الصفحة التالية","Previous page":"الصفحة السابقة",
"Cast":"طاقم العمل","Works of ":"أعمال ","Loading cast...":"جارٍ تحميل طاقم العمل...","No cast info":"لا توجد بيانات عن طاقم العمل","Not in your library":"غير متوفر في مكتبتك",
/* settings rail */
"Accounts":"الحسابات","Add account":"إضافة حساب","Performance":"الأداء","Playback":"التشغيل","Library and sorting":"المكتبة والترتيب","Parental control":"رقابة الأهل","Free channels":"قنوات مجانية","Speed test":"اختبار السرعة","About":"حول","Exit":"خروج","Language":"اللغة",
/* accounts */
"IN USE":"قيد الاستخدام","Built in, no login needed":"مدمج، لا يحتاج تسجيل دخول","Xtream login":"دخول Xtream","Playlist link":"رابط قائمة تشغيل",
"Expired on ":"انتهى في ","Valid until ":"صالح حتى ","No end date":"بلا تاريخ انتهاء","Press Refresh to check":"اضغط تحديث للفحص",
"Status":"الحالة","Days left":"الأيام المتبقية","Connections":"الاتصالات","Last checked":"آخر فحص","Not yet":"ليس بعد","No end":"بلا نهاية","Unknown":"غير معروف","Just now":"الآن"," min ago":" دقيقة مضت"," h ago":" ساعة مضت"," d ago":" يوم مضى",
"Use this":"استخدام هذا","Edit":"تعديل","Refresh details":"تحديث البيانات","Remove":"إزالة","Use this source":"استخدام هذا المصدر",
"Playlist links have no account details.":"روابط قوائم التشغيل لا تحمل بيانات حساب.",
" official free channels (news, sports, documentary, kids, culture, religion). Its own user: separate home, favourites and history. Streams can go offline.":" قناة مجانية رسمية (أخبار، رياضة، وثائقيات، أطفال، ثقافة، دين). لها مستخدمها الخاص: رئيسية ومفضلة وسجل منفصل. قد تتوقف القنوات أحياناً.",
"Choose a free playlist":"اختر قائمة مجانية","All free channels":"كل القنوات المجانية",
"Arab-region national TV":"قنوات عربية وطنية","World news":"أخبار عالمية","Sports and entertainment":"رياضة وترفيه","Documentary and culture":"وثائقي وثقافة","Kids":"أطفال","Religion":"دين","Arabic-language channels":"قنوات بالعربية",
/* add account */
"Add playlist link":"إضافة رابط قائمة","Add source (playlist link or Xtream login)":"إضافة مصدر (رابط قائمة أو دخول Xtream)","Add your source":"أضف مصدرك",
"Add only playlists and logins you are entitled to use. This app does not include or supply any channels. Poster art comes from your provider's data.":"أضف فقط القوائم وتسجيلات الدخول التي يحق لك استخدامها. هذا التطبيق لا يتضمن ولا يوفّر أي قنوات. صور الأغلفة تأتي من بيانات المزود.",
"Send link from phone (QR)":"إرسال الرابط من الهاتف (QR)","Send key from phone (QR)":"إرسال المفتاح من الهاتف (QR)","Type link from phone (QR)":"كتابة الرابط من الهاتف (QR)","Type from phone (QR)":"الكتابة من الهاتف (QR)","Type on the TV":"الكتابة على التلفاز",
"Test connection":"اختبار الاتصال","Reload now":"إعادة التحميل الآن","Show password":"إظهار كلمة المرور","Remove key":"إزالة المفتاح","Save key":"حفظ المفتاح","Test key":"اختبار المفتاح","Test the key now":"اختبار المفتاح الآن",
"Fill in server, username and password first.":"املأ الخادم واسم المستخدم وكلمة المرور أولاً.",
"This needs the oTTo helper service on the TV, which is not available in this install.":"هذا يحتاج خدمة oTTo المساعدة على التلفاز، وهي غير متوفرة في هذه النسخة.",
"This needs the oTTo helper service on the TV, which is not available in this install. Type the details on the TV instead.":"هذا يحتاج خدمة oTTo المساعدة على التلفاز، وهي غير متوفرة في هذه النسخة. اكتب البيانات على التلفاز بدلاً من ذلك.",
"Expired. Close and try again.":"انتهت الصلاحية. أغلق وحاول مجدداً.","Expired. Go back and try again.":"انتهت الصلاحية. ارجع وحاول مجدداً.",
"The phone sent an empty answer. Close this and try again.":"أرسل الهاتف رداً فارغاً. أغلق هذا وحاول مجدداً.",
"The helper on the TV is not answering (":"المساعد على التلفاز لا يستجيب (",
"1. Phone on the same Wi-Fi.  2. Scan the code or open ":"١. الهاتف على نفس شبكة Wi-Fi.  ٢. امسح الرمز أو افتح ",
"1. Connect your phone to the same Wi-Fi as this TV.":"١. وصّل هاتفك بنفس شبكة Wi-Fi لهذا التلفاز.","2. Scan the code (or open the address below).":"٢. امسح الرمز (أو افتح العنوان أدناه).",
/* performance and playback */
"Light (fastest)":"خفيف (الأسرع)","Balanced":"متوازن","Focused card zoom":"تكبير البطاقة المحددة","Focused card glow":"توهج البطاقة المحددة","Smooth motion":"حركة سلسة",
"Cinematic backgrounds are not offered: your provider list does not include landscape artwork we can rely on.":"الخلفيات السينمائية غير متاحة: قائمة المزود لا تتضمن صوراً عرضية يمكن الاعتماد عليها.",
"Player for streams":"مشغل القنوات","oTTo player (recommended)":"مشغل oTTo (موصى به)","TV built-in player":"مشغل التلفاز المدمج","Player engine:   ":"محرك التشغيل:   ",
"Fit (original shape)":"ملاءمة (الشكل الأصلي)","Fill screen (crop the edges)":"ملء الشاشة (قص الأطراف)","Stretch to screen":"تمدد على الشاشة","Zoom 125%":"تكبير 125%",
"Live TV style":"نمط البث المباشر","Off":"إيقاف","Turn off":"إيقاف","Turn on":"تشغيل","On":"تشغيل","Mode":"الوضع","Player":"المشغل",
/* parental */
"Choose a 4 digit PIN":"اختر رمز PIN من 4 أرقام","PIN to turn off":"رمز PIN للإيقاف","Use 4 to 8 digits.":"استخدم من 4 إلى 8 أرقام.","Wrong PIN.":"رمز PIN خاطئ.",
"It works by words in names, so it cannot catch everything. The PIN is stored on this TV only.":"يعمل بالكلمات في الأسماء، لذا لا يمكنه الإمساك بكل شيء. يُخزَّن رمز PIN على هذا التلفاز فقط.",
/* speed test */
"Internet speed on this TV":"سرعة الإنترنت على هذا التلفاز","Downloads a 10 MB test file from Cloudflare (free, no account).":"يحمّل ملف اختبار 10 ميغابايت من Cloudflare (مجاني، بلا حساب).",
"Run test":"تشغيل الاختبار","Not run yet.":"لم يُشغَّل بعد.","Testing...":"جارٍ الاختبار...","Testing... (about 10 to 30 seconds)":"جارٍ الاختبار... (حوالي 10 إلى 30 ثانية)",
"Test failed. The TV may be offline or the test site is blocked.":"فشل الاختبار. قد يكون التلفاز غير متصل أو موقع الاختبار محجوب.",
"This measures your internet, not your provider. Provider servers can be slower or faster.":"هذا يقيس اتصالك بالإنترنت وليس المزود. خوادم المزود قد تكون أبطأ أو أسرع.",
"Fine for 4K.":"مناسب لـ 4K.","Fine for Full HD.":"مناسب لـ Full HD.","Fine for HD, Full HD may stutter.":"مناسب لـ HD، وقد يتقطع Full HD.","Too slow for HD. Try cable or move closer to the router.":"بطيء جداً لـ HD. جرّب الكابل أو الاقتراب من الراوتر.",
/* about and exit */
"Bring your own playlist. This app includes no channels.":"أحضر قائمتك الخاصة. هذا التطبيق لا يتضمن أي قنوات.","Version ":"الإصدار ","done by Mohamed atef":"done by Mohamed atef",
"Helper service: ":"الخدمة المساعدة: ","available (fetches with other User-Agents, phone entry)":"متوفرة (جلب بوكلاء مستخدم آخرين، إدخال من الهاتف)","not available":"غير متوفرة",
"Exit oTTo?":"الخروج من oTTo؟","Exit app":"الخروج من التطبيق","Stay":"البقاء","You can come back any time from the TV home screen.":"يمكنك العودة في أي وقت من الشاشة الرئيسية للتلفاز.",
/* categories and live */
"Manage / find categories":"إدارة / البحث عن فئات","Find category":"البحث عن فئة","Choose a category":"اختر فئة","No category matches.":"لا توجد فئة مطابقة.",
"Press OK on a category to hide or show it. Hidden ones are kept under Hidden at the bottom.":"اضغط OK على فئة لإخفائها أو إظهارها. المخفية تبقى تحت «مخفي» في الأسفل.",
"All channels":"كل القنوات","Recently watched":"شوهد مؤخراً","No favourite channels yet. Hold OK on a channel to add one.":"لا قنوات مفضلة بعد. اضغط مطولاً OK على قناة لإضافتها.","Nothing watched yet.":"لم تُشاهد شيئاً بعد.","No channels match.":"لا قنوات مطابقة.",
"No live events from this source. Events show here when a provider supplies them.":"لا فعاليات مباشرة من هذا المصدر. تظهر الفعاليات هنا عندما يوفرها المزود.",
"OK  Watch      Hold OK  Options":"OK  مشاهدة      ضغطة مطولة OK  خيارات","OK  Watch      Hold OK  Favourite":"OK  مشاهدة      ضغطة مطولة OK  مفضلة",
"OK  Play        BACK  Return":"OK  تشغيل        BACK  رجوع",
"Choose channel":"اختيار قناة","Choose channel for tile ":"اختيار قناة للبلاطة ","Empty":"فارغ","Full":"ملء الشاشة","Audio":"الصوت","Back":"رجوع","Close":"إغلاق",
"Arabic":"العربية","Sports":"رياضة","Movies and series":"أفلام ومسلسلات","News":"أخبار","Countries and more":"دول وأخرى",
"Could not play this channel here":"تعذر تشغيل هذه القناة هنا","Starting...":"جارٍ البدء...",
"Added to favourites: ":"أضيف إلى المفضلة: ","Removed from favourites: ":"أزيل من المفضلة: ",
"♡  Add to favourites":"♡  إضافة إلى المفضلة","♥  In favourites (OK to remove)":"♥  في المفضلة (OK للإزالة)",
/* player, tracks, subtitles */
"Subtitles":"الترجمة","Audio language":"لغة الصوت","Subtitles from a link (.srt or .vtt)":"ترجمة من رابط (.srt أو .vtt)","Load subtitles":"تحميل الترجمة","Find subtitles / player settings":"البحث عن ترجمة / إعدادات المشغل",
"SubDL key: ":"مفتاح SubDL: ","This stream has no subtitle tracks. You can load a .srt or .vtt file from a link below.":"هذا البث بلا مسارات ترجمة. يمكنك تحميل ملف .srt أو .vtt من رابط أدناه.",
"No audio choice reported: the stream has one audio track, or this TV's player does not expose track switching.":"لا خيار صوت متاح: البث له مسار صوتي واحد، أو مشغل هذا التلفاز لا يتيح تبديل المسارات.",
"Your audio and subtitle language choice is remembered for next time. Back closes this panel.":"يُحفظ اختيارك للغة الصوت والترجمة للمرة القادمة. زر الرجوع يغلق هذه اللوحة.",
"Subtitles on a title only show if the provider or playlist supplies them. In the player you can also search subtitles.":"تظهر ترجمة العنوان فقط إذا وفرها المزود أو القائمة. ويمكنك أيضاً البحث عن ترجمة داخل المشغل.",
"English":"الإنجليزية","French":"الفرنسية","German":"الألمانية","Italian":"الإيطالية","Spanish":"الإسبانية","Turkish":"التركية",
"Watch fullscreen":"مشاهدة بملء الشاشة","Watch free channels":"مشاهدة القنوات المجانية","Official free stream":"بث مجاني رسمي",
/* misc states and messages */
"Loading...":"جارٍ التحميل...","Nothing in this section.":"لا شيء في هذا القسم.","Nothing here.":"لا شيء هنا.","Could not load: ":"تعذر التحميل: ","Could not start: ":"تعذر البدء: ","Retry now":"إعادة المحاولة الآن",
"Added.":"تمت الإضافة.","Press again to remove":"اضغط مجدداً للإزالة","No episodes listed.":"لا حلقات معروضة.","Title":"العنوان","OK":"OK","Cancel":"إلغاء","http://...":"http://...",
"Enter a link starting with http:// or https://":"أدخل رابطاً يبدأ بـ http:// أو https://",
"No login reply. User \"":"لا رد من تسجيل الدخول. المستخدم \"","\" (upper/lower case matters), password ":"\" (حالة الأحرف مهمة)، كلمة المرور "," chars. Press Save and load for the full list of what was tried.":" حرفاً. اضغط حفظ وتحميل لقائمة كل ما جُرّب.",
"S":"م",
"Sources":"المصادر","Choose a channel":"اختر قناة",
"Interface language. English stays the fallback for anything not yet translated.":"لغة الواجهة. تبقى الإنجليزية بديلاً لأي نص لم يُترجم بعد.",
"Hold OK on a title to add or remove a favourite":"ضغطة مطولة OK على عنوان لإضافته أو إزالته من المفضلة",
"Movies and Culture":"أفلام وثقافة",
"▶  Play":"▶  تشغيل","▶  Resume":"▶  متابعة","▶  Episodes":"▶  الحلقات",
"Play":"تشغيل","Pause":"إيقاف مؤقت","Episodes":"الحلقات","Resume":"متابعة",
"Top rated movies":"الأفلام الأعلى تقييماً","Top rated series":"المسلسلات الأعلى تقييماً",
"Recently added movies":"أفلام أضيفت حديثاً","Recently added series":"مسلسلات أضيفت حديثاً",
"Start of your list · movies":"بداية قائمتك · أفلام","Start of your list · series":"بداية قائمتك · مسلسلات",
" channels":" قناة","♥ In favourites":"♥ في المفضلة","♡ Add to favourites":"♡ إضافة إلى المفضلة","Remove from favourites":"إزالة من المفضلة",
"Small groups":"مجموعات صغيرة"," groups with fewer than 5 channels":" مجموعات بأقل من 5 قنوات",
/* playlist file import */
"Playlist file":"ملف قائمة تشغيل","Choose file":"اختر ملفاً","Choose a playlist file from this device":"اختر ملف قائمة من هذا الجهاز",
"An .m3u or .m3u8 file saved on this device. Pick it here instead of typing a link.":"ملف m3u أو m3u8 محفوظ على هذا الجهاز. اختره هنا بدلاً من كتابة رابط.",
"This device has no file picker. Add a playlist link instead.":"هذا الجهاز لا يوفر منتقي ملفات. أضف رابط قائمة بدلاً من ذلك.",
"That file does not look like an M3U playlist.":"هذا الملف لا يبدو قائمة M3U.","Could not read that file.":"تعذر قراءة هذا الملف.",
"Imported from a file on this device. No account details.":"مستورد من ملف على هذا الجهاز. لا بيانات حساب.",
"Choose a different file":"اختر ملفاً آخر","Save name":"حفظ الاسم","Name saved.":"تم حفظ الاسم.",
"Saving the file...":"جارٍ حفظ الملف...",
"The playlist file is not on this device any more. Import it again.":"ملف القائمة لم يعد على هذا الجهاز. استورده مرة أخرى.",
"That file is a single stream, not a channel list.":"هذا الملف بث واحد وليس قائمة قنوات.",
"This device could not keep the file. It plays now, but import it again after restarting.":"لم يستطع الجهاز حفظ الملف. يعمل الآن، لكن استورده مرة أخرى بعد إعادة التشغيل.",
/* language names for the setting itself */
"العربية":"العربية",
/* stalker portal */
"Stalker portal":"بوابة Stalker","Stalker portal (portal URL + MAC)":"بوابة Stalker (عنوان البوابة + MAC)",
"Portal address (http://host:port/c)":"عنوان البوابة (http://host:port/c)","MAC address (as registered with your provider)":"عنوان MAC (كما هو مسجل عند المزود)",
"Add Stalker portal":"إضافة بوابة Stalker",
"Portal address and the MAC address your provider registered. LG and Android only: a browser cannot send the portal's cookie.":"عنوان البوابة وعنوان MAC المسجل عند المزود. على LG وأندرويد فقط: المتصفح لا يستطيع إرسال كوكي البوابة.",
"Portal login needs the LG or Android app. On this device add the provider's M3U link instead.":"تسجيل الدخول بالبوابة يحتاج تطبيق LG أو أندرويد. على هذا الجهاز استخدم رابط M3U من المزود.",
"That MAC address does not look right. It looks like 00:1A:79:12:34:56.":"عنوان MAC غير صحيح. مثاله 00:1A:79:12:34:56.",
"Enter the portal address first.":"أدخل عنوان البوابة أولاً.",
"Add source (playlist link, Xtream login or portal)":"إضافة مصدر (رابط قائمة أو تسجيل Xtream أو بوابة)",
};
/* Added for 0.9.14: the strings that were still falling back to English. */
var AR2={
/* add-source form */
"Add source":"إضافة مصدر","Edit account":"تعديل الحساب","Save and load":"حفظ وتحميل","Name":"الاسم","Server (host or http://host)":"السيرفر (اسم المضيف أو http://host)","Port (optional, e.g. 8080)":"المنفذ (اختياري، مثل 8080)","Username":"اسم المستخدم","Password":"كلمة المرور","Playlist link (M3U)":"رابط قائمة (M3U)","Xtream login (server, username, password)":"دخول Xtream (سيرفر، مستخدم، كلمة مرور)","Stalker portal (portal URL + MAC)":"بوابة Stalker (رابط البوابة + MAC)","MAC address (as registered with your provider)":"عنوان MAC (كما هو مسجَّل عند مزوّدك)","Portal address (http://host:port/c)":"عنوان البوابة (http://host:port/c)","Playlist link (http...)":"رابط قائمة التشغيل (http...)","My provider":"مزوّدي","My playlist":"قائمتي",

/* quran section */
"Quran":"القرآن","Reciters":"القرّاء","Quran radio":"إذاعة القرآن","Choose a reciter, then a surah. Audio comes from mp3quran.net.":"اختر القارئ ثم السورة. الصوت من mp3quran.net.",
"Loading the Quran lists...":"جارٍ تحميل قوائم القرآن...","Could not load the Quran lists.":"تعذّر تحميل قوائم القرآن.","Try again":"حاول مرة أخرى",
"This reciter has no surah list on the server.":"لا توجد قائمة سور لهذا القارئ على الخادم.","Back":"رجوع","← Back":"← رجوع","← Reciters":"← القرّاء",
"Live recitation streams from mp3quran.net. Press OK to listen, Back to stop.":"بث مباشر للتلاوة من mp3quran.net. اضغط OK للاستماع، وزر الرجوع للإيقاف.",
"No radio streams came back from the server.":"لم تصل أي إذاعات من الخادم.","Reciters and radio streams from the mp3quran.net public API. Nothing here is recorded or re-hosted by oTTo.":"القرّاء والإذاعات من واجهة mp3quran.net العامة. لا شيء هنا مسجَّل أو مُستضاف عند oTTo.",

"Active":"نشط","An M3U link from your provider.":"رابط M3U من مزوّدك.",
"Applied when a title has a matching track. You can still switch while playing.":"يُطبَّق عندما يحتوي العنوان على مسار مطابق. يمكنك التبديل أثناء التشغيل.",
"Applies to Home rows, categories and lists.":"ينطبق على صفوف الرئيسية والتصنيفات والقوائم.",
"Audio & subtitles":"الصوت والترجمة","Close oTTo":"إغلاق oTTo","Default languages":"اللغات الافتراضية",
"Fetch the library again from your provider.":"إعادة جلب المكتبة من مزوّدك.",
"Free channels is its own account":"القنوات المجانية حساب مستقل",
"Free playlist":"قائمة مجانية",
"Helper service: not available":"خدمة المساعدة غير متاحة",
"Hide adult content":"إخفاء المحتوى للبالغين",
"oTTo · done by Mohamed atef":"oTTo · done by Mohamed atef",
"Next episode":"الحلقة التالية",
"Off. Hides categories and titles with adult words in the name.":"مغلق. يخفي التصنيفات والعناوين التي تحتوي كلمات للبالغين.",
"On":"مفتوح","Open Free channels":"فتح القنوات المجانية",
"Paste or type the SubDL key":"الصق أو اكتب مفتاح SubDL",
"Reload":"إعادة التحميل","Reload now":"إعادة التحميل الآن","Auto-refresh":"التحديث التلقائي","Every 6 hours":"كل 6 ساعات","Every 12 hours":"كل 12 ساعة","Every 24 hours":"كل 24 ساعة","Updated":"تم التحديث","h ago":" س","Updated less than an hour ago.":"تم التحديث قبل أقل من ساعة.","Refreshing in the background...":"جارٍ التحديث في الخلفية...",
"Return to the TV home screen.":"العودة إلى شاشة التلفاز الرئيسية.",
"Server, port, username and password from your provider.":"السيرفر والمنفذ واسم المستخدم وكلمة المرور من مزوّدك.",
"Sort titles":"ترتيب العناوين","Speed and looks":"السرعة والمظهر",
"SubDL key: not set":"مفتاح SubDL: غير مضبوط","Subtitle search":"البحث عن ترجمة",
"User:":"المستخدم:","View all":"عرض الكل","Two":"اثنان","Pilot":"الحلقة التجريبية",
"Free channels":"القنوات المجانية","Xtream login":"دخول Xtream",
"✓ VALID":"✓ صالح","✓ Active":"✓ نشط",
"Playlist link":"رابط القائمة","Choose file":"اختيار ملف",
"An M3U link from your provider":"رابط M3U من مزوّدك",
"Settings":"الإعدادات","About":"حول","Exit":"خروج","Exit app":"إغلاق التطبيق",
"Pause":"إيقاف مؤقت","Remove":"إزالة","Full":"ملء الشاشة","Audio":"الصوت",
"Fullscreen":"ملء الشاشة","Exit fullscreen":"إنهاء ملء الشاشة","Surah":"سورة","End of the surah list. Back to stop.":"نهاية قائمة السور. اضغط رجوع للإيقاف.","Loading...":"جارٍ التحميل...","Episode":"حلقة","This episode is not answering yet. Press Back and open it again.":"هذه الحلقة لا تستجيب حتى الآن. اضغط رجوع وافتحها مرة أخرى.",
"Choose a channel":"اختر قناة","Empty":"فارغ","Channels":"القنوات","Events":"الأحداث",
"Guide":"الدليل","Favourites":"المفضلة","No programme guide for this channel":"لا يوجد دليل برامج لهذه القناة",
"Search channels, movies and series":"ابحث في القنوات والأفلام والمسلسلات",
"Recently added":"أُضيف حديثًا","Recently watched":"شوهد حديثًا","Recently added series":"مسلسلات أُضيفت حديثًا",
"Top rated series":"أعلى المسلسلات تقييمًا","Featured movie":"فيلم مميز","Featured series":"مسلسل مميز",
"More like this":"مشابه لهذا","Built in, no login needed":"مدمج، لا يحتاج تسجيل دخول",
"Connections":"الاتصالات","Days left":"الأيام المتبقية","Last checked":"آخر فحص",
"Refresh details":"تحديث البيانات","Edit":"تعديل","Add account":"إضافة حساب",
"Performance":"الأداء","Playback":"التشغيل","Library and sorting":"المكتبة والترتيب",
"Parental control":"رقابة الأهل","Speed test":"اختبار السرعة","Language":"اللغة",
"Mode":"الوضع","Sort by":"الترتيب حسب","Default languages":"اللغات الافتراضية",
"Subtitle search":"البحث عن ترجمة","Free playlist":"قائمة مجانية",
"Downloads a 10 MB test file from Cloudflare (free, no account).":"يُنزّل ملف اختبار بحجم 10 ميجابايت من Cloudflare (مجانًا، بدون حساب).",
"Not run yet.":"لم يُشغَّل بعد.","Just now":"الآن","No end":"بلا نهاية",
"Focused card glow":"توهج البطاقة المحددة","Focused card zoom":"تكبير البطاقة المحددة",
"Smooth motion":"حركة سلسة","Applies to Home rows, categories and lists":"ينطبق على صفوف الرئيسية والتصنيفات والقوائم",
"New search":"بحث جديد","Turn on":"تشغيل","Season":"الموسم",
"Action":"أكشن","Comedy":"كوميديا","Drama":"دراما","Kids":"أطفال","News":"أخبار","Sports":"رياضة",
"Documentary":"وثائقي","Music":"موسيقى","Family":"عائلة","Horror":"رعب","Romance":"رومانسي",
"Thriller":"إثارة","Animation":"رسوم متحركة","Reality":"واقعي","Other":"أخرى","Movies":"أفلام",
"Series":"مسلسلات","All":"الكل","None":"بدون","Automatic":"تلقائي","Balanced":"متوازن",
"Categories and list (default)":"التصنيفات والقائمة (افتراضي)","oTTo player (recommended)":"مشغّل oTTo (موصى به)",
"Provider order":"ترتيب المزوّد","English":"الإنجليزية","On  ":"مفتوح",
"Light":"خفيف","High quality":"جودة عالية","Best":"الأفضل","Always":"دائمًا","Never":"أبدًا",
"Wide list":"قائمة عريضة","Poster grid":"شبكة ملصقات","Categories and list":"التصنيفات والقائمة"
};
for(var k in AR2){if(!(k in AR))AR[k]=AR2[k];}
AR["{n} official free channels (news, sports, documentary, kids, culture, religion). Its own user: separate home, favourites and history. Streams can go offline."]="{n} قناة مجانية رسمية (أخبار، رياضة، وثائقي، أطفال، ثقافة، دين). لها حسابها المستقل: رئيسية ومفضلة وسجل مشاهدة منفصلة. قد تتوقف البثوث أحيانًا.";


var DAYS_AR=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
var MONS_AR=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
var DAYS_EN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var MONS_EN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function lang(){try{return (window.Store&&Store.prefs().lang)||"ar";}catch(e){return "ar";}}
function norm(s){return String(s).replace(/\s+/g," ").replace(/^ | $/g,"");}
function pat(s){
  var m;
  if((m=/^Season (\d+)$/.exec(s)))return "الموسم "+m[1];
  if((m=/^(\d+) min$/.exec(s)))return m[1]+" دقيقة";
  if((m=/^(\d+) h ago$/.exec(s)))return "قبل "+m[1]+" ساعة";
  if((m=/^(\d+) d ago$/.exec(s)))return "قبل "+m[1]+" يوم";
  if((m=/^Version ([\d.]+)$/.exec(s)))return "الإصدار "+m[1];
  if((m=/^(\d+) channels?, (\d+) movies?, (\d+) series? loaded\.$/.exec(s)))return "تم تحميل "+m[1]+" قناة، "+m[2]+" فيلم، "+m[3]+" مسلسل.";
  if((m=/^(\d+) live, (\d+) movies?, (\d+) series?\. (.*)$/.exec(s)))return m[1]+" مباشر، "+m[2]+" أفلام، "+m[3]+" مسلسلات. "+t(m[4]);
  if((m=/^All free channels\s*\((\d+)\)(.*)$/.exec(s)))return "كل القنوات المجانية ("+m[1]+")"+m[2];
  if((m=/^All channels\s*·\s*(\d+) channels?$/.exec(s)))return "كل القنوات · "+m[1]+" قناة";
  if((m=/^(\d+) channels$/.exec(s)))return m[1]+" قناة";
  if((m=/^(\d+) movies$/.exec(s)))return m[1]+" فيلم";
  if((m=/^(\d+) series$/.exec(s)))return m[1]+" مسلسل";
  if((m=/^(\d+) free official channels\.?$/.exec(s)))return m[1]+" قناة مجانية رسمية.";
  if((m=/^Xtream login\s*·\s*(.+)$/.exec(s)))return "دخول Xtream · "+m[1];
  /* 0.9.35: error and playback notices */
  if((m=/^(.*?\.) Trying once more automatically in a few seconds\.$/.exec(s)))return t(m[1])+" ستُعاد المحاولة تلقائياً بعد ثوانٍ.";
  if((m=/^Could not load: (.*)$/.exec(s)))return "تعذر التحميل: "+t(m[1]);
  if((m=/^Could not start: (.*)$/.exec(s)))return "تعذر البدء: "+t(m[1]);
  if((m=/^Server answered HTTP (\d+)(?:: (.*))? \(wrong login, expired account, or blocked\)\.$/.exec(s)))return "رد الخادم HTTP "+m[1]+(m[2]?": "+m[2]:"")+" (بيانات دخول خاطئة أو حساب منتهٍ أو محظور).";
  if((m=/^Server answered HTTP (\d+) \(too many requests, the provider is rate limiting\)\.$/.exec(s)))return "رد الخادم HTTP "+m[1]+" (طلبات كثيرة جداً، المزوّد يقيّد المعدل).";
  if((m=/^Server answered HTTP (\d+) and rejected the login\. .*$/.exec(s)))return "رد الخادم HTTP "+m[1]+" ورفض الدخول. تحقّق من اسم المستخدم (الأحرف الكبيرة مهمّة) وكلمة المرور، أو قد يكون الحساب منتهياً.";
  if((m=/^Server answered HTTP (\d+) but not with a login reply\. .*$/.exec(s)))return "رد الخادم HTTP "+m[1]+" لكن ليس بردّ دخول. قد يكون العنوان أو المنفذ خاطئاً.";
  if((m=/^Server answered HTTP (\d+)$/.exec(s)))return "رد الخادم HTTP "+m[1];
  if((m=/^Server answered (\d+)$/.exec(s)))return "رد الخادم "+m[1];
  if((m=/^(.*) \(helper service not installed on this TV\)\.$/.exec(s)))return t(m[1])+" (خدمة المساعد غير مثبّتة على هذا التلفاز).";
  if((m=/^(.*); helper: (.*)\.$/.exec(s)))return t(m[1])+"؛ المساعد: "+m[2]+".";
  if((m=/^Could not connect$/.exec(s)))return "تعذّر الاتصال";
  if((m=/^Account status is (.*)\.$/.exec(s)))return "حالة الحساب: "+m[1]+".";
  if((m=/^No channels found in (.*)\.$/.exec(s)))return "لم يُعثر على قنوات في "+m[1]+".";
  if((m=/^No channels found\. (.*)$/.exec(s)))return "لم يُعثر على قنوات. "+t(m[1]);
  if((m=/^Cannot play this stream \((.*)\)$/.exec(s)))return "تعذّر تشغيل هذا البث ("+m[1]+").";
  if((m=/^(.*?)   \(using the TV's built-in player\)$/.exec(s)))return m[1]+"   (باستخدام مشغّل التلفاز المدمج)";
  if((m=/^(.*?)   \(resumed at (.*)\)$/.exec(s)))return m[1]+"   (استئناف من "+m[2]+")";
  if((m=/^(.*?)   \(Up\/Down: channel, Info: audio and subtitles\)$/.exec(s)))return m[1]+"   (▲▼: القناة · Info: الصوت والترجمة)";
  if((m=/^(.*?)   \(Info: audio and subtitles\)$/.exec(s)))return m[1]+"   (Info: الصوت والترجمة)";
  if((m=/^(.*?)   \(Up: audio and subtitles\)$/.exec(s)))return m[1]+"   (▲: الصوت والترجمة)";
  if((m=/^Loading (.*)\.\.\.$/.exec(s)))return "جارٍ تحميل "+m[1]+"...";
  if((m=/^Imported (.*)\. Loading\.\.\.$/.exec(s)))return "تم استيراد "+m[1]+". جارٍ التحميل...";
  if((m=/^Unknown error \((.*)\)\.$/.exec(s)))return "خطأ غير معروف ("+m[1]+").";
  if((m=/^The portal did not answer like a Stalker portal \(HTTP (\d+)\)\.$/.exec(s)))return "البوابة لم تردّ كبوابة Stalker (HTTP "+m[1]+").";
  if((m=/^The server sent an empty reply\. The provider may block this app or the login is wrong or expired\.( \[.*\])?$/.exec(s)))return "الخادم أرسل ردّاً فارغاً. قد يكون المزوّد يحظر هذا التطبيق أو بيانات الدخول خاطئة أو منتهية."+(m[1]||"");
  if((m=/^The server sent a web page, not a (.*)\. Likely a login page, a block page or a wrong address\.( \[.*\])?$/.exec(s)))return "الخادم أرسل صفحة ويب وليس "+(m[1]==="playlist"?"قائمة تشغيل":m[1])+". على الأرجح صفحة دخول أو حظر أو عنوان خاطئ."+(m[2]||"");
  if((m=/^This looks like an Xtream login reply, not a playlist\. Use the Xtream login option\.( \[.*\])?$/.exec(s)))return "هذا يبدو ردّ دخول Xtream وليس قائمة تشغيل. استخدم خيار دخول Xtream."+(m[1]||"");
  if((m=/^The server refused it: (.*)\.( \[.*\])?$/.exec(s)))return "الخادم رفضها: "+m[1]+"."+(m[2]||"");
  if((m=/^The reply is not in a format this app understands\.( \[.*\])?$/.exec(s)))return "الردّ ليس بصيغة يفهمها التطبيق."+(m[1]||"");
  if((m=/^The server answered but rejected the login \(wrong username or password, or expired account\)\. (.*)$/.exec(s)))return "الخادم أجاب لكنه رفض الدخول (اسم المستخدم أو كلمة المرور خاطئة، أو الحساب منتهٍ). "+m[1];
  if((m=/^The provider is rate limiting this TV \(HTTP 429\)\. The app now waits 10 minutes before trying again\. (.*)$/.exec(s)))return "المزوّد يقيّد معدّل الطلبات من هذا التلفاز (HTTP 429). سينتظر التطبيق 10 دقائق قبل المحاولة مجدداً. "+m[1];
  if((m=/^Could not log in\. (.*)$/.exec(s)))return "تعذّر تسجيل الدخول. "+m[1].replace("Tried:","تمت المحاولة:").replace("The server answered but not with a login reply. Check the host, port and spelling of the username and password, and compare with the address in your other app.","الخادم أجاب لكن ليس بردّ دخول. تحقّق من المضيف والمنفذ وتهجئة اسم المستخدم وكلمة المرور، وقارنها بالعنوان في تطبيقك الآخر.").replace("No address answered: no connection to the provider. Check that the TV is online (Wi-Fi or cable) and the host and port are right. The app will try again by itself.","لا يوجد عنوان يجيب: لا يوجد اتصال بالمزوّد. تحقّق أن التلفاز متصل بالإنترنت (واي فاي أو كابل) وأن المضيف والمنفذ صحيحان. سيعيد التطبيق المحاولة بنفسه.");
  return null;
}
function t(s){
  if(s==null||lang()!=="ar")return s;
  var r=AR[s];if(r!=null)return r;
  var n=norm(s);
  if(n!==s){r=AR[n];if(r!=null)return r;}
  /* a drop-down label carries a trailing arrow: translate the label, keep it */
  var m=/^(.*?)(\s*[▾▴▼⏷]\s*)$/.exec(s);
  if(m){r=AR[norm(m[1])];if(r!=null)return r+m[2];}
  var p=pat(n);
  if(p!=null)return p;
  return s;
}
AR["Live"]="مباشر";
/* 0.9.55: whole messages that used to fall back to English in the Arabic UI */
AR["Wrong PIN."]="رمز PIN خاطئ.";
AR["Keys saved"]="تم حفظ المفاتيح";
AR["No user yet"]="لا يوجد مستخدم بعد";
AR["Name saved."]="تم حفظ الاسم.";
AR["No cast info"]="لا توجد معلومات عن الممثلين";
AR["Last checked"]="آخر فحص";
AR["Clear filters"]="مسح الفلاتر";
AR["All categories"]="كل الأقسام";
AR["Loading cast..."]="جارٍ تحميل الممثلين...";
AR["PIN to turn off"]="أدخل الرمز للإيقاف";
AR["Exit fullscreen"]="إنهاء ملء الشاشة";
AR["Searching MySubs"]="جارٍ البحث في MySubs";
AR["Use 4 to 8 digits."]="استخدم من 4 إلى 8 أرقام.";
AR["Saving the file..."]="جارٍ حفظ الملف...";
AR["Type the key first."]="اكتب المفتاح أولاً.";
AR["Loading episodes..."]="جارٍ تحميل الحلقات...";
AR["Choose a 4 digit PIN"]="اختر رمزاً من 4 أرقام";
AR["Official free stream"]="بث رسمي مجاني";
AR["Press again to remove"]="اضغط مرة أخرى للإزالة";
AR["OK opens the full list"]="OK يفتح القائمة الكاملة";
AR["Press Refresh to check"]="اضغط تحديث للفحص";
AR["Remove from favourites"]="إزالة من المفضلة";
AR["Parental control is on."]="الرقابة الأبوية مفعّلة.";
AR["Parental control is off."]="الرقابة الأبوية متوقفة.";
AR["Could not read that file."]="تعذّر قراءة هذا الملف.";
AR["Expired. Close and try again."]="انتهت الصلاحية. أغلق وحاول مرة أخرى.";
AR["Expired. Go back and try again."]="انتهت الصلاحية. ارجع وحاول مرة أخرى.";
AR["Updated less than an hour ago."]="تم التحديث قبل أقل من ساعة.";
AR["Nothing matches these filters."]="لا شيء يطابق هذه الفلاتر.";
AR["Posters and ratings (TMDB/OMDb)"]="البوسترات والتقييمات (TMDB/OMDb)";
AR["Refreshing in the background..."]="جارٍ التحديث في الخلفية...";
AR["Enter the portal address first."]="أدخل عنوان البوابة أولاً.";
AR["Search channels, movies and series"]="ابحث في القنوات والأفلام والمسلسلات";
AR["This install has no audio element."]="هذه النسخة لا تحتوي على عنصر صوت.";
AR["Testing... (about 10 to 30 seconds)"]="جارٍ الاختبار... (من 10 إلى 30 ثانية تقريباً)";
AR["No programme guide for this channel"]="لا يوجد دليل برامج لهذه القناة";
AR["End of the surah list. Back to stop."]="نهاية قائمة السور. رجوع للإيقاف.";
AR["Sleep timer ended. Playback stopped."]="انتهى مؤقت النوم. تم إيقاف التشغيل.";
AR["Welcome. Press OK on Add your source."]="أهلاً. اضغط OK على إضافة مصدر.";
AR["Subtitle search is for movies and series."]="البحث عن الترجمات للأفلام والمسلسلات.";
AR["Playback speed is for movies and episodes."]="سرعة التشغيل للأفلام والحلقات.";
AR["Sleep timer: stop at the end of this episode"]="مؤقت النوم: الإيقاف في نهاية هذه الحلقة";
AR["Fill in server, username and password first."]="املأ الخادم واسم المستخدم وكلمة المرور أولاً.";
AR["Server, username and password are all needed."]="الخادم واسم المستخدم وكلمة المرور مطلوبة كلها.";
AR["That file does not look like an M3U playlist."]="هذا الملف لا يبدو قائمة M3U.";
AR["Enter a link starting with http:// or https://"]="أدخل رابطاً يبدأ بـ http:// أو https://";
AR["Works on subtitles you loaded or searched here."]="يعمل على الترجمات التي حمّلتها أو بحثت عنها هنا.";
AR["Storage is full: could not save. Clear data in Settings."]="المساحة ممتلئة: لم يتم الحفظ. امسح البيانات من الإعدادات.";
AR["The phone sent an empty answer. Close this and try again."]="الهاتف أرسل رداً فارغاً. أغلق هذا وحاول مرة أخرى.";
AR["This device has no file picker. Add a playlist link instead."]="هذا الجهاز لا يحتوي على منتقي ملفات. أضف رابط قائمة تشغيل بدلاً منه.";
AR["Test failed. The TV may be offline or the test site is blocked."]="فشل الاختبار. قد يكون التلفاز غير متصل أو موقع الاختبار محظور.";
AR["This episode is not answering yet. Press Back and open it again."]="هذه الحلقة لا تستجيب بعد. اضغط رجوع وافتحها مجدداً.";
AR["Type at least 2 letters. Press OK on the box to open the keyboard."]="اكتب حرفين على الأقل. اضغط OK على الحقل لفتح لوحة المفاتيح.";
AR["That MAC address does not look right. It looks like 00:1A:79:12:34:56."]="عنوان MAC هذا لا يبدو صحيحاً. الشكل الصحيح مثل 00:1A:79:12:34:56.";
AR["The radio server did not answer. Try another station, or this one again later."]="خادم الراديو لم يجب. جرّب محطة أخرى أو هذه المحطة لاحقاً.";
AR["Interface language. English stays the fallback for anything not yet translated."]="لغة الواجهة. تبقى الإنجليزية بديلاً لكل ما لم يُترجم بعد.";
AR["This needs the oTTo helper service on the TV, which is not available in this install."]="هذا يحتاج خدمة oTTo المساعدة على التلفاز، وهي غير متوفرة في هذه النسخة.";
AR["This device could not keep the file. It plays now, but import it again after restarting."]="لم يستطع الجهاز الاحتفاظ بالملف. سيعمل الآن، لكن استورده مرة أخرى بعد إعادة التشغيل.";
AR["Get a free TMDB key at themoviedb.org (account -> Settings -> API) and a free OMDb key at omdbapi.com/apikey.aspx."]="احصل على مفتاح TMDB مجاني من themoviedb.org (الحساب -> الإعدادات -> API) ومفتاح OMDb مجاني من omdbapi.com/apikey.aspx.";
AR["Free API keys. They stay on this TV and are never shared. TMDB gives posters and Arabic synopsis;;OMDb gives IMDb rating"]="مفاتيح API مجانية. تبقى على هذا التلفاز ولا تُشارك أبداً. TMDB يعطي البوسترات والملخص العربي؛ OMDb يعطي تقييم IMDb";
AR["More"]="المزيد";AR["Back"]="رجوع";AR["Add to favourites"]="أضف إلى المفضلة";AR["\u2661 Add to favourites"]="\u2661 أضف إلى المفضلة";AR["\u2661  Add to favourites"]="\u2661  أضف إلى المفضلة";AR["\u2665 In favourites"]="\u2665 في المفضلة";AR["\u2665  In favourites (OK to remove)"]="\u2665  في المفضلة (OK للإزالة)";AR["Cannot play this stream."]="تعذر تشغيل هذا البث.";AR["This needs the oTTo helper service, which is not available in this install. Type the details here instead."]="هذا يحتاج خدمة oTTo المساعدة، وهي غير متوفرة في هذه النسخة. اكتب البيانات هنا بدلاً من ذلك.";AR["{n} official free channels (news, sports, documentary, kids, culture, religion). Its own user: separate home, favourites and history. Streams can go offline."]="{n} قناة مجانية رسمية (أخبار، رياضة، وثائقيات، أطفال، ثقافة، دين). لها مستخدمها الخاص: رئيسية ومفضلة وسجل منفصل. قد تتوقف القنوات أحياناً.";
AR["Timed out after 40 seconds. The server is slow or blocked."]="انتهت المهلة بعد 40 ثانية. الخادم بطيء أو محظور.";
AR["Could not reach the server. Either the address is wrong, the TV is offline, or the provider blocks requests from apps (browser CORS block). Check the address first."]="تعذّر الوصول إلى الخادم. إما أن العنوان خاطئ، أو التلفاز غير متصل، أو المزوّد يحظر طلبات التطبيقات (حظر CORS من المتصفح). تحقّق من العنوان أولاً.";
AR["Could not reach the portal."]="تعذّر الوصول إلى البوابة.";
AR["The portal did not give a login token."]="البوابة لم تُعطِ رمز دخول.";
AR["The portal answered but returned no channels. The MAC may not be registered for this portal."]="البوابة أجابت لكنها لم تُرجع قنوات. قد يكون عنوان MAC غير مسجَّل في هذه البوابة.";
AR["The portal did not return a playable link."]="البوابة لم تُرجع رابطاً قابلاً للتشغيل.";
AR["Portal session is gone. Re-open the source."]="انتهت جلسة البوابة. أعد فتح المصدر.";
AR["The portal did not give a playable link for this title."]="البوابة لم تُعطِ رابط تشغيل لهذا العنوان.";
AR["This title has no stream link in the portal."]="هذا العنوان لا يملك رابط بث في البوابة.";
AR["This series has no portal id."]="هذا المسلسل لا يملك معرّفاً في البوابة.";
AR["The guide server took too long."]="خادم الدليل استغرق وقتاً طويلاً.";
AR["Could not load episodes."]="تعذّر تحميل الحلقات.";
AR["Login works but the account has no channels, movies or series listed."]="الدخول يعمل لكن الحساب لا يحتوي قنوات أو أفلاماً أو مسلسلات.";
AR["Loading your library"]="جارٍ تحميل مكتبتك";
AR["Nothing to show."]="لا شيء للعرض.";
AR["No favourites yet. Hold OK on a title to add one."]="لا مفضلات بعد. اضغط مطوّلاً OK على عنوان لإضافته.";
AR["None of this actor's works are in your library"]="لا تتوفر أعمال هذا الممثل في مكتبتك";
AR["Start over"]="من البداية";AR["More info"]="المزيد";
AR["Previous"]="السابق";AR["Next"]="التالي";AR["Snooze 1 hour"]="غفوة ساعة";AR["15 more minutes"]="15 دقيقة إضافية";AR["Play now"]="شغّل الآن";AR["Cancel"]="إلغاء";AR["Live recitation"]="تلاوة مباشرة";AR["Press Back to stop"]="اضغط رجوع للإيقاف";
AR["Manage lists"]="إدارة القوائم";AR["Show, hide and reorder the rows on the Movies and Series pages."]="إظهار وإخفاء وترتيب صفوف صفحتي الأفلام والمسلسلات.";AR["Movies lists"]="قوائم الأفلام";AR["Series lists"]="قوائم المسلسلات";AR["Done"]="تم";AR["Show all and reset order"]="إظهار الكل وإعادة الترتيب";AR["Move mode: Up/Down to move, OK to confirm, Back to cancel"]="وضع التحريك: ▲▼ للتحريك، OK للتأكيد، رجوع للإلغاء";AR["OK on a list name to move it. OK on the tick to show or hide it."]="OK على اسم القائمة لتحريكها. OK على العلامة لإظهارها أو إخفائها.";AR["Top rated"]="الأعلى تقييماً";AR["Recently added"]="أضيف حديثاً";AR["Start of your list"]="بداية قائمتك";AR["\u2665 My favourites"]="\u2665 مفضلتي";
AR["Mute"]="كتم";AR["Unmute"]="تشغيل الصوت";AR["Sleep"]="مؤقت النوم";AR["Aspect"]="العرض";AR["LIVE"]="مباشر";AR["Source"]="الأصلية";AR["Auto"]="تلقائي";AR["This TV cannot play this video format."]="هذا التلفاز لا يدعم صيغة هذا الفيديو.";
AR["Aspect ratio"]="نسبة العرض";
function apply(){var l=lang(),rtl=l==="ar";
  /* The page root stays LTR: the 1920x1080 canvas is positioned and scaled from
     the top-left corner. Right-to-left text and row order are set on #app, so an
     Arabic layout never flips the outer box and shifts the whole screen. */
  document.documentElement.lang=l;document.documentElement.dir="ltr";
  var a=document.getElementById("app");if(a)a.setAttribute("dir",rtl?"rtl":"ltr");
  if(document.body){document.body.classList.toggle("rtl",rtl);document.body.setAttribute("dir",rtl?"rtl":"ltr");}}
window.t=t;
window.I18N={t:t,lang:lang,apply:apply,isRTL:function(){return lang()==="ar";},
  days:function(){return lang()==="ar"?DAYS_AR:DAYS_EN;},
  months:function(){return lang()==="ar"?MONS_AR:MONS_EN;}};
apply();
})();
