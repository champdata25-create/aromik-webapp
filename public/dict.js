/* AROMIK dictionaries: Fragrantica note / accord names → RU, UZ + emoji; brand → country. */
window.AR_DICT = (function () {
  // en | ru | uz | emoji
  var NOTES = `
bergamot|бергамот|Bergamot|🍋
calabrian bergamot|калабрийский бергамот|Kalabriya bergamoti|🍋
lemon|лимон|Limon|🍋
sicilian lemon|сицилийский лимон|Sitsiliya limoni|🍋
amalfi lemon|амальфийский лимон|Amalfi limoni|🍋
lime|лайм|Laym|🍈
orange|апельсин|Apelsin|🍊
bitter orange|горький апельсин|Achchiq apelsin|🍊
blood orange|красный апельсин|Qizil apelsin|🍊
sweet orange|сладкий апельсин|Shirin apelsin|🍊
mandarin orange|мандарин|Mandarin|🍊
tangerine|танжерин|Tanjerin (mandarin)|🍊
clementine|клементин|Klementin|🍊
grapefruit|грейпфрут|Greypfrut|🍊
pink grapefruit|розовый грейпфрут|Pushti greypfrut|🍊
yuzu|юзу|Yuzu|🍋
citron|цитрон|Sitron|🍋
kumquat|кумкват|Kumkvat|🍊
pomelo|помело|Pomelo|🍈
neroli|нероли|Neroli|🌼
petitgrain|петитгрейн|Petitgreyn|🌿
orange blossom|флёрдоранж|Apelsin guli|🌼
lemon verbena|лимонная вербена|Limon verbenasi|🌿
verbena|вербена|Verbena|🌿
lemongrass|лемонграсс|Limon o'ti|🌿
citruses|цитрусы|Sitruslar|🍋
apple|яблоко|Olma|🍏
green apple|зелёное яблоко|Yashil olma|🍏
red apple|красное яблоко|Qizil olma|🍎
pear|груша|Nok|🍐
peach|персик|Shaftoli|🍑
nectarine|нектарин|Nektarin|🍑
apricot|абрикос|O'rik|🍑
plum|слива|Olxo'ri|🍇
cherry|вишня|Gilos|🍒
black cherry|чёрная вишня|Qora gilos|🍒
sour cherry|вишня|Olcha|🍒
raspberry|малина|Malina|🍓
strawberry|клубника|Qulupnay|🍓
wild strawberry|земляника|Yovvoyi qulupnay|🍓
blackberry|ежевика|Maymunjon|🫐
blueberry|черника|Chernika|🫐
black currant|чёрная смородина|Qora smorodina|🍇
red currant|красная смородина|Qizil smorodina|🍒
cassis|кассис|Qora smorodina|🍇
pomegranate|гранат|Anor|🍎
fig|инжир|Anjir|🫐
grapes|виноград|Uzum|🍇
melon|дыня|Qovun|🍈
watermelon|арбуз|Tarvuz|🍉
pineapple|ананас|Ananas|🍍
mango|манго|Mango|🥭
papaya|папайя|Papaya|🥭
passionfruit|маракуйя|Marakuya|🥭
coconut|кокос|Kokos|🥥
banana|банан|Banan|🍌
litchi|личи|Lichi|🍈
lychee|личи|Lichi|🍈
guava|гуава|Guava|🥭
kiwi|киви|Kivi|🥝
quince|айва|Behi|🍐
dates|финики|Xurmo|🌴
cranberry|клюква|Klyukva|🍒
rhubarb|ревень|Ravoch|🌱
red berries|красные ягоды|Qizil rezavor mevalar|🍓
berries|ягоды|Rezavor mevalar|🫐
fruity notes|фруктовые ноты|Mevali notalar|🍇
tropical fruits|тропические фрукты|Tropik mevalar|🍍
exotic fruits|экзотические фрукты|Ekzotik mevalar|🍍
juniper berries|можжевеловые ягоды|Archa mevalari|🌲
juniper|можжевельник|Archa|🌲
cherry blossom|цветущая вишня|Gilos guli|🌸
rose|роза|Atirgul|🌹
turkish rose|турецкая роза|Turk atirguli|🌹
bulgarian rose|болгарская роза|Bolgar atirguli|🌹
damask rose|дамасская роза|Damashq atirguli|🌹
taif rose|таифская роза|Toif atirguli|🌹
may rose|майская роза|May atirguli|🌹
rose petals|лепестки розы|Atirgul barglari|🌹
rose water|розовая вода|Atirgul suvi|🌹
jasmine|жасмин|Yasmin|🌼
jasmine sambac|жасмин самбак|Sambak yasmini|🌼
indian jasmine|индийский жасмин|Hind yasmini|🌼
egyptian jasmine|египетский жасмин|Misr yasmini|🌼
tuberose|тубероза|Tuberoza|🌺
ylang-ylang|иланг-иланг|Ilang-ilang|🌼
orchid|орхидея|Orxideya|🌸
vanilla orchid|ванильная орхидея|Vanil orxideyasi|🌸
lily|лилия|Liliya|🌷
lily-of-the-valley|ландыш|Marvaridgul|🌼
peony|пион|Pion|🌸
iris|ирис|Iris|💜
orris root|корень ириса|Iris ildizi|💜
orris|ирис|Iris|💜
violet|фиалка|Binafsha|💜
violet leaf|лист фиалки|Binafsha bargi|🍃
lavender|лаванда|Lavanda|💜
lavandin|лавандин|Lavandin|💜
geranium|герань|Yoron (geran)|🌸
freesia|фрезия|Freziya|🌼
magnolia|магнолия|Magnoliya|🌸
gardenia|гардения|Gardeniya|🌼
heliotrope|гелиотроп|Geliotrop|💐
mimosa|мимоза|Mimoza|🌼
narcissus|нарцисс|Nargis|🌼
daffodil|нарцисс|Nargis|🌼
osmanthus|османтус|Osmantus|🌼
honeysuckle|жимолость|Asalgul|🌼
carnation|гвоздика (цветок)|Chinnigul|🌸
hibiscus|гибискус|Gibiskus|🌺
lotus|лотос|Nilufar|🪷
water lily|водяная лилия|Suv nilufari|🪷
cyclamen|цикламен|Siklamen|🌸
lilac|сирень|Nastarin|💜
wisteria|глициния|Glitsiniya|💜
frangipani|франжипани|Franjipani|🌺
tiare flower|тиаре|Tiare guli|🌺
champaca|чампака|Champaka|🌼
chamomile|ромашка|Moychechak|🌼
hyacinth|гиацинт|Sumbul|💐
white flowers|белые цветы|Oq gullar|🤍
floral notes|цветочные ноты|Gulli notalar|🌸
linden blossom|липовый цвет|Jo'ka guli|🌼
marigold|бархатцы|Marigold|🌼
poppy|мак|Lolaqizg'aldoq|🌺
chrysanthemum|хризантема|Xrizantema|🌼
acacia|акация|Akatsiya|🌼
broom|дрок|Drok|🌼
immortelle|бессмертник|Boqiygul|🌼
elemi|элеми|Elemi|🌿
pink pepper|розовый перец|Pushti murch|🌶
pepper|перец|Murch|🌶
black pepper|чёрный перец|Qora murch|🌶
white pepper|белый перец|Oq murch|🌶
sichuan pepper|сычуаньский перец|Sichuan murchi|🌶
green pepper|зелёный перец|Yashil murch|🌶
cinnamon|корица|Dolchin|🪵
cardamom|кардамон|Kardamon|🌿
clove|гвоздика|Qalampirmunchoq|🟤
cloves|гвоздика|Qalampirmunchoq|🟤
nutmeg|мускатный орех|Muskat yong'og'i|🌰
ginger|имбирь|Zanjabil|🫚
saffron|шафран|Za'faron|🧡
cumin|кумин|Zira|🌿
coriander|кориандр|Kashnich|🌿
anise|анис|Arpabodiyon|⭐
star anise|бадьян|Badyon|⭐
fennel|фенхель|Fenxel|🌿
caraway|тмин|Zira (kmin)|🌿
turmeric|куркума|Zarchava|🟡
chili pepper|перец чили|Chili|🌶
spices|специи|Ziravorlar|🧂
spicy notes|пряные ноты|Ziravorli notalar|🧂
licorice|лакрица|Shirinmiya|🖤
bay leaf|лавровый лист|Dafna bargi|🍃
allspice|душистый перец|Xushbo'y murch|🌶
mint|мята|Yalpiz|🌿
peppermint|перечная мята|Qalampir yalpiz|🌿
spearmint|мята колосистая|Yalpiz|🌿
basil|базилик|Rayhon|🌿
rosemary|розмарин|Rozmarin|🌿
thyme|тимьян|Timyan|🌿
sage|шалфей|Marmarak|🌿
clary sage|шалфей мускатный|Muskat marmaragi|🌿
tarragon|эстрагон|Tarxun|🌿
artemisia|полынь|Shuvoq|🌿
wormwood|полынь|Shuvoq|🌿
marjoram|майоран|Mayoran|🌿
oregano|орегано|Oregano|🌿
green notes|зелёные ноты|Yashil notalar|🍃
green leaves|зелёные листья|Yashil barglar|🍃
grass|трава|Maysa|🌱
herbal notes|травяные ноты|Giyohli notalar|🌿
tea|чай|Choy|🍵
green tea|зелёный чай|Ko'k choy|🍵
black tea|чёрный чай|Qora choy|🍵
white tea|белый чай|Oq choy|🍵
mate|мате|Mate|🍵
tobacco|табак|Tamaki|🍂
tobacco leaf|табачный лист|Tamaki bargi|🍂
hay|сено|Pichan|🌾
cannabis|каннабис|Kanabis|🌿
galbanum|гальбанум|Galbanum|🌿
ivy|плющ|Pechak|🍃
fig leaf|лист инжира|Anjir bargi|🍃
tomato leaf|лист томата|Pomidor bargi|🍃
bamboo|бамбук|Bambuk|🎋
eucalyptus|эвкалипт|Evkalipt|🌿
cypress|кипарис|Sarv|🌲
pine|сосна|Qarag'ay|🌲
pine tree|сосна|Qarag'ay|🌲
pine needles|сосновые иглы|Qarag'ay ignalari|🌲
fir|пихта|Pixta|🌲
fir resin|пихтовая смола|Pixta smolasi|🌲
spruce|ель|Archa (yel)|🌲
absinthe|абсент|Absent|🌿
seaweed|водоросли|Suv o'tlari|🌿
sandalwood|сандал|Sandal daraxti|🪵
australian sandalwood|австралийский сандал|Avstraliya sandali|🪵
indian sandalwood|индийский сандал|Hind sandali|🪵
mysore sandalwood|майсурский сандал|Maysur sandali|🪵
cedar|кедр|Kedr|🌲
virginia cedar|виргинский кедр|Virjiniya kedri|🌲
atlas cedar|атласский кедр|Atlas kedri|🌲
texas cedar|техасский кедр|Texas kedri|🌲
cedarwood|кедр|Kedr|🌲
vetiver|ветивер|Vetiver|🌾
haitian vetiver|гаитянский ветивер|Gaiti vetiveri|🌾
patchouli|пачули|Pachuli|🍂
indonesian patchouli leaf|индонезийские листья пачули|Indoneziya pachulisi|🍂
oud|уд|Ud|🪵
agarwood (oud)|уд (агаровое дерево)|Ud (agar daraxti)|🪵
agarwood|агаровое дерево|Ud (agar daraxti)|🪵
guaiac wood|гваяковое дерево|Gvayak daraxti|🪵
oakmoss|дубовый мох|Eman moxi|🌿
moss|мох|Mox|🌿
tree moss|древесный мох|Daraxt moxi|🌿
woody notes|древесные ноты|Yog'ochli notalar|🪵
dry woods|сухие древесные ноты|Quruq yog'och|🪵
cashmere wood|кашемировое дерево|Kashmir daraxti|🪵
cashmeran|кашмеран|Kashmeran|🪵
amberwood|амбровое дерево|Amber daraxti|🪵
ambroxan|амброксан|Ambroksan|✨
iso e super|изо е супер|Iso E Super|✨
hedione|гедион|Gedion|🌼
akigalawood|акигалавуд|Akigalavud|🪵
clearwood|клирвуд|Klirvud|🪵
birch|берёза|Qayin|🌳
birch tar|берёзовый дёготь|Qayin qatroni|🪵
oak|дуб|Eman|🌳
teak wood|тик|Tik daraxti|🪵
ebony|эбеновое дерево|Eben daraxti|🪵
rosewood|палисандр|Palisandr|🪵
driftwood|дрифтвуд|Daryo yog'ochi|🪵
hinoki|хиноки|Xinoki|🌲
cypriol|циприол|Sipriol|🌿
nagarmotha|нагармота|Nagarmota|🌿
papyrus|папирус|Papirus|🌾
mahogany|красное дерево|Qizil daraxt|🪵
palo santo|пало санто|Palo santo|🪵
olibanum|ладан|Ladan|🕯
frankincense|ладан|Ladan|🕯
incense|благовония|Isiriq (ladan)|🕯
myrrh|мирра|Mirra|🕯
benzoin|бензоин|Benzoin|🍯
labdanum|лабданум|Labdanum|🍯
amber|амбра|Amber|🟠
ambergris|амбергрис|Ambergris|🌊
resins|смолы|Smolalar|🍯
styrax|стиракс|Stiraks|🍯
opoponax|опопонакс|Opoponaks|🍯
balsam|бальзам|Balzam|🍯
peru balsam|перуанский бальзам|Peru balzami|🍯
tolu balsam|толуанский бальзам|Tolu balzami|🍯
mastic|мастика|Mastika|🌿
copaiba|копайба|Kopayba|🍯
smoke|дым|Tutun|💨
leather|кожа|Charm|🟫
suede|замша|Zamsha|🟫
musk|мускус|Mushk|🤍
white musk|белый мускус|Oq mushk|🤍
musk mallow|мускусная мальва|Mushk gulxayrisi|🤍
civet|цибетин|Sivet|🐾
castoreum|кастореум|Kastoreum|🐾
ambrette (musk mallow)|амбретта|Ambretta|🤍
ambrette|амбретта|Ambretta|🤍
animal notes|животные ноты|Hayvoniy notalar|🐾
vanilla|ваниль|Vanil|🍦
bourbon vanilla|бурбонская ваниль|Burbon vanili|🍦
madagascar vanilla|мадагаскарская ваниль|Madagaskar vanili|🍦
tahitian vanilla|таитянская ваниль|Taiti vanili|🍦
vanilla absolute|абсолют ванили|Vanil absolyuti|🍦
tonka bean|бобы тонка|Tonka loviyasi|🫘
caramel|карамель|Karamel|🍮
honey|мёд|Asal|🍯
chocolate|шоколад|Shokolad|🍫
dark chocolate|тёмный шоколад|Qora shokolad|🍫
white chocolate|белый шоколад|Oq shokolad|🍫
cacao|какао|Kakao|🍫
cocoa|какао|Kakao|🍫
coffee|кофе|Qahva|☕
espresso|эспрессо|Espresso|☕
cognac|коньяк|Konyak|🥃
rum|ром|Rom|🥃
whiskey|виски|Viski|🥃
bourbon|бурбон|Burbon|🥃
wine|вино|Sharob|🍷
red wine|красное вино|Qizil sharob|🍷
champagne|шампанское|Shampan|🥂
gin|джин|Jin|🍸
sake|саке|Sake|🍶
praline|пралине|Praline|🍬
marshmallow|зефир|Marshmellou|🍬
cotton candy|сахарная вата|Paxta qand|🍭
sugar|сахар|Shakar|🍬
brown sugar|коричневый сахар|Jigarrang shakar|🍬
candy|конфеты|Shirinlik|🍬
almond|миндаль|Bodom|🌰
bitter almond|горький миндаль|Achchiq bodom|🌰
hazelnut|фундук|Funduk|🌰
pistachio|фисташка|Pista|🥜
walnut|грецкий орех|Yong'oq|🌰
chestnut|каштан|Kashtan|🌰
peanut|арахис|Yeryong'oq|🥜
nuts|орехи|Yong'oqlar|🌰
milk|молоко|Sut|🥛
cream|сливки|Qaymoq|🥛
whipped cream|взбитые сливки|Ko'pirtirilgan qaymoq|🍦
butter|масло|Sariyog'|🧈
toffee|тоффи|Toffi|🍬
maple syrup|кленовый сироп|Zarang siropi|🍁
gingerbread|пряник|Pryanik|🍪
cookies|печенье|Pechenye|🍪
cake|торт|Tort|🍰
rice|рис|Guruch|🍚
gourmand accord|гурманский аккорд|Gurman akkordi|🍰
sea notes|морские ноты|Dengiz notalari|🌊
sea water|морская вода|Dengiz suvi|🌊
sea salt|морская соль|Dengiz tuzi|🧂
salt|соль|Tuz|🧂
water notes|водные ноты|Suv notalari|💧
ozonic notes|озоновые ноты|Ozon notalari|🌬
aldehydes|альдегиды|Aldegidlar|✨
powdery notes|пудровые ноты|Pudrali notalar|🧴
mineral notes|минеральные ноты|Mineral notalar|🪨
metallic notes|металлические ноты|Metall notalar|⚙️
earthy notes|земляные ноты|Tuproq notalari|🌍
gunpowder|порох|Porox|💥
ink|чернила|Siyoh|🖋
cashmere|кашемир|Kashmir|🧣
cotton|хлопок|Paxta|☁️
soap|мыло|Sovun|🧼
talc|тальк|Talk|🧴
beeswax|пчелиный воск|Asalari mumi|🕯
carrot seeds|семена моркови|Sabzi urug'i|🥕
angelica|дягиль|Angelika|🌿
olive|олива|Zaytun|🫒
coconut milk|кокосовое молоко|Kokos suti|🥥
tea leaves|чайные листья|Choy barglari|🍵
camphor|камфора|Kamfora|🌿
`;
  var ACCORDS = `
sweet|сладкий|Shirin
vanilla|ванильный|Vanilli
powdery|пудровый|Pudrali
tropical|тропический|Tropik
musky|мускусный|Mushkli
fruity|фруктовый|Mevali
floral|цветочный|Gulli
citrus|цитрусовый|Sitrusli
woody|древесный|Yog'ochli
warm spicy|пряный тёплый|Issiq ziravorli
fresh spicy|пряный свежий|Salqin ziravorli
soft spicy|пряный мягкий|Yumshoq ziravorli
aromatic|ароматический|Aromatik
amber|амбровый|Amberli
white floral|белые цветы|Oq gulli
yellow floral|жёлтые цветы|Sariq gulli
green|зелёный|Yashil
fresh|свежий|Salqin
earthy|землистый|Tuproqli
patchouli|пачули|Pachuli
leather|кожаный|Charmli
animalic|анималистический|Hayvoniy
smoky|дымный|Tutunli
tobacco|табачный|Tamakili
balsamic|бальзамический|Balzamli
oud|уд|Udli
rose|розовый|Atirgulli
iris|ирисовый|Irisli
violet|фиалковый|Binafshali
lavender|лавандовый|Lavandali
honey|медовый|Asalli
caramel|карамельный|Karamelli
coconut|кокосовый|Kokosli
almond|миндальный|Bodomli
cinnamon|коричный|Dolchinli
cacao|какао|Kakaoli
coffee|кофейный|Qahvali
nutty|ореховый|Yong'oqli
cherry|вишнёвый|Gilosli
aquatic|водный|Suvli
marine|морской|Dengizli
ozonic|озоновый|Ozonli
mossy|мшистый|Moxli
herbal|травяной|Giyohli
mineral|минеральный|Mineral
metallic|металлический|Metall
soapy|мыльный|Sovunli
aldehydic|альдегидный|Aldegidli
tuberose|тубероза|Tuberozali
lactonic|лактонный|Sutli
beeswax|пчелиный воск|Mumli
rum|ромовый|Romli
whiskey|виски|Viskili
wine|винный|Sharobli
champagne|шампанское|Shampanli
cannabis|каннабис|Kanabisli
salty|солёный|Sho'r
sand|песочный|Qumli
conifer|хвойный|Ignabargli
camphor|камфорный|Kamforali
anis|анисовый|Arpabodiyonli
fougere|фужерный|Fujer
chypre|шипровый|Shipr
terpenic|терпеновый|Terpenli
savory|пикантный|Pikant
bitter|горький|Achchiq
sour|кислый|Nordon
alcohol|алкогольный|Alkogolli
plum|сливовый|Olxo'rili
peach|персиковый|Shaftolili
pear|грушевый|Nokli
apple|яблочный|Olmali
`;
  // brand (lower) | country key
  var BRANDS = `
lattafa perfumes|ae
lattafa pride|ae
armaf|ae
ard al zaafaran|ae
rasasi|ae
ajmal|ae
swiss arabian|ae
afnan|ae
al haramain|ae
zimaya|ae
fragrance world|ae
maison alhambra|ae
paris corner|ae
french avenue|ae
my perfumes|ae
khadlaj|ae
nabeel|ae
emper|ae
hamidi|ae
khalis|ae
asdaaf|ae
attar collection|ae
ahmed al maghribi|ae
al wataniah|ae
ard al khaleej|ae
al rehab|sa
arabian oud|sa
abdul samad al qurashi|sa
amouage|om
chanel|fr
dior|fr
christian dior|fr
guerlain|fr
hermès|fr
hermes|fr
yves saint laurent|fr
givenchy|fr
lancôme|fr
lancome|fr
rabanne|fr
paco rabanne|fr
jean paul gaultier|fr
mugler|fr
thierry mugler|fr
maison francis kurkdjian|fr
kilian|fr
by kilian|fr
diptyque|fr
l'artisan parfumeur|fr
serge lutens|fr
frederic malle|fr
louis vuitton|fr
cartier|fr
nina ricci|fr
chloé|fr
chloe|fr
kenzo|fr
rochas|fr
balmain|fr
lanvin|fr
azzaro|fr
creed|fr
montale|fr
mancera|fr
initio parfums prives|fr
initio|fr
parfums de marly|fr
atelier cologne|fr
juliette has a gun|fr
lalique|fr
lacoste|fr
memo paris|fr
alexandre.j|fr
maison margiela|fr
yves rocher|fr
rue broca|fr
jacques bogart|fr
roja dove|gb
roja parfums|gb
penhaligon's|gb
jo malone london|gb
clive christian|gb
floris|gb
burberry|gb
ormonde jayne|gb
bentley|gb
jaguar|gb
molton brown|gb
boadicea the victorious|gb
tom ford|us
calvin klein|us
ralph lauren|us
estée lauder|us
estee lauder|us
michael kors|us
marc jacobs|us
bond no 9|us
le labo|us
donna karan|us
dkny|us
tommy hilfiger|us
elizabeth arden|us
coach|us
abercrombie & fitch|us
victoria's secret|us
bath & body works|us
carolina herrera|us
oscar de la renta|us
kayali fragrances|us
kayali|us
ariana grande|us
narciso rodriguez|us
nautica|us
hollister|us
vilhelm parfumerie|us
avon|us
versace|it
gucci|it
giorgio armani|it
armani|it
emporio armani|it
prada|it
dolce&gabbana|it
dolce & gabbana|it
bvlgari|it
bulgari|it
valentino|it
fendi|it
salvatore ferragamo|it
moschino|it
trussardi|it
roberto cavalli|it
xerjoff|it
tiziana terenzi|it
nasomatto|it
orto parisi|it
acqua di parma|it
bottega veneta|it
laura biagiotti|it
ermenegildo zegna|it
zegna|it
ferrari|it
lamborghini|it
maserati|it
hugo boss|de
jil sander|de
joop!|de
escada|de
baldessarini|de
montblanc|de
mercedes-benz|de
porsche design|de
byredo|se
oriflame|se
loewe|es
zara|es
antonio banderas|es
adolfo dominguez|es
tous|es
issey miyake|jp
shiseido|jp
comme des garçons|jp
davidoff|ch
chopard|ch
viktor&rolf|nl
nishane|tr
faberlic|ru
brocard|ru
dilis parfum|by
zarkoperfume|dk
goldfield & banks|au
`;
  var COUNTRIES = {
    ae: ["BAA (Birlashgan Arab Amirliklari)", "ОАЭ", "UAE"], sa: ["Saudiya Arabistoni", "Саудовская Аравия", "Saudi Arabia"],
    om: ["Ummon", "Оман", "Oman"], fr: ["Fransiya", "Франция", "France"], gb: ["Buyuk Britaniya", "Великобритания", "United Kingdom"],
    us: ["AQSH", "США", "USA"], it: ["Italiya", "Италия", "Italy"], de: ["Germaniya", "Германия", "Germany"], se: ["Shvetsiya", "Швеция", "Sweden"],
    es: ["Ispaniya", "Испания", "Spain"], jp: ["Yaponiya", "Япония", "Japan"], ch: ["Shveytsariya", "Швейцария", "Switzerland"],
    nl: ["Niderlandiya", "Нидерланды", "Netherlands"], tr: ["Turkiya", "Турция", "Turkey"], ru: ["Rossiya", "Россия", "Russia"],
    by: ["Belarus", "Беларусь", "Belarus"], dk: ["Daniya", "Дания", "Denmark"], au: ["Avstraliya", "Австралия", "Australia"]
  };
  function parse(src, n) {
    var en = {}, ru = {};
    src.split("\n").forEach(function (l) {
      l = l.trim(); if (!l) return; var p = l.split("|"); if (p.length < n) return;
      var row = p.map(function (x) { return x.trim(); });
      en[row[0].toLowerCase()] = row; ru[row[1].toLowerCase()] = row;
    });
    return { en: en, ru: ru };
  }
  var notes = parse(NOTES, 4), accords = parse(ACCORDS, 3);
  var brands = {};
  BRANDS.split("\n").forEach(function (l) { l = l.trim(); if (!l) return; var p = l.split("|"); brands[p[0].trim().toLowerCase()] = p[1].trim(); });
  // emoji fallback by keyword (en / ru / uz stems)
  var EMO = [
    [/rose|роз|atirgul/i, "🌹"], [/jasmin|жасмин|yasmin/i, "🌼"], [/vanil|ванил/i, "🍦"], [/musk|муск|mushk/i, "🤍"], [/amber|амбр|qahrabo/i, "🟠"],
    [/oud|agar|уд|агар|\bud\b/i, "🪵"], [/sandal|сандал/i, "🪵"], [/cedar|кедр|kedr|sadr/i, "🌲"], [/pine|сосн|qarag|fir|пихт|cypress|кипарис|sarv/i, "🌲"],
    [/lemon|limon|лимон|bergamot|бергамот|citr|цитр|sitrus|lime|лайм|yuzu/i, "🍋"], [/orange|апельсин|apelsin|mandarin|мандарин|tangerine|танжерин|grapefruit|грейпфрут|greypfrut/i, "🍊"],
    [/apple|яблок|olma/i, "🍏"], [/pear|груш|nok/i, "🍐"], [/peach|персик|shaftoli|apricot|абрикос|o'rik/i, "🍑"], [/cherry|вишн|gilos|olcha/i, "🍒"],
    [/berry|ягод|малин|клубник|rezavor|qulupnay|malina|currant|смородин|smorodina/i, "🍓"], [/plum|слив|olxo|grape|виноград|uzum|fig|инжир|anjir/i, "🍇"],
    [/coconut|кокос|kokos/i, "🥥"], [/pineapple|ананас|ananas|mango|манго|tropic|тропич|tropik|papaya|passion|маракуй/i, "🍍"], [/melon|дын|qovun/i, "🍈"],
    [/pepper|перец|murch|chili|чили/i, "🌶"], [/cinnamon|кориц|dolchin/i, "🪵"], [/saffron|шафран|za'faron/i, "🧡"], [/cardamom|кардамон|ginger|имбир|zanjabil|nutmeg|мускат|clove|гвозд|qalampir|spic|прян|ziravor|anise|анис|badyon/i, "🧂"],
    [/mint|мят|yalpiz|basil|базилик|rayhon|sage|шалфей|marmarak|herb|трав|giyoh|green|зел|yashil|leaf|лист|barg|grass|maysa|tea|чай|choy|galbanum|гальбанум|verbena|вербен|lavender|лаванд|lavanda/i, "🌿"],
    [/violet|фиалк|binafsha|iris|ирис|lilac|сирен|nastarin|orris/i, "💜"], [/flower|flor|цвет|gul|blossom|peony|пион|magnolia|магноли|gardenia|гардени|tuberose|тубероз|ylang|иланг|orchid|орхиде|lily|лили|neroli|нероли|freesia|фрези|mimosa|мимоз|osmanthus|османтус|heliotrope|гелиотроп|narciss|нарцисс|nargis|hibiscus|гибискус|lotus|лотос|nilufar/i, "🌸"],
    [/honey|мёд|мед\b|asal/i, "🍯"], [/caramel|карамел|karamel|toffee|sugar|сахар|shakar|candy|конфет|marshmallow|зефир|praline|пралине|cotton candy|вата/i, "🍬"],
    [/chocolate|шоколад|shokolad|cacao|cocoa|какао|kakao/i, "🍫"], [/coffee|кофе|qahva|espresso/i, "☕"], [/almond|миндал|bodom|hazelnut|фундук|funduk|nut|орех|yong'oq|pistachio|фисташ|pista|chestnut|каштан/i, "🌰"],
    [/milk|молок|sut|cream|сливк|qaymoq|butter|масл|sariyog|lacton|лактон|yogurt|йогурт/i, "🥛"], [/rum|ром\b|whisk|виски|viski|cognac|коньяк|konyak|wine|вин|sharob|champagne|шампан|gin|джин|alcohol|алког/i, "🥃"],
    [/tobacco|табак|tamaki|hay|сено|pichan/i, "🍂"], [/leather|кож|charm|suede|замш|zamsha/i, "🟫"], [/smok|дым|tutun|incense|ладан|ladan|благовон|isiriq|frankincense|olibanum|myrrh|мирр/i, "🕯"],
    [/benzoin|бензоин|labdanum|лабданум|resin|смол|smola|balsam|бальзам|balzam|styrax|стиракс|tonka|тонка/i, "🍯"], [/vetiver|ветивер|patchouli|пачули|pachuli|moss|мох|mox|earth|земл|tuproq|wood|дерев|yog'och|birch|берёз|qayin|oak|дуб|eman/i, "🪵"],
    [/sea|море|морск|dengiz|water|вод|suv|aqua|marine|ozon|озон|rain|дожд|salt|соль|tuz/i, "🌊"], [/aldehyd|альдегид|aldegid|powder|пудр|pudra|talc|тальк|soap|мыл|sovun|cotton|хлоп|paxta|cashmere|кашемир|kashmir|iso e|ambrox|амброкс|ambergris|амбергрис/i, "✨"],
    [/animal|животн|hayvon|civet|цибет|castoreum|кастор/i, "🐾"], [/metal|металл|mineral|минерал|stone|камен|ink|чернил|siyoh|gunpowder|порох/i, "🪨"], [/wax|воск|mum/i, "🕯"]
  ];
  function emojiFor(name) {
    var n = String(name || "").toLowerCase();
    var row = notes.en[n] || notes.ru[n];
    if (row && row[3]) return row[3];
    for (var i = 0; i < EMO.length; i++) if (EMO[i][0].test(n)) return EMO[i][1];
    return "✦";
  }
  // translate a Fragrantica note name (en or ru) into the target language ("uz" | "ru" | "en")
  function noteName(name, lang) {
    var n = String(name || "").trim(); var key = n.toLowerCase();
    var row = notes.en[key] || notes.ru[key];
    if (!row) {
      // "Rose (Bulgarian)" style or suffixes: try the first word group
      var base = key.replace(/\s*\(.*\)\s*/, "").trim(); row = notes.en[base] || notes.ru[base];
      if (!row) return n;
    }
    if (lang === "uz") return row[2] || n;
    if (lang === "ru") return cap(row[1] || n);
    return cap(row[0] === key ? n : row[0]);
  }
  function accordName(name, lang) {
    var key = String(name || "").toLowerCase().trim();
    var row = accords.en[key] || accords.ru[key];
    if (!row) return cap(name);
    if (lang === "uz") return row[2]; if (lang === "ru") return cap(row[1]); return cap(row[0]);
  }
  function cap(s) { s = String(s || ""); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function country(brand, lang) {
    var k = brands[String(brand || "").toLowerCase().trim()];
    if (!k) return "";
    var c = COUNTRIES[k]; return lang === "uz" ? c[0] : lang === "ru" ? c[1] : c[2];
  }
  return { noteName: noteName, accordName: accordName, emojiFor: emojiFor, country: country, cap: cap, _notes: notes, _accords: accords };
})();
