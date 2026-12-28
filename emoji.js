/* Emojis mit Suchwörtern: Zeichen|deutscher Name|deutsche Wörter|englische Wörter
   Aus emojibase-data 18.0.0 (MIT License, Copyright (c) 2017-2019 Miles Johnson, https://github.com/milesj/emojibase),
   Namen und Wörter aus dem Unicode CLDR (Unicode License v3, Copyright (c) Unicode, Inc., https://www.unicode.org/license.txt), um eigene ergänzt. */
const EMOJIS = `😀|grinsendes Gesicht|Gesicht Smiley froh fröhlich grinsen haha lachen lol lustig glücklich froh|grinning face cheerful cheery face grin grinning happy laugh nice smile smiling teeth
😃|grinsendes Gesicht mit großen Augen|Augen Gesicht Mund Smiley fröhlich glücklich grinsen große lachen lol lustig lächeln offen|grinning face with big eyes awesome big eyes face grin grinning happy mouth open smile smiling teeth yay
😄|grinsendes Gesicht mit lachenden Augen|Augen Gesicht Mund Smiley fröhlich geschlossen glücklich grinsen lachen lol lustig lächeln offen witzig|grinning face with smiling eyes eye eyes face grin grinning happy laugh lol mouth open smile smiling
😁|strahlendes Gesicht mit lachenden Augen|Augen Gesicht Smiley Zähne fröhlich grinsen happy lachen lustig lächeln strahlen|beaming face with smiling eyes beaming eye eyes face grin grinning happy nice smile smiling teeth
😆|Grinsegesicht mit zugekniffenen Augen|Augen Gesicht Grinsegesicht Mund Smiley geschlossen grinsen haha hehe hihi lachen lol lustig offen witzig zugekniffen zusammengekniffen|grinning squinting face closed eyes face grinning haha hahaha happy laugh lol mouth open rofl smile smiling squinting
😅|grinsendes Gesicht mit Schweißtropfen|Gesicht Mund Schweiß Schweißtropfen Smiley grinsen lachen lustig lächeln nervös offen schwitzen|grinning face with sweat cold dejected excited face grinning mouth nervous open smile smiling stress stressed sweat
🤣|sich vor Lachen auf dem Boden wälzen|Boden Gesicht Smiley Tränen haha hehe lachen lol lustig muahaha rofl witzig wälzen|rolling on the floor laughing crying face floor funny haha happy hehe hilarious joy laugh lmao lol rofl roflmao rolling tear
😂|Gesicht mit Freudentränen|Freude Freudentränen Gesicht Smiley Tränen fröhlich haha happy hehe hihi lachen lol lustig muahaha rofl witzig witzig lustig|face with tears of joy crying face feels funny haha happy hehe hilarious joy laugh lmao lol rofl roflmao tear
🙂|leicht lächelndes Gesicht|Gesicht Smiley leicht lächeln|slightly smiling face face happy slightly smile smiling
🙃|umgekehrtes Gesicht|Gesicht Smiley auf dem Kopf lächeln stehen umgekehrt|upside-down face face hehe smile upside-down
🫠|schmelzendes Gesicht|Gesicht Hitze Sarkasmus Smiley auflösen beschämt flüssig sarkastisch schmelzen schwitzen verschwinden|melting face disappear dissolve embarrassed face haha heat hot liquid lol melt melting sarcasm sarcastic
😉|zwinkerndes Gesicht|Auge Gesicht Smiley Zwinkern flirten sexy zudrücken zugedrückt zukneifen zuzwinkern|winking face face flirt heartbreaker sexy slide tease wink winking winks
😊|lächelndes Gesicht mit lachenden Augen|Augen Freude Gesicht Wangen erröten freundlich glücklich lachen lächeln rot glücklich froh|smiling face with smiling eyes blush eye eyes face glad satisfied smile smiling
😇|lächelndes Gesicht mit Heiligenschein|Engel Gesicht Heiligenschein Lächeln Smiley brav glücklich lieb seelig|smiling face with halo angel angelic angels blessed face fairy fairytale fantasy halo happy innocent peaceful smile smiling spirit tale
🥰|lächelndes Gesicht mit Herzen|3 Gesicht HDGDL HDL Herzchen Herzen Liebe Smiley anhimmeln bewundern lieb lächeln verknallt verliebt verzückt|smiling face with hearts 3 adore crush face heart hearts ily love romance smile smiling you
😍|lächelndes Gesicht mit herzförmigen Augen|Augen Gesicht Herzen Liebe Smiley glücklich herzförmig lächeln verliebt|smiling face with heart-eyes 143 bae eye face feels heart-eyes hearts ily kisses love romance romantic smile xoxo
🤩|überwältigt|Augen Gesicht Smiley Star Stern aufgeregt grinsen wow|star-struck excited eyes face grinning smile star starry-eyed wow
😘|Kuss zuwerfendes Gesicht|Gesicht Kuss Küsschen Smiley flirten küssen lieb zuwerfen|face blowing a kiss adorbs bae blowing face flirt heart ily kiss love lover miss muah romantic smooch xoxo you
😗|küssendes Gesicht|Gesicht HDL Knutsch Kuss Smiley flirten küssen xoxo|kissing face 143 date dating face flirt ily kiss love smooch smooches xoxo you
☺️|lächelndes Gesicht|Gesicht Smiley Wangen fröhlich lächeln rot|smiling face face happy outlined relaxed smile smiling
😚|küssendes Gesicht mit geschlossenen Augen|Gesicht Knutsch Kuss Küsschen Smiley Wangen geschlossen küssen rot ugen|kissing face with closed eyes 143 bae blush closed date dating eye eyes face flirt ily kisses kissing smooches xoxo
😙|küssendes Gesicht mit lächelnden Augen|Augen Gesicht Kuss Smiley flirten knutsch küssen lächeln|kissing face with smiling eyes 143 closed date dating eye eyes face flirt ily kiss kisses kissing love night smile smiling
🥲|lachendes Gesicht mit Träne|Freudenträne Gesicht Smiley Träne berührt dankbar erleichtert gerührt lächeln stolz|smiling face with tear face glad grateful happy joy pain proud relieved smile smiley smiling tear touched
😋|sich die Lippen leckendes Gesicht|Gesicht Sich die Lippen leckender Smiley Smiley Zunge lecker leckeres Essen lächeln|face savoring food delicious eat face food full hungry savor smile smiling tasty um yum yummy
😛|Gesicht mit herausgestreckter Zunge|Gesicht Smiley Zunge bäh herausgestreckt lachen lustig ätsch|face with tongue awesome cool face nice party stuck-out sweet tongue
😜|zwinkerndes Gesicht mit herausgestreckter Zunge|Auge Gesicht Smiley Zunge Zwinkern herausgestreckt herausstrecken zudrücken zugedrückt|winking face with tongue crazy epic eye face funny joke loopy nutty party stuck-out tongue wacky weirdo wink winking yolo
🤪|irres Gesicht|Auge Augen Gesicht Smiley groß irre klein verrückt|zany face crazy eye eyes face goofy large small zany
😝|Gesicht mit herausgestreckter Zunge und zusammengekniffenen Augen|Auge Augen Gesicht Smiley Zunge bäh ekel herausgestreckt herausstrecken igitt schmeck schrecklich zusammengekniffen zusammenkneifen|squinting face with tongue closed eye eyes face gross horrible omg squinting stuck-out taste tongue whatever yolo
🤑|Gesicht mit Dollarzeichen|Dollar Dollarzeichen Geld Gesicht Mund Smiley Zunge|money-mouth face face money money-mouth mouth paid
🤗|Gesicht mit umarmenden Händen|Gesicht Hände Smiley Umarmung drücken umarmen|smiling face with open hands face hands hug hugging open smiling
🤭|verlegen kicherndes Gesicht|Gesicht Hand Huch Mund Smiley Wangen haha hihi kichern lachen rot verlegen|face with hand over mouth face giggle giggling hand mouth oops realization secret shock sudden surprise whoops
🫢|Gesicht mit offenen Augen und Hand über dem Mund|Augen Erschrecken Erstaunen Furcht Gesicht Hand Mund OMG Schock Smiley Unglauben Verlegenheit geschockt offen Überraschung|face with open eyes and hand over mouth amazement awe disbelief embarrass eyes face gasp hand mouth omg open over quiet scared shock surprise
🫣|Gesicht mit durch die Finger linsendem Auge|Auge Finger Gesicht Smiley gebannt hervorlugen linsen schüchtern spähen starren verlegen|face with peeking eye captivated embarrass eye face hide hiding peek peeking peep scared shy stare
🤫|ermahnendes Gesicht|Finger Gesicht Ruhe Smiley ermahnen leise psst pst ruhig sch geheimnis|shushing face face quiet shh shush shushing
🤔|nachdenkendes Gesicht|Gesicht Smiley fragen grübeln hm komisch nachdenken nachdenklich wundern nachdenken überlegen|thinking face chin consider face hmm ponder pondering thinking wondering
🫡|salutierendes Gesicht|Aye Gesicht Militär Respekt Smiley jawohl jawoll ok salutieren zu Befehl|saluting face OK face good luck ma’am respect salute saluting sir troops yes
🤐|Gesicht mit Reißverschlussmund|Geheimnis Gesicht Mund Reißverschluss Smiley halten schweigen wahren|zipper-mouth face face keep mouth quiet secret shut zip zipper zipper-mouth
🤨|Gesicht mit hochgezogenen Augenbrauen|Augenbrauen Gesicht Smiley Zweifel argwöhnisch hochgezogen misstrauen skeptisch stutzig|face with raised eyebrow disapproval disbelief distrust emoji eyebrow face hmm mild raised skeptic skeptical skepticism surprise what
😐|neutrales Gesicht|Gesicht Smiley ausdruckslos kommentarlos neutral todernst unbeeindruckt|neutral face awkward blank deadpan expressionless face fine jealous meh neutral oh shade straight unamused unhappy unimpressed whatever
😑|ausdrucksloses Gesicht|Gesicht Smiley ausdruckslos kommentarlos selbstgefällig unbeeindruckt unglaublich|expressionless face awkward dead expressionless face fine inexpressive jealous meh not oh omg straight uh unhappy unimpressed whatever
😶|Gesicht ohne Mund|Gesicht Mund Smiley kein ohne sprachlos|face without mouth awkward blank expressionless face mouth mouthless mute quiet secret silence silent speechless
🫥|gestricheltes Gesicht|Gesicht Smiley depressiv deprimiert egal gestrichelt introvertiert traurig unsichtbar verschwinden verstecken|dotted line face depressed disappear dotted face hidden hide introvert invisible line meh whatever wtv
😶‍🌫️|Gesicht in Wolken|Gesicht im Nebel Kopf in Wolken geistesabwesend|face in clouds absentminded clouds face fog head
😏|süffisant lächelndes Gesicht|Gesicht Mundwinkel Smiley feixen flirten lächeln schief süffisant|smirking face boss dapper face flirt homie kidding leer shade slick sly smirk smug snicker suave suspicious swag
😒|verstimmtes Gesicht|Gesicht Smiley langweilig traurig unglücklich unzufrieden verstimmt|unamused face ... bored face fine jealous jel jelly pissed smh ugh uhh unamused unhappy weird whatever
🙄|Augen verdrehendes Gesicht|Augen Gesicht Smiley genervt meinetwegen nerv ohje rollen verdrehen verrollen|face with rolling eyes eyeroll eyes face rolling shade ugh whatever
😬|Grimassen schneidendes Gesicht|Gesicht Grimasse Smiley Zähne peinlich schneiden verziehen|grimacing face awk awkward dentist face grimace grimacing grinning smile smiling
😮‍💨|Gesicht, das ausatmet|Gesicht Seufz Smiley ausatmen erleichtert erschöpft husten puh pusten schnaufen seufzen|face exhaling blow blowing exhale exhaling exhausted face gasp groan relief sigh smiley smoke whisper whistle
🤥|lügendes Gesicht|Gesicht Lüge Nase Pinocchio Schwindel|lying face face liar lie lying pinocchio
🫨|zitterndes Doppelgesicht|Doppelgesicht Erdbeben Gesicht OMG Panik Schock Smiley verrückt vibrieren wow zittern überrascht|shaking face crazy daze earthquake face omg panic shaking shock surprise vibrate whoa wow
🙂‍↔️|Kopfschütteln|Schütteln nein|head shaking horizontally head horizontally no shake shaking
🙂‍↕️|Kopfnicken|Nicken ja|head shaking vertically head nod shaking vertically yes
😌|erleichtertes Gesicht|Augen Gesicht Smiley Zen entspannt erleichtert geschlossen zufrieden|relieved face calm face peace relief relieved zen
😔|nachdenkliches Gesicht|Gesicht Smiley enttäuscht nachdenklich schrecklich traurig verlieren verloren|pensive face awful bored dejected died disappointed face losing lost pensive sad sucks
😪|schläfriges Gesicht|Gesicht Nacht Smiley gute müde schläfrig traurig|sleepy face crying face good night sad sleep sleeping sleepy tired
🤤|sabberndes Gesicht|Gesicht Smiley sabbern|drooling face drooling face
😴|schlafendes Gesicht|Gesicht Mittagsschlaf Nickerchen Schlaf Smiley dösen einschlafen gute Nacht gähnen langweilig müde schlafen zzz|sleeping face bed bedtime face good goodnight nap night sleep sleeping tired whatever yawn zzz
🫩|Gesicht mit Augenringen|Augenringe Gesicht Smiley erschöpft müde schläfrig übermüdet|face with bags under eyes bags bored exhausted eyes face fatigued late sleepy tired weary
😷|Gesicht mit Atemschutzmaske|Arzt Atemschutzmaske Bazillen Gesicht Krankheit Mund Mundschutz Schutzmaske Smiley Viren Virus erkältet krank|face with medical mask cold dentist dermatologist doctor dr face germs mask medical medicine sick
🤒|Gesicht mit Fieberthermometer|Fieber Gesicht Smiley Thermometer krank messen|face with thermometer face ill sick thermometer
🤕|Gesicht mit Kopfverband|Gesicht Kopf Schmerzen Smiley Verband Verletzung aua autsch|face with head-bandage bandage face head-bandage hurt injury ouch
🤢|würgendes Gesicht|Gesicht Smiley ekel eklig erbrechen grün igitt widerlich würgen Übelkeit übergeben|nauseated face face gross nasty nauseated sick vomit
🤮|kotzendes Gesicht|Gesicht Smiley brechen erbrechen kotzen krank schlecht speien spucken übel übergeben|face vomiting barf ew face gross puke sick spew throw up vomit vomiting
🤧|niesendes Gesicht|Erkältung Gesicht Gesundheit Grippe Nase Smiley Taschentuch erkältet hatschi krank niesen putzen|sneezing face face fever flu gesundheit sick sneeze sneezing
🥵|schwitzendes Gesicht|Fieber Gesicht Hitze Hitzschlag Smiley Zunge erhitzt fiebrig heiß herausstrecken rot schnaufen schwitzen|hot face dying face feverish heat hot panting red-faced stroke sweating tongue
🥶|frierendes Gesicht|Gesicht Smiley Zähne Zähneklappern bibbern blau eisig erfrieren frieren frostig frösteln kalt unter Null zittern|cold face blue blue-faced cold face freezing frostbite icicles subzero teeth
🥴|schwindeliges Gesicht|Mund Smiley angeheitert angeschwipst angetrunken benebelt berauscht beschwipst betrunken gewellt schwindelig schwindlig|woozy face dizzy drunk eyes face intoxicated mouth tipsy uneven wavy woozy
😵|benommenes Gesicht|Augen Gesicht Kreuze Smiley benommen ko krank schwindelig schwindlig|face with crossed-out eyes crossed-out dead dizzy eyes face feels knocked out sick tired
😵‍💫|Gesicht mit Spiralen als Augen|Augen Gesicht Hypnose Höhenangst Smiley Spiralen hypnotisiert omg schwindelig schwindlig verwirrt wirr|face with spiral eyes confused dizzy eyes face hypnotized omg smiley spiral trouble whoa woah woozy
🤯|explodierender Kopf|Gesicht Kopf Schock Smiley entsetzt explodieren geschockt schockiert unglaublich überwältigt|exploding head blown explode exploding head mind mindblown no shocked way
🤠|Gesicht mit Cowboyhut|Cowboy Cowboyhut Cowgirl Gesicht Hut Smiley|cowboy hat face cowboy cowgirl face hat
🥳|Partygesicht|Feier Fest Geburtstag Gesicht Glückwunsch Hurra Hut Party Smiley aufgeregt fröhlich Überraschung|partying face bday birthday celebrate celebration excited face happy hat hooray horn party partying
🥸|verkleidet|Brille Gesicht Maske Nase Nasenbrille Person Smiley Verkleidung incognito inkognito spionieren verdeckt|disguised face disguise eyebrow face glasses incognito moustache mustache nose person spy tache tash
😎|lächelndes Gesicht mit Sonnenbrille|Gesicht Smiley Sonnenbrille cool lächeln|smiling face with sunglasses awesome beach bright bro chilling cool face rad relaxed shades slay smile style sunglasses swag win
🤓|Strebergesicht|Brille Gesicht Nerd Schlaumeier Smiley Streber intelligent klug schlau smart|nerd face brainy clever expert face geek gifted glasses intelligent nerd smart
🧐|Gesicht mit Monokel|Gesicht Monokel Smiley elegant reich|face with monocle classy face fancy monocle rich stuffy wealthy
😕|verwundertes Gesicht|Gesicht Smiley keine Ahnung traurig verwirrt verwundert weiß nicht|confused face befuddled confused confusing dunno face frown hm meh not sad sorry sure
🫤|Gesicht mit schrägem Mund|Gesicht Smiley enttäuscht genervt hmpf keine Ahnung langweilig skeptisch unsicher zweifelnd|face with diagonal mouth confused confusion diagonal disappointed doubt doubtful face frustrated frustration meh mouth skeptical unsure whatever wtv
😟|besorgtes Gesicht|Gesicht Smiley besorgt sorgen traurig|worried face anxious butterflies face nerves nervous sad stress stressed surprised worried worry
🙁|betrübtes Gesicht|Gesicht Smiley betrübt schade traurig|slightly frowning face face frown frowning sad slightly
☹️|düsteres Gesicht|Gesicht Smiley deprimiert düster stirnrunzelnd traurig|frowning face face frown frowning sad
😮|Gesicht mit offenem Mund|Gesicht Mund erstaunt offen omg schockiert unglaublich vergessen wow|face with open mouth believe face forgot mouth omg open shocked surprised sympathy unbelievable unreal whoa wow you
😯|verdutztes Gesicht|Gesicht Smiley erstaunt omg sprachlos verdutzt|hushed face epic face hushed omg stunned surprised whoa woah
😲|erstauntes Gesicht|Gesicht Smiley erstaunt nee omg schockiert verwundert|astonished face astonished cost face no omg shocked totally way
😳|errötetes Gesicht mit großen Augen|Augen Gesicht Scham Smiley Wangen erröten groß peinlich rot schämen verlegen überrascht|flushed face amazed awkward crazy dazed dead disbelief embarrassed face flushed geez heat hot impressed jeez what wow
🥺|bettelndes Gesicht|Augen Gesicht Kulleraugen Smiley Welpenaugen anflehen betteln bettelnd bitte bitten flehend groß traurig|pleading face begging big eyes face mercy not pleading please pretty puppy sad why
🥹|Gesicht, das Tränen zurückhält|Freude Freudentränen Gesicht Rührung Smiley Tränen aufgebracht dankbar gerührt stolz weinen zurückhalten|face holding back tears admiration aww back cry embarrassed face feelings grateful gratitude holding joy please proud resist sad tears
😦|entsetztes Gesicht|Gesicht Mund Smiley entsetzt offen schockiert verwundert|frowning face with open mouth caught face frown frowning guard mouth open scared scary surprise what wow
😧|qualvolles Gesicht|Gesicht Smiley arm leidend qualvoll vergessen wow|anguished face anguished face forgot scared scary stressed surprise unhappy what wow
😨|ängstliches Gesicht|Angst Gesicht besorgt ängstlich angst|fearful face afraid anxious blame face fear fearful scared worried
😰|besorgtes Gesicht mit Schweißtropfen|Angst Angstschweiß Gesicht Mund Schweiß besorgt nervös offen ängstlich angst|anxious face with sweat anxious blue cold eek face mouth nervous open rushed scared sweat yikes
😥|trauriges aber erleichtertes Gesicht|Gesicht Schweiß enttäuscht erleichtert knapp traurig ängstlich|sad but relieved face anxious call close complicated disappointed face not relieved sad sweat time whew
😢|weinendes Gesicht|Gesicht Smiley Träne traurig weinen traurig weinen|crying face awful cry crying face feels miss sad tear triste unhappy
😭|heulendes Gesicht|Gesicht Smiley Tränen Tränenfluss flennen heulen schluchzen traurig weinen traurig heulen|loudly crying face bawling cry crying face loudly sad sob tear tears unhappy
😱|vor Angst schreiendes Gesicht|Angst Gesicht Munch Panik Schrei omg schreien schreiend ängstlich angst|face screaming in fear epic face fear fearful munch scared scream screamer screaming shocked surprised woah
😖|verwirrtes Gesicht|Gesicht Smiley bestürzt frustriert konfus verwirrt verzweifelt|confounded face annoyed confounded confused cringe distraught face feels frustrated mad sad
😣|entschlossenes Gesicht|Fokus Gesicht Konzentration Kopfschmerzen ausdauernd durchhalten konzentrieren|persevering face concentrate concentration face focus headache persevere persevering
😞|enttäuschtes Gesicht|Gesicht Smiley enttäuscht leider schade traurig verloren|disappointed face awful blame dejected disappointed face fail losing sad unhappy
😓|bedrücktes Gesicht mit Schweiß|Angstschweiß Augen Gesicht Kopfschmerzen Schweiß Smiley bedrückt geschlossen|downcast face with sweat close cold downcast face feels headache nervous sad scared sweat yikes
😩|erschöpftes Gesicht|Fehlschlag Gesicht Smiley erschöpft hungrig müde nein unglücklich|weary face crying face fail feels hungry mad nooo sad sleepy tired unhappy weary
😫|müdes Gesicht|Gesicht Smiley müde niesen traurig|tired face cost face feels nap sad sneeze tired
🥱|gähnendes Gesicht|Gesicht Smiley gelangweilt gähnen gähnend langweilig müde schnarch zzz öde|yawning face bedtime bored face goodnight nap night sleep sleepy tired whatever yawn yawning zzz
😤|schnaubendes Gesicht|Gesicht erleichtert gewonnen|face with steam from nose anger angry face feels fume fuming furious fury mad nose steam triumph unhappy won
😡|schmollendes Gesicht|Gesicht Rot angelaufener Smiley rot wütend wütend sauer|enraged face anger angry enraged face feels mad maddening pouting rage red shade unhappy upset
😠|verärgertes Gesicht|Gesicht Smiley Wut böse verärgert wütend zornig ärgern|angry face anger angry blame face feels frustrated mad maddening rage shade unhappy upset
🤬|Gesicht mit Symbolen über dem Mund|Gesicht Mund Schimpfwort Smiley Symbole Wut Zensur fluchen schimpfen verdammt wütend Ärger ärgern|face with symbols on mouth censor cursing cussing face mad mouth pissed swearing symbols
😈|grinsendes Gesicht mit Hörnern|Dämon Dämonin Fantasie Hörner Märchen Satan Smiley Teufel böse grinsen lila violett|smiling face with horns demon devil evil face fairy fairytale fantasy horns purple shade smile smiling tale
👿|wütendes Gesicht mit Hörnern|Dämon Dämonin Fantasie Fantasy Gesicht Hörner Kobold Märchen Satan Teufel Teufelchen böse lila violett wütend|angry face with horns angry demon devil evil face fairy fairytale fantasy horns imp mischievous purple shade tale
💀|Totenkopf|Gesicht Knochen Märchen Schädel Tod tot yolo tod tot|skull body dead death face fairy fairytale i’m lmao monster tale yolo
☠️|Totenkopf mit gekreuzten Knochen|Gesicht Knochen Piratenflagge Schädel Tod Totenkopf gekreuzt tot|skull and crossbones bone crossbones dead death face monster skull
💩|Kothaufen|Kot Mist|pile of poo bs comic doo dung face fml monster pile poo poop smelly smh stink stinks stinky turd
🤡|Clown-Gesicht|Clown Gesicht|clown face clown face
👹|Ungeheuer|Gesicht Japan Maske Monster Märchen Oger gruselig japanisch|ogre creature devil face fairy fairytale fantasy mask monster scary tale
👺|Kobold|Gesicht Japan Maske Monster Märchen Tengu Ungeheuer gemein japanisch wütend|goblin angry creature face fairy fairytale fantasy mask mean monster tale
👻|Gespenst|Fantasy Geist Gesicht Halloween Märchen Spuk Zunge buh gruselig|ghost boo creature excited face fairy fairytale fantasy halloween haunting monster scary silly tale
👽|Außerirdischer|Alien All Außerirdische Fantasy Gesicht Monster Märchen UFO Weltraum Wesen außerirdisch|alien creature extraterrestrial face fairy fairytale fantasy monster space tale ufo
👾|Computerspiel-Monster|Gesicht Monster UFO|alien monster alien creature extraterrestrial face fairy fairytale fantasy game gamer games monster pixelated space tale ufo
🤖|Roboter|Gesicht Monster Robotergesicht Roboterkopf|robot face monster
😺|grinsende Katze|Gesicht Katze Katzengesicht Mund Smiley Tier grinsen lachen lol lustig offen|grinning cat animal cat face grinning mouth open smile smiling
😸|grinsende Katze mit lachenden Augen|Augen Gesicht Katze Katzengesicht Smiley Tier grinsen lachen|grinning cat with smiling eyes animal cat eye eyes face grin grinning smile smiling
😹|Katze mit Freudentränen|Freude Freudentränen Gesicht Katze Katzengesicht Smiley Tier Tränen lachen|cat with tears of joy animal cat face joy laugh laughing lol tear tears
😻|lachende Katze mit Herzen als Augen|Augen Gesicht Herzaugen Herzen Katze Katzengesicht Liebe Smiley Tier lachen lächeln verliebt|smiling cat with heart-eyes animal cat eye face heart heart-eyes love smile smiling
😼|verwegen lächelnde Katze|Gesicht Katze Katzengesicht Smiley Tier grinsen ironisch lachen lächeln verwegen|cat with wry smile animal cat face ironic smile wry
😽|küssende Katze|Augen Gesicht Katze Katzengesicht Kuss Küsschen Küsse Smiley Tier Wangen geschlossen küssen rot|kissing cat animal cat closed eye eyes face kiss kissing
🙀|erschöpfte Katze|Angst Gesicht Katze Katzengesicht Panik Schock Schrei Smiley Tier erschöpft schockiert schreien überrascht|weary cat animal cat face oh surprised weary
😿|weinende Katze|Gesicht Katze Katzengesicht Smiley Tier Träne traurig weinen|crying cat animal cat cry crying face sad tear
😾|schmollende Katze|Gesicht Katze Katzengesicht Schmollmund Smiley Tier schmollen verärgert|pouting cat animal cat face pouting
🙈|sich die Augen zuhaltendes Affengesicht|Affe Affengesicht Augen Geheimnis Geste Tier böse gemein nein omg sehen verboten vergessen verstecken zuhalten|see-no-evil monkey embarrassed evil face forbidden forgot gesture hide monkey no omg prohibited scared secret smh watch
🙉|sich die Ohren zuhaltendes Affengesicht|Affe Affengesicht Geheimnis Geste Ohren Tier böse gemein hören nein verboten zuhalten zuhören|hear-no-evil monkey animal ears evil face forbidden gesture hear listen monkey no not prohibited secret shh tmi
🙊|sich den Mund zuhaltendes Affengesicht|Affe Affengesicht Geheimnis Geste Hand Mund Tier böse gemein heimlich leise nein sagen sprechen still ups verboten zuhalten|speak-no-evil monkey animal evil face forbidden gesture monkey no not oops prohibited quiet secret speak stealth
💌|Liebesbrief|Brief Herz Liebe Post Siegel|love letter heart letter love mail romance valentine
💘|Herz mit Pfeil|Herz Liebe Pfeil|heart with arrow 143 adorbs arrow cupid date emotion heart ily love romance valentine
💝|Herz mit Schleife|Herz Hochzeitstag Jahrestag Küsschen Küsse Liebe Schleife Valentinstag xoxo|heart with ribbon 143 anniversary emotion heart ily kisses ribbon valentine xoxo
💖|funkelndes Herz|Aufregung Gefühl Herz Liebe Morgen Nacht funkeln glitzern rosa xoxo|sparkling heart 143 emotion excited good heart ily kisses morning night sparkle sparkling xoxo
💗|wachsendes Herz|Aufregung Gefühl Herz Herzschlag Küsschen Küsse Liebe Nervosität Puls nervös wachsen xoxo|growing heart 143 emotion excited growing heart heartpulse ily kisses muah nervous pulse xoxo
💓|schlagendes Herz|Gefühl Herz Herzschlag Liebe Puls pulsieren schlagen|beating heart 143 beating cardio emotion heart heartbeat ily love pulsating pulse
💞|kreisende Herzen|Emotion Gefühl Herz Herzen Hochzeitstag Jahrestag Liebe kreisen süß|revolving hearts 143 adorbs anniversary emotion heart hearts revolving
💕|zwei Herzen|Date Gefühl Herz Herzen Hochzeitstag Jahrestag Küsschen Küsse Liebe Rendezvous xoxo zwei|two hearts 143 anniversary date dating emotion heart hearts ily kisses love loving two xoxo
💟|Herzdekoration|Deko Emotion Gefühl Herz Liebe lila violett weiß|heart decoration 143 decoration emotion heart hearth purple white
❣️|Herz als Ausrufezeichen|Ausrufezeichen Herz Satzzeichen|heart exclamation bang exclamation heart heavy mark punctuation
💔|gebrochenes Herz|Gefühl Herz Herzschmerz Liebeskummer Schmerz Trennung allein gebrochen traurig zerbrochen|broken heart break broken crushed emotion heart heartbroken lonely sad
❤️‍🔥|Herz in Flammen|Leidenschaft Liebe brennendes Herz|heart on fire burn fire heart love lust sacred
❤️‍🩹|Herz mit Verband|Besserung genesen|mending heart healthier heart improving mending recovering recuperating well
❤️|rotes Herz|Herz liebe|red heart emotion heart love red
🩷|pinkes Herz|Gefühl Herz Liebe gefallen gefällt mag mögen niedlich pink rosa süß verliebt|pink heart 143 adorable cute emotion heart ily like love pink special sweet
🧡|oranges Herz|Herz Liebe orange|orange heart 143 heart orange
💛|gelbes Herz|Gefühl Herz Liebe gelb herzlich|yellow heart 143 cardiac emotion heart ily love yellow
💚|grünes Herz|Gefühl Herz Liebe grün romantisch|green heart 143 emotion green heart ily love romantic
💙|blaues Herz|Gefühl Herz Liebe blau romantisch|blue heart 143 blue emotion heart ily love romance
🩵|hellblaues Herz|Emotion Gefühl Herz Liebe aquamarin gefallen gefällt hdl hellblau mag mögen niedlich süß türkis zyan|light blue heart 143 blue cute cyan emotion heart ily light like love sky special teal
💜|lila Herz|Gefühl Herz Liebe beste hdl lila lilafarben violett|purple heart 143 bestest emotion heart ily love purple
🤎|braunes Herz|Herz braun|brown heart 143 brown heart
🖤|schwarzes Herz|Herz böse schwarz|black heart black evil heart wicked
🩶|graues Herz|Emotion Herz Liebe grau hdl schieferfarben silber silberfarben|grey heart 143 emotion gray grey heart ily love silver slate special
🤍|weißes Herz|Herz weiß|white heart 143 heart white
💋|Kussabdruck|Gefühl Knutsch Kuss Liebe Lippen Lippenstift küssen romantisch sexy|kiss mark dating emotion heart kiss kissing lips mark romance sexy
💯|100 Punkte|100 Punktestand volle Punktzahl|hundred points 100 TRUE a+ agree clearly definitely faithful fleek full hundred keep perfect point score truth yup
💢|Ärger|Comic Wut|anger symbol anger angry comic mad symbol upset
💥|Zusammenstoß|Bombe Boom Comic Explosion Kollision explodieren kollidieren zusammenstoßen|collision bomb boom collide comic explode
💫|schwindlig|Benommenheit Comic Komet Stern Sterne Sternschnuppe benommen|dizzy comic shining shooting star stars
💦|Schweißtropfen|Comic Schweiß Training Tropfen Wasser feucht nass schwitzen trainieren|sweat droplets comic drip droplet droplets drops splashing squirt sweat water wet work workout
💨|Staubwolke|Comic rennen weglaufen|dashing away away cloud comic dash dashing fart fast go gone gotta running smoke
🕳️|Loch|schwarz|hole hole
💬|Sprechblase mit drei Punkten|Comic Dialog Gespräch Sprechblase Unterhaltung|speech balloon balloon bubble comic dialog message sms speech talk text typing
👁️‍🗨️|Auge in Sprechblase|Auge Dialog Sprechblase Zeuge reden sprechen|eye in speech bubble balloon bubble eye speech witness
🗨️|Sprechblase links|Dialog Unterhaltung reden sprechen|left speech bubble balloon bubble dialog left speech
🗯️|Sprechblase für wütende Aussage rechts|Sprechblase wütend|right anger bubble anger angry balloon bubble mad right
💭|Gedankenblase|Comic Nachdenken|thought balloon balloon bubble cartoon cloud comic daydream decisions dream idea invent invention realize think thoughts wonder
💤|Schlafen|Buchstaben Comic Nickerchen Schlaf Schnarchen ZZZ gähn langweilig müde öde|ZZZ comic good goodnight night sleep sleeping sleepy tired zzz
👋|winkende Hand|Hand auf Wiedersehen bis später ciao guten Tag hallo hey hi tschüs tschüss winken|waving hand bye cya g2g greetings gtg hand hello hey hi later outtie ttfn ttyl wave yo you
🤚|erhobene Hand von hinten|Hand erhoben erhobener Handrücken|raised back of hand back backhand hand raised
🖐️|Hand mit gespreizten Fingern|5 Finger Hand fünf gespreizt|hand with fingers splayed finger fingers hand raised splayed stop
✋|erhobene Hand|5 Hand Handfläche Stopp erhoben halt high five schlag ein warte|raised hand 5 five hand high raised stop
🖖|vulkanischer Gruß|Finger Gruß Hand Hände grüßen spreizen|vulcan salute Vulcan finger hand hands salute
🫱|nach rechts weisende Hand|Hand Hände Händeschütteln ausgestreckt ausstrecken rechts reichen schütteln weisen|rightwards hand hand handshake hold reach right rightward rightwards shake
🫲|nach links weisende Hand|Hand Hände Händeschütteln ausgestreckt ausstrecken links reichen schütteln weisen|leftwards hand hand handshake hold left leftward leftwards reach shake
🫳|Hand mit Handfläche nach unten|Hand Handfläche Handgeste abweisen fallen lassen fallenlassen hau ab unten verscheuchen wegscheuchen wegschicken|palm down hand dismiss down drop dropped hand palm pick shoo up
🫴|Hand mit Handfläche nach oben|Angebot Hand Handfläche Handgeste anbieten darbieten einladen entgegenstrecken kommen locken oben reichen|palm up hand beckon catch come hand hold know lift me offer palm tell
🫷|nach links schiebende Hand|Halt Hand High 5 High five Moment Schluss Stopp drücken links nein schieben warte mal warten|leftwards pushing hand block five halt hand high hold leftward leftwards pause push pushing refuse slap stop wait
🫸|nach rechts schiebende Hand|Halt Hand High 5 High five Moment Schluss Stopp drücken nein rechts schieben warte mal warten|rightwards pushing hand block five halt hand high hold pause push pushing refuse rightward rightwards slap stop wait
👌|OK-Zeichen|Finger Hand OK exzellent genial in Ordnung natürlich perfekt super|OK hand OK awesome bet dope fleek fosho got gotcha hand legit okay pinch rad sure sweet three
🤌|zusammengedrückte Finger|Bündelhand Finger Fingerspitzen Geste Hand Handgeste gehts noch italienisch was zusammengedrückt zusammengelegt|pinched fingers fingers gesture hand hold huh interrogation patience pinched relax sarcastic ugh what zip
🤏|Wenig-Geste|Betrag Finger Geste Hand Menge gering klein unbedeutend wenig winzig|pinching hand amount bit fingers hand little pinching small sort
✌️|Victory-Geste|Sieg V Victory|victory hand hand peace v victory
🤞|Hand mit gekreuzten Fingern|Finger Hand gekreuzt|crossed fingers cross crossed finger fingers hand luck
🫰|Hand mit gekreuztem Zeigefinger und Daumen|Daumen Finger Fingerherz Geld Hand Handgeste Kosten Zeigefinger gekreuzt teuer|hand with index finger and thumb crossed <3 crossed expensive finger hand heart index love money snap thumb
🤟|Ich-liebe-dich-Geste|Finger Geste Hand Liebe drei hdl|love-you gesture ILY fingers gesture hand love love-you three you
🤘|Teufelsgruß|Finger Hand Heavy Hörner Mano cornuta Metal Metalhand Pommesgabel Rock Teufel corna yeah|sign of the horns finger hand horns rock-on sign
🤙|Ruf-mich-an-Handzeichen|Anruf Hand Shaka anrufen ruf|call me hand Shaka call hand hang loose me
👈|nach links weisender Zeigefinger|Finger Handrückseite Zeigefinger links weisen zeigen|backhand index pointing left backhand finger hand index left point pointing
👉|nach rechts weisender Zeigefinger|Finger Handrückseite Zeigefinger rechts weisen zeigen|backhand index pointing right backhand finger hand index point pointing right
👆|nach oben weisender Zeigefinger von hinten|Finger Handrücken Handrückseite Zeigefinger aufwärts hier hinauf melden oben rauf weisen zeigen|backhand index pointing up backhand finger hand index point pointing up
🖕|Mittelfinger|Finger Hand|middle finger finger hand middle
👇|nach unten weisender Zeigefinger|Finger Handrücken Handrückseite Zeigefinger abwärts hinab hinunter runter unten weisen zeigen|backhand index pointing down backhand down finger hand index point pointing
☝️|nach oben weisender Zeigefinger von vorne|Finger Hand Handvorderseite Zeigefinger hier melden oben weisen zeigen|index pointing up finger hand index point pointing this up
🫵|auf Betrachter zeigender Zeigefinger|Finger Fingerzeig Hand Handgeste Sie Zeigefinger deuten du stupsen zeigen|index pointing at the viewer at finger hand index pointing poke viewer you
👍|Daumen hoch|Daumen Finger Hand einverstanden gut in Ordnung jawohl klar klasse like nach oben ok super top gut super ja|thumbs up +1 good hand like thumb up yes
👎|Daumen runter|Daumen Hand nach unten schlecht schlecht nein|thumbs down -1 bad dislike down good hand no nope thumb thumbs
✊|erhobene Faust|Faust Hand Kampf Solidarität erhoben|raised fist clenched fist hand punch raised solidarity
👊|geballte Faust|Bro Faust Hand absolut geballt korrekt zustimmen|oncoming fist absolutely agree boom bro bruh bump clenched correct fist hand knuckle oncoming pound punch rock ttyl
🤛|Faust nach links|Faust Hand nach links|left-facing fist fist left-facing leftwards
🤜|Faust nach rechts|Faust Hand nach rechts|right-facing fist fist right-facing rightwards
👏|klatschende Hände|Applaus Beifall Gratulation Hand Hände Klatschen applaudieren großartig gut klatschend toll|clapping hands applause approval awesome clap congrats congratulations excited good great hand homie job nice prayed well yay
🙌|zwei erhobene Handflächen|Geste Handflächen Hände erhoben feiern hurra zwei|raising hands celebration gesture hand hands hooray praise raised raising
🫶|Hände, die Herz bilden|<3 Finger Geste Handgeste Handherz Herz Hände Händeherz Liebe hdl|heart hands <3 hands heart love you
👐|offene Hände|Hände Jazz Umarmung offen umarmen|open hands hand hands hug jazz open swerve
🤲|Handflächen nach oben|Gebet Hand Hände beten nach oben zusammen|palms up together cupped dua hands palms pray prayer together up wish
🤝|Handschlag|Hände Händeschütteln Vereinbarung vertrag einigung freundschaft|handshake agreement deal hand meeting shake
🙏|zusammengelegte Handflächen|Gebet Handflächen beten betend bitten danke danken gefaltet grüßen zusammengelegt|folded hands appreciate ask beg blessed bow cmon five folded gesture hand high please pray thanks thx
✍️|schreibende Hand|Hand Stift schreiben schreibend|writing hand hand write writing
💅|Nagellack|Kosmetik Maniküre Nagel Nagelpflege|nail polish bored care cosmetics done makeup manicure nail polish whatever
🤳|Selfie|Smartphone|selfie camera phone
💪|angespannter Bizeps|Arm Bizeps Bodybuilder Bro Fitnessstudio Gewichtheben Muckies Muskeln Training stark mut stärke kraft|flexed biceps arm beast bench biceps bodybuilder bro curls flex gains gym jacked muscle press ripped strong weightlift
🦾|Armprothese|Arm Barrierefreiheit Prothese|mechanical arm accessibility arm mechanical prosthetic
🦿|Beinprothese|Barrierefreiheit Bein Prothese|mechanical leg accessibility leg mechanical prosthetic
🦵|Bein|Extremität Fuß Gliedmaße Knie Körperglied Körperteil Treten Tritt gebeugtes Knie|leg bent foot kick knee limb
🦶|Fuß|Füße Kick Knöchel Körperteil Tritt stampfen treten|foot ankle feet kick stomp
👂|Ohr|Körperteil hören|ear body ears hear hearing listen listening sound
🦻|Ohr mit Hörgerät|Barrierefreiheit Hilfsgerät Hörgerät Hörhilfe Ohr gehörlos schwerhörig taub|ear with hearing aid accessibility aid ear hard hearing
👃|Nase|Körperteil riechen|nose body noses nosey odor smell smells
🧠|Gehirn|Hirn Intelligenz intelligent klug schlau denken verstand|brain intelligent smart
🫀|Herz (Organ)|Anatomie Herz Herzschlag Körper Körperteil Mensch Organ Puls schlagen|anatomical heart anatomical beat cardiology heart heartbeat organ pulse real red
🫁|Lunge|Atem Körper Körperteil Lungenflügel Mensch Organ atmen ausatmen einatmen|lungs breath breathe exhalation inhalation lung organ respiration
🦷|Zahn|Zahnarzt Zahnärztin Zähne perlweiß weiß|tooth dentist pearly teeth white
🦴|Knochen|Hund Hundeknochen Kauknochen Skelett|bone bones dog skeleton wishbone
👀|Augen|Auge Gesicht gucken schauen sehen|eyes body eye face googly look looking omg peep see seeing
👁️|Auge|Blick Körper Körperteil schauen sehen|eye 1 body one
👅|Zunge|Körperteil hmm lecken lecker mmh ätsch|tongue body lick slurp
👄|Mund|Kuss Körperteil Lippen Lippenstift|mouth beauty body kiss kissing lips lipstick
🫦|auf Lippe beißen|Angst Kuss Lippenstift Mund Zähne beißen besorgt flirten flirtend nervös sexy unbehaglich ängstlich|biting lip anxious bite biting fear flirt flirting kiss lip lipstick nervous sexy uncomfortable worried worry
👶|Baby|Gesicht Kind Kleinkind Locke jung|baby babies children goo infant newborn pregnant young
🧒|Kind|Enkelkind jung jünger munter strahlend|child bright-eyed grandchild kid young younger
👦|Junge|Enkelsohn Gesicht Kind Sohn jung jünger munter strahlend|boy bright-eyed child grandson kid son young younger
👧|Mädchen|Enkeltochter Gesicht Kind Tochter jung jünger munter strahlend|girl Virgo bright-eyed child daughter granddaughter kid young younger zodiac
🧑|Person|Mensch erwachsen erwachsene Person|person adult
👱|Person: blondes Haar|Gesicht Mensch Person blond blondhaarig|person: blond hair blond blond-haired human person
👨|Mann|Gesicht erwachsen|man adult bro
🧔|Person: Bart|Bart Person Schnurrbart bärtig|person: beard beard bearded person whiskers
🧔‍♂️|Mann: Bart|Bart Mann Mann mit Bart|man: beard beard bearded man whiskers
🧔‍♀️|Frau: Bart|Bart Frau Frau mit Bart|woman: beard beard bearded whiskers woman
👨‍🦰|Mann: rotes Haar|Gesicht Mann erwachsen rotes Haar|man: red hair adult bro man red hair
👨‍🦱|Mann: lockiges Haar|Gesicht Mann erwachsen lockiges Haar|man: curly hair adult bro curly hair man
👨‍🦳|Mann: weißes Haar|Gesicht Mann erwachsen weißes Haar|man: white hair adult bro man white hair
👨‍🦲|Mann: Glatze|Gesicht Glatze Mann erwachsen|man: bald adult bald bro man
👩|Frau|Gesicht erwachsen|woman adult lady
👩‍🦰|Frau: rotes Haar|Frau Gesicht erwachsen rotes Haar|woman: red hair adult lady red hair woman
🧑‍🦰|Person: rotes Haar|Mensch Person erwachsen erwachsene Person rotes Haar|person: red hair adult person red hair
👩‍🦱|Frau: lockiges Haar|Frau Gesicht erwachsen lockiges Haar|woman: curly hair adult curly hair lady woman
🧑‍🦱|Person: lockiges Haar|Mensch Person erwachsen erwachsene Person lockiges Haar|person: curly hair adult curly hair person
👩‍🦳|Frau: weißes Haar|Frau Gesicht erwachsen weißes Haar|woman: white hair adult lady white hair woman
🧑‍🦳|Person: weißes Haar|Mensch Person erwachsen erwachsene Person weißes Haar|person: white hair adult person white hair
👩‍🦲|Frau: Glatze|Frau Gesicht Glatze erwachsen|woman: bald adult bald lady woman
🧑‍🦲|Person: Glatze|Glatze Mensch Person erwachsen erwachsene Person|person: bald adult bald person
👱‍♀️|Frau: blond|Frau Gesicht Haar blond blonde Frau|woman: blond hair blond blond-haired blonde hair woman
👱‍♂️|Mann: blond|Gesicht Haar Mann blond blonder Mann|man: blond hair blond blond-haired hair man
🧓|ältere Person|Großeltern Mensch Person alt erwachsen weise älter|older person adult elderly grandparent old person wise
👴|älterer Mann|Großeltern Großvater Mann Mensch Opa Senior alt erwachsen weise älter|old man adult bald elderly gramps grandfather grandpa man old wise
👵|ältere Frau|Frau Großeltern Großmutter Mensch Oma Seniorin alt erwachsen weise älter|old woman adult elderly grandma grandmother granny lady old wise woman
🙍|missmutige Person|Gesicht Person frustriert missmutig runzeln stirnrunzelnd unzufrieden verärgert|person frowning annoyed disappointed disgruntled disturbed frown frowning frustrated gesture irritated person upset
🙍‍♂️|missmutiger Mann|Gesicht Mann frustriert missmutig runzeln stirnrunzelnd unzufrieden verärgert|man frowning annoyed disappointed disgruntled disturbed frown frowning frustrated gesture irritated man upset
🙍‍♀️|missmutige Frau|Frau Gesicht frustriert missmutig runzeln stirnrunzelnd unzufrieden verärgert|woman frowning annoyed disappointed disgruntled disturbed frown frowning frustrated gesture irritated upset woman
🙎|schmollende Person|Person eingeschnappt enttäuscht jammerd jammern schmollen schmollend verärgert|person pouting disappointed downtrodden frown grimace person pouting scowl sulk upset whine
🙎‍♂️|schmollender Mann|Mann eingeschnappt enttäuscht jammerd jammern schmollen schmollend verärgert|man pouting disappointed downtrodden frown grimace man pouting scowl sulk upset whine
🙎‍♀️|schmollende Frau|Frau eingeschnappt enttäuscht jammerd jammern schmollen schmollend verärgert|woman pouting disappointed downtrodden frown grimace pouting scowl sulk upset whine woman
🙅|Person mit überkreuzten Armen|Arme Gesicht NEIN Person nicht verbieten verboten überkreuzt|person gesturing NO NO forbidden gesture hand not person prohibit
🙅‍♂️|Mann mit überkreuzten Armen|Arme Gesicht Mann NEIN nicht verbieten verboten überkreuzt|man gesturing NO NO forbidden gesture hand man not prohibit
🙅‍♀️|Frau mit überkreuzten Armen|Arme Frau Gesicht|woman gesturing NO NO forbidden gesture hand not prohibit woman
🙆|Person mit Händen auf dem Kopf|Geste Hände OK Person oje omg Übung über Kopf|person gesturing OK OK exercise gesture gesturing hand omg person
🙆‍♂️|Mann mit Händen auf dem Kopf|Geste Hände Mann OK oje omg Übung über Kopf|man gesturing OK OK exercise gesture gesturing hand man omg
🙆‍♀️|Frau mit Händen auf dem Kopf|Frau Geste Hände OK oje omg Übung über Kopf|woman gesturing OK OK exercise gesture gesturing hand omg woman
💁|Infoschalter-Mitarbeiter(in)|Gerüchte Geste Hand Klatsch Person Sarkasmus Tratsch abgekippt beleidigen klatschen sarkastisch tratschen|person tipping hand fetch flick flip gossip hand person sarcasm sarcastic sassy seriously tipping whatever
💁‍♂️|Infoschalter-Mitarbeiter|Gerüchte Geste Hand Klatsch Mann Sarkasmus Tratsch abgekippt beleidigen klatschen sarkastisch tratschen|man tipping hand fetch flick flip gossip hand man sarcasm sarcastic sassy seriously tipping whatever
💁‍♀️|Infoschalter-Mitarbeiterin|Auskunft Frau Informationen|woman tipping hand fetch flick flip gossip hand sarcasm sarcastic sassy seriously tipping whatever woman
🙋|Person mit erhobenem Arm|Frage Geste Hand Person aufzeigen drankommen drannehmen heben hier ich sich melden wissen|person raising hand gesture hand here know me person pick question raise raising
🙋‍♂️|Mann mit erhobenem Arm|Frage Geste Hand Mann aufzeigen drankommen drannehmen heben hier ich sich melden wissen|man raising hand gesture hand here know man me pick question raise raising
🙋‍♀️|Frau mit erhobenem Arm|Frage Frau Geste Hand aufzeigen drankommen drannehmen heben hier ich sich melden wissen|woman raising hand gesture hand here know me pick question raise raising woman
🧏|gehörlose Person|Barrierefreiheit Ohr Person gehörlos hören schwerhörig taub|deaf person accessibility deaf ear gesture hear person
🧏‍♂️|gehörloser Mann|Mann gehörlos taub|deaf man accessibility deaf ear gesture hear man
🧏‍♀️|gehörlose Frau|Frau gehörlos taub|deaf woman accessibility deaf ear gesture hear woman
🙇|sich verbeugende Person|Bedauern Demut Entschuldigung Geste Kniefall Meditation Person Verzeihung bitten meditieren sorry unterwerfen verbeugen|person bowing apology ask beg bow bowing favor forgive gesture meditate meditation person pity regret sorry
🙇‍♂️|sich verbeugender Mann|Demut Mann verbeugen|man bowing apology ask beg bow bowing favor forgive gesture man meditate meditation pity regret sorry
🙇‍♀️|sich verbeugende Frau|Bedauern Demut Entschuldigung Frau Geste Kniefall Meditation Verzeihung bitten meditieren sorry unterwerfen verbeugen|woman bowing apology ask beg bow bowing favor forgive gesture meditate meditation pity regret sorry woman
🤦|sich an den Kopf fassende Person|Gesicht Kopf OMG Person fassen frustriert genervt oh nein unfassbar unglaublich verzweifelt|person facepalming again bewilder disbelief exasperation facepalm no not oh omg person shock smh
🤦‍♂️|sich an den Kopf fassender Mann|Gesicht Kopf Mann OMG fassen frustriert genervt oh nein unfassbar unglaublich verzweifelt|man facepalming again bewilder disbelief exasperation facepalm man no not oh omg shock smh
🤦‍♀️|sich an den Kopf fassende Frau|Frau Gesicht Kopf OMG fassen frustriert genervt oh nein unfassbar unglaublich verzweifelt|woman facepalming again bewilder disbelief exasperation facepalm no not oh omg shock smh woman
🤷|schulterzuckende Person|Person Schultern zucken Zweifel egal gleichgültig keine Ahnung schulterzuckend weiß nicht|person shrugging doubt dunno guess idk ignorance indifference knows maybe person shrug shrugging whatever who
🤷‍♂️|schulterzuckender Mann|Mann Schultern zucken Zweifel egal gleichgültig keine Ahnung schulterzuckend weiß nicht|man shrugging doubt dunno guess idk ignorance indifference knows man maybe shrug shrugging whatever who
🤷‍♀️|schulterzuckende Frau|Frau Schultern zucken Zweifel egal gleichgültig keine Ahnung schulterzuckend weiß nicht|woman shrugging doubt dunno guess idk ignorance indifference knows maybe shrug shrugging whatever who woman
🧑‍⚕️|Arzt/Ärztin|Arztkittel Doktor(in)|health worker doctor health healthcare nurse therapist worker
👨‍⚕️|Arzt|Arztkittel Doktor Krankenpfleger Pfleger|man health worker doctor health healthcare man nurse therapist worker
👩‍⚕️|Ärztin|Arztkittel Doktor Krankenschwester Pflegerin|woman health worker doctor health healthcare nurse therapist woman worker
🧑‍🎓|Student(in)|Absolvent(in) Doktorhut Uni|student graduate
👨‍🎓|Student|Absolvent Diplom Doktorhut Uni|man student graduate man student
👩‍🎓|Studentin|Abschluss Absolventin Diplom Doktorhut Uni|woman student graduate student woman
🧑‍🏫|Lehrer(in)|Dozent(in) Professor(in)|teacher instructor lecturer professor
👨‍🏫|Lehrer|Dozent Mann Professor Tafel|man teacher instructor lecturer man professor teacher
👩‍🏫|Lehrerin|Dozentin Frau Professorin|woman teacher instructor lecturer professor teacher woman
🧑‍⚖️|Richter(in)|Waage|judge justice law scales
👨‍⚖️|Richter|Gerechtigkeit Mann Recht|man judge judge justice law man scales
👩‍⚖️|Richterin|Frau Gerechtigkeit Recht|woman judge judge justice law scales woman
🧑‍🌾|Bauer/Bäuerin|Farmer(in) Gärtner(in) Landwirt(in)|farmer gardener rancher
👨‍🌾|Bauer|Farmer Gärtner Landwirt Rancher Ähre|man farmer farmer gardener man rancher
👩‍🌾|Bäuerin|Farmerin Gärtnerin Landwirtin Ähre|woman farmer farmer gardener rancher woman
🧑‍🍳|Koch/Köchin|Kochen|cook chef
👨‍🍳|Koch|Kochen Restaurant|man cook chef cook man
👩‍🍳|Köchin|kochen|woman cook chef cook woman
🧑‍🔧|Mechaniker(in)|Elektriker(in) Klempner(in)|mechanic electrician plumber tradesperson
👨‍🔧|Mechaniker|Elektriker Handwerker Klempner Mann|man mechanic electrician man mechanic plumber tradesperson
👩‍🔧|Mechanikerin|Elektrikerin Frau Handwerkerin Klempnerin|woman mechanic electrician mechanic plumber tradesperson woman
🧑‍🏭|Fabrikarbeiter(in)|Arbeiter(in) Fabrik Montage industriell|factory worker assembly factory industrial worker
👨‍🏭|Fabrikarbeiter|Fabrik Helm|man factory worker assembly factory industrial man worker
👩‍🏭|Fabrikarbeiterin|Fabrik Frau Helm|woman factory worker assembly factory industrial woman worker
🧑‍💼|Büroangestellte(r)|Architekt(in) Business Manager(in) Schlips und Kragen|office worker architect business manager office white-collar worker
👨‍💼|Büroangestellter|Angestellter Büro Manager Mann|man office worker architect business man manager office white-collar worker
👩‍💼|Büroangestellte|Angestellte Büro Frau Managerin Mangerin|woman office worker architect business manager office white-collar woman worker
🧑‍🔬|Wissenschaftler(in)|Forscher(in) Labor|scientist biologist chemist engineer mathematician physicist
👨‍🔬|Wissenschaftler|Chemie Forscher Labor|man scientist biologist chemist engineer man mathematician physicist scientist
👩‍🔬|Wissenschaftlerin|Forscherin Frau Labor|woman scientist biologist chemist engineer mathematician physicist scientist woman
🧑‍💻|IT-Experte/IT-Expertin|Bildschirm Computer Entwickler(in)|technologist coder computer developer inventor software
👨‍💻|IT-Experte|Arbeit Bildschirm Büro Computer Entwickler Mann Office|man technologist coder computer developer inventor man software technologist
👩‍💻|IT-Expertin|Arbeit Bildschirm Büro Computer Entwickler Entwicklerin Frau Laptop Office|woman technologist coder computer developer inventor software technologist woman
🧑‍🎤|Sänger(in)|Entertainer(in) Rock Star|singer actor entertainer rock rockstar star
👨‍🎤|Sänger|Mann Mikrofon Popstar Schauspieler|man singer actor entertainer man rock rockstar singer star
👩‍🎤|Sängerin|Frau Mikrofon Popstar Schauspielerin|woman singer actor entertainer rock rockstar singer star woman
🧑‍🎨|Künstler(in)|Farbpalette Maler(in)|artist palette
👨‍🎨|Künstler|Farbpalette Maler Mann|man artist artist man palette
👩‍🎨|Künstlerin|Farbpalette Frau Malerin|woman artist artist palette woman
🧑‍✈️|Pilot(in)|Flugzeug|pilot plane
👨‍✈️|Pilot|Flugzeug Mann|man pilot man pilot plane
👩‍✈️|Pilotin|Flieger Flugzeug Frau|woman pilot pilot plane woman
🧑‍🚀|Astronaut(in)|Raumfahrt Weltraum|astronaut rocket space
👨‍🚀|Astronaut|Mann Raumfahrt Weltraum|man astronaut astronaut man rocket space
👩‍🚀|Astronautin|Frau Raumfahrt Weltraum|woman astronaut astronaut rocket space woman
🧑‍🚒|Feuerwehrmann/-frau|Feuerwehrhelm|firefighter fire firetruck
👨‍🚒|Feuerwehrmann|Feuerwehr Feuerwehrhelm Mann|man firefighter fire firefighter firetruck man
👩‍🚒|Feuerwehrfrau|Feuerwehrhelm Frau|woman firefighter fire firefighter firetruck woman
👮|Polizist(in)|Beruf Gesetzeshüter Gesicht Person Polizei Polizist Polizistin Uniform festnehmen verhaften|police officer apprehend arrest citation cop law officer over police pulled undercover
👮‍♂️|Polizist|Mann Polizei|man police officer apprehend arrest citation cop law man officer over police pulled undercover
👮‍♀️|Polizistin|Beruf Frau Gesetzeshüterin Person Polizei Uniform festnehmen verhaften|woman police officer apprehend arrest citation cop law officer over police pulled undercover woman
🕵️|Detektiv(in)|Detektiv Lupe Sherlock Spion|detective sleuth spy
🕵️‍♂️|Detektiv|Mann Spion|man detective detective man sleuth spy
🕵️‍♀️|Detektivin|Frau Spionage Spionin|woman detective detective sleuth spy woman
💂|Wache|Buckingham Palace Bärenfellmütze Gesicht London Wachfrau Wachmann Wachsoldat Wachsoldatin Wächter|guard buckingham helmet london palace
💂‍♂️|Wachsoldat|Buckingham Palace Wache|man guard buckingham guard helmet london man palace
💂‍♀️|Wachsoldatin|Buckingham Buckingham Palace Guard Helm London Palast Wache Wächter|woman guard buckingham guard helmet london palace woman
🥷|Ninja|Ausdauer Geheimmission Killer Krieger Kunoichi Kämpfer Mörder Person Shinobi Soldat vermummt|ninja assassin fight fighter hidden person secret skills sly soldier stealth war
👷|Bauarbeiter(in)|Arbeit Bau Bauarbeiter Bauarbeiterin Beruf Gesicht Helm Person Schutzhelm umbauen|construction worker build construction fix hardhat hat man person rebuild remodel repair work worker
👷‍♂️|Bauarbeiter|Baustelle Helm|man construction worker build construction fix hardhat hat man rebuild remodel repair work worker
👷‍♀️|Bauarbeiterin|Bauarbeiter Baustelle Frau Helm Mann|woman construction worker build construction fix hardhat hat man rebuild remodel repair woman work worker
🫅|Person mit Krone|Krönung König Königin Monarch Monarchin Person Prinz Prinzessin adelig königlich königliche Hoheit|person with crown crown monarch noble person regal royal royalty
🤴|Prinz|Krone|prince crown fairy fairytale fantasy king royal royalty tale
👸|Prinzessin|Gesicht Krone Märchen|princess crown fairy fairytale fantasy queen royal royalty tale
👳|Person mit Turban|Bart Dreitagebart Person Turban|person wearing turban person turban wearing
👳‍♂️|Mann mit Turban|Gesicht Mann Turban|man wearing turban man turban wearing
👳‍♀️|Frau mit Turban|Frau Gesicht Turban|woman wearing turban turban wearing woman
👲|Mann mit chinesischem Hut|China Gesicht Hut Kappe Mütze Person chinesisch|person with skullcap Chinese cap gua guapi hat mao person pi skullcap
🧕|Frau mit Kopftuch|Frau Hidschab Hijab Kopftuch Mantilla Person Tichel Tuch|woman with headscarf bandana head headscarf hijab kerchief mantilla tichel woman
🤵|Person im Smoking|Anzug Bräutigam Mann Person Smoking formell vornehm|person in tuxedo formal person tuxedo wedding
🤵‍♂️|Mann im Smoking|Mann Smoking|man in tuxedo formal groom man tuxedo wedding
🤵‍♀️|Frau im Smoking|Frau Smoking|woman in tuxedo formal tuxedo wedding woman
👰|Person mit Schleier|Braut Braut mit Schleier Gesicht Hochzeit Person Schleier|person with veil person veil wedding
👰‍♂️|Mann mit Schleier|Mann Schleier|man with veil man veil wedding
👰‍♀️|Frau mit Schleier|Frau Schleier|woman with veil bride veil wedding woman
🤰|schwangere Frau|Frau schwanger|pregnant woman pregnant woman
🫃|schwangerer Mann|Bauch Person aufgebläht dick schwanger zu viel gegessen überfressen|pregnant man belly bloated full man overeat pregnant
🫄|schwangere Person|Bauch Person Schwangerschaft aufgebläht dick dicker Bauch schwanger zu viel gegessen überfressen|pregnant person belly bloated full overeat person pregnant stuffed
🤱|Stillen|Baby Brust Frau Person stillen|breast-feeding baby breast feeding mom mother nursing woman
👩‍🍼|Frau, die Baby die Flasche gibt|Baby Eltern Flasche geben Flasche gebende Frau Frau Mama Milch Mutter Neugeborenes Person Säugling füttern|woman feeding baby baby feed feeding mom mother nanny newborn nursing woman
👨‍🍼|Mann, der Baby die Flasche gibt|Baby Flasche geben Flasche gebender Mann Mann füttern|man feeding baby baby dad father feed feeding man nanny newborn nursing
🧑‍🍼|Person, die Baby die Flasche gibt|Baby Flasche geben Flasche gebende Person Person|person feeding baby baby feed feeding nanny newborn nursing parent
👼|Putte|Engel Gesicht Kind Märchen|baby angel angel baby church face fairy fairytale fantasy tale
🎅|Weihnachtsmann|Weihnachten|Santa Claus Christmas celebration claus fairy fantasy father holiday merry santa tale xmas
🤶|Weihnachtsfrau|Weihnachten|Mrs. Claus Christmas Mrs celebration claus fairy fantasy holiday merry mother santa tale xmas
🧑‍🎄|Weihnachtsperson|Gesicht Gesicht mit Hut Person Santa Claus Weihnachten Weihnachtsfrau Weihnachtshut Weihnachtsmann Weihnachtsmütze|Mx Claus Christmas Mx celebration claus fairy fantasy holiday merry santa tale xmas
🦸|Superheld(in)|Held Person Superheld Superheldin Superkraft Superkräfte Superman Umhang Übermensch|superhero good hero superpower
🦸‍♂️|Superheld|Held|man superhero good hero man superhero superpower
🦸‍♀️|Heldin|Superheldin|woman superhero good hero heroine superhero superpower woman
🦹|Bösewicht|Bösewichtin Krimineller Person Schurke Schurkin Superkräfte Superschurke Superschurkin Verbrecher böse|supervillain bad criminal evil superpower villain
🦹‍♂️|männlicher Bösewicht|Bösewicht böse|man supervillain bad criminal evil man superpower supervillain villain
🦹‍♀️|weiblicher Bösewicht|Bösewicht böse|woman supervillain bad criminal evil superpower supervillain villain woman
🧙|Magier(in)|Hexe Hexenmeister Magier Magiker Person Zauberer Zauberin Zauberspruch Zauberstab zaubern|mage fantasy magic play sorcerer sorceress sorcery spell summon witch wizard
🧙‍♂️|Magier|Hexenmeister Zauberer|man mage fantasy mage magic man play sorcerer sorceress sorcery spell summon witch wizard
🧙‍♀️|Magierin|Hexe Zauberin|woman mage fantasy mage magic play sorcerer sorceress sorcery spell summon witch wizard woman
🧚|Märchenfee|Elf Elfe Fantasy Fee Flügel Märchen Person Wesen geflügelt mystisch|fairy fairytale fantasy myth person pixie tale wings
🧚‍♂️|männliche Fee|Oberon Puck Zauberer|man fairy Oberon Puck fairy fairytale fantasy man myth person pixie tale wings
🧚‍♀️|Fee|Titania|woman fairy Titania fairy fairytale fantasy myth person pixie tale wings woman
🧛|Vampir|Blutsauger Dracula Halloween Person Reißzähne Untoter Zähne untot|vampire Dracula blood fangs halloween scary supernatural teeth undead
🧛‍♂️|männlicher Vampir|Dracula Untoter|man vampire blood fangs halloween man scary supernatural teeth undead vampire
🧛‍♀️|weiblicher Vampir|Untoter|woman vampire blood fangs halloween scary supernatural teeth undead vampire woman
🧜|Wassermensch|Meerjungfrau Meermann Märchen Nixe Person Sirene Wasserfrau Wassermann|merperson creature fairytale folklore ocean sea siren trident
🧜‍♂️|Wassermann|Triton|merman Neptune Poseidon Triton creature fairytale folklore ocean sea siren trident
🧜‍♀️|Meerjungfrau|Nixe Wasserfrau|mermaid creature fairytale folklore merwoman ocean sea siren trident
🧝|Elf(e)|Elbe Elben Elbin Elf Elfe Fantasy Herr der Ringe Magie Person magisch|elf elves enchantment fantasy folklore magic magical myth
🧝‍♂️|Elf|Alb Elbe magisch|man elf elf elves enchantment fantasy folklore magic magical man myth
🧝‍♀️|Elfe|Elbin magisch|woman elf elf elves enchantment fantasy folklore magic magical myth woman
🧞|Flaschengeist|Aladdin Aladin Dschinn Lampe Person Wunderlampe Wünsche|genie djinn fantasy jinn lamp myth rub wishes
🧞‍♂️|männlicher Flaschengeist|Dschinn|man genie djinn fantasy genie jinn lamp man myth rub wishes
🧞‍♀️|weiblicher Flaschengeist|Dschinn|woman genie djinn fantasy genie jinn lamp myth rub wishes woman
🧟|Zombie|Apokalypse Halloween Horror Person Untoter Walking Dead untot wandelnder Toter|zombie apocalypse dead halloween horror scary undead walking
🧟‍♂️|männlicher Zombie|Untoter wandelnder Toter|man zombie apocalypse dead halloween horror man scary undead walking zombie
🧟‍♀️|weiblicher Zombie|Untote wandelnde Tote|woman zombie apocalypse dead halloween horror scary undead walking woman zombie
🧌|Troll|Fantasy Kobold Monster Märchen Ork Ungeheuer gruslig|troll fairy fantasy monster tale trolling
💆|Person, die eine Kopfmassage bekommt|Behandlung Kopfmassage Kopfschmerzen Massage Migräne Person Salon Spa Therapie die eine Kopfmassage bekommt entspannen|person getting massage face getting headache massage person relax relaxing salon soothe spa tension therapy treatment
💆‍♂️|Mann, der eine Kopfmassage bekommt|Kopfmassage Kopfschmerzen Mann Massage Salon der eine Kopfmassage bekommt entspannen|man getting massage face getting headache man massage relax relaxing salon soothe spa tension therapy treatment
💆‍♀️|Frau, die eine Kopfmassage bekommt|Behandlung Frau Gesicht Kopf Kopfmassage Kopfschmerzen Kopfweh Massage Salon Spa Therapie Verspannung entspannen entspannend lindern relaxen|woman getting massage face getting headache massage relax relaxing salon soothe spa tension therapy treatment woman
💇|Person beim Haareschneiden|Friseur Friseurin Friseuse Frisur Frisör Frisörin Haare Haarschnitt Person Schere|person getting haircut barber beauty chop cosmetology cut groom hair haircut parlor person shears style
💇‍♂️|Mann beim Haareschneiden|Friseur Frisur Haarschnitt Mann Salon Schere|man getting haircut barber beauty chop cosmetology cut groom hair haircut man parlor person shears style
💇‍♀️|Frau beim Haareschneiden|Frau Friseur Haarschnitt Schere|woman getting haircut barber beauty chop cosmetology cut groom hair haircut parlor person shears style woman
🚶|Fußgänger(in)|Fußgänger Fußgängerin Person gehen gehend schlendern schlurfen wandern|person walking amble gait hike man pace pedestrian person stride stroll walk walking
🚶‍♂️|Fußgänger|Mann Spaziergang gehen|man walking amble gait hike man pace pedestrian stride stroll walk walking
🚶‍♀️|Fußgängerin|Frau Gehen Schlendern Spazieren Spaziergang gehen|woman walking amble gait hike man pace pedestrian stride stroll walk walking woman
🚶‍➡️|Fußgänger(in): nach rechts|Fußgänger Fußgänger(in) Fußgängerin Person gehen gehend nach rechts schlendern schlurfen wandern|person walking: facing right amble facing gait hike man pace pedestrian person right stride stroll walk walking
🚶‍♀️‍➡️|Fußgängerin: nach rechts|Frau Fußgängerin Gehen Schlendern Spazieren Spaziergang gehen nach rechts|woman walking: facing right amble facing gait hike man pace pedestrian right stride stroll walk walking woman
🚶‍♂️‍➡️|Fußgänger: nach rechts|Fußgänger Mann Spaziergang gehen nach rechts|man walking: facing right amble facing gait hike man pace pedestrian right stride stroll walk walking
🧍|stehende Person|Mensch Person Stand stehen|person standing person stand standing
🧍‍♂️|stehender Mann|Mann stehen|man standing man stand standing
🧍‍♀️|stehende Frau|Frau stehen|woman standing stand standing woman
🧎|kniende Person|Fersensitz Meditation Mensch Person Seiza Zazen knien kniend meditieren|person kneeling kneel kneeling knees person
🧎‍♂️|kniender Mann|Mann kniend|man kneeling kneel kneeling knees man
🧎‍♀️|kniende Frau|Frau kniend|woman kneeling kneel kneeling knees woman
🧎‍➡️|kniende Person: nach rechts|Fersensitz Meditation Mensch Person Seiza Zazen knien kniend kniende Person meditieren nach rechts|person kneeling: facing right facing kneel kneeling knees person right
🧎‍♀️‍➡️|kniende Frau: nach rechts|Frau kniend kniende Frau nach rechts|woman kneeling: facing right facing kneel kneeling knees right woman
🧎‍♂️‍➡️|kniender Mann: nach rechts|Mann kniend kniender Mann nach rechts|man kneeling: facing right facing kneel kneeling knees man right
🧑‍🦯|Person mit Langstock|Barrierefreiheit Person mit Blindenstock blind|person with white cane accessibility blind cane person probing white
🧑‍🦯‍➡️|Person mit Langstock: nach rechts|Barrierefreiheit Person mit Blindenstock Person mit Langstock blind nach rechts|person with white cane: facing right accessibility blind cane facing person probing right white
👨‍🦯|Mann mit Langstock|Barrierefreiheit Behinderung Mann Mann mit Blindenstock Mann mit Gehstock Mensch Person blind sehbehindert|man with white cane accessibility blind cane man probing white
👨‍🦯‍➡️|Mann mit Langstock: nach rechts|Barrierefreiheit Behinderung Mann Mann mit Blindenstock Mann mit Gehstock Mann mit Langstock Mensch Person blind nach rechts sehbehindert|man with white cane: facing right accessibility blind cane facing man probing right white
👩‍🦯|Frau mit Langstock|Barrierefreiheit Behinderung Frau Frau mit Blindenstock Frau mit Gehstock Mensch Person blind|woman with white cane accessibility blind cane probing white woman
👩‍🦯‍➡️|Frau mit Langstock: nach rechts|Barrierefreiheit Behinderung Frau Frau mit Blindenstock Frau mit Gehstock Frau mit Langstock Mensch Person blind nach rechts|woman with white cane: facing right accessibility blind cane facing probing right white woman
🧑‍🦼|Person in elektrischem Rollstuhl|Barrierefreiheit Rollstuhl|person in motorized wheelchair accessibility motorized person wheelchair
🧑‍🦼‍➡️|Person in elektrischem Rollstuhl: nach rechts|Barrierefreiheit Person in elektrischem Rollstuhl Rollstuhl nach rechts|person in motorized wheelchair: facing right accessibility facing motorized person right wheelchair
👨‍🦼|Mann in elektrischem Rollstuhl|Barrierefreiheit Behinderung Mann Mann in Rollstuhl Mensch Person Rollstuhl|man in motorized wheelchair accessibility man motorized wheelchair
👨‍🦼‍➡️|Mann in elektrischem Rollstuhl: nach rechts|Barrierefreiheit Behinderung Mann Mann in Rollstuhl Mann in elektrischem Rollstuhl Mensch Person Rollstuhl nach rechts|man in motorized wheelchair: facing right accessibility facing man motorized right wheelchair
👩‍🦼|Frau in elektrischem Rollstuhl|Barrierefreiheit Behinderung Frau Frau in Rollstuhl Mensch Person Rollstuhl|woman in motorized wheelchair accessibility motorized wheelchair woman
👩‍🦼‍➡️|Frau in elektrischem Rollstuhl: nach rechts|Barrierefreiheit Behinderung Frau Frau in Rollstuhl Frau in elektrischem Rollstuhl Mensch Person Rollstuhl nach rechts|woman in motorized wheelchair: facing right accessibility facing motorized right wheelchair woman
🧑‍🦽|Person in manuellem Rollstuhl|Barrierefreiheit Rollstuhl|person in manual wheelchair accessibility manual person wheelchair
🧑‍🦽‍➡️|Person in manuellem Rollstuhl: nach rechts|Barrierefreiheit Person in manuellem Rollstuhl Rollstuhl nach rechts|person in manual wheelchair: facing right accessibility facing manual person right wheelchair
👨‍🦽|Mann in manuellem Rollstuhl|Barrierefreiheit Behinderung Mann Mann in Rollstuhl Mensch Person Rollstuhl|man in manual wheelchair accessibility man manual wheelchair
👨‍🦽‍➡️|Mann in manuellem Rollstuhl: nach rechts|Barrierefreiheit Behinderung Mann Mann in Rollstuhl Mann in manuellem Rollstuhl Mensch Person Rollstuhl nach rechts|man in manual wheelchair: facing right accessibility facing man manual right wheelchair
👩‍🦽|Frau in manuellem Rollstuhl|Barrierefreiheit Behinderung Frau Frau in Rollstuhl Mensch Person Rollstuhl|woman in manual wheelchair accessibility manual wheelchair woman
👩‍🦽‍➡️|Frau in manuellem Rollstuhl: nach rechts|Barrierefreiheit Behinderung Frau Frau in Rollstuhl Frau in manuellem Rollstuhl Mensch Person Rollstuhl nach rechts|woman in manual wheelchair: facing right accessibility facing manual right wheelchair woman
🏃|laufende Person|Laufen Läufer Läuferin Marathon Person Sport eilig joggen laufen rennen schnell|person running fast hurry marathon move person quick race racing run rush speed
🏃‍♂️|laufender Mann|Jogger Marathon joggen laufen|man running fast hurry man marathon move quick race racing run rush speed
🏃‍♀️|laufende Frau|Athlet Athletin Frau Joggerin Laufen Läufer Läuferin Marathon Renner Rennerin joggen laufen rennen rennt schell|woman running fast hurry marathon move quick race racing run rush speed woman
🏃‍➡️|laufende Person: nach rechts|Laufen Läufer Läuferin Marathon Person Sport eilig joggen laufen laufende Person nach rechts rennen schnell|person running: facing right facing fast hurry marathon move person quick race racing right run rush speed
🏃‍♀️‍➡️|laufende Frau: nach rechts|Athlet Athletin Frau Joggerin Laufen Läufer Läuferin Marathon Renner Rennerin joggen laufen laufende Frau nach rechts rennen rennt schell|woman running: facing right facing fast hurry marathon move quick race racing right run rush speed woman
🏃‍♂️‍➡️|laufender Mann: nach rechts|Jogger Marathon joggen laufen laufender Mann nach rechts|man running: facing right facing fast hurry man marathon move quick race racing right run rush speed
💃|tanzende Frau|Flair Flamenco Frau Salsa Schwung Tango Tanz Tanzen Tänzerin elegant festlich|woman dancing dance dancer dancing elegant festive flair flamenco groove let’s salsa tango woman
🕺|tanzender Mann|Flair Flamenco Mann Salsa Schwung Tango Tanz Tanzen Tänzer elegant festlich|man dancing dance dancer dancing elegant festive flair flamenco groove let’s man salsa tango
🕴️|schwebender Mann im Anzug|Anzug Mann Schwebender Mann im Anzug geschäftlich|person in suit levitating business levitating person suit
👯|Personen mit Hasenohren|Bunny Bunnys Hasenohren Leute Party Person Tanzen Tänzerinnen Zwillinge doppelt seelenverwandt|people with bunny ears bestie bff bunny counterpart dancer double ear identical pair party partying people soulmate twin twinsies
👯‍♂️|Männer mit Hasenohren|Bunnys Hasenohren Männer Party Zwillinge tanzen|men with bunny ears bestie bff bunny counterpart dancer double ear identical men pair party partying people soulmate twin twinsies
👯‍♀️|Frauen mit Hasenohren|Bunnys Frauen Hasenohren Party|women with bunny ears bestie bff bunny counterpart dancer double ear identical pair party partying people soulmate twin twinsies women
🧖|Person in Dampfsauna|Dampfbad Dampfsauna Frau Person Relaxen Sauna Spa abschalten entspannen luxuriös|person in steamy room day luxurious pamper person relax room sauna spa steam steambath unwind
🧖‍♂️|Mann in Dampfsauna|Dampfsauna Sauna|man in steamy room day luxurious man pamper relax room sauna spa steam steambath unwind
🧖‍♀️|Frau in Dampfsauna|Dampfsauna Sauna|woman in steamy room day luxurious pamper relax room sauna spa steam steambath unwind woman
🧗|Bergsteiger(in)|Bergsteiger Fels Kletterer Person Sport klettern|person climbing climb climber climbing mountain person rock scale up
🧗‍♂️|Bergsteiger|Bergsteiger|man climbing climb climber climbing man mountain rock scale up
🧗‍♀️|Bergsteigerin|Bergsteiger|woman climbing climb climber climbing mountain rock scale up woman
🤺|Fechter(in)|Fechter Schwert Sport fechten|person fencing fencer fencing person sword
🏇|Pferderennen|Jockey auf Pferd Sport schnell um die Wette wetten|horse racing horse jockey racehorse racing riding sport
⛷️|Skifahrer(in)|Schnee Ski Skifahrer Skifahrerin Sport|skier ski snow
🏂|Snowboarder(in)|Snowboard Snowboarden Snowboarder Snowboarderin Sport|snowboarder ski snow snowboard sport
🏌️|Golfer(in)|Abschlagplatz Golf Golfer Golferin Golfspieler Golfspielerin Person Sport Sportler Sportlerin|person golfing ball birdie caddy driving golf golfing green person pga putt range tee
🏌️‍♂️|Golfer|Golf Golfspieler Mann golfen|man golfing ball birdie caddy driving golf golfing green man pga putt range tee
🏌️‍♀️|Golferin|Frau Golf Golfspielerin golfen|woman golfing ball birdie caddy driving golf golfing green pga putt range tee woman
🏄|Surfer(in)|Person Sport Surfboard Surfbrett Surfen Surfer Surferin Wassersport Wellenreiten Wellenreiter Wellenreiterin|person surfing beach ocean person sport surf surfer surfing swell waves
🏄‍♂️|Surfer|Mann Wellenreiten|man surfing beach man ocean sport surf surfer surfing swell waves
🏄‍♀️|Surferin|Frau Sport Strand Surf Surfbrett Wellen Wellenreiten|woman surfing beach ocean person sport surf surfer surfing swell waves
🚣|Person im Ruderboot|Angeln Boot Kanu Paddel Person Ruderboot Rudern Sport|person rowing boat boat canoe cruise fishing lake oar paddle person raft river row rowboat rowing
🚣‍♂️|Mann im Ruderboot|Boot Mann rudern|man rowing boat boat canoe cruise fishing lake man oar paddle raft river row rowboat rowing
🚣‍♀️|Frau im Ruderboot|Boot Bootfahrerin Frau Ruder Ruderin Rudern See rudern|woman rowing boat boat canoe cruise fishing lake oar paddle raft river row rowboat rowing woman
🏊|Schwimmer(in)|Kraulen Person Pool Schwimmbecken Schwimmen Schwimmer Schwimmerin Sport Triathlon Wasser|person swimming freestyle person sport swim swimmer swimming triathlon
🏊‍♂️|Schwimmer|Pool Schwimmbad kraulen schwimmen|man swimming freestyle man sport swim swimmer swimming triathlon
🏊‍♀️|Schwimmerin|Frau Pool Schwimmbad Sport kraulen schwimmen|woman swimming freestyle man sport swim swimmer swimming triathlon
⛹️|Person mit Ball|Ball Basketball Basketballer Basketballspieler Basketballspielerin Dribbeln Person Sport Sportler Sportlerin|person bouncing ball athletic ball basketball bouncing championship dribble net person player throw
⛹️‍♂️|Mann mit Ball|Ballsport Handball Mann|man bouncing ball athletic ball basketball bouncing championship dribble man net player throw
⛹️‍♀️|Frau mit Ball|Ball Ballsport Basketball Basketballspieler Frau Handball Sport|woman bouncing ball athletic ball basketball bouncing championship dribble net player throw woman
🏋️|Gewichtheber(in)|Gewicht Gewichtheber Gewichtheberin Hantel Muskeln Person Sport Training schwer stark|person lifting weights barbell bodybuilder deadlift lifter lifting person powerlifting weight weightlifter weights workout
🏋️‍♂️|Gewichtheber|Gewicht heben Mann|man lifting weights barbell bodybuilder deadlift lifter lifting man powerlifting weight weightlifter weights workout
🏋️‍♀️|Gewichtheberin|Frau Gewicht heben Gewichte heben Gewichteheberin|woman lifting weights barbell bodybuilder deadlift lifter lifting powerlifting weight weightlifter weights woman workout
🚴|Radfahrer(in)|Fahrrad Person Rad Radfahren Radfahrer Radfahrerin Sport Tour de France radeln|person biking bicycle bicyclist bike biking cycle cyclist person riding sport
🚴‍♂️|Radfahrer|Fahrrad Mann Rad|man biking bicycle bicyclist bike biking cycle cyclist man riding sport
🚴‍♀️|Radfahrerin|Fahrrad Fahrradfahrerin Frau Frauen Rad Radeln Radlerin|woman biking bicycle bicyclist bike biking cycle cyclist riding sport woman
🚵|Mountainbiker(in)|Fahrrad Mountainbiker Mountainbikerin Mountainbiking Person Rad Radfahren Radfahrer Radfahrerin Sport Tour de France|person mountain biking bicycle bicyclist bike biking cycle cyclist mountain person riding sport
🚵‍♂️|Mountainbiker|Fahrrad Mann Mountainbike Rad|man mountain biking bicycle bicyclist bike biking cycle cyclist man mountain riding sport
🚵‍♀️|Mountainbikerin|Fahrrad Fahrradfahrerin Frau Mountain Bike Mountain Bikerin Mountainbike Rad Radfahrerin Sport radeln|woman mountain biking bicycle bicyclist bike biking cycle cyclist mountain riding sport woman
🤸|Rad schlagende Person|Akrobatik Bodenturnen Gymnastik Person Rad Rad schlagen Radschlag Sport Turner Turnerin|person cartwheeling active cartwheel cartwheeling excited flip gymnastics happy person somersault
🤸‍♂️|Rad schlagender Mann|Akrobatik Bodenturnen Gymnastik Mann Person Rad Rad schlagen Radschlag Sport Turner|man cartwheeling active cartwheel cartwheeling excited flip gymnastics happy man somersault
🤸‍♀️|Rad schlagende Frau|Akrobatik Bodenturnen Frau Gymnastik Person Rad Rad schlagen Radschlag Sport Turnerin|woman cartwheeling active cartwheel cartwheeling excited flip gymnastics happy somersault woman
🤼|Ringer(in)|Catchen Catcher Person Ringer Ringkampf Sport Sportler Wrestler Wrestling ringen|people wrestling combat duel grapple people ring tournament wrestle wrestling
🤼‍♂️|ringende Männer|Catchen Catcher Männer Ringer Ringkampf Sport Wrestler Wrestling ringen|men wrestling combat duel grapple men ring tournament wrestle wrestling
🤼‍♀️|ringende Frauen|Catcherin Person Ringer Ringerin Ringkampf Sport Wrestlerin Wrestling catchen ringen|women wrestling combat duel grapple ring tournament women wrestle wrestling
🤽|Wasserballspieler(in)|Person Schwimmsport Sport Sportler Sportlerin Wasser Wasserball Wasserballspieler Wasserballspielerin Wassersport|person playing water polo person playing polo sport swimming water waterpolo
🤽‍♂️|Wasserballspieler|Mann Person Schwimmsport Sport Sportler Wasser Wasserball Wassersport|man playing water polo man playing polo sport swimming water waterpolo
🤽‍♀️|Wasserballspielerin|Ballspiele Frau Person Schwimmsport Sport Sportlerin Wasser Wasserball Wassersport|woman playing water polo playing polo sport swimming water waterpolo woman
🤾|Handballspieler(in)|Handball Handballer Handballerin Handballspieler Handballspielerin Person Sport Sportler schleudern werfen|person playing handball athletics ball catch chuck handball hurl lob person pitch playing sport throw toss
🤾‍♂️|Handballspieler|Handball Mann Sport|man playing handball athletics ball catch chuck handball hurl lob man pitch playing sport throw toss
🤾‍♀️|Handballspielerin|Frau Handball Handballerin Person Sport Sportlerin schleudern werfen|woman playing handball athletics ball catch chuck handball hurl lob pitch playing sport throw toss woman
🤹|Jongleur(in)|Artist Artistin Jongleur Jongleurin Jongleuse Multitasking Person Zirkus geschickt jonglieren|person juggling act balance balancing handle juggle juggling manage multitask person skill
🤹‍♂️|Jongleur|Artist Entertainer Jonglieren Mann Multitasking Person Unterhalter Zirkus geschickt jonglieren|man juggling act balance balancing handle juggle juggling man manage multitask skill
🤹‍♀️|Jongleurin|Frau Jonglieren Multitasking geschickt jonglieren multitasking|woman juggling act balance balancing handle juggle juggling manage multitask skill woman
🧘|Person im Lotossitz|Frau Lotussitz Meditation Person Person in Lotussitz Schneidersitz Yoga Zen burmesischer Sitz|person in lotus position cross legged legs lotus meditation peace person position relax serenity yoga yogi zen
🧘‍♂️|Mann im Lotossitz|Meditation Yoga|man in lotus position cross legged legs lotus man meditation peace position relax serenity yoga yogi zen
🧘‍♀️|Frau im Lotossitz|Meditation Yoga|woman in lotus position cross legged legs lotus meditation peace position relax serenity woman yoga yogi zen
🛀|badende Person|Bad Badewanne Badezimmer Dusche baden entspannen|person taking bath bath bathtub person taking tub
🛌|im Bett liegende Person|Bett Heia Im Bett liegende Person Nachtruhe gute Nacht müde schlaf schön schlafen zzz|person in bed bed bedtime good goodnight hotel nap night person sleep tired zzz
🧑‍🤝‍🧑|sich an den Händen haltende Personen|Händchen halten Hände Hände halten Menschen Paar Personen Pärchen freunde freundschaft|people holding hands bae bestie bff couple dating flirt friends hand hold people twins
👭|Händchen haltende Frauen|Frauen Händchen halten Paar Pärchen aus Frau und Frau|women holding hands bae bestie bff couple dating flirt friends girls hand hold sisters twins women
👫|Mann und Frau halten Hände|Frau Händchen halten Mann Paar Pärchen aus Frau und Mann|woman and man holding hands bae bestie bff couple dating flirt friends hand hold man twins woman
👬|Händchen haltende Männer|Händchen halten Männer Paar Pärchen aus Mann und Mann Zwillinge|men holding hands bae bestie bff boys brothers couple dating flirt friends hand hold men twins
💏|sich küssendes Paar|Frau Herz Kuss Küssendes Paar Mann küssen|kiss anniversary babe bae couple date dating heart love mwah person romance together xoxo
👩‍❤️‍💋‍👨|sich küssendes Paar: Frau, Mann|Frau Herz Kuss Küssendes Paar Mann küssen sich küssendes Paar|kiss: woman, man anniversary babe bae couple date dating heart kiss love man mwah person romance together woman xoxo
👨‍❤️‍💋‍👨|sich küssendes Paar: Mann, Mann|Frau Herz Kuss Küssendes Paar Mann küssen sich küssendes Paar|kiss: man, man anniversary babe bae couple date dating heart kiss love man mwah person romance together xoxo
👩‍❤️‍💋‍👩|sich küssendes Paar: Frau, Frau|Frau Herz Kuss Küssendes Paar Mann küssen sich küssendes Paar|kiss: woman, woman anniversary babe bae couple date dating heart kiss love mwah person romance together woman xoxo
💑|Liebespaar|Frau Herz Liebe Mann Paar|couple with heart anniversary babe bae couple dating heart kiss love person relationship romance together you
👩‍❤️‍👨|Liebespaar: Frau, Mann|Frau Herz Liebe Liebespaar Mann Paar|couple with heart: woman, man anniversary babe bae couple dating heart kiss love man person relationship romance together woman you
👨‍❤️‍👨|Liebespaar: Mann, Mann|Frau Herz Liebe Liebespaar Mann Paar|couple with heart: man, man anniversary babe bae couple dating heart kiss love man person relationship romance together you
👩‍❤️‍👩|Liebespaar: Frau, Frau|Frau Herz Liebe Liebespaar Mann Paar|couple with heart: woman, woman anniversary babe bae couple dating heart kiss love person relationship romance together woman you
👨‍👩‍👦|Familie: Mann, Frau und Junge|Familie Frau Junge Kind Mann Mutter Vater|family: man, woman, boy boy child family man woman
👨‍👩‍👧|Familie: Mann, Frau und Mädchen|Familie Frau Junge Kind Mann Mutter Mädchen Vater familie|family: man, woman, girl child family girl man woman
👨‍👩‍👧‍👦|Familie: Mann, Frau, Mädchen und Junge|Familie Frau Junge Kind Mann Mutter Mädchen Vater familie|family: man, woman, girl, boy boy child family girl man woman
👨‍👩‍👦‍👦|Familie: Mann, Frau, Junge und Junge|Familie Frau Junge Kind Mann Mutter Vater|family: man, woman, boy, boy boy child family man woman
👨‍👩‍👧‍👧|Familie: Mann, Frau, Mädchen und Mädchen|Familie Frau Junge Kind Mann Mutter Mädchen Vater|family: man, woman, girl, girl child family girl man woman
👨‍👨‍👦|Familie: Mann, Mann und Junge|Familie Junge Kind Mann Mutter Vater|family: man, man, boy boy child family man
👨‍👨‍👧|Familie: Mann, Mann und Mädchen|Familie Junge Kind Mann Mutter Mädchen Vater|family: man, man, girl child family girl man
👨‍👨‍👧‍👦|Familie: Mann, Mann, Mädchen und Junge|Familie Junge Kind Mann Mutter Mädchen Vater|family: man, man, girl, boy boy child family girl man
👨‍👨‍👦‍👦|Familie: Mann, Mann, Junge und Junge|Familie Junge Kind Mann Mutter Vater|family: man, man, boy, boy boy child family man
👨‍👨‍👧‍👧|Familie: Mann, Mann, Mädchen und Mädchen|Familie Junge Kind Mann Mutter Mädchen Vater|family: man, man, girl, girl child family girl man
👩‍👩‍👦|Familie: Frau, Frau und Junge|Familie Frau Junge Kind Mutter Vater|family: woman, woman, boy boy child family woman
👩‍👩‍👧|Familie: Frau, Frau und Mädchen|Familie Frau Junge Kind Mutter Mädchen Vater|family: woman, woman, girl child family girl woman
👩‍👩‍👧‍👦|Familie: Frau, Frau, Mädchen und Junge|Familie Frau Junge Kind Mutter Mädchen Vater|family: woman, woman, girl, boy boy child family girl woman
👩‍👩‍👦‍👦|Familie: Frau, Frau, Junge und Junge|Familie Frau Junge Kind Mutter Vater|family: woman, woman, boy, boy boy child family woman
👩‍👩‍👧‍👧|Familie: Frau, Frau, Mädchen und Mädchen|Familie Frau Junge Kind Mutter Mädchen Vater|family: woman, woman, girl, girl child family girl woman
👨‍👦|Familie: Mann, Junge|Familie Junge Kind Mann Mutter Vater|family: man, boy boy child family man
👨‍👦‍👦|Familie: Mann, Junge und Junge|Familie Junge Kind Mann Mutter Vater|family: man, boy, boy boy child family man
👨‍👧|Familie: Mann, Mädchen|Familie Junge Kind Mann Mutter Mädchen Vater|family: man, girl child family girl man
👨‍👧‍👦|Familie: Mann, Mädchen und Junge|Familie Junge Kind Mann Mutter Mädchen Vater|family: man, girl, boy boy child family girl man
👨‍👧‍👧|Familie: Mann, Mädchen und Mädchen|Familie Junge Kind Mann Mutter Mädchen Vater|family: man, girl, girl child family girl man
👩‍👦|Familie: Frau, Junge|Familie Frau Junge Kind Mutter Vater|family: woman, boy boy child family woman
👩‍👦‍👦|Familie: Frau, Junge und Junge|Familie Frau Junge Kind Mutter Vater|family: woman, boy, boy boy child family woman
👩‍👧|Familie: Frau, Mädchen|Familie Frau Junge Kind Mutter Mädchen Vater|family: woman, girl child family girl woman
👩‍👧‍👦|Familie: Frau, Mädchen und Junge|Familie Frau Junge Kind Mutter Mädchen Vater|family: woman, girl, boy boy child family girl woman
👩‍👧‍👧|Familie: Frau, Mädchen und Mädchen|Familie Frau Junge Kind Mutter Mädchen Vater|family: woman, girl, girl child family girl woman
🗣️|sprechender Kopf|Gesicht Kopf Silhouette Sprechende Person sprechen sprechend|speaking head face head silhouette speak speaking
👤|Silhouette einer Büste|Büste Person|bust in silhouette bust mysterious shadow silhouette
👥|Silhouette mehrerer Büsten|Büsten Personen freunde leute menschen|busts in silhouette bff bust busts everyone friend friends people silhouette
🫂|sich umarmende Personen|Abschied Danke Drücker Freundschaft Hallo Liebe Tschüss Umarmung drücken|people hugging comfort embrace farewell friendship goodbye hello hug hugging love people thanks
👪|Familie|Junge Kind Mutter Vater|family child
🧑‍🧑‍🧒|Familie: 2 Erwachsene, 1 Kind|Erwachsene Erwachsener Familie Kind|family: adult, adult, child adult child family
🧑‍🧑‍🧒‍🧒|Familie: 2 Erwachsene, 2 Kinder|Erwachsene Erwachsener Familie Kind|family: adult, adult, child, child adult child family
🧑‍🧒|Familie: 1 Erwachsene(r), 1 Kind|Erwachsene Erwachsener Familie Kind|family: adult, child adult child family
🧑‍🧒‍🧒|Familie: 1 Erwachsene(r), 2 Kinder|Erwachsene Erwachsener Familie Kind|family: adult, child, child adult child family
👣|Fußabdrücke|Abdruck Fuß Fußabdruck auf dem Weg|footprints barefoot clothing footprint omw print walk
🫆|Fingerabdruck|Forensik Identität Sicherheit|fingerprint clue crime detective forensics identity mystery print safety trace
🐵|Affengesicht|Affe Banane Dschungel Gesicht Tier Zoo|monkey face animal banana face monkey
🐒|Affe|Tier|monkey animal banana
🦍|Gorilla|Affe Gesicht Tier|gorilla animal
🦧|Orang-Utan|Affe Tier|orangutan animal ape monkey
🐶|Hundegesicht|Gesicht Hund Tier Wau treu wuff|dog face adorbs animal dog face pet puppies puppy
🐕|Hund|Haustier Tier wau wuff|dog animal animals dogs pet
🦮|Blindenhund|Barrierefreiheit Behinderung Hund Tier blind sehbehindert|guide dog accessibility animal blind dog guide
🐕‍🦺|Assistenzhund|Assistenz Barrierefreiheit Behinderung Hund Tier|service dog accessibility animal assistance dog service
🐩|Pudel|Hund Tier|poodle animal dog fluffy
🐺|Wolf|Gesicht Tier Wolfsgesicht|wolf animal face
🦊|Fuchs|Fuchsgesicht Gesicht Tier|fox animal face
🦝|Waschbär|Tier klug neugierig schlau|raccoon animal curious sly
🐱|Katzengesicht|Gesicht Katze Miau Miez Miezekatze Tier|cat face animal cat face kitten kitty pet
🐈|Katze|Haustier Tier miau|cat animal animals cats kitten pet
🐈‍⬛|schwarze Katze|Kater Katze Pech Tier Unglück miau schwarz schwarzer Kater|black cat animal black cat feline halloween meow unlucky
🦁|Löwe|Gesicht Löwengesicht Sternzeichen Tier Tierkreis|lion Leo alpha animal face mane order rawr roar safari strong zodiac
🐯|Tigergesicht|Gesicht Raubkatze Tier Tiger|tiger face animal big cat face predator tiger
🐅|Tiger|Tier|tiger animal big cat predator zoo
🐆|Leopard|Punkte Raubkatze Raubtier Tier Zoo gepunktet|leopard animal big cat predator zoo
🐴|Pferdegesicht|Gesicht Pferd Pferdekopf Tier|horse face animal dressage equine face farm horse horses
🫎|Elch|Geweih Säugetier Tier|moose alces animal antlers elk mammal
🫏|Esel|Dickschädel Dummkopf Maultier Säugetier Tier austreten stur störrisch|donkey animal ass burro hinny mammal mule stubborn
🐎|Pferd|Rennen Rennpferd Tier|horse animal equestrian farm racehorse racing
🦄|Einhorn|Einhorngesicht Gesicht|unicorn face
🦓|Zebra|Streifen streifen tier zebra|zebra animal stripe
🦌|Hirsch|Gesicht Tier|deer animal
🦬|Bison|Büffel Herde Ochse Tier Wisent|bison animal buffalo herd wisent
🐮|Kuhgesicht|Gesicht Kuh Tier|cow face animal cow face farm milk moo
🐂|Ochse|Kuh Sternzeichen Stier Tier Tierkreis|ox Taurus animal animals bull farm zodiac
🐃|Wasserbüffel|Büffel Tier Wasser|water buffalo animal buffalo water zoo
🐄|Kuh|Bauernhof Tier muh|cow animal animals farm milk moo
🐷|Schweinegesicht|Gesicht Schwein Tier|pig face animal bacon face farm pig pork
🐖|Schwein|Bauernhof Sau Tier|pig animal bacon farm pork sow
🐗|Wildschwein|Eber Schwein Tier|boar animal pig
🐽|Schweinerüssel|Nase Schwein Tier|pig nose animal face farm nose pig smell snout
🐏|Widder|Schaf Sternzeichen Tierkreis|ram Aries animal horns male sheep zodiac zoo
🐑|Schaf|Bock Tier Widder Wolle mäh|ewe animal baa farm female fluffy lamb sheep wool
🐐|Ziege|Steinbock Sternzeichen Tier Tierkreis|goat Capricorn animal farm milk zodiac
🐪|Dromedar|Kamel Tier Wüste einhöckrig|camel animal desert dromedary hump one
🐫|Kamel|Tier Wüste zweihöckrig|two-hump camel animal bactrian camel desert hump two two-hump
🦙|Lama|Alpaca Alpaka Anden Kamel Tier Vicuña Wolle|llama alpaca animal guanaco vicuña wool
🦒|Giraffe|Flecken flecken giraffe tier|giraffe animal spots
🐘|Elefant|Tier|elephant animal
🦣|Mammut|Aussterben Natur Stoßzahn Tier groß wollig|mammoth animal extinction large tusk wooly
🦏|Nashorn|Rhinozeros Tier|rhinoceros animal
🦛|Nilpferd|Flusspferd Hippo Tier|hippopotamus animal hippo
🐭|Mäusegesicht|Gesicht Maus Mausgesicht Nagetier Tier|mouse face animal face mouse
🐁|Maus|Nage Tier|mouse animal animals
🐀|Ratte|Nagetier Tier|rat animal
🐹|Hamster|Gesicht Hamstergesicht Tier|hamster animal face pet
🐰|Hasengesicht|Gesicht Hase Kaninchen Karnickel Langohr Mümmelmann Nager Nagetier Tier|rabbit face animal bunny face pet rabbit
🐇|Hase|Kaninchen Karnickel Mümmelmann Nagetier Tier|rabbit animal bunny pet
🐿️|Streifenhörnchen|Tier|chipmunk animal squirrel
🦫|Biber|Biberschwanz Biberzahn Damm Natur Otter Tier|beaver animal dam teeth
🦔|Igel|igel stachelig stacheln tier|hedgehog animal spiny
🦇|Fledermaus|Tier Vampir|bat animal vampire
🐻|Bär|Bärengesicht Gesicht Tier|bear animal face grizzly growl honey
🐻‍❄️|Eisbär|Arktis Nordpol weiß|polar bear animal arctic bear polar white
🐨|Koala|Koalabär Koalagesicht Tier|koala animal australia bear down face marsupial under
🐼|Panda|Gesicht Pandabär Pandagesicht Tier|panda animal bamboo face
🦥|Faultier|Tier faul langsam träge|sloth lazy slow
🦦|Otter|Tier fischen verspielt|otter animal fishing playful
🦨|Stinktier|Skunk Tier stinken|skunk animal stink
🦘|Känguru|Australien Beuteltier Down Under Hüpfen Quokka Skippy Tier Wallaby hüpfen springen|kangaroo animal joey jump marsupial
🦡|Dachs|Dachse Frechdachs Honigdachs Ratel Tier|badger animal honey pester
🐾|Tatzenabdrücke|Abdruck Tatzen Tier|paw prints feet paw paws print prints
🦃|Truthahn|Geflügel Pute Thanksgiving|turkey bird gobble thanksgiving
🐔|Huhn|Geflügel Henne Tier Tierkopf|chicken animal bird ornithology
🐓|Hahn|Tier|rooster animal bird ornithology
🐣|schlüpfendes Küken|Ei Küken Küken in Eierschale Piep Tier Vogel schlüpfen|hatching chick animal baby bird chick egg hatching
🐤|Küken|Kükenkopf Tier|baby chick animal baby bird chick ornithology
🐥|Küken von vorne|Geflügel Küken Küken in Frontansicht Tier|front-facing baby chick animal baby bird chick front-facing newborn ornithology
🐦|Vogel|Papagei Taube Tier Vogelkopf|bird animal ornithology
🐧|Pinguin|Pinguinkopf Tier Vogel|penguin animal antarctica bird ornithology
🕊️|Taube|Friede Frieden Friedenstaube Vogel fliegen frieden freiheit|dove bird fly ornithology peace
🦅|Adler|Tier Vogel|eagle animal bird ornithology
🦆|Ente|Tier Vogel|duck animal bird ornithology
🦢|Schwan|Tier Vogel hässliches Entlein|swan animal bird cygnet duckling ornithology ugly
🦉|Eule|Raubvogel Tier Uhu Vogel weise|owl animal bird ornithology wise
🦤|Dodo|Aussterben Dronte Mauritius Natur Tier Vogel groß|dodo animal bird extinction large ornithology
🪶|Feder|Federn Gefieder Vogelfeder federleicht fliegen leicht|feather bird flight light plumage
🦩|Flamingo|Tier Tropen Vogel bunt farbenfroh rosa tropisch|flamingo animal bird flamboyant ornithology tropical
🦚|Pfau|Tier Vogel bunt stolz stolzieren|peacock animal bird colorful ornithology ostentatious peahen pretty proud
🦜|Papagei|Pirat Tier Vogel Wiederholen ausplaudern plappern sprechen|parrot animal bird ornithology pirate talk
🪽|Flügel|Engel Engelsflügel Federn Flug Mythologie Vogel fliegen himmlisch|wing angelic ascend aviation bird fly flying heavenly mythology soar
🐦‍⬛|schwarzer Vogel|Amsel Krähe Rabe Schnabel Tier Vogel krächzen schwarz|black bird animal beak bird black caw corvid crow ornithology raven rook
🪿|Gans|Ganter Geflügel Gänserich Tier Vogel blöd dumm dumme Gans schnattern|goose animal bird duck flock fowl gaggle gander geese honk ornithology silly
🐦‍🔥|Phönix|Asche Fabelwesen Fantasy Feuer Feuervogel Reinkarnation Tier Vogel Wiedergeburt|phoenix ascend ascension emerge fantasy firebird glory immortal rebirth reincarnation reinvent renewal revival revive rise transform
🐸|Frosch|Froschgesicht Gesicht Tier grün quak|frog animal face
🐊|Krokodil|Reptil Schnappi Tier|crocodile animal zoo
🐢|Schildkröte|Tier|turtle animal terrapin tortoise
🦎|Eidechse|Reptil|lizard animal reptile
🐍|Schlange|Schlangenträger Sternzeichen Tier Tierkreis|snake Ophiuchus animal bearer serpent zodiac
🐲|Drachengesicht|Drache Gesicht Märchen Tier|dragon face animal dragon face fairy fairytale tale
🐉|Drache|Märchen Tier chinesisch Neujahr|dragon animal fairy fairytale knights tale
🦕|Sauropode|Brachiosaurus Brontosaurus Dino Dinosaurier Diplodocus Saurier|sauropod brachiosaurus brontosaurus dinosaur diplodocus
🦖|T-Rex|Dino Dinosaurier Saurier Tyrannosaurus Rex dinosaurier saurier t-rex tree|T-Rex Rex T Tyrannosaurus dinosaur
🐳|blasender Wal|Blasender Wal Meer Ozean Tier Wal|spouting whale animal beach face ocean spouting whale
🐋|Wal|Ozean Tier|whale animal beach ocean
🐬|Delfin|Meer Ozean Strand Tier|dolphin animal beach flipper ocean
🦭|Seehund|Meer Ozean Robbe Seelöwe Tier|seal animal lion ocean sea
🐟|Fisch|Aquarium Fische Meehr Sternzeichen Tier Tierkreis|fish Pisces animal dinner fishes fishing zodiac
🐠|Tropenfisch|Fisch Tier|tropical fish animal fish fishes tropical
🐡|Kugelfisch|Fisch Meer Tier kugelrund|blowfish animal fish
🦈|Hai|Fisch Haifisch Meer Tier|shark animal fish
🐙|Oktopus|Krake Meer Tier Tintenfisch|octopus animal creature ocean
🐚|Schneckenhaus|Muschel Strand Tier|spiral shell animal beach conch sea shell spiral
🪸|Koralle|Great Barrier Reef Klimawandel Korallenriff Meer Ozean Riff Tier|coral change climate ocean reef sea
🪼|Qualle|Gallert Glibber Meer Meeresbewohner Meerestier Nesseltier Ozean Tentakeln autsch brennen|jellyfish animal aquarium burn invertebrate jelly life marine ocean ouch plankton sea sting stinger tentacles
🦀|Krebs|Krabbe Meer Sternzeichen Strand Tierkreis|crab Cancer zodiac
🦞|Hummer|Lobster Meeresfrucht Meeresfrüchte Meerestier Scheren Tier|lobster animal bisque claws seafood
🦐|Garnele|Gourmet Krustentier Meeresfrucht Shrimp|shrimp food shellfish small
🦑|Tintenfisch|Kalmar Tier|squid animal food mollusk
🦪|Auster|Meer Muschel Perle Tier tauchen|oyster diving pearl
🐌|Schnecke|Tier langsam|snail animal escargot garden nature slug
🦋|Schmetterling|Insekt schön|butterfly insect pretty
🐛|Raupe|Insekt Tier gefräßig|bug animal garden insect
🐜|Ameise|Insekt Tier|ant animal garden insect
🐝|Biene|Honig Honigbiene Hummel Insekt Maja Natur Summ Tier|honeybee animal bee bumblebee honey insect nature spring
🪲|Käfer|Insekt Krabbeltier Minzkäfer Tier Wanze|beetle animal bug insect
🐞|Marienkäfer|Glückskäfer Insekt Käfer Punkte Tier krabbel|lady beetle animal beetle garden insect lady ladybird ladybug nature
🦗|Grille|Heuschrecke grashüpfer grille insekt tier zikade|cricket Orthoptera animal bug grasshopper insect
🪳|Kakerlake|Insekt Krabbeltier Käfer Küchenschabe La Cucaracha Schabe Tier krabbeln|cockroach animal insect pest roach
🕷️|Spinne|Insekt Tier|spider animal insect
🕸️|Spinnennetz|Netz Spinne|spider web spider web
🦂|Skorpion|Horoskop Sternzeichen Tierkreis|scorpion Scorpio Scorpius zodiac
🦟|Mücke|Biss Fieber Insekt Insektenbiss Insektenstich Krankheit Malaria Moskito Schnake Stechmücke Stich Tier Virus|mosquito bite disease fever insect malaria pest virus
🪰|Fliege|Insekt Krankheit Made Mücke Plage Schmeißfliege Tier fliegen verwesen|fly animal disease insect maggot pest rotting
🪱|Wurm|Insekt Natur Parasit Regenwurm Ringelwurm Tier|worm animal annelid earthworm parasite
🦠|Mikrobe|Amöbe Amöben Bakterie Bakterien Einzeller Medizin Virus Wissenschaft|microbe amoeba bacteria science virus
💐|Blumenstrauß|Blumen Bouquet|bouquet anniversary birthday date flower love plant romance
🌸|Kirschblüte|Blume Blüte Kirsche Pflanze|cherry blossom blossom cherry flower plant spring springtime
💮|Blumenstempel|Blume|white flower flower white
🪷|Lotusblüte|Blume Buddhismus Erleuchtung Gleichmut Hinduismus Liebe Lotosblume Pflanze Reinheit Ruhe Schönheit|lotus Buddhism Hinduism beauty calm flower peace purity serenity
🏵️|Rosette|Pflanze|rosette plant
🌹|Rose|Blume Blüte Pflanze|rose beauty elegant flower love plant red valentine
🥀|welke Blume|Blume am sterben sterbend verwelkt welk welkende Blume|wilted flower dying flower wilted
🌺|Hibiskus|Blume Blüte Pflanze Rosa|hibiscus flower plant
🌻|Sonnenblume|Blume Blüte Pflanze Sonne|sunflower flower outdoors plant sun
🌼|gelbe Blüte|Blume Blüte Gelbe Blüte Pflanze|blossom buttercup dandelion flower plant
🌷|Tulpe|Blume Blüte Pflanze|tulip blossom flower growth plant
🪻|Hyazinthe|Blume Blüte Frühling Lavendel Lupine Löwenmaul Pflanze blaue Wiesenlupine blühen lila violett|hyacinth bloom bluebonnet flower indigo lavender lilac lupine plant purple shrub snapdragon spring violet
🌱|Spross|junge Pflanze wachstum anfang|seedling plant sapling sprout young
🪴|Topfpflanze|Dekor Grünpflanze Haus Pflanze Zimmerpflanze pflegen wachsen|potted plant decor grow house nurturing plant pot potted
🌲|Nadelbaum|Baum Pflanze Tannenbaum|evergreen tree christmas evergreen forest pine tree
🌳|Laubbaum|Baum Blätter Laub Pflanze Wald grün|deciduous tree deciduous forest green habitat shedding tree
🌴|Palme|Baum Kokusnuss Oase Pflanze Strand Tropen|palm tree beach palm plant tree tropical
🌵|Kaktus|Dürre Natur Pflanze Trockenzeit Wüste|cactus desert drought nature plant
🌾|Reisähre|Pflanze Reis Reispflanze Ähre|sheaf of rice ear grain grains plant rice sheaf
🌿|Kräuter|Blätter Pflanze|herb leaf plant
☘️|Kleeblatt|Pflanze grün|shamrock irish plant
🍀|Glücksklee|Blatt Glück Klee Kleeblatt Pflanze Silverster Vierblättriges Kleeblatt vier vierblättrig|four leaf clover 4 clover four four-leaf irish leaf lucky plant
🍁|Ahornblatt|Ahorn Blatt Herbst Laub Pflanze|maple leaf falling leaf maple
🍂|Laub|Blatt Blätter Fallendes Laub Herbst Pflanze|fallen leaf autumn fall fallen falling leaf
🍃|Blätter im Wind|Blatt Blätter Laub Pflanze Wind|leaf fluttering in wind blow flutter fluttering leaf wind
🪹|leeres Nest|Heim Nest Nestbau Vogelnest Zuhause nisten|empty nest branch empty home nest nesting
🪺|Nest mit Eiern|Heim Nest Nest mit blauen Eiern Nestbau Vogelnest Zuhause nisten|nest with eggs bird branch egg eggs nest nesting
🍄|Fliegenpilz|Pilz giftig|mushroom fungus toadstool
🪾|kahler Baum|Winter dürr kahl karg trocken|leafless tree bare barren branches dead drought leafless tree trunk winter wood
🍇|Trauben|Frucht Obst Traube Wein|grapes Dionysus fruit grape
🍈|Honigmelone|Frucht Melone Obst cantaloupe|melon cantaloupe fruit
🍉|Wassermelone|Frucht Melone Obst Wasser|watermelon fruit
🍊|Mandarine|Apfelsine Frucht Obst Orange Vitamin|tangerine c citrus fruit nectarine orange vitamin
🍋|Zitrone|Frucht Obst Zitrusfrucht sauer|lemon citrus fruit sour
🍋‍🟩|Limette|Cocktail Essen Frucht Obst Saft Tequila Zitrusfrucht sauer tropisch|lime acidity citrus cocktail fruit garnish key margarita mojito refreshing salsa sour tangy tequila tropical zest
🍌|Banane|Frucht Obst Schale|banana fruit potassium
🍍|Ananas|Frucht Obst|pineapple colada fruit pina tropical
🥭|Mango|Essen Frucht Früchte Obst Shaker tropisch|mango food fruit tropical
🍎|roter Apfel|Apfel Frucht Obst rot|red apple apple diet food fruit health red ripe
🍏|grüner Apfel|Apfel Frucht Obst gesund grün|green apple apple fruit green
🍐|Birne|Frucht Obst|pear fruit
🍑|Pfirsich|Frucht Obst|peach fruit
🍒|Kirschen|Frucht Kirsche Obst|cherries berries cherry fruit red
🍓|Erdbeere|Beere Essen Frucht Obst|strawberry berry fruit
🫐|Blaubeeren|Beere Blaubeere Essen Frucht Heidelbeere Heidelbeeren Lebensmittel Nahrung Obst blau|blueberries berries berry bilberry blue blueberry food fruit
🥝|Kiwi|Frucht Obst|kiwi fruit food fruit kiwi
🍅|Tomate|Essen Gemüse Obst|tomato food fruit vegetable
🫒|Olive|Essen Lebensmittel Nahrung Olivenzweig Olivenöl Zweig grün|olive food
🥥|Kokosnuss|Colada Essen Frucht Palme Piña|coconut colada palm piña
🥑|Avocado|Essen Frucht|avocado food fruit
🍆|Aubergine|Gemüse|eggplant aubergine vegetable
🥔|Kartoffel|Essen Gemüse|potato food vegetable
🥕|Karotte|Gemüse Mohrrübe Möhre|carrot food vegetable
🌽|Maiskolben|Gemüse Mais|ear of corn corn crops ear farm maize maze
🌶️|Peperoni|Chili Paprika Pfeffer Pflanze scharf|hot pepper hot pepper
🫑|Paprika|Essen Gemüse Gemüsepaprika Lebensmittel Nahrung Peperoni grün|bell pepper bell capsicum food pepper vegetable
🥒|Gurke|Essen Gemüse Scheiben|cucumber food pickle vegetable
🥬|Blattgemüse|Essen Gemüse Grünkohl Grünzeug Kohl Kraut Mangold Pak Choi Pok Choi Salat Salatblatt Spinat blattgrün|leafy green bok burgers cabbage choy green kale leafy lettuce salad
🥦|Brokkoli|Broccoli Gemüse Gemüsekohl Kohl essen|broccoli cabbage wild
🧄|Knoblauch|Essen Geschmack Lebensmittel Nahrung Würze Zutat|garlic flavoring
🧅|Zwiebel|Essen Geschmack Gewürz Lebensmittel Nahrung Würze|onion flavoring
🥜|Erdnuss|Essen|peanuts food nut peanut vegetable
🫘|Bohnen|Bohne Essen Gemüse Hülsenfrucht Kidney-Bohne Kidneybohne Lebensmittel|beans food kidney legume small
🌰|Kastanie|Marone|chestnut almond plant
🫚|Ingwer|Gewürz Ginger Ale Ingwerbier Wurzel gesund scharf würzig|ginger root beer ginger health herb natural root spice
🫛|Erbsenschote|Bohne Edamame Erbse Erbsen Essen Gemüse Hülsenfrucht Hülsenfrüchte Schote|pea pod beans beanstalk edamame legume pea pod soybean vegetable veggie
🍄‍🟫|brauner Pilz|Essen Fungus Gemüse Lebensmittel Natur Pflanze Pilz Wald braun|brown mushroom food fungi fungus mushroom nature pizza portobello shiitake shroom spore sprout toppings truffle vegetable vegetarian veggie
🫜|Wurzelgemüse|Bete Garten Gemüse Rote Bete Rübe Wurzel|root vegetable beet food garden radish root salad turnip vegetable vegetarian
🍞|Brot|Brotlaib Essen Kohlenhydrate Laib Brot Toast Weizen Weißbrot|bread carbs food grain loaf restaurant toast wheat
🥐|Croissant|Corissant Frühstück Frühstückshörnchen französisch|croissant bread breakfast crescent food french roll
🥖|Baguette|Brot Frühstück französisch|baguette bread baguette bread food french
🫓|Fladenbrot|Arepa Brot Essen Lavasch Lebensmittel Naan Nahrung Pita|flatbread arepa bread food gordita lavash naan pita
🥨|Brezel|brezel brezen brezn essen gedreht oktoberfest|pretzel convoluted twisted
🥯|Bagel|Backwaren Brötchen Bäckerei Essen Frühstück Pausenbrot|bagel bakery bread breakfast schmear
🥞|Pfannkuchen|Crepe Eierpfannkuchen Essen|pancakes breakfast crêpe food hotcake pancake
🧇|Waffel|Essen Lebensmittel Nahrung Waffel mit Butter|waffle breakfast indecisive iron
🧀|Käsestück|Käse|cheese wedge cheese wedge
🍖|Fleischhachse|Fleisch Knochen Restaurant|meat on bone bone meat
🍗|Hähnchenschenkel|Fleisch Geflügel Hühnerbein Restaurant|poultry leg bone chicken drumstick hungry leg poultry turkey
🥩|Fleischstück|Fleisch Kotelett Lammkotelett Schnitzel Schweinekotelett Steak essen rot|cut of meat chop cut lambchop meat porkchop red steak
🥓|Bacon|Essen Frühstücksspeck Speck Speckstreifen|bacon breakfast food meat
🍔|Hamburger|Burger Fast Food Restaurant|hamburger burger eat fast food hungry
🍟|Pommes frites|Fritten Pommes Pommes Frites|french fries fast food french fries
🍕|Pizza|Pizzastück Pizzeria|pizza cheese food hungry pepperoni slice
🌭|Hotdog|Essen Frankfurter Hot Dog Wurst Würstchen|hot dog dog frankfurter hot hotdog sausage
🥪|Sandwich|Brot brot essen sandwich|sandwich bread
🌮|Taco|Essen mexikanisch|taco mexican
🌯|Burrito|essen mexikanisch|burrito mexican wrap
🫔|Tamale|Burrito Essen Lebensmittel Streetfood Wrap eingewickelt mexikanisch|tamale food mexican pamonha wrapped
🥙|Döner|Döner Kebab Falafel Wrap|stuffed flatbread falafel flatbread food gyro kebab stuffed
🧆|Falafel|Bällchen Essen Fleischbällchen Kichererbsen Lebensmittel Nahrung|falafel chickpea meatball
🥚|Ei|Frühstück Frühstücksei|egg breakfast food
🍳|Spiegelei in Bratpfanne|Bratpfanne Kochen Pfanne Spiegelei braten|cooking breakfast easy egg fry frying over pan restaurant side sunny up
🥘|Pfannengericht|Essen Paella Reispfanne|shallow pan of food casserole food paella pan shallow
🍲|Topf mit Essen|Eintopf Gericht Schüssel Suppe|pot of food food pot soup stew
🫕|Fondue|Essen Käse Schokolade Topf geschmolzen schweizerisch|fondue cheese chocolate food melted pot ski
🥣|Schüssel mit Löffel|Cerealien Frühstück Reisbrei brei essen haferbrei schüssel suppe|bowl with spoon bowl breakfast cereal congee oatmeal porridge spoon
🥗|Salat|Blattgemüse Essen gesund grün|green salad food green salad
🍿|Popcorn|Kino Snack|popcorn corn movie pop
🧈|Butter|Essen Lebensmittel Milchprodukt Nahrung|butter dairy
🧂|Salz|Geschmack Gewürz Salzstreuer Würze Zutat gesalzen salzig|salt condiment flavor mad salty shaker taste upset
🥫|Konserve|Büchse Dose essen|canned food can canned food
🍱|Bento-Box|Bento Japanisches essen Sushi|bento box bento box food
🍘|Reiscracker|Cracker|rice cracker cracker food rice
🍙|Reisbällchen|Essen Reis japanisch|rice ball Japanese ball food rice
🍚|Reis in Schüssel|Essen Reis|cooked rice cooked food rice
🍛|Reis mit Curry|Curry Reis|curry rice curry food rice
🍜|Schüssel und Essstäbchen|Eiernudeln Nudeln Schüssel Stäbchen Suppe chinesisches Essen dampfend|steaming bowl bowl chopsticks food noodle pho ramen soup steaming
🍝|Spaghetti|Essse Nudeln mit Tomatensoße Pasta Restaurant|spaghetti food meatballs pasta restaurant
🍠|geröstete Süßkartoffel|Essen Gemüse Süßkartoffel geröstet|roasted sweet potato food potato roasted sweet
🍢|Oden|Restaurant japanisches Gericht|oden food kebab restaurant seafood skewer stick
🍣|Sushi|Restaurant japanisches Gericht|sushi food
🍤|frittierte Garnele|Frittierte Garnele Garnele Restaurant tempura|fried shrimp fried prawn shrimp tempura
🍥|Fischfrikadelle|Fisch Restaurant Spirale|fish cake with swirl cake fish food pastry restaurant swirl
🥮|Mondkuchen|Essen Fest Festival Herbst Kuchen Mondfest Pinyin Yuebing|moon cake autumn cake festival moon yuèbǐng
🍡|Dango|Mochi-Kugeln auf einem Spieß Restaurant japanisches Gericht|dango Japanese dessert skewer stick sweet
🥟|Teigtasche|Empanada Gyōza Jiaozi Pierogi chinesische Teigtasche dumpling empanada essen kloß potsticker|dumpling empanada gyōza jiaozi pierogi potsticker
🥠|Glückskeks|Prophezeiung essen|fortune cookie cookie fortune prophecy
🥡|Takeaway-Schachtel|Takeaway-Box chinesisches essen essen stäbchen|takeout box box chopsticks delivery food oyster pail takeout
🍦|Softeis|Eis|soft ice cream cream dessert food ice icecream restaurant serve soft sweet
🍧|Wassereis|Eis Sorbet zerstoßen|shaved ice dessert ice restaurant shaved sweet
🍨|Eiscreme|Eis Eisbecher Eisdiele|ice cream cream dessert food ice restaurant sweet
🍩|Donut|Doughnut Essen Kuchen süß|doughnut breakfast dessert donut food sweet
🍪|Keks|Cookie Plätchen|cookie chip chocolate dessert sweet
🎂|Geburtstagskuchen|Essen Feier Geburtstag Geburtstagstorte Kuchen Lebensmittel Torte feier happy birthday kerzen|birthday cake bday birthday cake celebration dessert happy pastry sweet
🍰|Torte|Kuchen Kuchenstück Stück Torte Tortenstück|shortcake cake dessert pastry slice sweet
🧁|Cupcake|Bäckerei Dessert Essen Gebäck Kalorienbombe Konditorei Muffin Nachspeise Streusel Zucker süß|cupcake bakery dessert sprinkles sugar sweet treat
🥧|Kuchen|Essen Füllung Gebäck Pastete Torte|pie apple filling fruit meat pastry pumpkin slice
🍫|Schokoladentafel|Essen Schokolade Süßigkeit|chocolate bar bar candy chocolate dessert halloween sweet tooth
🍬|Bonbon|Süßigkeit süß|candy cavities dessert halloween restaurant sweet tooth wrapper
🍭|Lutscher|Lolli Süßigkeit|lollipop candy dessert food restaurant sweet
🍮|Pudding|Dessert Flan Nachspeise Nachtisch Schokolade Soße|custard dessert pudding sweet
🍯|Honigtopf|Honig süß|honey pot barrel bear food honey honeypot jar pot sweet
🍼|Babyflasche|Baby Flasche Fläschchen Kind Milch trinken|baby bottle babies baby birth born bottle drink infant milk newborn
🥛|Glas Milch|Getränk Glas Milch trinken|glass of milk drink glass milk
☕|Heißgetränk|Cafe Getränk Kaffee Tasse Tee dampfend heiß trinken|hot beverage beverage cafe caffeine chai coffee drink hot morning steaming tea
🫖|Teekanne|Getränk Kanne Lebensmittel Tee Tee brühen Teekrug trinken|teapot brew drink food pot tea
🍵|Teetasse ohne Henkel|Getränk Oolong Schale Tee Teetasse grüner Tee|teacup without handle beverage cup drink handle oolong tea teacup
🍶|Sake-Flasche mit Tasse|Flasche Getränk Sake Sake-Flasche und -tasse Tasse trinken|sake bar beverage bottle cup drink restaurant
🍾|Flasche mit knallendem Korken|Champagner Flasche Getränk Korken Sekt knallen trinken|bottle with popping cork bar bottle cork drink popping
🍷|Weinglas|Alkohol Bar Glas Wein|wine glass alcohol bar beverage booze club drink drinking drinks glass restaurant wine
🍸|Cocktailglas|Bar Cocktail Drink martini|cocktail glass alcohol bar booze club cocktail drink drinking drinks glass mad martini men
🍹|Cocktail|Bar exotisches Getränk|tropical drink alcohol bar booze club cocktail drink drinking drinks drunk mai party tai tropical tropics
🍺|Bierkrug|Bar Bier Krug Oktoberfest Weizenbier prost|beer mug alcohol ale bar beer booze drink drinking drinks mug octoberfest oktoberfest pint stein summer
🍻|Bierkrüge|Bier Oktoberfest Weizen anstoßen prosit prost|clinking beer mugs alcohol bar beer booze bottoms cheers clink clinking drinking drinks mugs
🥂|Sektgläser|Feier Getränk Gläser Sekt anstoßen feiern prost|clinking glasses celebrate clink clinking drink glass glasses
🥃|Trinkglas|Bar Schnaps Whiskey|tumbler glass glass liquor scotch shot tumbler whiskey whisky
🫗|Flüssigkeit ausgießen|Getränk Glas Missgeschick ausgießen ausleeren gießen leer tropfende Flüssigkeit verschütten|pouring liquid accident drink empty glass liquid oops pour pouring spill water
🥤|Becher mit Strohhalm|Saft Selters becher brause erfrischung soda strohhalm trinken trinkhalm wasser|cup with straw cup drink juice malt soda soft straw water
🧋|Bubble Tea|Blase Essen Getränk Lebensmittel Milch Perle Taiwan Tee|bubble tea boba bubble food milk pearl tea
🧃|Trinkpäckchen|Fruchtsaft Getränk Obstsaft Saft Saftpackung|beverage box beverage box juice straw sweet
🧉|Mate-Tee|Getränk Tee|mate drink
🧊|Eiswürfel|Eisberg Würfel gefroren kalt kühlen|ice cold cube iceberg
🥢|Essstäbchen|Hashi Stäbchen chinesisches essen essen japanisches essen stäbchen|chopsticks hashi jeotgarak kuaizi
🍽️|Teller mit Messer und Gabel|Gabel Geschirr Messer Teller kochen|fork and knife with plate cooking dinner eat fork knife plate
🍴|Messer und Gabel|Abendessen Besteck Essen Frühstück Gabel Gabel und Messer Geschirr Hunger Messer Mittagessen Restaurant lecker|fork and knife breakfast breaky cooking cutlery delicious dinner eat feed food fork hungry knife lunch restaurant yum yummy
🥄|Löffel|Besteck|spoon eat tableware
🔪|Küchenmesser|Messer schneiden|kitchen knife chef cooking hocho kitchen knife tool weapon
🫙|Einmachglas|Einweckglas Essen Gewürzglas Marmeladeglas Schraubglas leer leerer Behälter leeres Einweckglas leeres Glas|jar condiment container empty nothing sauce store
🏺|Amphore|Gefäß Krug Sternzeichen Tierkreis Vase Wassermann kochen trinken|amphora Aquarius cooking drink jug tool weapon zodiac
🌍|Globus mit Europa und Afrika|Afrika Erde Europa Weltkugel welt|globe showing Europe-Africa Africa Europe Europe-Africa earth globe showing world
🌎|Globus mit Amerika|Erde Globus Nordamerika Südamerika Weltkugel|globe showing Americas Americas earth globe showing world
🌏|Globus mit Asien und Australien|Asien Australien Erde Globus Weltkugel|globe showing Asia-Australia Asia Asia-Australia Australia earth globe showing world
🌐|Globus mit Meridianen|Breitengrad Längengrad|globe with meridians earth globe internet meridians web world worldwide
🗺️|Weltkarte|Karte Landkarte Welt reisen|world map map world
🗾|Umriss von Japan|Japan Karte|map of Japan Japan map
🧭|Kompass|Himmelsrichtung Navigation Orientierung Richtung Windrose magnetisch richtung|compass direction magnetic navigation orienteering
🏔️|schneebedeckter Berg|Berg Gebirge Schnee Schneebedeckter Berg kalt|snow-capped mountain cold mountain snow snow-capped
⛰️|Berg|Gebirge|mountain mountain
🌋|Vulkan|Ausbruch Berg Lava Vulkanausbruch Wetter|volcano eruption mountain nature
🗻|Fuji|Berg Vulkan|mount fuji fuji mount mountain nature
🏕️|Camping|Zelt campen zelten|camping camping
🏖️|Strand mit Sonnenschirm|Meer Sonnenschirm Strand|beach with umbrella beach umbrella
🏜️|Wüste|heiß|desert desert
🏝️|einsame Insel|Einsame Insel Insel Meer Palme Strand einsam verlassen|desert island desert island
🏞️|Nationalpark|Berg Fluss Natur Park Schutzgebiet|national park national park
🏟️|Stadion|Arena|stadium stadium
🏛️|antikes Gebäude|Antikes Gebäude Gebäude antik klassizistisch|classical building building classical
🏗️|Kran|Bau bauen|building construction building construction crane
🧱|Ziegelstein|Grenze Klinker Mauer Mauerwerk Mörtel Wand Ziegel Ziegelsteine bauen zugemauert|brick bricks clay mortar wall
🪨|Felsen|Natur Stein felsig hart schwer steinig|rock boulder heavy solid stone tough
🪵|Holz|Baumstamm Feuerholz Holzscheite Lagerfeuer holzig|wood log lumber timber
🛖|Hütte|Behausung Gebäude Haus Jurte Objekt Rundhaus Schutz|hut home house roundhouse shelter yurt
🏘️|Wohnhäuser|Dorf Gebäude Haus Häuser Wohnhaus Wohnsiedlung|houses house
🏚️|verfallenes Haus|Gebäude Haus Verlassenes Haus heruntergekommen verfallen verlassen|derelict house derelict home house
🏠|Haus|Gebäude Zuhause zuhause|house building country heart home ranch settle simple suburban suburbia where
🏡|Haus mit Garten|Baum Haus Haus mit Baum|house with garden building country garden heart home house ranch settle simple suburban suburbia where
🏢|Bürogebäude|Hochhaus|office building building city cubical job office
🏣|japanisches Postgebäude|Japan Japanisches Postgebäude Post|Japanese post office Japanese building office post
🏤|Postgebäude|Europa Europäisches Postgebäude Post|post office European building office post
🏥|Krankenhaus|Ambulanz Arzt Gebäude Medizin Notaufnahme krank|hospital building doctor medicine
🏦|Bank|Gebäude Geld|bank building
🏨|Hotel|Gebäude Unterkunft übernachten|hotel building
🏩|Stundenhotel|Gebäude Hotel Liebe Unterkunft|love hotel building hotel love
🏪|Minimarkt|Gebäude Geschäft Lebensmittel einkaufen|convenience store 24 building convenience hours store
🏫|Schule|Gebäude Schulgebäude lernen|school building
🏬|Kaufhaus|Gebäude Geschäft einkaufen shoppen|department store building department store
🏭|Fabrik|Fabrikgebäude Gebäude|factory building
🏯|japanisches Schloss|Bauwerk Gebäude Japan Japanisches Schloss Schloss japanisch|Japanese castle Japanese building castle
🏰|Schloss|Bauwerk Burg Europa Gebäude Märchen Märchenschloss europäisch|castle European building
💒|Hochzeit|Herz Kirche|wedding chapel hitched nuptials romance
🗼|Tokyo Tower|Fernsehturm Tokio|Tokyo tower Tokyo tower
🗽|Freiheitsstatue|Amerika Freiheit|Statue of Liberty Liberty Statue liberty new ny nyc statue york
⛪|Kirche|Christ Christentum Gebäude Kreuz Religion christlich|church Christian bless chapel cross religion
🕌|Moschee|Islam Moslem Muslim Religion|mosque Muslim islam masjid religion
🛕|Hindutempel|Gebäude Hindu Tempel|hindu temple hindu temple
🕍|Synagoge|Jude Religion Tempel jüdisch|synagogue Jew Jewish judaism religion temple
⛩️|Shinto-Schrein|Religion Schrein Shinto|shinto shrine religion shinto shrine
🕋|Kaaba|Hajj Islam Moslem Muslim Religion|kaaba Muslim hajj islam religion umrah
⛲|Springbrunnen|Brunnen Garten Park|fountain fountain
⛺|Zelt|Camping Campingurlaub Zeltplatz|tent camping
🌁|neblig|Nebel Wetter|foggy fog
🌃|Sternenhimmel|City Hochhäuser Nacht Skyline Stadt Sterne|night with stars night star stars
🏙️|Skyline|Gebäude Großstadt Hochhäuser Häuser Stadt Wolkenkratzer|cityscape city
🌄|Sonnenaufgang über Bergen|Berge Sonnenaufgang|sunrise over mountains morning mountains over sun sunrise
🌅|Sonnenaufgang über dem Meer|Meer Sonnenaufgang|sunrise morning nature sun
🌆|Abendstimmung in der Stadt|Hochhäuser New York Skyline Sonnenaufgang Sonnenuntergang Wolkenkratzer|cityscape at dusk at building city cityscape dusk evening landscape sun sunset
🌇|Sonnenuntergang in der Stadt|Großstadt Hochhäuser Morgenrot Sonnenaufgang Sonnenuntergang Wolkenkratzer|sunset building dusk sun
🌉|Brücke vor Nachthimmel|Brücke Golden Gate Nacht nachts|bridge at night at bridge night
♨️|heiße Quellen|Dampf Quelle Quellen dampfend heiß heiße Quelle|hot springs hot hotsprings springs steaming
🎠|Karussellpferd|Karussell Pferd reiten|carousel horse carousel entertainment horse
🛝|Spielplatzrutsche|Rutschbahn Rutsche Spielplatz Vergnügungspark spielen|playground slide amusement park play playground playing slide sliding theme
🎡|Riesenrad|Freizeitpark Rad Volksfest|ferris wheel amusement ferris park theme wheel
🎢|Achterbahn|Freizeitpark Volksfest|roller coaster amusement coaster park roller theme
💈|Barbershop-Säule|Friseur Herrenfriseur Säule|barber pole barber cut fresh haircut pole shave
🎪|Zirkuszelt|Unterhaltung Zelt Zirkus|circus tent circus tent
🚂|Dampflokomotive|Bahn Dampf Dampflok Fahrzeug Lokomotive Schiene Zug|locomotive caboose engine railway steam train trains travel
🚃|Eisenbahnwagen|Fahrzeug Straßenbahn Straßenbahnwagen Tram Wagen Waggon Wagon Zug|railway car car electric railway train tram travel trolleybus
🚄|Hochgeschwindigkeitszug mit spitzer Nase|ICE Shinkansen TGV Zug|high-speed train high-speed railway shinkansen speed train
🚅|Hochgeschwindigkeitszug|Bahn Japan Shinkansen Zug|bullet train bullet high-speed nose railway shinkansen speed train travel
🚆|Zug|Bahn Eisenbahn ICE|train arrived choo railway
🚇|U-Bahn|Metro|metro subway travel
🚈|S-Bahn|Bahn ICE Monorail Zug|light rail arrived light monorail rail railway
🚉|Bahnhof|Bahn Zug|station railway train
🚊|Straßenbahn|Tram Verkehrsmittel|tram trolleybus
🚝|Einschienenbahn|Bahn Magnetschwebebahn Monorail|monorail vehicle
🚞|Bergbahn|Bahn Bimmelbahn Zug|mountain railway car mountain railway trip
🚋|Straßenbahnwagen|Straßenbahn Tram Tramwagen Transport Verkehrsmittel Waggon|tram car bus car tram trolley trolleybus
🚌|Bus|Fahrzeug Schulbus|bus school vehicle
🚍|Bus von vorne|Bus Verkehrsmittel Vorderansicht Bus|oncoming bus bus cars oncoming
🚎|Oberleitungsbus|Straßenbahn Trolleybus|trolleybus bus tram trolley
🚐|Kleinbus|Bus Fahrzeug|minibus bus drive van vehicle
🚑|Krankenwagen|Ambulanz Notfall|ambulance emergency vehicle
🚒|Feuerwehrauto|Brand Löschfahrzeug|fire engine engine fire truck
🚓|Polizeiwagen|Polizei Streifenwagen|police car 5–0 car cops patrol police
🚔|Polizeiwagen von vorne|Polizei Streifenwagen Vorderansicht Polizeiwagen|oncoming police car car oncoming police
🚕|Taxi|Auto Fahrzeug|taxi cab cabbie car drive vehicle yellow
🚖|Taxi von vorne|Auto Taxi Vorderansicht Taxi fahren gelb|oncoming taxi cab cabbie cars drove hail oncoming taxi yellow
🚗|Auto|Fahrzeug Verkehr fahren rot fahren|automobile car driving vehicle
🚘|Auto von vorne|Auto Automobil Fahrzeug Vorderansicht Auto rot|oncoming automobile automobile car cars drove oncoming vehicle
🚙|Wohnmobil|Auto blau fahren verreisen|sport utility vehicle car drive recreational sport sportutility utility vehicle
🛻|Pick-up|Auto Fahrzeug LKW Laster Lastwagen Lieferwagen Transport fahren|pickup truck automobile car flatbed pick-up pickup transportation truck
🚚|Lieferwagen|LKW Lastwagen|delivery truck car delivery drive truck vehicle
🚛|Sattelzug|LKW Lastwagen umziehen ziehen um|articulated lorry articulated car drive lorry move semi truck vehicle
🚜|Traktor|Bauernhof Landwirtschaft Trecker|tractor vehicle
🏎️|Rennauto|Autorennen|racing car car racing zoom
🏍️|Motorrad|Moped Motorrennen|motorcycle racing
🛵|Motorroller|Motoroller Roller Vespa|motor scooter motor scooter
🦽|manueller Rollstuhl|Barrierefreiheit Behinderung Rollstuhl|manual wheelchair accessibility manual wheelchair
🦼|elektrischer Rollstuhl|Barrierefreiheit Behinderung Rollstuhl|motorized wheelchair accessibility motorized wheelchair
🛺|Autorikscha|Fahrzeug Tuk-Tuk|auto rickshaw auto rickshaw tuk
🚲|Fahrrad|BMX Rad Radeln Radler Spinning|bicycle bike class cycle cycling cyclist gang ride spin spinning
🛴|Tretroller|Roller|kick scooter kick scooter
🛹|Skateboard|Board Brett Räder Skateboard fahren Skater skaten|skateboard board skate skater wheels
🛼|Rollschuh|Rollen Rollerskate Rollschuh laufen Schuh Sport|roller skate blades roller skate skates sport
🚏|Bushaltestelle|Bus Haltestelle|bus stop bus busstop stop
🛣️|Autobahn|Schnellstraße|motorway highway road
🛤️|Bahngleis|Bahn Gleise Schienen|railway track railway track train
🛢️|Ölfass|Fass Öl|oil drum drum oil
⛽|Tanksäule|Benzin Tanke Tankstelle tanken|fuel pump diesel fuel fuelpump gas gasoline pump station
🛞|Autorad|Autoreifen Rad Reifen Reifen mit Felgen drehen rotieren|wheel car circle tire turn vehicle
🚨|Polizeilicht|Polizei Sirene|police car light alarm alert beacon car emergency light police revolving siren
🚥|horizontale Verkehrsampel|Ampel Horizontale Verkehrsampel Verkehrsampel vertikal|horizontal traffic light horizontal intersection light signal stop stoplight traffic
🚦|vertikale Verkehrsampel|Ampel Verkehrsampel Vertikale Verkehrsampel horizontal|vertical traffic light drove intersection light signal stop stoplight traffic vertical
🛑|Stoppschild|Schild Stopp achteckig|stop sign octagonal sign stop
🚧|Baustellenabsperrung|Baustelle Baustellenschild Schild|construction barrier
⚓|Anker|Hafen Meer|anchor ship tool
🛟|Rettungsring|Leben retten Lebensretter Rettung Schwimmring Sicherheit retten|ring buoy buoy float life lifesaver preserver rescue ring safety save saver swim
⛵|Segelboot|Boot|sailboat boat resort sailing sea yacht
🛶|Kanu|Boot Wassersport|canoe boat
🚤|Schnellboot|Boot Luxus See Sommer Wasser Yacht|speedboat billionaire boat lake luxury millionaire summer travel
🛳️|Passagierschiff|Aida Rundreise Schiff Seereise Traumschiff|passenger ship passenger ship
⛴️|Fähre|Schiff|ferry boat passenger
🛥️|Motorboot|Boot Schiff|motor boat boat motor motorboat
🚢|Schiff|Dampfer Kreuzfahrtschiff Traumschiff|ship boat passenger travel
✈️|Flugzeug|Flieger|airplane aeroplane fly flying jet plane travel
🛩️|kleines Flugzeug|Flugzeug Kleines Flugzeug Privatjet klein|small airplane aeroplane airplane plane small
🛫|Abflug|Flughafen Flugzeug Start Start eines Flugzeugs fliegen|airplane departure aeroplane airplane check-in departure departures plane
🛬|Landung eines Flugzeugs|Ankunft Flieger Flughafen Flugzeug Landung landen|airplane arrival aeroplane airplane arrival arrivals arriving landing plane
🪂|Fallschirm|Fallschirmspringen Paragliding Skydiving Sport|parachute hang-glide parasail skydive
💺|Sitzplatz|Bus Flugzeug Sitz Zug|seat chair
🚁|Hubschrauber|Helikopter fliegen reisen|helicopter copter roflcopter travel vehicle
🚟|Schwebebahn|Hängebahn|suspension railway railway suspension
🚠|Bergschwebebahn|Schwebebahn|mountain cableway cable cableway gondola lift mountain ski
🚡|Bergseilbahn|Gondel Seilbahn|aerial tramway aerial cable car gondola ropeway tramway
🛰️|Satellit|Sputnik Weltraum|satellite space
🚀|Rakete|All Weltraum|rocket launch rockets space travel
🛸|fliegende Untertasse|Alien Außerirdisch UFO|flying saucer UFO aliens extra flying saucer terrestrial
🛎️|Rezeptionsklingel|Klingel|bellhop bell bell bellhop hotel
🧳|Gepäck|Ballast Hartschalenkoffer Koffer Reise Trolley-Tasche|luggage bag packing roller suitcase travel
⌛|Sanduhr|Prozess Vorgang läuft Zeit|hourglass done done hourglass sand time timer
⏳|laufende Sanduhr|Laufende Sanduhr Prozess Sanduhr Vorgang läuft zeit|hourglass not done done flowing hourglass hours not sand timer waiting yolo
⌚|Armbanduhr|Uhr Zeit|watch clock time
⏰|Wecker|Uhr Uhrzeit Zeit zeit|alarm clock alarm clock hours hrs late time waiting
⏱️|Stoppuhr|Uhr Zeit|stopwatch clock time
⏲️|Zeitschaltuhr|Timer Uhr|timer clock clock timer
🕰️|Kaminuhr|Uhr tick tack|mantelpiece clock clock mantelpiece time
🕛|Ziffernblatt 12:00 Uhr|0 Uhr 12 12:00 Uhr Mittag Mitternacht Uhr Ziffernblatt 12.00 Uhr zwölf Uhr|twelve o’clock 12 12:00 clock o’clock time twelve
🕧|12:30 Uhr|00:30 12:30 Uhr Zeit Ziffernblatt 12.30 Uhr Ziffernblatt 12:30 Uhr halb eins|twelve-thirty 12 12:30 30 clock thirty time twelve
🕐|1:00 Uhr|01:00 1 13:00 Punkt eins Uhr Zeit Ziffernblatt 1.00 Uhr Ziffernblatt 1:00 Uhr|one o’clock 1 1:00 clock one o’clock time
🕜|1:30 Uhr|1 Uhr 30 Uhr Ziffernblatt 1.30 Uhr Ziffernblatt 1:30 Uhr halb zwei|one-thirty 1 1:30 30 clock one thirty time
🕑|2:00 Uhr|2 Uhr Zeit Ziffernblatt 2.00 Uhr Ziffernblatt 2:00 Uhr|two o’clock 2 2:00 clock o’clock time two
🕝|2:30 Uhr|Uhr Zeit Ziffernblatt 2.30 Uhr Ziffernblatt 2:30 Uhr halb drei|two-thirty 2 2:30 30 clock thirty time two
🕒|3:00 Uhr|3 Uhr Zeit Ziffernblatt 3.00 Uhr Ziffernblatt 3:00 Uhr|three o’clock 3 3:00 clock o’clock three time
🕞|3:30 Uhr|Uhr Ziffernblatt 3.30 Uhr Ziffernblatt 3:30 Uhr halb vier|three-thirty 3 30 3:30 clock thirty three time
🕓|4:00 Uhr|4 Uhr Zeit Ziffernblatt 4.00 Uhr Ziffernblatt 4:00 Uhr|four o’clock 4 4:00 clock four o’clock time
🕟|4:30 Uhr|04:30 16:30 Uhr Zeit Ziffernblatt 4.30 Uhr Ziffernblatt 4:30 Uhr halb fünf|four-thirty 30 4 4:30 clock four thirty time
🕔|5:00 Uhr|05:00 17:00 5 Punkt fünf Uhr Zeit Ziffernblatt 5.00 Uhr Ziffernblatt 5:00 Uhr|five o’clock 5 5:00 clock five o’clock time
🕠|5:30 Uhr|05:30 17:30 Uhr Ziffernblatt 5.30 Uhr Ziffernblatt 5:30 Uhr halb sechs|five-thirty 30 5 5:30 clock five thirty time
🕕|6:00 Uhr|6 Uhr Zeit Ziffernblatt 6.00 Uhr Ziffernblatt 6:00 Uhr|six o’clock 6 6:00 clock o’clock six time
🕡|6:30 Uhr|Uhr Ziffernblatt 6.30 Uhr halb sieben|six-thirty 30 6 6:30 clock six thirty
🕖|7:00 Uhr|7 Uhr Ziffernblatt 7.00 Uhr Ziffernblatt 7:00 Uhr|seven o’clock 0 7 7:00 clock o’clock seven
🕢|7:30 Uhr|Uhr Zeit Ziffernblatt 7.30 Uhr Ziffernblatt 7:30 Uhr halb acht|seven-thirty 30 7 7:30 clock seven thirty
🕗|8:00 Uhr|8 Uhr Zeit Ziffernblatt 8.00 Uhr Ziffernblatt 8:00 Uhr um 8|eight o’clock 8 8:00 clock eight o’clock time
🕣|8:30 Uhr|Uhr Ziffernblatt 8.30 Uhr Ziffernblatt 8:30 Uhr halb neun|eight-thirty 30 8 8:30 clock eight thirty time
🕘|9:00 Uhr|9 Uhr Zeit Ziffernblatt 9.00 Uhr Ziffernblatt 9:00 Uhr|nine o’clock 9 9:00 clock nine o’clock time
🕤|9:30 Uhr|Uhr Zeit Ziffernblatt 9.30 Uhr Ziffernblatt 9:30 Uhr halb zehn|nine-thirty 30 9 9:30 clock nine thirty time
🕙|10:00 Uhr|10 Uhr Zeit Ziffernblatt 10.00 Uhr Ziffernblatt 10:00 Uhr|ten o’clock 0 10 10:00 clock o’clock ten
🕥|10:30 Uhr|Uhr Ziffernblatt 10.30 Uhr Ziffernblatt 10:30 Uhr halb elf|ten-thirty 10 10:30 30 clock ten thirty time
🕚|11:00 Uhr|11 Uhr Zeit Ziffernblatt 11.00 Uhr Ziffernblatt 11:00 Uhr|eleven o’clock 11 11:00 clock eleven o’clock time
🕦|11:30 Uhr|Uhr Zeit Ziffernblatt 11.30 Uhr Ziffernblatt 11:30 Uhr halb zwölf|eleven-thirty 11 11:30 30 clock eleven thirty time
🌑|Neumond|Mond|new moon dark moon new space
🌒|erstes Mondviertel|Erstes Mondviertel Mond zunehmend|waxing crescent moon crescent dreams moon space waxing
🌓|zunehmender Halbmond|Halbmond Mond Zunehmender Halbmond zunehmend|first quarter moon first moon quarter space
🌔|zweites Mondviertel|Mond Zweites Mondviertel zunehmend|waxing gibbous moon gibbous moon space waxing
🌕|Vollmond|Mond|full moon full moon space
🌖|drittes Mondviertel|Drittes Mondviertel Mond abnehmend|waning gibbous moon gibbous moon space waning
🌗|abnehmender Halbmond|Abnehmender Halbmond Halbmond abnehmend|last quarter moon last moon quarter space
🌘|letztes Mondviertel|Letztes Mondviertel Mond Nacht abnehmend|waning crescent moon crescent moon space waning
🌙|Mondsichel|Mond Nacht|crescent moon crescent moon ramadan space
🌚|Neumond mit Gesicht|Gesicht Mond Mondgesicht Neumond|new moon face face moon new space
🌛|Mondsichel mit Gesicht links|Gesicht Mond Mondsichel Weltall|first quarter moon face face first moon quarter space
🌜|Mondsichel mit Gesicht rechts|Gesicht Mondsichel Nacht|last quarter moon face dreams face last moon quarter
🌡️|Thermometer|Temperatur Wetter|thermometer weather
☀️|Sonne|Sonnenstrahlen Strahlen Wetter sonnig|sun bright rays space sunny weather
🌝|Vollmond mit Gesicht|Gesicht Vollmond|full moon face bright face full moon
🌞|Sonne mit Gesicht|Gesicht Sonne Sonnengesicht Sonnenschein|sun with face beach bright day face heat shine sun sunny sunshine weather
🪐|Ringplanet|Gasplanet Himmelskörper Planet Saturn|ringed planet planet ringed saturn saturnine
⭐|weißer mittelgroßer Stern|Himmel Stern astronomie gelber Stern|star astronomy medium stars white
🌟|funkelnder Stern|Funkelnder Stern Stern funkeln glitzern|glowing star glittery glow glowing night shining sparkle star win
🌠|Sternschnuppe|Himmel|shooting star falling night shooting space star
🌌|Milchstraße|Galaxie Universum|milky way milky space way
☁️|Wolke|Wetter wolkig|cloud weather
⛅|Sonne hinter Wolke|Sonne Wolke wolkig|sun behind cloud behind cloud cloudy sun weather
⛈️|Wolke mit Blitz und Regen|Blitz Gewitter Regen Wetter Wolke wolkig|cloud with lightning and rain cloud lightning rain thunder thunderstorm
🌤️|Sonne hinter kleiner Wolke|Sonne Wetter Wolke bewölkt kleine Wolke|sun behind small cloud behind cloud sun weather
🌥️|Sonne hinter großer Wolke|Sonne Wetter Wolke bewölkt große Wolke|sun behind large cloud behind cloud sun weather
🌦️|Sonne hinter Regenwolke|Regenwolke Sonne Wetter|sun behind rain cloud behind cloud rain sun weather
🌧️|Wolke mit Regen|Regen Regenwolke Wetter Wolke|cloud with rain cloud rain weather
🌨️|Wolke mit Schnee|Schnee Wetter Wolke kalt|cloud with snow cloud cold snow weather
🌩️|Wolke mit Blitz|Blitz Gewitter Wetter Wolke|cloud with lightning cloud lightning weather
🌪️|Wirbelsturm|Tornado Wetter|tornado cloud weather whirlwind
🌫️|Nebel|Wetter neblig|fog cloud weather
🌬️|Wind|Wetter windig|wind face blow cloud face wind
🌀|Wirbel|Spirale Wirbelsturm|cyclone dizzy hurricane twister typhoon weather
🌈|Regenbogen|Wetter|rainbow gay genderqueer glbt glbtq lesbian lgbt lgbtq lgbtqia nature pride queer rain trans transgender weather
🌂|geschlossener Regenschirm|Geschlossener Regenschirm Regen Regenschirm|closed umbrella closed clothing rain umbrella
☂️|Regenschirm|Bekleidung Regen Wetter|umbrella clothing rain
☔|Regenschirm im Regen|Regen Regenschirm|umbrella with rain drops clothing drop drops rain umbrella weather
⛱️|aufgestellter Sonnenschirm|Aufgestellter Sonnenschirm Sonnenschirm Strand aufgestellt|umbrella on ground ground rain sun umbrella
⚡|Hochspannung|Blitz Elektrizität Gefahr Gewitter Hochspannungszeichen Strom|high voltage danger electric electricity high lightning nature thunder thunderbolt voltage zap
❄️|Schneeflocke|Flocke Schnee Wetter Winter kalt schneien|snowflake cold snow weather
☃️|Schneemann im Schnee|Schnee Schneemann|snowman cold man snow
⛄|Schneemann ohne Schneeflocken|Schnee Schneemann Winter kalt|snowman without snow cold man snow snowman
☄️|Komet|Weltall|comet space
🔥|Feuer|Flamme brennen heiß heiß|fire af burn flame hot lit litaf tool
💧|Tropfen|Schweiß Träne Wasser Wassertropfen|droplet cold comic drop nature sad sweat tear water weather
🌊|Welle|Meer|water wave nature ocean surf surfer surfing water wave
🎃|Halloweenkürbis|Halloween Herbst Kürbis Kürbislaterne|jack-o-lantern celebration halloween jack lantern pumpkin
🎄|Weihnachtsbaum|Baum Tanne Weihnachten|Christmas tree Christmas celebration tree
🎆|Feuerwerk|Silvester|fireworks boom celebration entertainment yolo
🎇|Wunderkerze|Feiern Feuerwerk Party|sparkler boom celebration fireworks sparkle
🧨|Feuerwerkskörper|Dynamit Explosion Feuer Feuerwerk Funken Knall Knaller Kracher Silvester Sprengstoff Zündstoff explosiv knallen sprengen|firecracker dynamite explosive fire fireworks light pop popping spark
✨|funkelnde Sterne|* Funkelnde Sterne Sterne funkel funkeln|sparkles * magic sparkle star
🎈|Luftballon|Ballon Feier Geburtstag|balloon birthday celebrate celebration
🎉|Konfettibombe|Böller Feier Knaller Konfetti Party juhu super yay|party popper awesome birthday celebrate celebration excited hooray party popper tada woohoo
🎊|Konfettiball|Feier Konfetti Party|confetti ball ball celebrate celebration confetti party woohoo
🎋|Tanabata-Baum|Baum Fest Japan Sternenfest Zettel|tanabata tree Japanese banner celebration tanabata tree
🎍|Piniendekoration|Japan Neujahrsfest|pine decoration Japanese bamboo celebration decoration pine plant
🎎|japanische Puppen|Japanische Puppen Puppenfest Japan|Japanese dolls Japanese celebration doll dolls festival
🎏|traditionelle japanische Windsäcke|Feier Karpfen Traditionelle japanische Windsäcke Windsäcke|carp streamer carp celebration streamer
🎐|japanisches Windspiel|Bimmel Feier Glocke Japanisches Windspiel Wind|wind chime bell celebration chime wind
🎑|traditionelles Mondfest|Japan Mond Mondfest Traditionelles Mondfest|moon viewing ceremony celebration ceremony moon viewing
🧧|roter Umschlag|Geld Geschenk Glück Hong Bao Hongbao|red envelope envelope gift good hóngbāo lai luck money red see
🎀|pinke Schleife|Feier Geschenk Schleife pink rosa|ribbon celebration
🎁|Geschenk|Feier Geburtstag Schachtel Schleife Weihnachten verpackt Überraschung|wrapped gift birthday bow box celebration christmas gift present surprise wrapped
🎗️|Gedenkschleife|Schleife|reminder ribbon celebration reminder ribbon
🎟️|Eintrittskarten|Billet Eintrittskarte Ticket|admission tickets admission ticket tickets
🎫|Ticket|Konzert Unterhaltung|ticket admission stub
🎖️|Militärorden|Orden|military medal award celebration medal military
🏆|Pokal|Bundesliga Champion Preis Sieger Sport Trophäe gewinnen sieg erfolg|trophy champion champs prize slay sport victory win winning
🏅|Sportmedaille|Gewinn Goldmedaille Medaille|sports medal award gold medal sports winner
🥇|Goldmedaille|Erster Gewinn Medaille 1. Platz|1st place medal 1st first gold medal place
🥈|Silbermedaille|Medaille 2. Platz Zweiter|2nd place medal 2nd medal place second silver
🥉|Bronzemedaille|Dritter Medaille 3. Platz|3rd place medal 3rd bronze medal place third
⚽|Fußball|Ball Bundesliga Messi|soccer ball ball football futbol soccer sport
⚾|Baseball|Ball|baseball ball sport
🥎|Softball|Ball Baseball Handschuh Sport Unterarm werfen|softball ball glove sports underarm
🏀|Basketball|Ball Korb Sport|basketball ball hoop sport
🏐|Volleyball|Ball Sport|volleyball ball game
🏈|Football|American Football Amerika Ball Sport Super Bowl|american football american ball bowl football sport super
🏉|Rugbyball|Ball Rugby Sport|rugby football ball football rugby sport
🎾|Tennisball|Ball Sport Tennis|tennis ball racquet sport
🥏|Frisbee|Disc Disk Scheibe Ultimate fliegende Untertasse|flying disc disc flying ultimate
🎳|Bowling|Bowlingkugel Kugel Spiel|bowling ball game sport strike
🏏|Kricket|Ball Cricket Schläger|cricket game ball bat cricket game
🏑|Feldhockey|Hockey Schläger|field hockey ball field game hockey stick
🏒|Eishockey|Eishockey-Schläger und Puck Hockey Puck Schläger|ice hockey game hockey ice puck stick
🥍|Lacrosse|Ball Schläger Sport Stick Stock Tor|lacrosse ball goal sports stick
🏓|Tischtennis|Ball Ping Pong Schläger Spiel Sport|ping pong ball bat game paddle ping pingpong pong table tennis
🏸|Badminton|Federball Schläger|badminton birdie game racquet shuttlecock
🥊|Boxhandschuh|Boxen Handschuh Sport|boxing glove boxing glove
🥋|Kampfsportanzug|Judo Kampfkunst Kampfsport Karate Taekwondo|martial arts uniform arts judo karate martial taekwondo uniform
🥅|Tor|Fußball Netz Sport|goal net goal net
⛳|Golffahne|Golfplatz|flag in hole flag golf hole sport
⛸️|Schlittschuh|Eislauf|ice skate ice skate skating
🎣|Angel mit Fisch|Angeln Entspannung|fishing pole entertainment fish fishing pole sport
🤿|Tauchmaske|Sport Sporttauchen schnorcheln schwimmen tauchen|diving mask diving mask scuba snorkeling
🎽|Laufshirt|Laufen Laufshirt mit Schärpe Schärpe Sport|running shirt athletics running sash shirt
🎿|Ski|Ski und Stöcke|skis ski snow sport
🛷|Schlitten|Rodel Rodeln Schnee|sled luge sledge sleigh snow toboggan
🥌|Curlingstein|Spiel Sport Stein|curling stone curling game rock stone
🎯|Darts|Dart Pfeil Spiel Volltreffer Zielscheibe ziel|bullseye bull dart direct entertainment game hit target
🪀|Jo-Jo|Spielzeug Yo-Yo|yo-yo fluctuate toy
🪁|Drachen|Wind fliegen hochfliegen steigen|kite fly soar
🔫|Wasserpistole|Pistole Revolver Waffe|water pistol gun handgun pistol revolver tool water weapon
🎱|Billardkugel|8-Ball Billard Kugel Spiel schwarz|pool 8 ball 8 8ball ball billiard eight game pool
🔮|Kristallkugel|Wahrsager Zukunft|crystal ball ball crystal fairy fairytale fantasy fortune future magic tale tool
🪄|Zauberstab|Abrakadabra Hexe Hexer Magie Wunder Zauberei Zauberer Zauberin magisch zaubern|magic wand magic magician wand witch wizard
🎮|Gamepad|Gaming Unterhaltung Videospiel|video game controller entertainment game video
🕹️|Joystick|Gaming Videospiel|joystick game video videogame
🎰|Spielautomat|Glücksspiel Spiel|slot machine casino gamble gambling game machine slot slots
🎲|Spielwürfel|Casino Spiel Unterhaltung Würfel Zufall würfeln|game die dice die entertainment game
🧩|Puzzleteil|Bestandteile Hinweise Hobby Puzzle Puzzlestück Puzzleteile Spiel Teile passen puzzeln zusammenpassen zusammensetzen|puzzle piece clue interlocking jigsaw piece puzzle
🧸|Teddybär|Bär Kuscheltier Plüschteddy Plüschtier Spielwaren Spielzeug Stoffbär Stofftier Teddy|teddy bear bear plaything plush stuffed teddy toy
🪅|Piñata|Feier Hau drauf Mexiko Objekt Party Pinada Pinata Süßigkeiten mexikanisch süß|piñata candy celebrate celebration cinco de festive mayo party pinada pinata
🪩|Discokugel|Disco Lichtreflexe Party Spiegel Spiegelkugel Tanz tanzen|mirror ball ball dance disco glitter mirror party
🪆|Matroschka|Babuschka Matrioschka Matrjoschka Puppe Russland Spielzeug|nesting dolls babooshka baboushka babushka doll dolls matryoshka nesting russia
♠️|Pik|Karten Kartenspiel|spade suit card game spade suit
♥️|Herz|Kartenspiel|heart suit card emotion game heart hearts suit
♦️|Karo|Kartenspiel|diamond suit card diamond game suit
♣️|Kreuz|Kartenspiel|club suit card club clubs game suit
♟️|Bauer Schach|Schach|chess pawn chess dupe expendable pawn
🃏|Jokerkarte|Joker Spielkarte|joker card game wildcard
🀄|Mahjong-Stein|Mahjong Spiel roter Drache|mahjong red dragon dragon game mahjong red
🎴|japanische Blumenkarte|Blume Blumenkarte Hanafuda Japan Japanische Blumenkarte Karte|flower playing cards Japanese card cards flower game playing
🎭|Masken|Kunst Theater Unterhaltung|performing arts actor actress art arts entertainment mask performing theater theatre thespian
🖼️|gerahmtes Bild|Bild Gemälde Kunst Rahmen Zeichnung malen zeichnen|framed picture art frame framed museum painting picture
🎨|Mischpalette|Farben Kunst Künstler Palette|artist palette art artist artsy arty colorful creative entertainment museum painter painting palette
🧵|Faden|Nadel Nähen Nähfaden Nähgarn Rolle Spule Zwirn nähen|thread needle sewing spool string
🪡|Nähnadel|Faden Nadel Nadel und Faden Nähte Stiche einfädeln nähen schneidern sticken|sewing needle embroidery needle sew sewing stitches sutures tailoring thread
🧶|Wollknäuel|Ball Garn Häkeln Stricken Wolle Zwirn häkeln spinnen stricken|yarn ball crochet knit
🪢|Knoten|Achterknoten Schnur Schnürsenkel Seemansknoten Segelboot Seil binden segeln verknoten zusammendrehen|knot cord rope tangled tie twine twist
👓|Brille|Accessoire|glasses clothing eye eyeglasses eyewear
🕶️|Sonnenbrille|Augen Brille dunkel|sunglasses dark eye eyewear glasses
🥽|Schutzbrille|Augenschutz Brille Schweißen Schweißerbrille Schwimmen Taucherbrille schweißen schwimmen tauchen|goggles dive eye protection scuba swimming welding
🥼|Laborkittel|Arzt Arztkittel Doc Doktor Experiment Kleidung Kleidungsstück Labormantel Wissenschaftler weiße Jacke weißer Mantel|lab coat clothes coat doctor dr experiment jacket lab scientist white
🦺|Sicherheitsweste|Kleidung Notfall Sicherheit Weste|safety vest emergency safety vest
👔|Hemd mit Krawatte|Hemd Kleidung Kragen Schlips|necktie clothing employed serious shirt tie
👕|T-Shirt|Kleidung Shirt|t-shirt blue casual clothes clothing collar dressed shirt shopping tshirt weekend
👖|Jeans|Hose Kleidung|jeans blue casual clothes clothing denim dressed pants shopping trousers weekend
🧣|Schal|Hals Kleidung kalt warm anziehen|scarf bundle cold neck up
🧤|Handschuhe|Hand Handschuh|gloves hand
🧥|Mantel|Jacke Kleidung brr kalt warm anziehen|coat brr bundle cold jacket up
🧦|Socken|Strümpfe socken strumpf strümpfe|socks stocking
👗|Kleid|Kleidung|dress clothes clothing dressed fancy shopping
👘|Kimono|Kleid Kleidung japanisch|kimono clothing comfortable
🥻|Sari|Kleid Kleidung|sari clothing dress
🩱|einteiliger Badeanzug|Badeanzug Kleidung|one-piece swimsuit bathing one-piece suit swimsuit
🩲|Slip|Badeanzug Einteiler Kleidung Unterwäsche|briefs bathing one-piece suit swimsuit underwear
🩳|Shorts|Badebekleidung Badehose Boxershorts Kleidung Schwimmshorts|shorts bathing pants suit swimsuit underwear
👙|Bikini|Badeanzug Kleidung|bikini bathing beach clothing pool suit swim
👚|Bluse|Damenmode Kleidung Oberbekleidung Shirt|woman’s clothes blouse clothes clothing collar dress dressed lady shirt shopping woman woman’s
🪭|Faltfächer|Abkühlung Fächer Luft zufächeln Tanz flirten heiß kühlen schüchtern spanisch warm|folding hand fan clack clap cool cooling dance fan flirt flutter folding hand hot shy
👛|Geldbörse|Accessoire Brieftasche Münzen Portemonnaie|purse clothes clothing coin dress fancy handbag shopping
👜|Handtasche|Accessoire Tasche einkaufen|handbag bag clothes clothing dress lady purse shopping
👝|Clutch|Accessoire Beutel Handtasche Kulturbeutel Tasche Waschtasche|clutch bag bag clothes clothing clutch dress handbag pouch purse
🛍️|Einkaufstüten|Einkaufen Shopping Tasche Tüte einkaufen shoppen|shopping bags bag bags hotel shopping
🎒|Schulranzen|Ranzen Rucksack Schule Tornister|backpack backpacking bag bookbag education rucksack satchel school
🩴|Zehensandale|Badelatschen Flipflops Latschen Sandalen Schuh Strandschuh Zehensandalen|thong sandal beach flip flop sandal sandals shoe thong thongs zōri
👞|Herrenschuh|Herren Schuh gehen|man’s shoe brown clothes clothing feet foot kick man man’s shoe shoes shopping
👟|Sportschuh|Schuh Sneaker Turnschuh laufen rennen sportlich|running shoe athletic clothes clothing fast kick running shoe shoes shopping sneaker tennis
🥾|Wanderstiefel|Camping Kleidungsstück Outdoor Rucksacktour Schuh Stiefel Wandern Wanderung brauner Schuh campen|hiking boot backpacking boot brown camping hiking outdoors shoe
🥿|flacher Schuh|Ballerina Ballet-Pumps Frauenschuh Kleidungsstück Schuh Slipper bequem|flat shoe ballet comfy flat flats shoe slip-on slipper
👠|Stöckelschuh|Absatz Absatzschuh Damen High Heel Highheels Pumps Schuh elegant rot vornehm|high-heeled shoe clothes clothing dress fashion heel heels high-heeled shoe shoes shopping stiletto woman
👡|Damensandale|Damen Sandale Schuh|woman’s sandal clothing sandal shoe woman woman’s
🩰|Ballettschuhe|Ballett Kleidung Schuhe Tanz|ballet shoes ballet dance shoes
👢|Damenstiefel|Damen Schuh Stiefel|woman’s boot boot clothes clothing dress shoe shoes shopping woman woman’s
🪮|Haarkamm|Afro Afro Pick Haare Kamm afro kämmen|hair pick Afro comb groom hair pick
👑|Krone|Kopfbedeckung König Königin Majestät macht|crown clothing family king medieval queen royal royalty win
👒|Damenhut|Damenhut mit Schleife Hut Kleidung Kopfbedeckung Schleife|woman’s hat clothes clothing garden hat hats party woman woman’s
🎩|Zylinder|Hut Kopfbedeckung Unterhaltung Zauberer Zylinderhut|top hat clothes clothing fancy formal hat magic top tophat
🎓|Doktorhut|Abschlussfeier Diplom schule uni lernen studium|graduation cap cap celebration clothing education graduation hat scholar
🧢|Baseballmütze|Baseball Baseball-Kappe Baseball-mütze Baseballkappe Mütze Schirmkappe|billed cap baseball bent billed cap dad hat
🪖|Militärhelm|Armee Heer Helm Krieg Kämpfer Kämpferin Militär Schutzhelm Soldat Soldatin|military helmet army helmet military soldier war warrior
⛑️|Rettungshelm|Helm Helm mit weißem Kreuz Hilfe Kreuz Sanitäter bergen erste Hilfe retten roter Helm|rescue worker’s helmet aid cross face hat helmet rescue worker’s
📿|Gebetskette|Gebet Kette Religion Rosenkranz beten|prayer beads beads clothing necklace prayer religion
💄|Lippenstift|Kosmetik Make-up Rot Schminke makeup|lipstick cosmetics date makeup
💍|Ring|Diamantring Edelstein Schmuck Verlobung|ring diamond engaged engagement married romance shiny sparkling wedding
💎|Edelstein|Diamant|gem stone diamond engagement gem jewel money romance stone wedding
🔇|durchgestrichener Lautsprecher|Durchgestrichener Lautsprecher leise psst stumm stummgeschaltet|muted speaker mute muted quiet silent sound speaker
🔈|Lautsprecher mit geringer Lautstärke|Ton an eingeschaltet|speaker low volume low soft sound speaker volume
🔉|Lautsprecher mit mittlerer Lautstärke|Lautsprecher mit einer Schallwelle Ton leise mittellaut|speaker medium volume medium sound speaker volume
🔊|Lautsprecher mit hoher Lautstärke|Dezibel Lautsprecher mit drei Schallwellen Musik Schallwellen laut|speaker high volume high loud music sound speaker volume
📢|Lautsprecher|Megafon Schallendes Megafon|loudspeaker address communication loud public sound
📣|Megafon|Jubel Lautsprecher|megaphone cheering sound
📯|Posthorn|Brief E-Mail Post|postal horn horn post postal
🔔|Glocke|Klingeling Ton eingeschaltet ding dong|bell break church sound
🔕|durchgestrichene Glocke|Durchgestrichene Glocke Glocke Ton ausgeschaltet kein ton leise|bell with slash bell forbidden mute no not prohibited quiet silent slash sound
🎼|Notenschlüssel|Musik Noten Partitur Violinschlüssel|musical score music musical note score
🎵|Musiknote|Lied Melodie Musik Note|musical note music musical note sound
🎶|Musiknoten|Musik Noten|musical notes music musical note notes sound
🎙️|Studiomikrofon|Mikrofon|studio microphone mic microphone music studio
🎚️|Schieberegler|Musik|level slider level music slider
🎛️|Drehregler|Bedienknöpfe Knöpfe Stellknöpfe|control knobs control knobs music
🎤|Mikrofon|Karaoke Singen Unterhaltung|microphone karaoke mic music sing sound
🎧|Kopfhörer|Musik Unterhaltung|headphone earbud sound
📻|Radio|Musik|radio entertainment tbt video
🎷|Saxofon|Instrument Musik Musikinstrument|saxophone instrument music sax
🎺|Trompete|Instrument Musik Musikinstrument|trumpet instrument music
🪗|Akkordeon|Akkordeons Concertina Harmonika Instrument Musik Musikinstrument Quetschkommode Quetschkommoden Schifferklavier Ziehharmonika Ziehharmonikas spielen|accordion box concertina instrument music squeeze squeezebox
🎸|Gitarre|Instrument Musik Musikinstrument|guitar instrument music strat
🎹|Klaviatur|Instrument Klavier Musik Musikinstrument Piano Tastatur Tasten|musical keyboard instrument keyboard music musical piano
🎻|Geige|Instrument Musik Musikinstrument Violine|violin instrument music
🪕|Banjo|Instrument Musik Saiteninstrument Zupfinstrument|banjo music stringed
🥁|Trommel|Drumsticks Instrument Musik Schlägel Sticks Trommelstöcke|drum drumsticks music
🪘|afrikanische Trommel|Conga Handtrommel Instrument Musikinstrument Rhythmus Trommel trommeln|long drum beat conga drum instrument long rhythm
🪇|Maracas|Cha-Cha-Cha Instrument Musik Musikinstrument Party Percussion Rassel Tanz musizieren rasseln tanzen|maracas cha dance instrument music party percussion rattle shake shaker
🪈|Flöte|Band Blaskapelle Holzblasinstrument Instrument Musik Musikinstrument Orchester Spielmannszug musizieren|flute band fife flautist instrument marching music orchestra piccolo pipe recorder woodwind
🪉|Harfe|Amor Cupido Instrument Liebe Musik Orchester|harp cupid instrument love music orchestra
📱|Mobiltelefon|Handy Smartphone iPhone telefonieren|mobile phone cell communication mobile phone telephone
📲|Mobiltelefon mit Pfeil|Anruf Anrufen Handy Kommunikation Mobiltelefon Pfeil WhatsApp iPhone|mobile phone with arrow arrow build call cell communication mobile phone receive telephone
☎️|Telefon|Anruf Festnetz anrufen|telephone phone
📞|Telefonhörer|Hörer Kommunikation Telefon anrufen|telephone receiver communication phone receiver telephone voip
📟|Pager|Kommunikation Piepser|pager communication
📠|Faxgerät|Fax Kommunikation|fax machine communication fax machine
🔋|Batterie|Akku|battery battery
🪫|schwache Batterie|Akku Akku fast leer Akku leer Batterie Batterie fast leer Batterie leer Elektronik Ladestand aufladen niedriger Akkustand schwacher Akku|low battery battery drained electronic energy low power
🔌|Netzstecker|Stecker Stromstecker|electric plug electric electricity plug
💻|Laptop|Bildschirm Computer Computermonitor Monitor Notebook PC|laptop computer office pc personal
🖥️|Desktopcomputer|Bildschirm Computer Desktop Monitor iMac|desktop computer computer desktop monitor
🖨️|Drucker|Computer|printer computer
⌨️|Tastatur|Computer Keyboard|keyboard computer
🖱️|Computermaus|Computer Maus|computer mouse computer mouse
🖲️|Trackball|Computer|trackball computer
💽|Minidisc|MD Minidisk|computer disk computer disk minidisk optical
💾|Diskette|Datenträger|floppy disk computer disk floppy
💿|CD|Blu-Ray DVD|optical disk CD blu-ray computer disk dvd optical
📀|DVD|CD blu-ray computer|dvd Blu-ray DVD cd computer disk optical
🧮|Abakus|Abaki Abakusse Berechnung Kalkulation Mathe Mathematik Rechenhilfe Rechenrahmen Rechenschieber Rechnen Zählrahmen zählen|abacus calculation calculator
🎥|Filmkamera|Film Kino Unterhaltung|movie camera bollywood camera cinema film hollywood movie record
🎞️|Filmstreifen|Film Filmband Kino|film frames cinema film frames movie
📽️|Filmprojektor|Kino Unterhaltung|film projector cinema film movie projector video
🎬|Filmklappe|Film Klappe Unterhaltung|clapper board action board clapper movie
📺|Fernseher|Fernsehen Film TV|television tv video
📷|Fotoapparat|Fotos Kamera|camera photo selfie snap tbt trip video
📸|Fotoapparat mit Blitz|Blitz Fotoapparat|camera with flash camera flash video
📹|Videokamera|Videos filmen|video camera camcorder camera tbt video
📼|Videokassette|Video vhs|videocassette old school tape vcr vhs video
🔍|Lupe nach links|Suche Vergrößerungsglas|magnifying glass tilted left glass lab left left-pointing magnifying science search tilted tool
🔎|Lupe nach rechts|Lupe Suche Vergrößerungsglas|magnifying glass tilted right contact glass lab magnifying right right-pointing science search tilted tool
🕯️|Kerze|Licht|candle light
💡|Glühbirne|Idee Lampe Licht hell idee einfall licht|light bulb bulb comic electric idea light
🔦|Taschenlampe|Lampe Licht|flashlight electric light tool torch
🏮|rote Papierlaterne|Izakaya Japanische Laterne japanisches Lokal|red paper lantern bar lantern light paper red restaurant
🪔|Öllampe|Diya Lampe Öl|diya lamp diya lamp light oil
📔|Notizbuch mit dekorativem Einband|Einband Notizbuch|notebook with decorative cover book cover decorated decorative education notebook school writing
📕|geschlossenes Buch|Buch Geschlossenes Buch geschlossen|closed book book closed education
📖|offenes Buch|Bibliothek Buch Offenes Buch Seite blättern geöffnet lernen lesen offen lesen lektüre|open book book education fantasy knowledge library novels open reading
📗|grünes Buch|Buch Grünes Buch grün lesen|green book book education fantasy green library reading
📘|blaues Buch|Blaues Buch Buch blau|blue book blue book education fantasy library reading
📙|orangefarbenes Buch|Buch Orangefarbenes Buch orangefarben|orange book book education fantasy library orange reading
📚|Bücherstapel|Bücher Fantasie Roman lesen lesen bücher bibliothek|books book education fantasy knowledge library novels reading school study
📓|Notizbuch|Notizen|notebook notebook
📒|Spiralblock|Notizblock|ledger notebook
📃|teilweise eingerolltes Blatt|Dokument Papier Seite Teilweise eingerolltes Blatt|page with curl curl document page paper
📜|Schriftrolle|Papier|scroll paper
📄|Vorderseite eines Blattes|Dokument Papier Seite|page facing up document facing page paper up
📰|Zeitung|Medien Nachrichten Presse|newspaper communication news paper
🗞️|zusammengerollte Zeitung|Zeitung Zusammengerollte Zeitung zusammengerollt|rolled-up newspaper news newspaper paper rolled rolled-up
📑|Pagemarker|Notizen|bookmark tabs bookmark mark marker tabs
🔖|Lesezeichen|Etikett Lesen|bookmark mark
🏷️|Etikett|Label Marke|label tag
🪙|Münze|Dollar Euro Geld Gold Goldesel Metall Schatz Silber bezahlen reich sparen|coin dollar euro gold metal money rich silver treasure
💰|Geldsack|Geld Moneten Sack reich reich|money bag bag bank bet billion cash cost dollar gold million money moneybag paid paying pot rich win
💴|Yen-Banknote|Geld Geldschein Yen|yen banknote bank banknote bill currency money note yen
💵|Dollar-Banknote|Dollar Geld Geldschein Währung|dollar banknote bank banknote bill currency dollar money note
💶|Euro-Banknote|Euro Euroschein Geld Geldschein|euro banknote 100 bank banknote bill currency euro money note rich
💷|Pfund-Banknote|Geld Geldschein Pfund|pound banknote bank banknote bill billion cash currency money note pound pounds
💸|Geldschein mit Flügeln|Bank Euro Geld Knete Moneten|money with wings bank banknote bill billion cash dollar fly million money note pay wings
💳|Kreditkarte|Bankkarte EC-Karte Geldkarte Guthaben Karte|credit card bank card cash charge credit money pay
🧾|Beleg|Abrechnung Aufstellung Blatt Buchhalter Buchhaltung Quittung Rechnung Rechnungswesen Schriftstück|receipt accounting bookkeeping evidence invoice proof
💹|steigende Kurve mit Yen-Zeichen|Diagramm Markt Steigender Trend mit Yen-Zeichen|chart increasing with yen bank chart currency graph growth increasing market money rise trend upward yen
✉️|Briefumschlag|Brief E-Mail|envelope e-mail email letter
📧|E-Mail|Brief E-Mail-Symbol Post|e-mail email letter mail
📨|eingehender Briefumschlag|E-Mail Umschlag empfangen|incoming envelope delivering e-mail email envelope incoming letter mail receive sent
📩|Umschlag mit Pfeil|E-Mail gesendet|envelope with arrow arrow communication down e-mail email envelope letter mail outgoing send sent
📤|Postausgang|Ablage E-Mail|outbox tray box email letter mail outbox sent tray
📥|Posteingang|Ablage E-Mail|inbox tray box email inbox letter mail receive tray zero
📦|Paket|Päckchen|package box communication delivery parcel shipping
📫|geschlossener Briefkasten mit Post|Briefkasten E-Mail Geschlossener Briefkasten mit Post Post geschlossen|closed mailbox with raised flag closed communication flag mail mailbox postbox raised
📪|geschlossener Briefkasten ohne Post|Briefkasten Geschlossener Briefkasten ohne Post Post geschlossen keine E-Mail keine Post|closed mailbox with lowered flag closed flag lowered mail mailbox postbox
📬|offener Briefkasten mit Post|Briefkasten E-Mail Offener Briefkasten mit Post Post offen|open mailbox with raised flag flag mail mailbox open postbox raised
📭|offener Briefkasten ohne Post|Briefkasten Post keine E-Mail keine Post offen|open mailbox with lowered flag flag lowered mail mailbox open postbox
📮|Briefkasten|Brief Post|postbox mail mailbox
🗳️|Urne mit Wahlzettel|Urne Wahlen Wahlzettel|ballot box with ballot ballot box
✏️|Bleistift|Stift schreiben|pencil pencil
✒️|schwarzer Federhalter|Federhalter Füller Schwarzer Federhalter Stift schwarz|black nib black nib pen
🖋️|Füllhalter|Füller Füllfedehalter Füllfederhalter Stift schreiben|fountain pen fountain pen
🖊️|Kugelschreiber|Stift|pen ballpoint
🖌️|Pinsel|Kunst malen|paintbrush painting
🖍️|Wachsmalstift|Buntstift Filzstift|crayon crayon
📝|Papier und Bleistift|Bleistift Kurzmitteilung Nachricht Notiz Papier Schreibblock schreiben notiz|memo communication media notes pencil
💼|Aktentasche|Tasche arbeit beruf|briefcase office
📁|Ordner|Akten Büro Dokument geschlossen|file folder file folder
📂|geöffneter Ordner|Dokument Geöffneter Ordner Ordner offen|open file folder file folder open
🗂️|Karteireiter|Akten Büro Büroausstattung Büromaterial Karteibahnen Karteikarten|card index dividers card dividers index
📅|Kalender|Datum Kalenderblatt|calendar date
📆|Abreißkalender|Datum Kalender Termin|tear-off calendar calendar tear-off
🗒️|Notizblock|Block Notiz Papier|spiral notepad note notepad pad spiral
🗓️|Spiralkalender|Kalender|spiral calendar calendar pad spiral
📇|Rotationskartei|Visitenkarten|card index card index old rolodex school
📈|Aufwärtstrend|Diagramm Kurve steigend wachstum erfolg|chart increasing chart data graph growth increasing right trend up upward
📉|Abwärtstrend|Diagramm Kurve fallend|chart decreasing chart data decreasing down downward graph negative trend
📊|Balkendiagramm|Balken Diagramm|bar chart bar chart data graph
📋|Klemmbrett|Clipboard Clpboard Zwischenablage|clipboard do list notes
📌|Reißzwecke|anpinnen|pushpin collage pin
📍|Stecknadel|Reißzwecke anpinnen rund runde Reißzwecke|round pushpin location map pin pushpin round
📎|Büroklammer|Büroklammer|paperclip paperclip
🖇️|verhakte Büroklammern|Büroklammer Büroklammern Verhakte Büroklammern verhakt|linked paperclips link linked paperclip paperclips
📏|Lineal|Lineal|straight ruler angle edge math ruler straight straightedge
📐|dreieckiges Lineal|Dreieckiges Lineal Geodreieck Lineal|triangular ruler angle math rule ruler set slide triangle triangular
✂️|Schere|schneiden schnipp|scissors cut cutting paper tool
🗃️|Karteikasten|Büroausstattung Büromaterial|card file box box card file
🗄️|Aktenschrank|Ablage Archiv Schublade|file cabinet cabinet file filing paper
🗑️|Papierkorb|Abfalleimer|wastebasket can garbage trash waste
🔒|geschlossenes Schloss|Datenschutz Geschlossenes Schloss Schloss Sicherheit geschlossen|locked closed lock private
🔓|offenes Schloss|Offenes Schloss Schloss nicht gesichert offen|unlocked cracked lock open unlock
🔏|Schloss mit Füller|Datenschutz Sicherheit privat|locked with pen ink lock locked nib pen privacy
🔐|Schloss mit Schlüssel|Datenschutz Sicherheit privat|locked with key bike closed key lock locked secure
🔑|Schlüssel|Passwort schließen lösung wichtig|key keys lock major password unlock
🗝️|alter Schlüssel|Alter Schlüssel Schloss Schlüssel alt|old key clue key lock old
🔨|Hammer|Werkzeug|hammer home improvement repairs tool
🪓|Axt|Beil Holz Werkzeug hacken spalten|axe ax chop hatchet split wood
⛏️|Pickel|Werkzeug|pick hammer mining tool
⚒️|Hammer und Pickel|Arbeiter Hammer Pickel Werkzeug|hammer and pick hammer pick tool
🛠️|Hammer und Schraubenschlüssel|Hammer Schraubenschlüssel Werkzeug|hammer and wrench hammer spanner tool wrench
🗡️|Dolch|Schwert Waffe|dagger knife weapon
⚔️|gekreuzte Schwerter|Gekreuzte Schwerter Schwerter Waffe gekreuzt krieg kampf|crossed swords crossed swords weapon
💣|Bombe|Comic Dynamit Explodieren|bomb boom comic dangerous explosion hot
🪃|Bumerang|Aborigines Australien Boomerang Schleuder Waffe werfen|boomerang rebound repercussion weapon
🏹|Pfeil und Bogen|Bogen Pfeil|bow and arrow Sagittarius archer archery arrow bow tool weapon zodiac
🛡️|Schutzschild|Schild|shield weapon
🪚|Handsäge|Holz Säge Tischler Werkzeug sägen trimmen|carpentry saw carpenter carpentry cut lumber saw tool trim
🔧|Schraubenschlüssel|Werkzeug|wrench home improvement spanner tool
🪛|Schraubenzieher|Schraube Schraubendreher Werkzeug schrauben|screwdriver flathead handy screw tool
🔩|Mutter und Schraube|Schraube|nut and bolt bolt home improvement nut tool
⚙️|Zahnrad|Werkzeug|gear cog cogwheel tool
🗜️|Schraubzwinge|Werkzeug|clamp compress tool vice
⚖️|Waage|Gerechtigkeit Gewicht Werkzeug wiegen recht gerechtigkeit|balance scale Libra balance justice scale scales tool weight zodiac
🦯|Blindenstock|Barrierefreiheit Behinderung Gehstock blind|white cane accessibility blind cane probing white
🔗|Linksymbol|Kettenglieder Verknüpfung Verknüpfungssymbol verknüpfen zwei Ringe|link links
⛓️‍💥|gebrochene Kette|Freiheit Handschellen Kette brechen gebrochen zerbrechen|broken chain break breaking broken chain cuffs freedom
⛓️|Ketten|Eisen Kette|chains chain
🪝|Haken|Angelhaken Metallhaken aufhaken aufhängen einhaken hängen|hook catch crook curve ensnare point selling
🧰|Werkzeugkasten|Box Handkasten Kasten Kiste Mechaniker Werkzeug Werkzeugkiste Werkzeugkoffer rote Kiste|toolbox box chest mechanic red tool
🧲|Magnet|Anziehung Anziehungskraft Hufeisen Pole U-Form magnetisch positiv negativ|magnet attraction horseshoe magnetic negative positive shape u
🪜|Leiter|Holzleiter Sprosse Stufe hochsteigen klettern|ladder climb rung step
🪏|Schaufel|Loch Schippe Spaten graben|shovel bury dig garden hole plant scoop snow spade
⚗️|Destillierapparat|Werkzeug|alembic chemistry tool
🧪|Reagenzglas|Chemie Chemikalie Chemiker Experiment Labor Substanz Versuche Wissenschaft|test tube chemist chemistry experiment lab science test tube
🧫|Petrischale|Bakterien Bakterienkultur Biologe Biologie Biologin Kultur Labor Pipette Probe|petri dish bacteria biologist biology culture dish lab petri
🧬|DNA|Biologe Biologie Biologin DNS Evolution Gen Genetik Genmanipulation Leben|dna biologist evolution gene genetics life
🔬|Mikroskop|Labor Wissenschaft untersuchen|microscope experiment lab science tool
🔭|Teleskop|Himmel|telescope contact extraterrestrial science tool
📡|Satellitenschüssel|Antenne Sat-Schüssel Satschüssel Schüssel|satellite antenna aliens antenna contact dish satellite science
💉|Spritze|Arzt Impfung Injektion Kanüle Nadel impfen|syringe doctor flu medicine needle shot sick tool vaccination
🩸|Blutstropfen|Blutspende Flüssigkeit Medizin Menstruation|drop of blood bleed blood donation drop injury medicine menstruation
💊|Kapsel|Arznei Arzt Medizin Pille Tabletten|pill doctor drugs medicated medicine pills sick vitamin
🩹|Heftpflaster|Pflaster Wunde verletzt|adhesive bandage adhesive bandage
🩼|Krücke|Behinderung Beinverletzung Fußverletzung Gehhilfe Gehstütze Hilfe Schmerzen Stock Verletzung verletzt|crutch aid cane disability help hurt injured mobility stick
🩺|Stethoskop|Arzt Doktor Herz Herzschlag Medizin Untersuchung abhören|stethoscope doctor heart medicine
🩻|Röntgenbild|Knochen Medizin Radiologie Rippen Röntgen Röntgenstrahlen Skelett durchleuchten|x-ray bones doctor medical skeleton skull xray
🚪|Tür|Eingang geschlossen|door back closet front
🛗|Fahrstuhl|Aufzug Haus Lift Symbol Transport|elevator accessibility hoist lift
🪞|Spiegel|Holzspiegel Reflexion Spiegelbild Wandspiegel|mirror makeup reflection reflector speculum
🪟|Fenster|Aussicht Fensterrahmen Glas Haus Rahmen durchsichtig frische Luft lüften Öffnung|window air frame fresh opening transparent view
🛏️|Bett|Hotel schlafen Übernachtung|bed hotel sleep
🛋️|Sofa und Lampe|Couch Lampe Sofa|couch and lamp couch hotel lamp
🪑|Stuhl|Holzstuhl Möbel sitzen|chair seat sit
🚽|Toilette|Klo WC|toilet bathroom
🪠|Saugglocke|Abfluss Gummiglocke Klempner Klo Pömpel Pümpel Sanitär Saugglocken Toilette WC Werkzeug verstopft|plunger cup force plumber poop suction toilet
🚿|Dusche|Duschkopf|shower water
🛁|Badewanne|Bad Badezimmer Dusche|bathtub bath
🪤|Mausefalle|Falle Käse Maus Mäusefalle anlocken|mouse trap bait cheese lure mouse mousetrap snare trap
🪒|Rasierer|Klinge Rasiermesser rasieren scharf|razor sharp shave
🧴|Creme|Feuchtigkeitscreme Feuchtigkeitsmilch Haarwaschmittel Körpercreme Lotion Nachtcreme Shampoo Sonnencreme|lotion bottle bottle lotion moisturizer shampoo sunscreen
🧷|Sicherheitsnadel|Punk Windel|safety pin diaper pin punk rock safety
🧹|Besen|Fegen Hexe Hexenbesen Kehren fegen kehren reinigen sauber machen säubern|broom cleaning sweeping witch
🧺|Korb|Bauernhof Landwirtschaft Picknick Tragekorb Wäsche Wäschekorb|basket farming laundry picnic
🧻|Küchenrolle|Hygiene Klopapier Papierrolle Papiertücher Toilette Toilettenpapier WC WC-Papier|roll of paper paper roll toilet towels
🪣|Eimer|Behälter Bottich Kübel Wassereimer|bucket cask pail vat
🧼|Seife|Baden Riegel Schaum Seifenschale Seifenstück baden putzen reinigen sauber sauber machen schäumen säubern|soap bar bathing clean cleaning lather soapdish
🫧|Blasen|Perlen Schaum Seife Seifenblasen Wasserblasen reinigen schweben unter Wasser|bubbles bubble burp clean floating pearl soap underwater
🪥|Zahnbürste|Badezimmer Bürste Körperpflege Mundhygiene Zahnhygiene Zähne putzen sauber|toothbrush bathroom brush clean dental hygiene teeth toiletry
🧽|Schwamm|Putzmittel Schaum absorbieren aufsaugen löchrig porös putzen reinigen sauber machen schäumen|sponge absorbing cleaning porous soak
🧯|Feuerlöscher|Feuer löschen|fire extinguisher extinguish extinguisher fire quench
🛒|Einkaufswagen|einkaufen|shopping cart cart shopping trolley
🚬|Zigarette|Kippe Rauchen Rauchersymbol|cigarette smoking
⚰️|Sarg|Beerdigung Tod Vampir tot tod|coffin dead death vampire
🪦|Grabstein|Friedhof Grab RIP tot|headstone cemetery dead grave graveyard memorial rip tomb tombstone
⚱️|Urne|Beerdigung Tod tot|funeral urn ashes death funeral urn
🧿|Nazar-Amulett|Amulett Glasperle Glücksbringer Kügelchen Nazar Perle Talisman blau böser Blick|nazar amulet amulet bead blue charm evil-eye nazar talisman
🪬|Hamsa|Amulett Auge in offener Hand Fatima Glückssymbol Hand Maria Schutz jüdisch muslimisch|hamsa Fatima Mary Miriam amulet fortune guide hand palm protect protection
🗿|Statue|Gesicht Maske Osterinsel|moai face moyai statue stoneface travel
🪧|Protestschild|Ankündigung Bekanntmachung Demonstration Hinweis Mahnwache Plakat Protest Schild|placard card demonstration notice picket plaque protest sign
🪪|Ausweis|Dokument Führerschein Karte Pass Personalausweis Plakette Reisepass|identification card ID card credentials document identification license security
🏧|Symbol „Geldautomat“|ATM Geldautomat|ATM sign ATM automated bank cash money sign teller
🚮|Symbol „Papierkorb“|Abfall Müll Mülleimer Sauberkeit wegschmeißen wegwerfen|litter in bin sign bin litter litterbin sign
🚰|Trinkwasser|Wasser Wasserhahn|potable water drinking potable water
♿|Symbol „Rollstuhl“|Rollstuhl barrierefrei behindertengerecht|wheelchair symbol access handicap symbol wheelchair
🚹|Herren|Herrentoilette WC|men’s room WC bathroom lavatory man men’s restroom room toilet
🚺|Damen|Damentoilette WC|women’s room WC bathroom lavatory restroom room toilet woman women’s
🚻|Toiletten|Toilette WC|restroom WC bathroom lavatory toilet
🚼|Symbol „Baby“|Baby Wickelraum|baby symbol baby changing symbol
🚾|WC|Toilette|water closet WC bathroom closet lavatory restroom toilet water
🛂|Passkontrolle|Pass|passport control control passport
🛃|Zollkontrolle|Zoll|customs packing
🛄|Gepäckausgabe|Gepäck|baggage claim arrived baggage bags case checked claim journey packing plane ready travel trip
🛅|Gepäckaufbewahrung|Gepäck Schließfach|left luggage baggage case left locker luggage
⚠️|Warnung|Achtung Dreieck Vorsicht Warnschild achtung wichtig gefahr|warning caution
🚸|Kinder überqueren die Straße|Kinder Kinder-queren-die-Straße-Schild Straßenschild Vorsicht|children crossing child children crossing pedestrian traffic
⛔|Zutritt verboten|Einbahnstrasse Zutritt-verboten-Schild kein Zutritt keine Durchfahrt verboten|no entry do entry fail forbidden no not pass prohibited traffic
🚫|Verboten|Kein-Zutritt-Zeichen Verbotszeichen kein zutritt|prohibited entry forbidden no not smoke
🚳|Fahrräder verboten|Fahhrad Fahrrad-verboten-Schild Radfahren verboten verboten|no bicycles bicycle bicycles bike forbidden no not prohibited
🚭|Rauchverbot|Rauchen verboten Zigarette|no smoking forbidden no not prohibited smoke smoking
🚯|Abfall verboten|Abfall Müll Müll-verboten-Zeichen verboten|no littering forbidden litter littering no not prohibited
🚱|Kein Trinkwasser|Wasser kein Trinkwasser verboten verschmutzt|non-potable water dry non-drinking non-potable prohibited water
🚷|Fußgänger verboten|Fußgänger-verboten-Schild verboten|no pedestrians forbidden no not pedestrian pedestrians prohibited
📵|Mobiltelefone verboten|Handy Mobiltelefon Verbot|no mobile phones cell forbidden mobile no not phone phones prohibited telephone
🔞|Minderjährige verboten|Erwachsene Mindestalter Zeichen mit durchgestrichener 18 nicht jugendfrei|no one under eighteen 18 age eighteen forbidden no not one prohibited restriction underage
☢️|Radioaktiv|radioaktiv|radioactive sign
☣️|Biogefährdung|Zeichen|biohazard sign
⬆️|Pfeil nach oben|Aufwärtspfeil Norden Pfeil aufwärts nach oben|up arrow arrow cardinal direction north up
↗️|Pfeil nach rechts oben|Nordosten Pfeil nach rechts oben|up-right arrow arrow direction intercardinal northeast up-right
➡️|Pfeil nach rechts|Osten Pfeil Rechtspfeil nach rechts rechts|right arrow arrow cardinal direction east right
↘️|Pfeil nach rechts unten|Pfeil Südosten nach rechts unten|down-right arrow arrow direction down-right intercardinal southeast
⬇️|Pfeil nach unten|Abwärtspfeil Pfeil Süden abwärts nach unten|down arrow arrow cardinal direction down south
↙️|Pfeil nach links unten|Pfeil nach links unten|down-left arrow arrow direction down-left intercardinal southwest
⬅️|Pfeil nach links|Linkspfeil Pfeil Westen nach links|left arrow arrow cardinal direction left west
↖️|Pfeil nach links oben|Nordwesten Pfeil nach links oben|up-left arrow arrow direction intercardinal northwest up-left
↕️|Pfeil nach oben und unten|Pfeil entgegengesetzt nach oben und unten|up-down arrow arrow up-down
↔️|Pfeil nach links und rechts|Pfeil entgegengesetzt nach links und rechts|left-right arrow arrow left-right
↩️|geschwungener Pfeil nach links|Geschwungener Pfeil nach links Pfeil geschwungen links nach links|right arrow curving left arrow curving left right
↪️|geschwungener Pfeil nach rechts|Pfeil geschwungen nach rechts rechts umdrehen|left arrow curving right arrow curving left right
⤴️|geschwungener Pfeil nach oben|Pfeil geschwungen nach oben oben|right arrow curving up arrow curving right up
⤵️|geschwungener Pfeil nach unten|Pfeil geschwungen nach unten unten|right arrow curving down arrow curving down right
🔃|kreisförmige Pfeile im Uhrzeigersinn|Kreisförmige Pfeile im Uhrzeigersinn Pfeile im Uhrzeigersinn|clockwise vertical arrows arrow arrows clockwise refresh reload vertical
🔄|Pfeile gegen den Uhrzeigersinn|Kreisförmige Pfeile gegen den Uhrzeigersinn Pfeile gegen den Uhrzeigersinn kreisförmige Pfeile gegen den Uhrzeigersinn|counterclockwise arrows button again anticlockwise arrow arrows button counterclockwise deja refresh rewindershins vu
🔙|BACK-Pfeil|Pfeil links zurück|BACK arrow BACK arrow
🔚|END-Pfeil|Ende-Zeichen Pfeil links|END arrow END arrow
🔛|ON!-Pfeil|Ein-Zeichen Pfeil anschalten einschaltem rechts und links|ON! arrow ON! arrow mark
🔜|SOON-Pfeil|Bald-Zeichen Pfeil rechts|SOON arrow SOON arrow brb omw
🔝|TOP-Pfeil|Pfeil nach oben Top-Zeichen|TOP arrow TOP arrow homie up
🛐|religiöse Stätte|Kultstätte Religion|place of worship place pray religion worship
⚛️|Atomzeichen|Atheist Atom|atom symbol atheist atom symbol
🕉️|om|Hinduismus Religion|om Hindu religion
✡️|Davidstern|Religion jüdisch|star of David David Jew Jewish judaism religion star
☸️|Dharma-Rad|Buddhismus Dharma|wheel of dharma Buddhist dharma religion wheel
☯️|Yin und Yang|Daoismus Religion Yang Yin|yin yang difficult lives religion tao taoist total yang yin yinyang
✝️|lateinisches Kreuz|Christentum Kreuz Religion lateinisch römisch|latin cross Christian christ cross latin religion
☦️|orthodoxes Kreuz|Christentum Kreuz Religion orthodox|orthodox cross Christian cross orthodox religion
☪️|Hilal und Stern|Hilal Islam Muslim Religion Stern|star and crescent Muslim crescent islam ramadan religion star
☮️|Friedenszeichen|Friedensbewegung Friedenssymbol|peace symbol healing peace peaceful symbol
🕎|Menora|Leuchter Religion|menorah candelabrum candlestick hanukkah jewish judaism religion
🔯|Hexagramm mit Punkt|Wahrsager|dotted six-pointed star dotted fortune jewish judaism six-pointed star
🪯|Khanda|Deg Tegh Fateh Glaube Khalsa Khanda-Emblem Religion Schwert Sikh Sikhismus|khanda Deg Fateh Khalsa Khanda Sikh Sikhism Tegh religion
♈|Widder (Sternzeichen)|Sternzeichen Widder|Aries horoscope ram zodiac
♉|Stier (Sternzeichen)|Horoskop Sternzeichen Stier|Taurus bull horoscope ox zodiac
♊|Zwillinge (Sternzeichen)|Horoskop Sternzeichen Zwilling Zwillinge|Gemini horoscope twins zodiac
♋|Krebs (Sternzeichen)|Krebs Sternzeichen|Cancer crab horoscope zodiac
♌|Löwe (Sternzeichen)|Horoskop Löwe Sternzeichen|Leo horoscope lion zodiac
♍|Jungfrau (Sternzeichen)|Horoskop Jungfrau Sternzeichen|Virgo horoscope zodiac
♎|Waage (Sternzeichen)|Horoskop Sternzeichen Waage|Libra balance horoscope justice scales zodiac
♏|Skorpion (Sternzeichen)|Horoskop Skorpion Sternzeichen|Scorpio Scorpius horoscope scorpion zodiac
♐|Schütze (Sternzeichen)|Schütze Sternzeichen|Sagittarius archer horoscope zodiac
♑|Steinbock (Sternzeichen)|Steinbock Sternzeichen|Capricorn goat horoscope zodiac
♒|Wassermann (Sternzeichen)|Sternzeichen Wassermann|Aquarius bearer horoscope water zodiac
♓|Fische (Sternzeichen)|Fische Horoskop Sternzeichen|Pisces fish horoscope zodiac
⛎|Schlangenträger|Schlagenträger Sternbild|Ophiuchus bearer serpent snake zodiac
🔀|Zufallsmodus|Pfeile Richtung Verschlungene Pfeile nach rechts gekreuzt verschlungene Pfeile nach rechts|shuffle tracks button arrow button crossed shuffle tracks
🔁|Wiederholen|Pfeile im Uhrzeigersinn keycap tastenkappe wiederholen|repeat button arrow button clockwise repeat
🔂|Titel wiederholen|Pfeile dasselbe wiederholen einmal im Uhrzeigersinn noch einmal wiederholen|repeat single button arrow button clockwise once repeat single
▶️|Wiedergabe|Dreieck Pfeil abspielen rechts|play button arrow button play right triangle
⏩|Doppelpfeile nach rechts|Doppelpfeil vorwärts weiter überspringen|fast-forward button arrow button double fast fast-forward forward
⏭️|Nächster Titel|Doppelpfeil Dreieck nächster Titel vorwärts weiter|next track button arrow button next scene track triangle
⏯️|Wiedergabe oder Pause|Dreieck Pause Pfeil Wiedergabe rechts|play or pause button arrow button pause play right triangle
◀️|Pfeil zurück|Dreieck Pfeil links zurück|reverse button arrow button left reverse triangle
⏪|Zurückspulen|Doppelpfeil Doppelpfeile nach links Dreieck Pfeil vorheriger Titel zurück|fast reverse button arrow button double fast reverse rewind
⏮️|Vorheriger Titel|Doppelpfeil Dreieck Pfeil vorheriger Titel zurück|last track button arrow button last previous scene track triangle
🔼|Aufwärts-Schaltfläche|Pfeil Schaltfläche aufwärts nach oben|upwards button arrow button red up upwards
⏫|Doppelpfeile nach oben|Doppelpfeil Pfeil aufwärts doppelt nach oben|fast up button arrow button double fast up
🔽|Abwärts-Schaltfläche|Pfeil Schaltfläche abwärts nach unten|downwards button arrow button down downwards red
⏬|Doppelpfeile nach unten|Doppelpfeil Pfeil doppelt abwärts nach unten|fast down button arrow button double down fast
⏸️|Pause|Streifen Tastenkappe keycap vertikal|pause button bar button double pause vertical
⏹️|Stopp|Aufnahme stoppen Quadrat Tastenkappe keycap|stop button button square stop
⏺️|Aufnehmen|Aufnahme Kreis Tastenkappe aufnehmen keycap|record button button circle record
⏏️|Auswerfen|Auswurf Auswurftaste Medien auswerfen|eject button button eject
🎦|Kinosymbol|Film Filmkamera Filmkamera in blauem Quadrat Kino Unterhaltung|cinema camera film movie
🔅|Taste Dimmen|Helligkeit Schwache Helligkeit dimmen gedimmt schwache Helligkeit|dim button brightness button dim low
🔆|Heller-Taste|Helligkeit Starke Helligkeit heller starke Helligkeit|bright button bright brightness button light
📶|balkenförmige Signalstärkenanzeige|Balkenförmige Signalstärkenanzeige Empfang Mobilfunksignal Mobiltelefon Signalstärke|antenna bars antenna bar bars cell communication mobile phone signal telephone
🛜|WLAN|Computer Hotspot Internet Netzwerk Router Verbindung Wi-Fi drahtlos kabellos|wireless broadband computer connectivity hotspot internet network router smartphone wi-fi wifi wlan
📳|Vibrationsmodus|Handy Kommunikation Mobiltelefon Symbol für Vibrationsalarm Vibration vibrieren|vibration mode cell communication mobile mode phone telephone vibration
📴|Mobiltelefon aus|Handy aus Mobiltelefon ausschalten|mobile phone off cell mobile off phone telephone
♀️|Frauensymbol|Frau Zeichen weiblich|female sign female sign woman
♂️|Männersymbol|Mann Symbol Zeichen|male sign male man sign
⚧️|Transgender-Symbol|Symbol für Transgender Transgender|transgender symbol symbol transgender
✖️|mal|Multiplikation Multiplikationszeichen abbrechen multiplizieren x ×|multiply cancel multiplication sign x ×
➕|plus|+ Plus Pluszeichen addieren mathe|plus +
➖|minus|- Mathe Minus Minuszeichen −|minus - heavy math sign −
➗|geteilt durch|Division Divisionszeichen Geteiltzeichen Mathe geteilt ÷|divide division heavy math sign ÷
🟰|Gleichheitszeichen extrafett|Gleichheit Gleichheitszeichen Mathematik Vergleichszeichen gleich ist gleich|heavy equals sign answer equal equality equals heavy math sign
♾️|Unendlichkeit|ewig grenzenlos unendlich|infinity forever unbounded universal
‼️|doppeltes Ausrufezeichen|Ausrufezeichen Doppeltes Ausrufezeichen Satzzeichen doppelt muss rot|double exclamation mark ! !! bangbang double exclamation mark punctuation
⁉️|Ausrufe- und Fragezeichen|Ausrufezeichen Fragezeichen Satzzeichen rot|exclamation question mark ! !? ? exclamation interrobang mark punctuation question
❓|rotes Fragezeichen|Frage Fragezeichen Rotes Fragezeichen Satzzeichen rot warum wieso|red question mark ? mark punctuation question red
❔|weißes Fragezeichen|Frage Fragezeichen Satzzeichen warum weiß|white question mark ? mark outlined punctuation question white
❕|weißes Ausrufezeichen|Ausrufezeichen Satzzeichen muss weiß|white exclamation mark ! bang exclamation mark outlined punctuation white
❗|rotes Ausrufezeichen|! Ausrufezeichen Satzzeichen rot wichtig achtung|red exclamation mark ! bang exclamation mark punctuation red
〰️|Wellenlinie|Linie gewellt|wavy dash dash punctuation wavy
💱|Geldwechsel|Geld Wechsel Währung|currency exchange bank currency exchange money
💲|Dollarzeichen extrafett|Dollar Dollar-Zeichen Geld Knete Moneten USD Währung bezahlen teuer|heavy dollar sign billion cash charge currency dollar heavy million money pay sign
⚕️|Äskulapstab|Apotheke Arznei Asklepiosstab Medizin|medical symbol aesculapius medical medicine staff symbol
♻️|Recycling-Symbol|Recycling grüne Punkt grüner Punkt|recycling symbol recycle recycling symbol
⚜️|Lilie|Fleur-de-Lis|fleur-de-lis knights
🔱|Dreizack|Anker Poseidon Triton|trident emblem anchor emblem poseidon ship tool trident
📛|Namensschild|Schild|name badge badge name
🔰|japanisches Anfänger-Zeichen|Anfänger Japanisches Anfänger-Zeichen japanisches Symbol|Japanese symbol for beginner Japanese beginner chevron green leaf symbol tool yellow
⭕|hohler roter Kreis|Großer Kreis Kreis großer Kreis o rot|hollow red circle circle heavy hollow large o red
✅|weißes Häkchen|Weißes Häkchen abgehakt erledigt fertig erledigt richtig|check mark button button check checked checkmark complete completed done fixed mark tick ✓
☑️|abgehaktes Kästchen|Abstimmungsfeld Abstimmungsfeld mit Häkchen Feld Häkchen Kästchen Kästchen mit Häkchen Wahlurne ankreuz ✓|check box with check ballot box check checked done off tick ✓
✔️|kräftiges Häkchen|Haken Häkchen abhaken erledigt fertig|check mark check checked checkmark done heavy mark tick ✓
❌|Kreuzzeichen|Multiplikation Rotes Kreuz abbrechen durchgestrichen mal multiplizieren x falsch nein|cross mark cancel cross mark multiplication multiply x ×
❎|angekreuztes Kästchen|Feld Kreuz Kreuzsymbol im Quadrat Quadrat X angekreuztes Feld|cross mark button button cross mark multiplication multiply square x ×
➰|Schleife|Schleife|curly loop curl curly loop
➿|Doppelschleife|Rechteck Schleife blau|double curly loop curl curly double loop
〽️|Teilalternationszeichen|Zeichensetzung japanisch|part alternation mark alternation mark part
✳️|achtzackiger Stern|* Quadrat Stern achtzackig grün|eight-spoked asterisk * asterisk eight-spoked
✴️|achtstrahliger Stern|* Stern|eight-pointed star * eight-pointed star
❇️|Funkeln|* Quadrat grün|sparkle *
©️|Copyright|C|copyright C
®️|Registered-Trademark|Markenzeichen R|registered R
™️|Markenzeichen|TM Trademark|trade mark TM mark trade trademark
🫟|Spritzer|Farbe Fleck Holi Klecks Tinte|splatter drip holi ink liquid mess paint spill stain
#️⃣|Taste: #|Taste|keycap: # keycap
*️⃣|Taste: *|Taste|keycap: * keycap
0️⃣|Taste: 0|0 Taste null|keycap: 0 0 keycap zero
1️⃣|Taste: 1|1 Taste eins|keycap: 1 1 keycap one
2️⃣|Taste: 2|2 Taste zwei|keycap: 2 2 keycap two
3️⃣|Taste: 3|3 Taste drei|keycap: 3 3 keycap three
4️⃣|Taste: 4|4 Taste vier|keycap: 4 4 four keycap
5️⃣|Taste: 5|5 Taste fünf|keycap: 5 5 five keycap
6️⃣|Taste: 6|6 Taste sechs|keycap: 6 6 keycap six
7️⃣|Taste: 7|7 Taste sieben|keycap: 7 7 keycap seven
8️⃣|Taste: 8|8 Taste acht|keycap: 8 8 eight keycap
9️⃣|Taste: 9|9 Taste neun|keycap: 9 9 keycap nine
🔟|Taste: 10|Taste|keycap: 10 keycap
🔠|Eingabesymbol lateinische Großbuchstaben|Buchstaben Eingabe Eingabesymbol Großbuchstaben abcd großschreiben lateinisch|input latin uppercase ABCD input latin letters uppercase
🔡|Eingabesymbol lateinische Kleinbuchstaben|Kleinbuchstaben lateinische Kleinbuchstaben|input latin lowercase abcd input latin letters lowercase
🔢|Eingabesymbol Zahlen|1234 Eingabe Eingabesymbol Symbol Zahlen Ziffern|input numbers 1234 input numbers
🔣|Eingabesymbol Sonderzeichen|% & Eingabe Eingabesymbol Sonderzeichen Symbol Tastenkappe keycap ♪ 〒|input symbols % & input symbols ♪ 〒
🔤|Eingabesymbol lateinische Buchstaben|Alphabet Buchstaben Eingabe Eingabesymbol Symbol abc lateinisch|input latin letters abc alphabet input latin letters
🅰️|Großbuchstabe A in rotem Quadrat|Blut Blutgruppe Großbuchstabe a negativ positiv|A button (blood type) blood button type
🆎|Großbuchstaben AB in rotem Quadrat|Blut Blutgruppe ab negativ positiv|AB button (blood type) AB blood button type
🅱️|Großbuchstabe B in rotem Quadrat|Blut Blutgruppe Großbuchstabe b negativ positiv|B button (blood type) B blood button type
🆑|Großbuchstaben CL in rotem Quadrat|CL|CL button CL button
🆒|Wort „Cool“ in blauem Quadrat|Cool|COOL button COOL button
🆓|Wort „Free“ in blauem Quadrat|Free|FREE button FREE button
ℹ️|Buchstabe „i“ in blauem Quadrat|Information i|information I
🆔|Großbuchstaben ID in lila Quadrat|ID|ID button ID button identity
Ⓜ️|Buchstabe „M“ in Kreis|Buchstabe Großbuchstabe Kreis M eingekreist|circled M M circle circled
🆕|Wort „New“ in blauem Quadrat|Neu New|NEW button NEW button
🆖|Großbuchstaben NG in blauem Quadrat|NG|NG button NG button
🅾️|Großbuchstabe O in rotem Quadrat|0 Blut Blutgruppe Großbuchstabe O negativ positiv|O button (blood type) O blood button type
🆗|Großbuchstaben OK in blauem Quadrat|Großbuchstaben OK Taste Tastenkappe keycap okay|OK button OK button okay
🅿️|Großbuchstabe P in blauem Quadrat|Großbuchstabe P Parkplatz Taste parken|P button P button parking
🆘|SOS-Zeichen|Hilfe SOS|SOS button SOS button help
🆙|Schriftzug „UP!“ im blauen Quadrat|Keycap Taste Tastenkappe UP UP!|UP! button UP UP! button mark
🆚|Schriftzug VS in orangem Quadrat|Taste VS gegen versus|VS button VS button versus
🈁|Schriftzeichen „koko“|japanisches Schriftzeichen „koko“|Japanese “here” button Japanese button here katakana
🈂️|Schriftzeichen „sa“|japanisches Schriftzeichen „sa“|Japanese “service charge” button Japanese button charge katakana service
🈷️|Schriftzeichen für „Monatsbetrag“|Monatsbetrag Mond Schriftzeichen Taste japanisch monatlich|Japanese “monthly amount” button Japanese amount button ideograph monthly
🈶|Schriftzeichen für „nicht gratis“|Schriftzeichen Taste berechnen existieren japanisch nicht gratis|Japanese “not free of charge” button Japanese button charge free ideograph not
🈯|Schriftzeichen für „reserviert“|Finger Schriftzeichen für „Finger“ japanisches Schriftzeichen reserviert|Japanese “reserved” button Japanese button ideograph reserved
🉐|Schriftzeichen für „Schnäppchen“|Schnäppchen Schriftzeichen für „Vorteil“ Vorteil japanisches Schriftzeichen|Japanese “bargain” button Japanese bargain button ideograph
🈹|Schriftzeichen für „Rabatt“|Rabatt Schriftzeichen für „teilen“ japanisches Schriftzeichen teilen|Japanese “discount” button Japanese button discount ideograph
🈚|Schriftzeichen für „gratis“|Schriftzeichen für „Verhandlung“ Verhandlung gratis japanisches Schriftzeichen|Japanese “free of charge” button Japanese button charge free ideograph
🈲|Schriftzeichen für „verbieten“|Kanji japanisches Schriftzeichen verbieten|Japanese “prohibited” button Japanese button ideograph prohibited
🉑|Schriftzeichen für „akzeptieren“|Schriftzeichen akzeptieren japanisch|Japanese “acceptable” button Japanese acceptable button ideograph
🈸|Schriftzeichen für „anwenden“|anwenden chinesisches Schriftzeichen japanisches Schriftzeichen|Japanese “application” button Japanese application button ideograph
🈴|Schriftzeichen für „Note zum Bestehen“|Schriftzeichen für „zusammen“ bestanden bestehen chinesisches Schriftzeichen japanisches Schriftzeichen zusammen|Japanese “passing grade” button Japanese button grade ideograph passing
🈳|Schriftzeichen für „Zimmer frei“|Schriftzeichen für „leer“ Zimmer frei chinesisches Schriftzeichen japanisches Schriftzeichen leer|Japanese “vacancy” button Japanese button ideograph vacancy
㊗️|Schriftzeichen für „Gratulation“|Gratulation chinesisches Schriftzeichen japanisches Schriftzeichen|Japanese “congratulations” button Japanese button congratulations ideograph
㊙️|Schriftzeichen für „Geheimnis“|Geheimnis Japanisches Schriftzeichen chinesisches Schriftzeichen japanisches Schriftzeichen|Japanese “secret” button Japanese button ideograph secret
🈺|Schriftzeichen für „Geöffnet“|Betrieb Schriftzeichen für „Betrieb“ chinesisches Schriftzeichen geöffnet japanisches Schriftzeichen|Japanese “open for business” button Japanese business button ideograph open
🈵|Schriftzeichen für „Kein Zimmer frei“|Fülle Kanji Schriftzeichen für „Fülle“ belegt besetzt chinesisches Schriftzeichen japanisches Schriftzeichen kein Zimmer frei|Japanese “no vacancy” button Japanese button ideograph no vacancy
🔴|roter Punkt|Ball Punkt rot|red circle circle geometric red
🟠|oranger Punkt|Form Kreis Punkt orange orange Scheibe oranger Kreis|orange circle circle orange
🟡|gelber Punkt|Form Kreis Punkt Scheibe gelb gelbe Scheibe gelber Kreis|yellow circle circle yellow
🟢|grüner Punkt|Form Kreis Punkt grün grüne Scheibe grüner Kreis|green circle circle green
🔵|blauer Punkt|Ball Großer blauer Kreis Kreis Punkt blau|blue circle blue circle geometric
🟣|lila Punkt|Form Kreis Punkt Scheibe lila violett|purple circle circle purple
🟤|brauner Punkt|Form Kreis Punkt braun braune Scheibe brauner Kreis|brown circle brown circle
⚫|schwarzer Punkt|Ball Großer schwarzer Kreis Kreis Punkt rund schwarz|black circle black circle geometric
⚪|weißer Punkt|Ball Großer weißer Kreis Kreis Punkt weiß|white circle circle geometric white
🟥|rotes Quadrat|Form Quadrat Viereck rot rotes Viereck|red square card penalty red square
🟧|oranges Quadrat|Form Quadrat Viereck orange oranges Viereck|orange square orange square
🟨|gelbes Quadrat|Form Quadrat Viereck gelb gelbes Viereck|yellow square card penalty square yellow
🟩|grünes Quadrat|Form Quadrat Viereck grün grünes Viereck|green square green square
🟦|blaues Quadrat|Form Quadrat Viereck blau blaues Viereck|blue square blue square
🟪|lila Quadrat|Form Quadrat Viereck lila violett|purple square purple square
🟫|braunes Quadrat|Form Quadrat Viereck braun braunes Viereck|brown square brown square
⬛|großes schwarzes Quadrat|Großes schwarzes Quadrat Quadrat schwarz|black large square black geometric large square
⬜|großes weißes Quadrat|Großes weißes Quadrat Quadrat weiß|white large square geometric large square white
◼️|mittelgroßes schwarzes Quadrat|Mittelgroßes schwarzes Quadrat Quadrat schwarz|black medium square black geometric medium square
◻️|mittelgroßes weißes Quadrat|Quadrat weiß|white medium square geometric medium square white
◾|mittelkleines schwarzes Quadrat|Mittelkleines schwarzes Quadrat Quadrat schwarz|black medium-small square black geometric medium-small square
◽|mittelkleines weißes Quadrat|Mittelkleines weißes Quadrat Quadrat geometrisch weiß|white medium-small square geometric medium-small square white
▪️|kleines schwarzes Quadrat|Kleines schwarzes Quadrat Punkt Quadrat schwarz|black small square black geometric small square
▫️|kleines weißes Quadrat|Kleines weißes Quadrat Quadrat weiß|white small square geometric small square white
🔶|große orangefarbene Raute|Große orangefarbene Raute Raute orangefarben|large orange diamond diamond geometric large orange
🔷|große blaue Raute|Große blaue Raute Raute blau|large blue diamond blue diamond geometric large
🔸|kleine orangefarbene Raute|Kleine orangefarbene Raute Raute orangefarben|small orange diamond diamond geometric orange small
🔹|kleine blaue Raute|Kleine blaue Raute Raute blau|small blue diamond blue diamond geometric small
🔺|rotes Dreieck mit der Spitze nach oben|Dreieck Rotes Dreieck mit Spitze oben aufwärts rot|red triangle pointed up geometric pointed red triangle up
🔻|rotes Dreieck mit der Spitze nach unten|Dreieck abwärts rot|red triangle pointed down down geometric pointed red triangle
💠|Rautenform mit Punkt|Diamant Rautenform mit Punkt|diamond with a dot comic diamond dot geometric
🔘|Optionsfeld|Schaltfläche|radio button button geometric radio
🔳|weiße quadratische Schaltfläche|Quadrat Schaltfläche Weiße quadratische Schaltfläche quadratisch weiß|white square button button geometric outlined square white
🔲|schwarze quadratische Schaltfläche|Schaltfläche Schwarze quadratische Schaltfläche quadratisch schwarz|black square button black button geometric square
🏁|Zielflagge|Flagge Rennen Sport formel 1 karierte Flagge nascar|chequered flag checkered chequered finish flag flags game race racing sport win
🚩|Wimpel|Dreiecksflagge Flagge Standortflagge rot|triangular flag construction flag golf post triangular
🎌|überkreuzte Flaggen|Japan japanische Flaggen Überkreuzte Flaggen|crossed flags Japanese celebration cross crossed flags
🏴|schwarze Flagge|Fahne Wehende schwarze Fahne schwarze Fahne wehen|black flag black flag waving
🏳️|weiße Flagge|Fahne Wehende weiße Fahne wehen weiße Fahne|white flag flag waving white
🏳️‍🌈|Regenbogenflagge|Fahne Flagge Pride Regenbogen bisexuell bunt lesbisch lgbt lgbtq queer schwul trans|rainbow flag bisexual flag gay genderqueer glbt glbtq lesbian lgbt lgbtq lgbtqia pride queer rainbow trans transgender
🏳️‍⚧️|Transgender-Flagge|Flagge Transgender|transgender flag blue flag light pink transgender white
🏴‍☠️|Piratenflagge|Jolly Roger Pirat Piratenfahne Schatz|pirate flag Jolly Roger flag pirate plunder treasure
🇦🇨|Flagge: Ascension|AC Flagge|flag: Ascension Island AC flag
🇦🇩|Flagge: Andorra|AD Flagge|flag: Andorra AD flag
🇦🇪|Flagge: Vereinigte Arabische Emirate|AE Flagge|flag: United Arab Emirates AE flag
🇦🇫|Flagge: Afghanistan|AF Flagge|flag: Afghanistan AF flag
🇦🇬|Flagge: Antigua und Barbuda|AG Flagge|flag: Antigua & Barbuda AG flag
🇦🇮|Flagge: Anguilla|AI Flagge|flag: Anguilla AI flag
🇦🇱|Flagge: Albanien|AL Flagge|flag: Albania AL flag
🇦🇲|Flagge: Armenien|AM Flagge|flag: Armenia AM flag
🇦🇴|Flagge: Angola|AO Flagge|flag: Angola AO flag
🇦🇶|Flagge: Antarktis|AQ Flagge|flag: Antarctica AQ flag
🇦🇷|Flagge: Argentinien|AR Flagge|flag: Argentina AR flag
🇦🇸|Flagge: Amerikanisch-Samoa|AS Flagge|flag: American Samoa AS flag
🇦🇹|Flagge: Österreich|AT Flagge|flag: Austria AT flag
🇦🇺|Flagge: Australien|AU Flagge|flag: Australia AU flag
🇦🇼|Flagge: Aruba|AW Flagge|flag: Aruba AW flag
🇦🇽|Flagge: Ålandinseln|AX Flagge|flag: Åland Islands AX flag
🇦🇿|Flagge: Aserbaidschan|AZ Flagge|flag: Azerbaijan AZ flag
🇧🇦|Flagge: Bosnien und Herzegowina|BA Flagge|flag: Bosnia & Herzegovina BA flag
🇧🇧|Flagge: Barbados|BB Flagge|flag: Barbados BB flag
🇧🇩|Flagge: Bangladesch|BD Flagge|flag: Bangladesh BD flag
🇧🇪|Flagge: Belgien|BE Flagge|flag: Belgium BE flag
🇧🇫|Flagge: Burkina Faso|BF Flagge|flag: Burkina Faso BF flag
🇧🇬|Flagge: Bulgarien|BG Flagge|flag: Bulgaria BG flag
🇧🇭|Flagge: Bahrain|BH Flagge|flag: Bahrain BH flag
🇧🇮|Flagge: Burundi|BI Flagge|flag: Burundi BI flag
🇧🇯|Flagge: Benin|BJ Flagge|flag: Benin BJ flag
🇧🇱|Flagge: St. Barthélemy|BL Flagge|flag: St. Barthélemy BL flag
🇧🇲|Flagge: Bermuda|BM Flagge|flag: Bermuda BM flag
🇧🇳|Flagge: Brunei Darussalam|BN Flagge|flag: Brunei BN flag
🇧🇴|Flagge: Bolivien|BO Flagge|flag: Bolivia BO flag
🇧🇶|Flagge: Karibische Niederlande|BQ Flagge|flag: Caribbean Netherlands BQ flag
🇧🇷|Flagge: Brasilien|BR Flagge|flag: Brazil BR flag
🇧🇸|Flagge: Bahamas|BS Flagge|flag: Bahamas BS flag
🇧🇹|Flagge: Bhutan|BT Flagge|flag: Bhutan BT flag
🇧🇻|Flagge: Bouvetinsel|BV Flagge|flag: Bouvet Island BV flag
🇧🇼|Flagge: Botsuana|BW Flagge|flag: Botswana BW flag
🇧🇾|Flagge: Belarus|BY Flagge|flag: Belarus BY flag
🇧🇿|Flagge: Belize|BZ Flagge|flag: Belize BZ flag
🇨🇦|Flagge: Kanada|CA Flagge|flag: Canada CA flag
🇨🇨|Flagge: Kokosinseln|CC Flagge|flag: Cocos (Keeling) Islands CC flag
🇨🇩|Flagge: Kongo-Kinshasa|CD Flagge|flag: Congo - Kinshasa CD flag
🇨🇫|Flagge: Zentralafrikanische Republik|CF Flagge|flag: Central African Republic CF flag
🇨🇬|Flagge: Kongo-Brazzaville|CG Flagge|flag: Congo - Brazzaville CG flag
🇨🇭|Flagge: Schweiz|CH Flagge|flag: Switzerland CH flag
🇨🇮|Flagge: Côte d’Ivoire|CI Flagge|flag: Côte d’Ivoire CI flag
🇨🇰|Flagge: Cookinseln|CK Flagge|flag: Cook Islands CK flag
🇨🇱|Flagge: Chile|CL Flagge|flag: Chile CL flag
🇨🇲|Flagge: Kamerun|CM Flagge|flag: Cameroon CM flag
🇨🇳|Flagge: China|CN Flagge|flag: China CN flag
🇨🇴|Flagge: Kolumbien|CO Flagge|flag: Colombia CO flag
🇨🇵|Flagge: Clipperton-Insel|CP Flagge|flag: Clipperton Island CP flag
🇨🇶|Flagge: Sark|CQ Flagge|flag: Sark CQ flag
🇨🇷|Flagge: Costa Rica|CR Flagge|flag: Costa Rica CR flag
🇨🇺|Flagge: Kuba|CU Flagge|flag: Cuba CU flag
🇨🇻|Flagge: Cabo Verde|CV Flagge|flag: Cape Verde CV flag
🇨🇼|Flagge: Curaçao|CW Flagge|flag: Curaçao CW flag
🇨🇽|Flagge: Weihnachtsinsel|CX Flagge|flag: Christmas Island CX flag
🇨🇾|Flagge: Zypern|CY Flagge|flag: Cyprus CY flag
🇨🇿|Flagge: Tschechien|CZ Flagge|flag: Czechia CZ flag
🇩🇪|Flagge: Deutschland|DE Flagge|flag: Germany DE flag
🇩🇬|Flagge: Diego Garcia|DG Flagge|flag: Diego Garcia DG flag
🇩🇯|Flagge: Dschibuti|DJ Flagge|flag: Djibouti DJ flag
🇩🇰|Flagge: Dänemark|DK Flagge|flag: Denmark DK flag
🇩🇲|Flagge: Dominica|DM Flagge|flag: Dominica DM flag
🇩🇴|Flagge: Dominikanische Republik|DO Flagge|flag: Dominican Republic DO flag
🇩🇿|Flagge: Algerien|DZ Flagge|flag: Algeria DZ flag
🇪🇦|Flagge: Ceuta und Melilla|EA Flagge|flag: Ceuta & Melilla EA flag
🇪🇨|Flagge: Ecuador|EC Flagge|flag: Ecuador EC flag
🇪🇪|Flagge: Estland|EE Flagge|flag: Estonia EE flag
🇪🇬|Flagge: Ägypten|EG Flagge|flag: Egypt EG flag
🇪🇭|Flagge: Westsahara|EH Flagge|flag: Western Sahara EH flag
🇪🇷|Flagge: Eritrea|ER Flagge|flag: Eritrea ER flag
🇪🇸|Flagge: Spanien|ES Flagge|flag: Spain ES flag
🇪🇹|Flagge: Äthiopien|ET Flagge|flag: Ethiopia ET flag
🇪🇺|Flagge: Europäische Union|EU Flagge|flag: European Union EU flag
🇫🇮|Flagge: Finnland|FI Flagge|flag: Finland FI flag
🇫🇯|Flagge: Fidschi|FJ Flagge|flag: Fiji FJ flag
🇫🇰|Flagge: Falklandinseln|FK Flagge|flag: Falkland Islands FK flag
🇫🇲|Flagge: Mikronesien|FM Flagge|flag: Micronesia FM flag
🇫🇴|Flagge: Färöer|FO Flagge|flag: Faroe Islands FO flag
🇫🇷|Flagge: Frankreich|FR Flagge|flag: France FR flag
🇬🇦|Flagge: Gabun|Flagge GA|flag: Gabon GA flag
🇬🇧|Flagge: Vereinigtes Königreich|Flagge GB|flag: United Kingdom GB flag
🇬🇩|Flagge: Grenada|Flagge GD|flag: Grenada GD flag
🇬🇪|Flagge: Georgien|Flagge GE|flag: Georgia GE flag
🇬🇫|Flagge: Französisch-Guayana|Flagge GF|flag: French Guiana GF flag
🇬🇬|Flagge: Guernsey|Flagge GG|flag: Guernsey GG flag
🇬🇭|Flagge: Ghana|Flagge GH|flag: Ghana GH flag
🇬🇮|Flagge: Gibraltar|Flagge GI|flag: Gibraltar GI flag
🇬🇱|Flagge: Grönland|Flagge GL|flag: Greenland GL flag
🇬🇲|Flagge: Gambia|Flagge GM|flag: Gambia GM flag
🇬🇳|Flagge: Guinea|Flagge GN|flag: Guinea GN flag
🇬🇵|Flagge: Guadeloupe|Flagge GP|flag: Guadeloupe GP flag
🇬🇶|Flagge: Äquatorialguinea|Flagge GQ|flag: Equatorial Guinea GQ flag
🇬🇷|Flagge: Griechenland|Flagge GR|flag: Greece GR flag
🇬🇸|Flagge: Südgeorgien und die Südlichen Sandwichinseln|Flagge GS|flag: South Georgia & South Sandwich Islands GS flag
🇬🇹|Flagge: Guatemala|Flagge GT|flag: Guatemala GT flag
🇬🇺|Flagge: Guam|Flagge GU|flag: Guam GU flag
🇬🇼|Flagge: Guinea-Bissau|Flagge GW|flag: Guinea-Bissau GW flag
🇬🇾|Flagge: Guyana|Flagge GY|flag: Guyana GY flag
🇭🇰|Flagge: Sonderverwaltungsregion Hongkong|Flagge HK|flag: Hong Kong SAR China HK flag
🇭🇲|Flagge: Heard und McDonaldinseln|Flagge HM|flag: Heard Island & McDonald Islands HM flag
🇭🇳|Flagge: Honduras|Flagge HN|flag: Honduras HN flag
🇭🇷|Flagge: Kroatien|Flagge HR|flag: Croatia HR flag
🇭🇹|Flagge: Haiti|Flagge HT|flag: Haiti HT flag
🇭🇺|Flagge: Ungarn|Flagge HU|flag: Hungary HU flag
🇮🇨|Flagge: Kanarische Inseln|Flagge IC|flag: Canary Islands IC flag
🇮🇩|Flagge: Indonesien|Flagge ID|flag: Indonesia ID flag
🇮🇪|Flagge: Irland|Flagge IE|flag: Ireland IE flag
🇮🇱|Flagge: Israel|Flagge IL|flag: Israel IL flag
🇮🇲|Flagge: Isle of Man|Flagge IM|flag: Isle of Man IM flag
🇮🇳|Flagge: Indien|Flagge IN|flag: India IN flag
🇮🇴|Flagge: Britisches Territorium im Indischen Ozean|Flagge IO|flag: British Indian Ocean Territory IO flag
🇮🇶|Flagge: Irak|Flagge IQ|flag: Iraq IQ flag
🇮🇷|Flagge: Iran|Flagge IR|flag: Iran IR flag
🇮🇸|Flagge: Island|Flagge IS|flag: Iceland IS flag
🇮🇹|Flagge: Italien|Flagge IT|flag: Italy IT flag
🇯🇪|Flagge: Jersey|Flagge JE|flag: Jersey JE flag
🇯🇲|Flagge: Jamaika|Flagge JM|flag: Jamaica JM flag
🇯🇴|Flagge: Jordanien|Flagge JO|flag: Jordan JO flag
🇯🇵|Flagge: Japan|Flagge JP|flag: Japan JP flag
🇰🇪|Flagge: Kenia|Flagge KE|flag: Kenya KE flag
🇰🇬|Flagge: Kirgisistan|Flagge KG|flag: Kyrgyzstan KG flag
🇰🇭|Flagge: Kambodscha|Flagge KH|flag: Cambodia KH flag
🇰🇮|Flagge: Kiribati|Flagge KI|flag: Kiribati KI flag
🇰🇲|Flagge: Komoren|Flagge KM|flag: Comoros KM flag
🇰🇳|Flagge: St. Kitts und Nevis|Flagge KN|flag: St. Kitts & Nevis KN flag
🇰🇵|Flagge: Nordkorea|Flagge KP|flag: North Korea KP flag
🇰🇷|Flagge: Südkorea|Flagge KR|flag: South Korea KR flag
🇰🇼|Flagge: Kuwait|Flagge KW|flag: Kuwait KW flag
🇰🇾|Flagge: Kaimaninseln|Flagge KY|flag: Cayman Islands KY flag
🇰🇿|Flagge: Kasachstan|Flagge KZ|flag: Kazakhstan KZ flag
🇱🇦|Flagge: Laos|Flagge LA|flag: Laos LA flag
🇱🇧|Flagge: Libanon|Flagge LB|flag: Lebanon LB flag
🇱🇨|Flagge: St. Lucia|Flagge LC|flag: St. Lucia LC flag
🇱🇮|Flagge: Liechtenstein|Flagge LI|flag: Liechtenstein LI flag
🇱🇰|Flagge: Sri Lanka|Flagge LK|flag: Sri Lanka LK flag
🇱🇷|Flagge: Liberia|Flagge LR|flag: Liberia LR flag
🇱🇸|Flagge: Lesotho|Flagge LS|flag: Lesotho LS flag
🇱🇹|Flagge: Litauen|Flagge LT|flag: Lithuania LT flag
🇱🇺|Flagge: Luxemburg|Flagge LU|flag: Luxembourg LU flag
🇱🇻|Flagge: Lettland|Flagge LV|flag: Latvia LV flag
🇱🇾|Flagge: Libyen|Flagge LY|flag: Libya LY flag
🇲🇦|Flagge: Marokko|Flagge MA|flag: Morocco MA flag
🇲🇨|Flagge: Monaco|Flagge MC|flag: Monaco MC flag
🇲🇩|Flagge: Republik Moldau|Flagge MD|flag: Moldova MD flag
🇲🇪|Flagge: Montenegro|Flagge ME|flag: Montenegro ME flag
🇲🇫|Flagge: St. Martin|Flagge MF|flag: St. Martin MF flag
🇲🇬|Flagge: Madagaskar|Flagge MG|flag: Madagascar MG flag
🇲🇭|Flagge: Marshallinseln|Flagge MH|flag: Marshall Islands MH flag
🇲🇰|Flagge: Nordmazedonien|Flagge MK|flag: North Macedonia MK flag
🇲🇱|Flagge: Mali|Flagge ML|flag: Mali ML flag
🇲🇲|Flagge: Myanmar|Flagge MM|flag: Myanmar (Burma) MM flag
🇲🇳|Flagge: Mongolei|Flagge MN|flag: Mongolia MN flag
🇲🇴|Flagge: Sonderverwaltungsregion Macau|Flagge MO|flag: Macao SAR China MO flag
🇲🇵|Flagge: Nördliche Marianen|Flagge MP|flag: Northern Mariana Islands MP flag
🇲🇶|Flagge: Martinique|Flagge MQ|flag: Martinique MQ flag
🇲🇷|Flagge: Mauretanien|Flagge MR|flag: Mauritania MR flag
🇲🇸|Flagge: Montserrat|Flagge MS|flag: Montserrat MS flag
🇲🇹|Flagge: Malta|Flagge MT|flag: Malta MT flag
🇲🇺|Flagge: Mauritius|Flagge MU|flag: Mauritius MU flag
🇲🇻|Flagge: Malediven|Flagge MV|flag: Maldives MV flag
🇲🇼|Flagge: Malawi|Flagge MW|flag: Malawi MW flag
🇲🇽|Flagge: Mexiko|Flagge MX|flag: Mexico MX flag
🇲🇾|Flagge: Malaysia|Flagge MY|flag: Malaysia MY flag
🇲🇿|Flagge: Mosambik|Flagge MZ|flag: Mozambique MZ flag
🇳🇦|Flagge: Namibia|Flagge NA|flag: Namibia NA flag
🇳🇨|Flagge: Neukaledonien|Flagge NC|flag: New Caledonia NC flag
🇳🇪|Flagge: Niger|Flagge NE|flag: Niger NE flag
🇳🇫|Flagge: Norfolkinsel|Flagge NF|flag: Norfolk Island NF flag
🇳🇬|Flagge: Nigeria|Flagge NG|flag: Nigeria NG flag
🇳🇮|Flagge: Nicaragua|Flagge NI|flag: Nicaragua NI flag
🇳🇱|Flagge: Niederlande|Flagge NL|flag: Netherlands NL flag
🇳🇴|Flagge: Norwegen|Flagge NO|flag: Norway NO flag
🇳🇵|Flagge: Nepal|Flagge NP|flag: Nepal NP flag
🇳🇷|Flagge: Nauru|Flagge NR|flag: Nauru NR flag
🇳🇺|Flagge: Niue|Flagge NU|flag: Niue NU flag
🇳🇿|Flagge: Neuseeland|Flagge NZ|flag: New Zealand NZ flag
🇴🇲|Flagge: Oman|Flagge OM|flag: Oman OM flag
🇵🇦|Flagge: Panama|Flagge PA|flag: Panama PA flag
🇵🇪|Flagge: Peru|Flagge PE|flag: Peru PE flag
🇵🇫|Flagge: Französisch-Polynesien|Flagge PF|flag: French Polynesia PF flag
🇵🇬|Flagge: Papua-Neuguinea|Flagge PG|flag: Papua New Guinea PG flag
🇵🇭|Flagge: Philippinen|Flagge PH|flag: Philippines PH flag
🇵🇰|Flagge: Pakistan|Flagge PK|flag: Pakistan PK flag
🇵🇱|Flagge: Polen|Flagge PL|flag: Poland PL flag
🇵🇲|Flagge: St. Pierre und Miquelon|Flagge PM|flag: St. Pierre & Miquelon PM flag
🇵🇳|Flagge: Pitcairninseln|Flagge PN|flag: Pitcairn Islands PN flag
🇵🇷|Flagge: Puerto Rico|Flagge PR|flag: Puerto Rico PR flag
🇵🇸|Flagge: Palästinensische Autonomiegebiete|Flagge PS|flag: Palestinian Territories PS flag
🇵🇹|Flagge: Portugal|Flagge PT|flag: Portugal PT flag
🇵🇼|Flagge: Palau|Flagge PW|flag: Palau PW flag
🇵🇾|Flagge: Paraguay|Flagge PY|flag: Paraguay PY flag
🇶🇦|Flagge: Katar|Flagge QA|flag: Qatar QA flag
🇷🇪|Flagge: Réunion|Flagge RE|flag: Réunion RE flag
🇷🇴|Flagge: Rumänien|Flagge RO|flag: Romania RO flag
🇷🇸|Flagge: Serbien|Flagge RS|flag: Serbia RS flag
🇷🇺|Flagge: Russland|Flagge RU|flag: Russia RU flag
🇷🇼|Flagge: Ruanda|Flagge RW|flag: Rwanda RW flag
🇸🇦|Flagge: Saudi-Arabien|Flagge SA|flag: Saudi Arabia SA flag
🇸🇧|Flagge: Salomonen|Flagge SB|flag: Solomon Islands SB flag
🇸🇨|Flagge: Seychellen|Flagge SC|flag: Seychelles SC flag
🇸🇩|Flagge: Sudan|Flagge SD|flag: Sudan SD flag
🇸🇪|Flagge: Schweden|Flagge SE|flag: Sweden SE flag
🇸🇬|Flagge: Singapur|Flagge SG|flag: Singapore SG flag
🇸🇭|Flagge: St. Helena|Flagge SH|flag: St. Helena, Ascension & Tristan da Cunha SH flag
🇸🇮|Flagge: Slowenien|Flagge SI|flag: Slovenia SI flag
🇸🇯|Flagge: Spitzbergen und Jan Mayen|Flagge SJ|flag: Svalbard & Jan Mayen SJ flag
🇸🇰|Flagge: Slowakei|Flagge SK|flag: Slovakia SK flag
🇸🇱|Flagge: Sierra Leone|Flagge SL|flag: Sierra Leone SL flag
🇸🇲|Flagge: San Marino|Flagge SM|flag: San Marino SM flag
🇸🇳|Flagge: Senegal|Flagge SN|flag: Senegal SN flag
🇸🇴|Flagge: Somalia|Flagge SO|flag: Somalia SO flag
🇸🇷|Flagge: Suriname|Flagge SR|flag: Suriname SR flag
🇸🇸|Flagge: Südsudan|Flagge SS|flag: South Sudan SS flag
🇸🇹|Flagge: São Tomé und Príncipe|Flagge ST|flag: São Tomé & Príncipe ST flag
🇸🇻|Flagge: El Salvador|Flagge SV|flag: El Salvador SV flag
🇸🇽|Flagge: Sint Maarten|Flagge SX|flag: Sint Maarten SX flag
🇸🇾|Flagge: Syrien|Flagge SY|flag: Syria SY flag
🇸🇿|Flagge: Eswatini|Flagge SZ|flag: Eswatini SZ flag
🇹🇦|Flagge: Tristan da Cunha|Flagge TA|flag: Tristan da Cunha TA flag
🇹🇨|Flagge: Turks- und Caicosinseln|Flagge TC|flag: Turks & Caicos Islands TC flag
🇹🇩|Flagge: Tschad|Flagge TD|flag: Chad TD flag
🇹🇫|Flagge: Französische Süd- und Antarktisgebiete|Flagge TF|flag: French Southern and Antarctic Lands TF flag
🇹🇬|Flagge: Togo|Flagge TG|flag: Togo TG flag
🇹🇭|Flagge: Thailand|Flagge TH|flag: Thailand TH flag
🇹🇯|Flagge: Tadschikistan|Flagge TJ|flag: Tajikistan TJ flag
🇹🇰|Flagge: Tokelau|Flagge TK|flag: Tokelau TK flag
🇹🇱|Flagge: Timor-Leste|Flagge TL|flag: Timor-Leste TL flag
🇹🇲|Flagge: Turkmenistan|Flagge TM|flag: Turkmenistan TM flag
🇹🇳|Flagge: Tunesien|Flagge TN|flag: Tunisia TN flag
🇹🇴|Flagge: Tonga|Flagge TO|flag: Tonga TO flag
🇹🇷|Flagge: Türkei|Flagge TR|flag: Türkiye TR flag
🇹🇹|Flagge: Trinidad und Tobago|Flagge TT|flag: Trinidad & Tobago TT flag
🇹🇻|Flagge: Tuvalu|Flagge TV|flag: Tuvalu TV flag
🇹🇼|Flagge: Taiwan|Flagge TW|flag: Taiwan TW flag
🇹🇿|Flagge: Tansania|Flagge TZ|flag: Tanzania TZ flag
🇺🇦|Flagge: Ukraine|Flagge UA|flag: Ukraine UA flag
🇺🇬|Flagge: Uganda|Flagge UG|flag: Uganda UG flag
🇺🇲|Flagge: Amerikanische Überseeinseln|Flagge UM|flag: U.S. Outlying Islands UM flag
🇺🇳|Flagge: Vereinte Nationen|Flagge UN|flag: United Nations UN flag
🇺🇸|Flagge: Vereinigte Staaten|Flagge US|flag: United States US flag
🇺🇾|Flagge: Uruguay|Flagge UY|flag: Uruguay UY flag
🇺🇿|Flagge: Usbekistan|Flagge UZ|flag: Uzbekistan UZ flag
🇻🇦|Flagge: Vatikanstadt|Flagge VA|flag: Vatican City VA flag
🇻🇨|Flagge: St. Vincent und die Grenadinen|Flagge VC|flag: St. Vincent & Grenadines VC flag
🇻🇪|Flagge: Venezuela|Flagge VE|flag: Venezuela VE flag
🇻🇬|Flagge: Britische Jungferninseln|Flagge VG|flag: British Virgin Islands VG flag
🇻🇮|Flagge: Amerikanische Jungferninseln|Flagge VI|flag: U.S. Virgin Islands VI flag
🇻🇳|Flagge: Vietnam|Flagge VN|flag: Vietnam VN flag
🇻🇺|Flagge: Vanuatu|Flagge VU|flag: Vanuatu VU flag
🇼🇫|Flagge: Wallis und Futuna|Flagge WF|flag: Wallis & Futuna WF flag
🇼🇸|Flagge: Samoa|Flagge WS|flag: Samoa WS flag
🇽🇰|Flagge: Kosovo|Flagge XK|flag: Kosovo XK flag
🇾🇪|Flagge: Jemen|Flagge YE|flag: Yemen YE flag
🇾🇹|Flagge: Mayotte|Flagge YT|flag: Mayotte YT flag
🇿🇦|Flagge: Südafrika|Flagge ZA|flag: South Africa ZA flag
🇿🇲|Flagge: Sambia|Flagge ZM|flag: Zambia ZM flag
🇿🇼|Flagge: Simbabwe|Flagge ZW|flag: Zimbabwe ZW flag
🏴󠁧󠁢󠁥󠁮󠁧󠁿|Flagge: England|Flagge gbeng|flag: England flag gbeng
🏴󠁧󠁢󠁳󠁣󠁴󠁿|Flagge: Schottland|Flagge gbsct|flag: Scotland flag gbsct
🏴󠁧󠁢󠁷󠁬󠁳󠁿|Flagge: Wales|Flagge gbwls|flag: Wales flag gbwls`;
