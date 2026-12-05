/* The Wine Goat — Wine Detective (v1): the first Goat Play mission, "Your first wine adventure".
   One mystery bottle, five short visual challenges (the grape, the aromas, the place on the map, the dish, the label)
   in about 60–120 seconds. Difficulty adapts round by round (right first time → the next round is harder; a miss → easier),
   a first mistake costs nothing but a little XP, every answer comes with a one-line explanation, and the case ends with
   XP, the Wine Explorer badge and a stamp in the Wine Passport. No account, no questionnaire, no level to declare.
   Loaded after goatplay.js (XP, stamps, badges through window.twgGP); the map (wd-map.js) is loaded when a case starts.
   All texts live here, in every language of the app (and Polish, which Goat Play also speaks). */
(function(){
"use strict";
if(typeof render!=="function") return;

/* ---------- texts ---------- */
const TX={
en:{t:"Wine Detective",s:"Your first wine adventure",case:"Case {n}",story:"A bottle has reached the cellar without its label. Find 5 clues to crack the case!",go:"Open the case",
 k1:"Grape",k2:"Aromas",k3:"Place",k4:"Dish",k5:"Label",
 q1:"Which grape is in the glass?",more:"Another clue",q2:"Which aromas can you smell? Pick {n}.",q3:"Where was it made? Tap the country.",q4:"What would you serve with it?",
 q5v:"Tap the year of the harvest.",q5c1:"The grape isn't on the label! Tap the clue that gives it away.",q5c2:"Tap the word that tells you how long it was aged.",
 ok1:"Elementary!",ok2:"Great nose!",ok3:"Spot on!",ok4:"Bravo, detective!",no1:"Not quite. Have another look!",
 dirN:"Try further north.",dirS:"Try further south.",dirE:"Try further east.",dirW:"Try further west.",rev:"Here's the answer.",
 next:"Next clue",solve:"Reveal the bottle",solved:"Case solved!",xr:"You're a Wine Explorer!",xp:"XP earned",badge:"First badge",bname:"Wine Explorer",
 pass:"My Wine Passport",stamp:"New stamp: {r}",nextM:"Next mission",save:"Save my progress & continue",guest:"Continue as a guest",cont:"Continue",
 toNext:"{n} XP to the next level",soon:"New cases are on the way",missions:"Your missions",play:"Play",replay:"Play again",done:"Solved",lvl:"Level",stamps:"{n} stamps",
 c1n:"The mystery white",c1g1:"I'm a white grape grown all over the world.",c1g2:"In cool places I taste of green apple and lemon.",c1g3:"I'm one of the three main grapes of Champagne.",
 c1ge:"Chardonnay. In cool Chablis it's crisp and fresh, with no oak.",c1ae:"Cool climate and no oak: green fruit, citrus and a stony note.",
 c1me:"Chablis is the northernmost part of Burgundy, in France.",c1pe:"Its high acidity loves seafood: Chablis with oysters is a classic.",
 lv:"The vintage is the year the grapes were picked.",c1lc:"In France the place names the wine: Chablis means Chardonnay.",c1w:"Chablis · Chardonnay · Burgundy",
 c2n:"The Spanish red",c2g1:"I'm a black grape.",c2g2:"I taste of strawberry, and oak barrels give me vanilla.",c2g3:"I'm Spain's most famous red grape.",
 c2ge:"Tempranillo, the heart of Rioja.",c2ae:"Red fruit from the grape; vanilla and coconut from American oak.",c2me:"Rioja lies in northern Spain, along the Ebro river.",
 c2pe:"Its tannins and oak are great with roast lamb.",c2lc:"In Rioja, Reserva means at least 3 years of ageing, at least 1 of them in oak.",c2w:"Rioja Reserva · Tempranillo · Spain",
 apple:"Green apple",lemon:"Lemon",stone:"Wet stone",choc:"Chocolate",straw:"Strawberry",bcur:"Blackcurrant",van:"Vanilla",coco:"Coconut",grass:"Cut grass",
 oyst:"Oysters",steak:"Grilled steak",cake:"Chocolate cake",lamb:"Roast lamb",curry:"Spicy curry",sushi:"Sushi",salad:"Goat's cheese salad",tart:"Fruit tart",
 FR:"France",ES:"Spain",IT:"Italy",DE:"Germany",PT:"Portugal",bgy:"Burgundy",rio:"Rioja",chab:"Chablis"},
it:{t:"Wine Detective",s:"La tua prima avventura nel vino",case:"Caso {n}",story:"In cantina è arrivata una bottiglia senza etichetta. Trova 5 indizi e risolvi il caso!",go:"Apri il caso",
 k1:"Vitigno",k2:"Aromi",k3:"Luogo",k4:"Piatto",k5:"Etichetta",
 q1:"Quale vitigno c'è nel calice?",more:"Un altro indizio",q2:"Quali aromi senti? Scegline {n}.",q3:"Dove è stato prodotto? Tocca il Paese.",q4:"Con cosa lo serviresti?",
 q5v:"Tocca l'anno della vendemmia.",q5c1:"Il vitigno non è scritto in etichetta! Tocca l'indizio che lo svela.",q5c2:"Tocca la parola che dice quanto è invecchiato.",
 ok1:"Elementare!",ok2:"Che naso!",ok3:"Esatto!",ok4:"Ottimo lavoro, detective!",no1:"Non proprio. Guarda meglio!",
 dirN:"Prova più a nord.",dirS:"Prova più a sud.",dirE:"Prova più a est.",dirW:"Prova più a ovest.",rev:"Ecco la risposta.",
 next:"Prossimo indizio",solve:"Svela la bottiglia",solved:"Caso risolto!",xr:"Sei un Wine Explorer!",xp:"XP guadagnati",badge:"Primo badge",bname:"Wine Explorer",
 pass:"Il mio Passaporto del vino",stamp:"Nuovo timbro: {r}",nextM:"Prossima missione",save:"Salva i progressi e continua",guest:"Continua come ospite",cont:"Continua",
 toNext:"{n} XP al prossimo livello",soon:"Nuovi casi in arrivo",missions:"Le tue missioni",play:"Gioca",replay:"Gioca ancora",done:"Risolto",lvl:"Livello",stamps:"{n} timbri",
 c1n:"Il bianco misterioso",c1g1:"Sono un'uva bianca coltivata in tutto il mondo.",c1g2:"Nei climi freschi so di mela verde e limone.",c1g3:"Sono una delle tre uve principali dello Champagne.",
 c1ge:"Chardonnay. Nel fresco Chablis è vivace e senza legno.",c1ae:"Clima fresco e niente legno: frutta verde, agrumi e una nota di pietra.",
 c1me:"Lo Chablis è la zona più a nord della Borgogna, in Francia.",c1pe:"La sua acidità alta ama i frutti di mare: Chablis e ostriche è un classico.",
 lv:"L'annata è l'anno in cui l'uva è stata vendemmiata.",c1lc:"In Francia è il luogo a dare il nome al vino: Chablis vuol dire Chardonnay.",c1w:"Chablis · Chardonnay · Borgogna",
 c2n:"Il rosso spagnolo",c2g1:"Sono un'uva a bacca nera.",c2g2:"So di fragola, e le botti di rovere mi danno la vaniglia.",c2g3:"Sono l'uva rossa più famosa della Spagna.",
 c2ge:"Tempranillo, il cuore della Rioja.",c2ae:"Frutta rossa dall'uva; vaniglia e cocco dal rovere americano.",c2me:"La Rioja è nel nord della Spagna, lungo il fiume Ebro.",
 c2pe:"Tannini e rovere si sposano benissimo con l'agnello arrosto.",c2lc:"In Rioja, Reserva vuol dire almeno 3 anni di affinamento, di cui almeno 1 in rovere.",c2w:"Rioja Reserva · Tempranillo · Spagna",
 apple:"Mela verde",lemon:"Limone",stone:"Pietra bagnata",choc:"Cioccolato",straw:"Fragola",bcur:"Ribes nero",van:"Vaniglia",coco:"Cocco",grass:"Erba tagliata",
 oyst:"Ostriche",steak:"Bistecca alla griglia",cake:"Torta al cioccolato",lamb:"Agnello arrosto",curry:"Curry piccante",sushi:"Sushi",salad:"Insalata con caprino",tart:"Crostata di frutta",
 FR:"Francia",ES:"Spagna",IT:"Italia",DE:"Germania",PT:"Portogallo",bgy:"Borgogna",rio:"Rioja",chab:"Chablis"},
fr:{t:"Wine Detective",s:"Votre première aventure dans le vin",case:"Enquête n° {n}",story:"Une bouteille sans étiquette est arrivée à la cave. Trouvez 5 indices pour résoudre l'enquête !",go:"Ouvrir l'enquête",
 k1:"Cépage",k2:"Arômes",k3:"Lieu",k4:"Plat",k5:"Étiquette",
 q1:"Quel cépage y a-t-il dans le verre ?",more:"Un autre indice",q2:"Quels arômes sentez-vous ? Choisissez-en {n}.",q3:"Où a-t-il été produit ? Touchez le pays.",q4:"Avec quoi le serviriez-vous ?",
 q5v:"Touchez l'année de la vendange.",q5c1:"Le cépage n'est pas sur l'étiquette ! Touchez l'indice qui le trahit.",q5c2:"Touchez le mot qui indique combien de temps il a vieilli.",
 ok1:"Élémentaire !",ok2:"Quel nez !",ok3:"Dans le mille !",ok4:"Bravo, détective !",no1:"Pas tout à fait. Regardez encore !",
 dirN:"Cherchez plus au nord.",dirS:"Cherchez plus au sud.",dirE:"Cherchez plus à l'est.",dirW:"Cherchez plus à l'ouest.",rev:"Voici la réponse.",
 next:"Indice suivant",solve:"Dévoiler la bouteille",solved:"Enquête résolue !",xr:"Vous êtes un Wine Explorer !",xp:"XP gagnés",badge:"Premier badge",bname:"Wine Explorer",
 pass:"Mon passeport du vin",stamp:"Nouveau tampon : {r}",nextM:"Prochaine mission",save:"Sauvegarder ma progression et continuer",guest:"Continuer en invité",cont:"Continuer",
 toNext:"{n} XP avant le niveau suivant",soon:"De nouvelles enquêtes arrivent",missions:"Vos missions",play:"Jouer",replay:"Rejouer",done:"Résolue",lvl:"Niveau",stamps:"{n} tampons",
 c1n:"Le blanc mystère",c1g1:"Je suis un cépage blanc cultivé dans le monde entier.",c1g2:"En climat frais, j'ai des arômes de pomme verte et de citron.",c1g3:"Je suis l'un des trois principaux cépages de la Champagne.",
 c1ge:"Chardonnay. Dans le frais Chablis, il est vif et sans bois.",c1ae:"Climat frais et pas de bois : fruits verts, agrumes et une note minérale.",
 c1me:"Chablis est le vignoble le plus au nord de la Bourgogne, en France.",c1pe:"Son acidité élevée adore les fruits de mer : Chablis et huîtres, un classique.",
 lv:"Le millésime est l'année où le raisin a été vendangé.",c1lc:"En France, c'est le lieu qui donne son nom au vin : Chablis veut dire Chardonnay.",c1w:"Chablis · Chardonnay · Bourgogne",
 c2n:"Le rouge espagnol",c2g1:"Je suis un cépage noir.",c2g2:"J'ai des arômes de fraise, et les fûts de chêne me donnent la vanille.",c2g3:"Je suis le cépage rouge le plus célèbre d'Espagne.",
 c2ge:"Tempranillo, le cœur de la Rioja.",c2ae:"Les fruits rouges viennent du raisin ; la vanille et la noix de coco, du chêne américain.",c2me:"La Rioja se trouve dans le nord de l'Espagne, le long de l'Èbre.",
 c2pe:"Ses tanins et son boisé vont à merveille avec l'agneau rôti.",c2lc:"En Rioja, Reserva veut dire au moins 3 ans d'élevage, dont au moins 1 en fût de chêne.",c2w:"Rioja Reserva · Tempranillo · Espagne",
 apple:"Pomme verte",lemon:"Citron",stone:"Pierre mouillée",choc:"Chocolat",straw:"Fraise",bcur:"Cassis",van:"Vanille",coco:"Noix de coco",grass:"Herbe coupée",
 oyst:"Huîtres",steak:"Steak grillé",cake:"Gâteau au chocolat",lamb:"Agneau rôti",curry:"Curry épicé",sushi:"Sushis",salad:"Salade de chèvre",tart:"Tarte aux fruits",
 FR:"France",ES:"Espagne",IT:"Italie",DE:"Allemagne",PT:"Portugal",bgy:"Bourgogne",rio:"Rioja",chab:"Chablis"},
es:{t:"Wine Detective",s:"Tu primera aventura en el vino",case:"Caso {n}",story:"Ha llegado a la bodega una botella sin etiqueta. ¡Encuentra 5 pistas para resolver el caso!",go:"Abrir el caso",
 k1:"Uva",k2:"Aromas",k3:"Lugar",k4:"Plato",k5:"Etiqueta",
 q1:"¿Qué uva hay en la copa?",more:"Otra pista",q2:"¿Qué aromas notas? Elige {n}.",q3:"¿Dónde se elaboró? Toca el país.",q4:"¿Con qué lo servirías?",
 q5v:"Toca el año de la vendimia.",q5c1:"¡La uva no aparece en la etiqueta! Toca la pista que la delata.",q5c2:"Toca la palabra que dice cuánto tiempo ha envejecido.",
 ok1:"¡Elemental!",ok2:"¡Qué nariz!",ok3:"¡Exacto!",ok4:"¡Bravo, detective!",no1:"No del todo. ¡Mira otra vez!",
 dirN:"Prueba más al norte.",dirS:"Prueba más al sur.",dirE:"Prueba más al este.",dirW:"Prueba más al oeste.",rev:"Esta es la respuesta.",
 next:"Siguiente pista",solve:"Descubrir la botella",solved:"¡Caso resuelto!",xr:"¡Eres un Wine Explorer!",xp:"XP ganados",badge:"Primera insignia",bname:"Wine Explorer",
 pass:"Mi pasaporte del vino",stamp:"Nuevo sello: {r}",nextM:"Próxima misión",save:"Guardar mi progreso y continuar",guest:"Continuar como invitado",cont:"Continuar",
 toNext:"{n} XP para el siguiente nivel",soon:"Pronto, nuevos casos",missions:"Tus misiones",play:"Jugar",replay:"Jugar otra vez",done:"Resuelto",lvl:"Nivel",stamps:"{n} sellos",
 c1n:"El blanco misterioso",c1g1:"Soy una uva blanca que se cultiva en todo el mundo.",c1g2:"En climas frescos sé a manzana verde y limón.",c1g3:"Soy una de las tres uvas principales del Champagne.",
 c1ge:"Chardonnay. En el fresco Chablis es vivo y sin madera.",c1ae:"Clima fresco y sin madera: fruta verde, cítricos y un toque de piedra.",
 c1me:"Chablis es la zona más al norte de Borgoña, en Francia.",c1pe:"Su acidez alta adora el marisco: Chablis con ostras es un clásico.",
 lv:"La añada es el año en que se vendimió la uva.",c1lc:"En Francia, el lugar da nombre al vino: Chablis quiere decir Chardonnay.",c1w:"Chablis · Chardonnay · Borgoña",
 c2n:"El tinto español",c2g1:"Soy una uva tinta.",c2g2:"Sé a fresa, y las barricas de roble me dan vainilla.",c2g3:"Soy la uva tinta más famosa de España.",
 c2ge:"Tempranillo, el corazón de Rioja.",c2ae:"Fruta roja de la uva; vainilla y coco del roble americano.",c2me:"Rioja está en el norte de España, a orillas del río Ebro.",
 c2pe:"Sus taninos y su madera van de maravilla con el cordero asado.",c2lc:"En Rioja, Reserva significa al menos 3 años de crianza, al menos 1 de ellos en barrica.",c2w:"Rioja Reserva · Tempranillo · España",
 apple:"Manzana verde",lemon:"Limón",stone:"Piedra mojada",choc:"Chocolate",straw:"Fresa",bcur:"Grosella negra",van:"Vainilla",coco:"Coco",grass:"Hierba cortada",
 oyst:"Ostras",steak:"Filete a la parrilla",cake:"Tarta de chocolate",lamb:"Cordero asado",curry:"Curry picante",sushi:"Sushi",salad:"Ensalada de queso de cabra",tart:"Tarta de frutas",
 FR:"Francia",ES:"España",IT:"Italia",DE:"Alemania",PT:"Portugal",bgy:"Borgoña",rio:"Rioja",chab:"Chablis"},
de:{t:"Wine Detective",s:"Dein erstes Weinabenteuer",case:"Fall {n}",story:"Im Keller ist eine Flasche ohne Etikett angekommen. Finde 5 Hinweise und löse den Fall!",go:"Fall öffnen",
 k1:"Rebsorte",k2:"Aromen",k3:"Ort",k4:"Gericht",k5:"Etikett",
 q1:"Welche Rebsorte ist im Glas?",more:"Noch ein Hinweis",q2:"Welche Aromen riechst du? Wähle {n}.",q3:"Wo wurde er gemacht? Tippe auf das Land.",q4:"Wozu würdest du ihn servieren?",
 q5v:"Tippe auf das Jahr der Lese.",q5c1:"Die Rebsorte steht nicht auf dem Etikett! Tippe auf den Hinweis, der sie verrät.",q5c2:"Tippe auf das Wort, das verrät, wie lange er gereift ist.",
 ok1:"Elementar!",ok2:"Was für eine Nase!",ok3:"Volltreffer!",ok4:"Super, Spürnase!",no1:"Nicht ganz. Schau noch mal hin!",
 dirN:"Versuch es weiter nördlich.",dirS:"Versuch es weiter südlich.",dirE:"Versuch es weiter östlich.",dirW:"Versuch es weiter westlich.",rev:"Hier ist die Lösung.",
 next:"Nächster Hinweis",solve:"Flasche enthüllen",solved:"Fall gelöst!",xr:"Du bist ein Wine Explorer!",xp:"Verdiente XP",badge:"Erstes Abzeichen",bname:"Wine Explorer",
 pass:"Mein Weinpass",stamp:"Neuer Stempel: {r}",nextM:"Nächste Mission",save:"Fortschritt speichern und weiter",guest:"Als Gast weiter",cont:"Weiter",
 toNext:"Noch {n} XP bis zum nächsten Level",soon:"Neue Fälle folgen bald",missions:"Deine Missionen",play:"Spielen",replay:"Nochmal spielen",done:"Gelöst",lvl:"Level",stamps:"{n} Stempel",
 c1n:"Der geheimnisvolle Weiße",c1g1:"Ich bin eine weiße Rebsorte, die überall auf der Welt wächst.",c1g2:"In kühlen Lagen schmecke ich nach grünem Apfel und Zitrone.",c1g3:"Ich bin eine der drei Hauptrebsorten der Champagne.",
 c1ge:"Chardonnay. Im kühlen Chablis frisch und ohne Holz.",c1ae:"Kühles Klima, kein Holz: grüne Früchte, Zitrus und eine steinige Note.",
 c1me:"Chablis ist der nördlichste Teil des Burgund, in Frankreich.",c1pe:"Seine hohe Säure liebt Meeresfrüchte: Chablis zu Austern ist ein Klassiker.",
 lv:"Der Jahrgang ist das Jahr, in dem die Trauben gelesen wurden.",c1lc:"In Frankreich gibt der Ort dem Wein den Namen: Chablis heißt Chardonnay.",c1w:"Chablis · Chardonnay · Burgund",
 c2n:"Der spanische Rote",c2g1:"Ich bin eine rote Rebsorte.",c2g2:"Ich schmecke nach Erdbeere, und Eichenfässer geben mir Vanille.",c2g3:"Ich bin Spaniens berühmteste rote Rebsorte.",
 c2ge:"Tempranillo, das Herz der Rioja.",c2ae:"Rote Früchte von der Traube; Vanille und Kokos aus amerikanischer Eiche.",c2me:"Die Rioja liegt im Norden Spaniens, am Fluss Ebro.",
 c2pe:"Tannine und Holz passen wunderbar zu Lammbraten.",c2lc:"In der Rioja heißt Reserva: mindestens 3 Jahre Reife, davon mindestens 1 im Eichenfass.",c2w:"Rioja Reserva · Tempranillo · Spanien",
 apple:"Grüner Apfel",lemon:"Zitrone",stone:"Nasser Stein",choc:"Schokolade",straw:"Erdbeere",bcur:"Schwarze Johannisbeere",van:"Vanille",coco:"Kokosnuss",grass:"Frisches Gras",
 oyst:"Austern",steak:"Gegrilltes Steak",cake:"Schokoladenkuchen",lamb:"Lammbraten",curry:"Scharfes Curry",sushi:"Sushi",salad:"Salat mit Ziegenkäse",tart:"Obsttarte",
 FR:"Frankreich",ES:"Spanien",IT:"Italien",DE:"Deutschland",PT:"Portugal",bgy:"Burgund",rio:"Rioja",chab:"Chablis"},
nl:{t:"Wine Detective",s:"Je eerste wijnavontuur",case:"Zaak {n}",story:"Er is een fles zonder etiket in de kelder aangekomen. Vind 5 aanwijzingen en los de zaak op!",go:"Open de zaak",
 k1:"Druif",k2:"Aroma's",k3:"Plaats",k4:"Gerecht",k5:"Etiket",
 q1:"Welke druif zit er in het glas?",more:"Nog een aanwijzing",q2:"Welke aroma's ruik je? Kies er {n}.",q3:"Waar is hij gemaakt? Tik op het land.",q4:"Waarbij zou je hem schenken?",
 q5v:"Tik op het oogstjaar.",q5c1:"De druif staat niet op het etiket! Tik op de aanwijzing die hem verraadt.",q5c2:"Tik op het woord dat zegt hoe lang hij gerijpt is.",
 ok1:"Elementair!",ok2:"Wat een neus!",ok3:"Raak!",ok4:"Bravo, detective!",no1:"Niet helemaal. Kijk nog eens!",
 dirN:"Probeer verder naar het noorden.",dirS:"Probeer verder naar het zuiden.",dirE:"Probeer verder naar het oosten.",dirW:"Probeer verder naar het westen.",rev:"Dit is het antwoord.",
 next:"Volgende aanwijzing",solve:"Onthul de fles",solved:"Zaak opgelost!",xr:"Je bent een Wine Explorer!",xp:"Verdiende XP",badge:"Eerste badge",bname:"Wine Explorer",
 pass:"Mijn wijnpaspoort",stamp:"Nieuwe stempel: {r}",nextM:"Volgende missie",save:"Voortgang opslaan en doorgaan",guest:"Doorgaan als gast",cont:"Doorgaan",
 toNext:"Nog {n} XP tot het volgende level",soon:"Binnenkort nieuwe zaken",missions:"Je missies",play:"Spelen",replay:"Opnieuw spelen",done:"Opgelost",lvl:"Level",stamps:"{n} stempels",
 c1n:"De mysterieuze witte",c1g1:"Ik ben een witte druif die over de hele wereld groeit.",c1g2:"In koele streken smaak ik naar groene appel en citroen.",c1g3:"Ik ben een van de drie belangrijkste druiven van de Champagne.",
 c1ge:"Chardonnay. In het koele Chablis fris en zonder hout.",c1ae:"Koel klimaat, geen hout: groen fruit, citrus en een steenachtige toets.",
 c1me:"Chablis is het noordelijkste deel van de Bourgogne, in Frankrijk.",c1pe:"Zijn hoge zuren houden van zeevruchten: Chablis met oesters is een klassieker.",
 lv:"Het oogstjaar is het jaar waarin de druiven geplukt zijn.",c1lc:"In Frankrijk geeft de plaats de wijn zijn naam: Chablis betekent Chardonnay.",c1w:"Chablis · Chardonnay · Bourgogne",
 c2n:"De Spaanse rode",c2g1:"Ik ben een blauwe druif.",c2g2:"Ik smaak naar aardbei, en eikenhouten vaten geven me vanille.",c2g3:"Ik ben de beroemdste blauwe druif van Spanje.",
 c2ge:"Tempranillo, het hart van de Rioja.",c2ae:"Rood fruit van de druif; vanille en kokos van Amerikaans eiken.",c2me:"De Rioja ligt in het noorden van Spanje, langs de rivier de Ebro.",
 c2pe:"Tannine en hout passen heerlijk bij geroosterd lamsvlees.",c2lc:"In de Rioja betekent Reserva minstens 3 jaar rijping, waarvan minstens 1 jaar op eiken vaten.",c2w:"Rioja Reserva · Tempranillo · Spanje",
 apple:"Groene appel",lemon:"Citroen",stone:"Natte steen",choc:"Chocolade",straw:"Aardbei",bcur:"Zwarte bes",van:"Vanille",coco:"Kokos",grass:"Vers gemaaid gras",
 oyst:"Oesters",steak:"Gegrilde steak",cake:"Chocoladetaart",lamb:"Geroosterd lam",curry:"Pittige curry",sushi:"Sushi",salad:"Salade met geitenkaas",tart:"Fruittaart",
 FR:"Frankrijk",ES:"Spanje",IT:"Italië",DE:"Duitsland",PT:"Portugal",bgy:"Bourgogne",rio:"Rioja",chab:"Chablis"},
pt:{t:"Wine Detective",s:"Sua primeira aventura no vinho",case:"Caso {n}",story:"Chegou à adega uma garrafa sem rótulo. Encontre 5 pistas e resolva o caso!",go:"Abrir o caso",
 k1:"Uva",k2:"Aromas",k3:"Lugar",k4:"Prato",k5:"Rótulo",
 q1:"Qual uva está na taça?",more:"Outra pista",q2:"Quais aromas você sente? Escolha {n}.",q3:"Onde ele foi feito? Toque no país.",q4:"Com o que você serviria?",
 q5v:"Toque no ano da safra.",q5c1:"A uva não está no rótulo! Toque na pista que a revela.",q5c2:"Toque na palavra que diz quanto tempo ele envelheceu.",
 ok1:"Elementar!",ok2:"Que nariz!",ok3:"Na mosca!",ok4:"Bravo, detetive!",no1:"Quase. Olhe de novo!",
 dirN:"Tente mais ao norte.",dirS:"Tente mais ao sul.",dirE:"Tente mais a leste.",dirW:"Tente mais a oeste.",rev:"Esta é a resposta.",
 next:"Próxima pista",solve:"Revelar a garrafa",solved:"Caso resolvido!",xr:"Você é um Wine Explorer!",xp:"XP ganhos",badge:"Primeiro emblema",bname:"Wine Explorer",
 pass:"Meu passaporte do vinho",stamp:"Novo carimbo: {r}",nextM:"Próxima missão",save:"Salvar meu progresso e continuar",guest:"Continuar como convidado",cont:"Continuar",
 toNext:"Faltam {n} XP para o próximo nível",soon:"Novos casos em breve",missions:"Suas missões",play:"Jogar",replay:"Jogar de novo",done:"Resolvido",lvl:"Nível",stamps:"{n} carimbos",
 c1n:"O branco misterioso",c1g1:"Sou uma uva branca cultivada no mundo todo.",c1g2:"Em lugares frios, tenho aromas de maçã verde e limão.",c1g3:"Sou uma das três principais uvas de Champagne.",
 c1ge:"Chardonnay. No frio Chablis, é vivo e sem madeira.",c1ae:"Clima frio e sem madeira: frutas verdes, cítricos e um toque de pedra.",
 c1me:"Chablis é a parte mais ao norte da Borgonha, na França.",c1pe:"Sua acidez alta adora frutos do mar: Chablis com ostras é um clássico.",
 lv:"A safra é o ano em que as uvas foram colhidas.",c1lc:"Na França, o lugar dá nome ao vinho: Chablis quer dizer Chardonnay.",c1w:"Chablis · Chardonnay · Borgonha",
 c2n:"O tinto espanhol",c2g1:"Sou uma uva tinta.",c2g2:"Tenho aromas de morango, e os barris de carvalho me dão baunilha.",c2g3:"Sou a uva tinta mais famosa da Espanha.",
 c2ge:"Tempranillo, o coração de Rioja.",c2ae:"Frutas vermelhas da uva; baunilha e coco do carvalho americano.",c2me:"Rioja fica no norte da Espanha, às margens do rio Ebro.",
 c2pe:"Seus taninos e a madeira combinam muito bem com cordeiro assado.",c2lc:"Em Rioja, Reserva significa pelo menos 3 anos de envelhecimento, pelo menos 1 deles em barril de carvalho.",c2w:"Rioja Reserva · Tempranillo · Espanha",
 apple:"Maçã verde",lemon:"Limão",stone:"Pedra molhada",choc:"Chocolate",straw:"Morango",bcur:"Cassis",van:"Baunilha",coco:"Coco",grass:"Grama cortada",
 oyst:"Ostras",steak:"Bife grelhado",cake:"Bolo de chocolate",lamb:"Cordeiro assado",curry:"Curry apimentado",sushi:"Sushi",salad:"Salada com queijo de cabra",tart:"Torta de frutas",
 FR:"França",ES:"Espanha",IT:"Itália",DE:"Alemanha",PT:"Portugal",bgy:"Borgonha",rio:"Rioja",chab:"Chablis"},
pl:{t:"Wine Detective",s:"Twoja pierwsza winna przygoda",case:"Sprawa {n}",story:"Do piwnicy trafiła butelka bez etykiety. Znajdź 5 wskazówek i rozwiąż sprawę!",go:"Otwórz sprawę",
 k1:"Szczep",k2:"Aromaty",k3:"Miejsce",k4:"Danie",k5:"Etykieta",
 q1:"Jaki szczep jest w kieliszku?",more:"Kolejna wskazówka",q2:"Jakie aromaty czujesz? Wybierz {n}.",q3:"Gdzie powstało? Dotknij kraju.",q4:"Do czego je podać?",
 q5v:"Dotknij roku zbioru.",q5c1:"Szczepu nie ma na etykiecie! Dotknij wskazówki, która go zdradza.",q5c2:"Dotknij słowa, które mówi, jak długo dojrzewało.",
 ok1:"Elementarne!",ok2:"Co za nos!",ok3:"W dziesiątkę!",ok4:"Brawo, detektywie!",no1:"Nie całkiem. Spójrz jeszcze raz!",
 dirN:"Szukaj dalej na północ.",dirS:"Szukaj dalej na południe.",dirE:"Szukaj dalej na wschód.",dirW:"Szukaj dalej na zachód.",rev:"Oto odpowiedź.",
 next:"Następna wskazówka",solve:"Odkryj butelkę",solved:"Sprawa rozwiązana!",xr:"Gratulacje, Wine Explorer!",xp:"Zdobyte XP",badge:"Pierwsza odznaka",bname:"Wine Explorer",
 pass:"Mój paszport wina",stamp:"Nowa pieczątka: {r}",nextM:"Następna misja",save:"Zapisz postępy i graj dalej",guest:"Kontynuuj jako gość",cont:"Dalej",
 toNext:"{n} XP do następnego poziomu",soon:"Wkrótce nowe sprawy",missions:"Twoje misje",play:"Graj",replay:"Zagraj ponownie",done:"Rozwiązana",lvl:"Poziom",stamps:"Pieczątki: {n}",
 c1n:"Tajemnicze białe",c1g1:"Jestem białym szczepem uprawianym na całym świecie.",c1g2:"W chłodnym klimacie pachnę zielonym jabłkiem i cytryną.",c1g3:"Jestem jednym z trzech głównych szczepów Szampanii.",
 c1ge:"Chardonnay. W chłodnym Chablis świeże i bez beczki.",c1ae:"Chłodny klimat i brak beczki: zielone owoce, cytrusy i nuta kamienia.",
 c1me:"Chablis to najbardziej wysunięta na północ część Burgundii, we Francji.",c1pe:"Wysoka kwasowość kocha owoce morza: Chablis z ostrygami to klasyka.",
 lv:"Rocznik to rok, w którym zebrano winogrona.",c1lc:"We Francji wino nosi nazwę miejsca: Chablis oznacza Chardonnay.",c1w:"Chablis · Chardonnay · Burgundia",
 c2n:"Hiszpańskie czerwone",c2g1:"Jestem czerwonym szczepem.",c2g2:"Pachnę truskawką, a dębowe beczki dają mi wanilię.",c2g3:"Jestem najsłynniejszym czerwonym szczepem Hiszpanii.",
 c2ge:"Tempranillo, serce Riojy.",c2ae:"Czerwone owoce z winogron; wanilia i kokos z amerykańskiego dębu.",c2me:"Rioja leży na północy Hiszpanii, nad rzeką Ebro.",
 c2pe:"Taniny i dąb świetnie pasują do pieczonej jagnięciny.",c2lc:"W Rioji Reserva oznacza co najmniej 3 lata dojrzewania, w tym co najmniej 1 rok w dębowej beczce.",c2w:"Rioja Reserva · Tempranillo · Hiszpania",
 apple:"Zielone jabłko",lemon:"Cytryna",stone:"Mokry kamień",choc:"Czekolada",straw:"Truskawka",bcur:"Czarna porzeczka",van:"Wanilia",coco:"Kokos",grass:"Skoszona trawa",
 oyst:"Ostrygi",steak:"Grillowany stek",cake:"Ciasto czekoladowe",lamb:"Pieczona jagnięcina",curry:"Ostre curry",sushi:"Sushi",salad:"Sałatka z kozim serem",tart:"Tarta z owocami",
 FR:"Francja",ES:"Hiszpania",IT:"Włochy",DE:"Niemcy",PT:"Portugalia",bgy:"Burgundia",rio:"Rioja",chab:"Chablis"},
el:{t:"Wine Detective",s:"Η πρώτη σου περιπέτεια στο κρασί",case:"Υπόθεση {n}",story:"Ένα μπουκάλι χωρίς ετικέτα έφτασε στο κελάρι. Βρες 5 στοιχεία και λύσε την υπόθεση!",go:"Άνοιξε την υπόθεση",
 k1:"Ποικιλία",k2:"Αρώματα",k3:"Τόπος",k4:"Πιάτο",k5:"Ετικέτα",
 q1:"Ποια ποικιλία είναι στο ποτήρι;",more:"Άλλο ένα στοιχείο",q2:"Ποια αρώματα μυρίζεις; Διάλεξε {n}.",q3:"Πού φτιάχτηκε; Πάτησε τη χώρα.",q4:"Με τι θα το σέρβιρες;",
 q5v:"Πάτησε τη χρονιά του τρύγου.",q5c1:"Η ποικιλία δεν γράφεται στην ετικέτα! Πάτησε το στοιχείο που την προδίδει.",q5c2:"Πάτησε τη λέξη που δείχνει πόσο καιρό παλαίωσε.",
 ok1:"Στοιχειώδες!",ok2:"Τι μύτη!",ok3:"Διάνα!",ok4:"Μπράβο, ντετέκτιβ!",no1:"Όχι ακριβώς. Κοίτα ξανά!",
 dirN:"Δοκίμασε πιο βόρεια.",dirS:"Δοκίμασε πιο νότια.",dirE:"Δοκίμασε πιο ανατολικά.",dirW:"Δοκίμασε πιο δυτικά.",rev:"Ορίστε η απάντηση.",
 next:"Επόμενο στοιχείο",solve:"Αποκάλυψε το μπουκάλι",solved:"Η υπόθεση λύθηκε!",xr:"Είσαι Wine Explorer!",xp:"XP που κέρδισες",badge:"Πρώτο σήμα",bname:"Wine Explorer",
 pass:"Το διαβατήριο κρασιού μου",stamp:"Νέα σφραγίδα: {r}",nextM:"Επόμενη αποστολή",save:"Αποθήκευση προόδου και συνέχεια",guest:"Συνέχεια ως επισκέπτης",cont:"Συνέχεια",
 toNext:"{n} XP για το επόμενο επίπεδο",soon:"Σύντομα νέες υποθέσεις",missions:"Οι αποστολές σου",play:"Παίξε",replay:"Παίξε ξανά",done:"Λύθηκε",lvl:"Επίπεδο",stamps:"{n} σφραγίδες",
 c1n:"Το μυστηριώδες λευκό",c1g1:"Είμαι λευκή ποικιλία που καλλιεργείται σε όλο τον κόσμο.",c1g2:"Σε δροσερά μέρη έχω αρώματα πράσινου μήλου και λεμονιού.",c1g3:"Είμαι μία από τις τρεις κύριες ποικιλίες της Καμπανίας.",
 c1ge:"Chardonnay. Στο δροσερό Chablis είναι ζωηρό και χωρίς βαρέλι.",c1ae:"Δροσερό κλίμα, χωρίς βαρέλι: πράσινα φρούτα, εσπεριδοειδή και μια νότα πέτρας.",
 c1me:"Το Chablis είναι το βορειότερο κομμάτι της Βουργουνδίας, στη Γαλλία.",c1pe:"Η υψηλή οξύτητά του αγαπά τα θαλασσινά: Chablis με στρείδια, κλασικός συνδυασμός.",
 lv:"Η σοδειά είναι η χρονιά που τρυγήθηκαν τα σταφύλια.",c1lc:"Στη Γαλλία ο τόπος δίνει το όνομα στο κρασί: Chablis σημαίνει Chardonnay.",c1w:"Chablis · Chardonnay · Βουργουνδία",
 c2n:"Το ισπανικό κόκκινο",c2g1:"Είμαι ερυθρή ποικιλία.",c2g2:"Έχω αρώματα φράουλας, και τα δρύινα βαρέλια μου δίνουν βανίλια.",c2g3:"Είμαι η πιο διάσημη ερυθρή ποικιλία της Ισπανίας.",
 c2ge:"Tempranillo, η καρδιά της Ριόχα.",c2ae:"Κόκκινα φρούτα από το σταφύλι· βανίλια και καρύδα από την αμερικανική δρυ.",c2me:"Η Ριόχα βρίσκεται στη βόρεια Ισπανία, κοντά στον ποταμό Έμπρο.",
 c2pe:"Οι τανίνες και το βαρέλι ταιριάζουν υπέροχα με ψητό αρνί.",c2lc:"Στη Ριόχα, Reserva σημαίνει τουλάχιστον 3 χρόνια παλαίωση, τουλάχιστον το 1 σε δρύινο βαρέλι.",c2w:"Rioja Reserva · Tempranillo · Ισπανία",
 apple:"Πράσινο μήλο",lemon:"Λεμόνι",stone:"Βρεγμένη πέτρα",choc:"Σοκολάτα",straw:"Φράουλα",bcur:"Μαύρο φραγκοστάφυλο",van:"Βανίλια",coco:"Καρύδα",grass:"Κομμένο χορτάρι",
 oyst:"Στρείδια",steak:"Μπριζόλα στη σχάρα",cake:"Κέικ σοκολάτας",lamb:"Ψητό αρνί",curry:"Πικάντικο κάρι",sushi:"Σούσι",salad:"Σαλάτα με κατσικίσιο τυρί",tart:"Τάρτα φρούτων",
 FR:"Γαλλία",ES:"Ισπανία",IT:"Ιταλία",DE:"Γερμανία",PT:"Πορτογαλία",bgy:"Βουργουνδία",rio:"Ριόχα",chab:"Chablis"},
ja:{t:"Wine Detective",s:"はじめてのワイン冒険",case:"事件 {n}",story:"ラベルのないボトルがセラーに届きました。5つの手がかりを見つけて事件を解決しよう!",go:"捜査開始",
 k1:"品種",k2:"香り",k3:"産地",k4:"料理",k5:"ラベル",
 q1:"グラスの中のブドウ品種は?",more:"もうひとつ手がかり",q2:"どんな香りがする? {n}つ選んでね。",q3:"どこで造られた? 国をタップしてね。",q4:"どんな料理に合わせる?",
 q5v:"収穫の年をタップしてね。",q5c1:"ラベルにブドウ品種が書いていない! 品種がわかる手がかりをタップしてね。",q5c2:"どれくらい熟成したかがわかる言葉をタップしてね。",
 ok1:"初歩的なことさ!",ok2:"いい鼻してる!",ok3:"大正解!",ok4:"お見事、名探偵!",no1:"おしい! もう一度よく見て!",
 dirN:"もっと北かも。",dirS:"もっと南かも。",dirE:"もっと東かも。",dirW:"もっと西かも。",rev:"答えはこちら。",
 next:"次の手がかり",solve:"ボトルの正体を見る",solved:"事件解決!",xr:"あなたは Wine Explorer!",xp:"獲得XP",badge:"はじめてのバッジ",bname:"Wine Explorer",
 pass:"ワインパスポート",stamp:"新しいスタンプ:{r}",nextM:"次のミッション",save:"進み具合を保存して続ける",guest:"ゲストとして続ける",cont:"続ける",
 toNext:"次のレベルまで {n} XP",soon:"新しい事件を準備中",missions:"ミッション",play:"プレイ",replay:"もう一度プレイ",done:"解決済み",lvl:"レベル",stamps:"スタンプ {n} 個",
 c1n:"謎の白ワイン",c1g1:"世界中で栽培されている白ブドウだよ。",c1g2:"冷涼な産地では青リンゴやレモンの香り。",c1g3:"シャンパーニュの3つの主要品種のひとつ。",
 c1ge:"シャルドネ。冷涼なシャブリでは樽を使わず、すっきり爽やか。",c1ae:"冷涼な気候で樽なし:青い果実、柑橘、そして石のようなニュアンス。",
 c1me:"シャブリはフランス・ブルゴーニュ最北の産地。",c1pe:"高い酸味は魚介と好相性:シャブリと牡蠣は定番の組み合わせ。",
 lv:"ヴィンテージはブドウを収穫した年のこと。",c1lc:"フランスでは産地名がワインの名前:シャブリといえばシャルドネ。",c1w:"シャブリ · シャルドネ · ブルゴーニュ",
 c2n:"スペインの赤",c2g1:"黒ブドウだよ。",c2g2:"イチゴの香りがあって、オーク樽からバニラの香りも。",c2g3:"スペインでいちばん有名な黒ブドウ。",
 c2ge:"テンプラニーリョ、リオハの主役。",c2ae:"赤い果実はブドウから、バニラとココナッツはアメリカンオークから。",c2me:"リオハはスペイン北部、エブロ川沿いの産地。",
 c2pe:"タンニンと樽の風味は仔羊のローストにぴったり。",c2lc:"リオハのレセルバは最低3年の熟成、そのうち1年以上はオーク樽。",c2w:"リオハ・レセルバ · テンプラニーリョ · スペイン",
 apple:"青リンゴ",lemon:"レモン",stone:"濡れた石",choc:"チョコレート",straw:"イチゴ",bcur:"カシス",van:"バニラ",coco:"ココナッツ",grass:"刈りたての草",
 oyst:"牡蠣",steak:"グリルステーキ",cake:"チョコレートケーキ",lamb:"仔羊のロースト",curry:"辛いカレー",sushi:"寿司",salad:"シェーヴルのサラダ",tart:"フルーツタルト",
 FR:"フランス",ES:"スペイン",IT:"イタリア",DE:"ドイツ",PT:"ポルトガル",bgy:"ブルゴーニュ",rio:"リオハ",chab:"シャブリ"},
ko:{t:"Wine Detective",s:"나의 첫 와인 모험",case:"사건 {n}",story:"라벨 없는 병 하나가 셀러에 도착했어요. 단서 5개를 찾아 사건을 해결하세요!",go:"수사 시작",
 k1:"품종",k2:"향",k3:"산지",k4:"요리",k5:"라벨",
 q1:"잔 속의 포도 품종은?",more:"단서 하나 더",q2:"어떤 향이 나나요? {n}개를 고르세요.",q3:"어디서 만들었을까요? 나라를 탭하세요.",q4:"어떤 요리와 함께 낼까요?",
 q5v:"수확한 해를 탭하세요.",q5c1:"라벨에 품종이 없어요! 품종을 알려 주는 단서를 탭하세요.",q5c2:"얼마나 숙성했는지 알려 주는 단어를 탭하세요.",
 ok1:"기본이죠!",ok2:"코가 예리하네요!",ok3:"정확해요!",ok4:"훌륭해요, 탐정님!",no1:"아깝다! 다시 한번 보세요!",
 dirN:"더 북쪽이에요.",dirS:"더 남쪽이에요.",dirE:"더 동쪽이에요.",dirW:"더 서쪽이에요.",rev:"정답은 이거예요.",
 next:"다음 단서",solve:"병의 정체 공개",solved:"사건 해결!",xr:"당신은 Wine Explorer!",xp:"획득한 XP",badge:"첫 배지",bname:"Wine Explorer",
 pass:"나의 와인 여권",stamp:"새 스탬프: {r}",nextM:"다음 미션",save:"진행 상황 저장하고 계속하기",guest:"게스트로 계속하기",cont:"계속하기",
 toNext:"다음 레벨까지 {n} XP",soon:"새 사건이 곧 공개돼요",missions:"나의 미션",play:"플레이",replay:"다시 플레이",done:"해결",lvl:"레벨",stamps:"스탬프 {n}개",
 c1n:"수수께끼의 화이트",c1g1:"전 세계에서 재배되는 청포도 품종이에요.",c1g2:"서늘한 곳에서는 풋사과와 레몬 향이 나요.",c1g3:"샴페인의 3대 주요 품종 중 하나예요.",
 c1ge:"샤르도네. 서늘한 샤블리에서는 오크 없이 상큼해요.",c1ae:"서늘한 기후, 오크 없음: 푸른 과일, 시트러스, 돌 같은 뉘앙스.",
 c1me:"샤블리는 프랑스 부르고뉴의 가장 북쪽 지역이에요.",c1pe:"높은 산도는 해산물과 잘 어울려요. 샤블리와 굴은 클래식 조합이에요.",
 lv:"빈티지는 포도를 수확한 해예요.",c1lc:"프랑스에서는 산지 이름이 와인 이름이에요. 샤블리는 곧 샤르도네예요.",c1w:"샤블리 · 샤르도네 · 부르고뉴",
 c2n:"스페인의 레드",c2g1:"적포도 품종이에요.",c2g2:"딸기 향이 나고, 오크통이 바닐라 향을 더해 줘요.",c2g3:"스페인에서 가장 유명한 적포도 품종이에요.",
 c2ge:"템프라니요, 리오하의 심장.",c2ae:"붉은 과일은 포도에서, 바닐라와 코코넛은 아메리칸 오크에서.",c2me:"리오하는 스페인 북부, 에브로강을 따라 자리해요.",
 c2pe:"타닌과 오크 풍미는 양고기 구이와 잘 어울려요.",c2lc:"리오하에서 레세르바는 최소 3년 숙성, 그중 최소 1년은 오크통 숙성이라는 뜻이에요.",c2w:"리오하 레세르바 · 템프라니요 · 스페인",
 apple:"풋사과",lemon:"레몬",stone:"젖은 돌",choc:"초콜릿",straw:"딸기",bcur:"블랙커런트",van:"바닐라",coco:"코코넛",grass:"갓 벤 풀",
 oyst:"굴",steak:"그릴 스테이크",cake:"초콜릿 케이크",lamb:"양고기 구이",curry:"매운 커리",sushi:"초밥",salad:"염소 치즈 샐러드",tart:"과일 타르트",
 FR:"프랑스",ES:"스페인",IT:"이탈리아",DE:"독일",PT:"포르투갈",bgy:"부르고뉴",rio:"리오하",chab:"샤블리"},
"zh-hant":{t:"Wine Detective",s:"你的第一場葡萄酒冒險",case:"案件 {n}",story:"酒窖收到一瓶沒有酒標的酒。找出 5 條線索,破解這個案件!",go:"開始調查",
 k1:"品種",k2:"香氣",k3:"產地",k4:"料理",k5:"酒標",
 q1:"杯中是哪個葡萄品種?",more:"再一條線索",q2:"你聞到哪些香氣?選 {n} 個。",q3:"它在哪裡釀造?點選國家。",q4:"你會搭配什麼料理?",
 q5v:"點選採收的年份。",q5c1:"酒標上沒寫品種!點選洩露品種的線索。",q5c2:"點選說明熟成多久的那個字。",
 ok1:"這很基本!",ok2:"好鼻子!",ok3:"完全正確!",ok4:"太厲害了,偵探!",no1:"差一點!再仔細看看!",
 dirN:"再往北一點。",dirS:"再往南一點。",dirE:"再往東一點。",dirW:"再往西一點。",rev:"答案在這裡。",
 next:"下一條線索",solve:"揭曉這瓶酒",solved:"破案了!",xr:"你是 Wine Explorer!",xp:"獲得的 XP",badge:"第一枚徽章",bname:"Wine Explorer",
 pass:"我的葡萄酒護照",stamp:"新印章:{r}",nextM:"下一個任務",save:"儲存進度並繼續",guest:"以訪客身分繼續",cont:"繼續",
 toNext:"距離下一級還差 {n} XP",soon:"新案件即將推出",missions:"你的任務",play:"開始玩",replay:"再玩一次",done:"已破案",lvl:"等級",stamps:"{n} 枚印章",
 c1n:"神秘白葡萄酒",c1g1:"我是種植在世界各地的白葡萄。",c1g2:"在涼爽的產區,我有青蘋果和檸檬的香氣。",c1g3:"我是香檳的三大主要品種之一。",
 c1ge:"夏多內。在涼爽的夏布利,它清新爽脆、不過桶。",c1ae:"涼爽氣候、不過桶:青色水果、柑橘,還有一絲礦石氣息。",
 c1me:"夏布利是法國布根地最北邊的產區。",c1pe:"高酸度最愛海鮮:夏布利配生蠔是經典組合。",
 lv:"年份就是葡萄採收的那一年。",c1lc:"在法國,產地就是酒名:夏布利就代表夏多內。",c1w:"夏布利 · 夏多內 · 布根地",
 c2n:"西班牙紅酒",c2g1:"我是紅葡萄品種。",c2g2:"我有草莓的香氣,橡木桶還為我帶來香草味。",c2g3:"我是西班牙最有名的紅葡萄品種。",
 c2ge:"田帕尼優,利奧哈的靈魂。",c2ae:"紅色水果來自葡萄;香草和椰子來自美國橡木桶。",c2me:"利奧哈位於西班牙北部,沿著埃布羅河。",
 c2pe:"單寧和橡木風味最適合搭配烤羊肉。",c2lc:"在利奧哈,Reserva 代表至少熟成 3 年,其中至少 1 年在橡木桶中。",c2w:"利奧哈 Reserva · 田帕尼優 · 西班牙",
 apple:"青蘋果",lemon:"檸檬",stone:"濕石頭",choc:"巧克力",straw:"草莓",bcur:"黑醋栗",van:"香草",coco:"椰子",grass:"剛割過的草",
 oyst:"生蠔",steak:"炭烤牛排",cake:"巧克力蛋糕",lamb:"烤羊肉",curry:"辣咖哩",sushi:"壽司",salad:"山羊乳酪沙拉",tart:"水果塔",
 FR:"法國",ES:"西班牙",IT:"義大利",DE:"德國",PT:"葡萄牙",bgy:"布根地",rio:"利奧哈",chab:"夏布利"},
tr:{t:"Wine Detective",s:"İlk şarap maceran",case:"Dosya {n}",story:"Mahzene etiketsiz bir şişe geldi. 5 ipucu bul ve dosyayı çöz!",go:"Dosyayı aç",
 k1:"Üzüm",k2:"Aromalar",k3:"Yer",k4:"Yemek",k5:"Etiket",
 q1:"Kadehteki üzüm hangisi?",more:"Bir ipucu daha",q2:"Hangi aromaları alıyorsun? {n} tane seç.",q3:"Nerede yapıldı? Ülkeye dokun.",q4:"Yanında ne servis ederdin?",
 q5v:"Hasat yılına dokun.",q5c1:"Üzüm etikette yazmıyor! Onu ele veren ipucuna dokun.",q5c2:"Ne kadar yıllandığını söyleyen kelimeye dokun.",
 ok1:"Çok basit!",ok2:"Ne burun ama!",ok3:"Tam isabet!",ok4:"Bravo, dedektif!",no1:"Tam değil. Bir daha bak!",
 dirN:"Biraz daha kuzeyde dene.",dirS:"Biraz daha güneyde dene.",dirE:"Biraz daha doğuda dene.",dirW:"Biraz daha batıda dene.",rev:"İşte cevap.",
 next:"Sonraki ipucu",solve:"Şişeyi ortaya çıkar",solved:"Dosya çözüldü!",xr:"Artık bir Wine Explorer'sın!",xp:"Kazanılan XP",badge:"İlk rozet",bname:"Wine Explorer",
 pass:"Şarap pasaportum",stamp:"Yeni damga: {r}",nextM:"Sonraki görev",save:"İlerlememi kaydet ve devam et",guest:"Misafir olarak devam et",cont:"Devam et",
 toNext:"Sonraki seviyeye {n} XP",soon:"Yeni dosyalar yakında",missions:"Görevlerin",play:"Oyna",replay:"Tekrar oyna",done:"Çözüldü",lvl:"Seviye",stamps:"{n} damga",
 c1n:"Gizemli beyaz",c1g1:"Dünyanın her yerinde yetiştirilen beyaz bir üzümüm.",c1g2:"Serin yerlerde yeşil elma ve limon kokarım.",c1g3:"Şampanya'nın üç ana üzümünden biriyim.",
 c1ge:"Chardonnay. Serin Chablis'de canlı ve meşesiz.",c1ae:"Serin iklim, meşe yok: yeşil meyveler, narenciye ve taşsı bir not.",
 c1me:"Chablis, Fransa'da Burgonya'nın en kuzeydeki bölgesidir.",c1pe:"Yüksek asitliği deniz ürünlerini sever: Chablis ve istiridye bir klasiktir.",
 lv:"Rekolte, üzümlerin hasat edildiği yıldır.",c1lc:"Fransa'da şaraba adını yer verir: Chablis, Chardonnay demektir.",c1w:"Chablis · Chardonnay · Burgonya",
 c2n:"İspanyol kırmızısı",c2g1:"Siyah bir üzümüm.",c2g2:"Çilek kokarım, meşe fıçılar da bana vanilya katar.",c2g3:"İspanya'nın en ünlü kırmızı şarap üzümüyüm.",
 c2ge:"Tempranillo, Rioja'nın kalbi.",c2ae:"Kırmızı meyveler üzümden; vanilya ve hindistancevizi Amerikan meşesinden.",c2me:"Rioja, İspanya'nın kuzeyinde, Ebro Nehri boyunca uzanır.",
 c2pe:"Tanenleri ve meşesi kuzu fırınla harika gider.",c2lc:"Rioja'da Reserva, en az 1'i meşe fıçıda olmak üzere en az 3 yıl yıllanma demektir.",c2w:"Rioja Reserva · Tempranillo · İspanya",
 apple:"Yeşil elma",lemon:"Limon",stone:"Islak taş",choc:"Çikolata",straw:"Çilek",bcur:"Frenk üzümü",van:"Vanilya",coco:"Hindistancevizi",grass:"Biçilmiş çimen",
 oyst:"İstiridye",steak:"Izgara biftek",cake:"Çikolatalı kek",lamb:"Kuzu fırın",curry:"Acılı köri",sushi:"Suşi",salad:"Keçi peynirli salata",tart:"Meyveli tart",
 FR:"Fransa",ES:"İspanya",IT:"İtalya",DE:"Almanya",PT:"Portekiz",bgy:"Burgonya",rio:"Rioja",chab:"Chablis"},
th:{t:"Wine Detective",s:"การผจญภัยในโลกไวน์ครั้งแรกของคุณ",case:"คดีที่ {n}",story:"มีขวดไวน์ไม่มีฉลากมาถึงห้องเก็บไวน์ หาเบาะแส 5 อย่างแล้วไขคดีนี้ให้ได้!",go:"เปิดคดี",
 k1:"องุ่น",k2:"กลิ่น",k3:"แหล่งผลิต",k4:"อาหาร",k5:"ฉลาก",
 q1:"องุ่นในแก้วคือพันธุ์ไหน?",more:"ขอเบาะแสเพิ่ม",q2:"ได้กลิ่นอะไรบ้าง? เลือก {n} อย่าง",q3:"ผลิตที่ไหน? แตะที่ประเทศ",q4:"จะเสิร์ฟคู่กับอาหารอะไร?",
 q5v:"แตะปีที่เก็บเกี่ยว",q5c1:"ฉลากไม่ได้บอกพันธุ์องุ่น! แตะเบาะแสที่เผยให้รู้",q5c2:"แตะคำที่บอกว่าบ่มนานแค่ไหน",
 ok1:"ง่ายนิดเดียว!",ok2:"จมูกดีมาก!",ok3:"ถูกต้องเป๊ะ!",ok4:"เยี่ยมมาก นักสืบ!",no1:"เกือบแล้ว ลองดูอีกที!",
 dirN:"ลองไปทางเหนืออีกหน่อย",dirS:"ลองไปทางใต้อีกหน่อย",dirE:"ลองไปทางตะวันออกอีกหน่อย",dirW:"ลองไปทางตะวันตกอีกหน่อย",rev:"นี่คือคำตอบ",
 next:"เบาะแสถัดไป",solve:"เปิดเผยขวดไวน์",solved:"ไขคดีสำเร็จ!",xr:"คุณคือ Wine Explorer!",xp:"XP ที่ได้รับ",badge:"เหรียญตราแรก",bname:"Wine Explorer",
 pass:"พาสปอร์ตไวน์ของฉัน",stamp:"ตราประทับใหม่: {r}",nextM:"ภารกิจถัดไป",save:"บันทึกความคืบหน้าแล้วไปต่อ",guest:"ไปต่อแบบผู้เยี่ยมชม",cont:"ไปต่อ",
 toNext:"อีก {n} XP ถึงเลเวลถัดไป",soon:"คดีใหม่เร็ว ๆ นี้",missions:"ภารกิจของคุณ",play:"เล่น",replay:"เล่นอีกครั้ง",done:"ไขแล้ว",lvl:"เลเวล",stamps:"{n} ตราประทับ",
 c1n:"ไวน์ขาวปริศนา",c1g1:"ฉันเป็นองุ่นขาวที่ปลูกกันทั่วโลก",c1g2:"ในที่อากาศเย็น ฉันมีกลิ่นแอปเปิลเขียวและเลมอน",c1g3:"ฉันเป็นหนึ่งในสามองุ่นหลักของแชมเปญ",
 c1ge:"Chardonnay ใน Chablis ที่อากาศเย็น สดชื่นและไม่ผ่านถังโอ๊ก",c1ae:"อากาศเย็น ไม่ผ่านโอ๊ก: ผลไม้สีเขียว ส้มและมะนาว และกลิ่นหิน",
 c1me:"Chablis เป็นส่วนที่อยู่เหนือสุดของเบอร์กันดี ในฝรั่งเศส",c1pe:"ความเปรี้ยวสูงเข้ากับอาหารทะเล: Chablis คู่หอยนางรมคือคู่คลาสสิก",
 lv:"วินเทจคือปีที่เก็บเกี่ยวองุ่น",c1lc:"ในฝรั่งเศส ชื่อแหล่งผลิตคือชื่อไวน์: Chablis หมายถึง Chardonnay",c1w:"Chablis · Chardonnay · เบอร์กันดี",
 c2n:"ไวน์แดงสเปน",c2g1:"ฉันเป็นองุ่นแดง",c2g2:"ฉันมีกลิ่นสตรอว์เบอร์รี และถังโอ๊กให้กลิ่นวานิลลา",c2g3:"ฉันเป็นองุ่นแดงที่มีชื่อเสียงที่สุดของสเปน",
 c2ge:"Tempranillo หัวใจของ Rioja",c2ae:"ผลไม้แดงมาจากองุ่น ส่วนวานิลลาและมะพร้าวมาจากโอ๊กอเมริกัน",c2me:"Rioja อยู่ทางเหนือของสเปน ริมแม่น้ำเอโบร",
 c2pe:"แทนนินและกลิ่นโอ๊กเข้ากันดีกับเนื้อแกะอบ",c2lc:"ใน Rioja คำว่า Reserva หมายถึงบ่มอย่างน้อย 3 ปี โดยอยู่ในถังโอ๊กอย่างน้อย 1 ปี",c2w:"Rioja Reserva · Tempranillo · สเปน",
 apple:"แอปเปิลเขียว",lemon:"เลมอน",stone:"หินเปียก",choc:"ช็อกโกแลต",straw:"สตรอว์เบอร์รี",bcur:"แบล็กเคอร์แรนต์",van:"วานิลลา",coco:"มะพร้าว",grass:"หญ้าตัดใหม่",
 oyst:"หอยนางรม",steak:"สเต๊กย่าง",cake:"เค้กช็อกโกแลต",lamb:"เนื้อแกะอบ",curry:"แกงกะหรี่รสเผ็ด",sushi:"ซูชิ",salad:"สลัดชีสนมแพะ",tart:"ทาร์ตผลไม้",
 FR:"ฝรั่งเศส",ES:"สเปน",IT:"อิตาลี",DE:"เยอรมนี",PT:"โปรตุเกส",bgy:"เบอร์กันดี",rio:"Rioja",chab:"Chablis"}
};
TX["es-ar"]=Object.assign({},TX.es,{story:"Llegó a la bodega una botella sin etiqueta. ¡Encontrá 5 pistas para resolver el caso!",
 q2:"¿Qué aromas sentís? Elegí {n}.",q3:"¿Dónde se elaboró? Tocá el país.",q5v:"Tocá el año de la cosecha.",q5c1:"¡La uva no figura en la etiqueta! Tocá la pista que la delata.",q5c2:"Tocá la palabra que dice cuánto tiempo envejeció.",
 no1:"No del todo. ¡Mirá otra vez!",dirN:"Probá más al norte.",dirS:"Probá más al sur.",dirE:"Probá más al este.",dirW:"Probá más al oeste.",
 xr:"¡Sos un Wine Explorer!",save:"Guardar mi progreso y seguir",guest:"Seguir como invitado",cont:"Seguir",soon:"Muy pronto, nuevos casos",replay:"Jugar de nuevo",
 c1g2:"En climas frescos tengo aromas a manzana verde y limón.",c1ge:"Chardonnay. En el fresco Chablis es vivaz y sin madera.",c1pe:"Su acidez alta ama los mariscos: Chablis con ostras es un clásico.",
 lv:"La cosecha es el año en que se recolectó la uva.",c1lc:"En Francia, el lugar le da nombre al vino: Chablis quiere decir Chardonnay.",
 c2g2:"Tengo aromas a frutilla, y las barricas de roble me dan vainilla.",c2pe:"Sus taninos y su madera son ideales con el cordero asado.",
 straw:"Frutilla",bcur:"Casis",grass:"Pasto cortado",steak:"Bife a la parrilla",cake:"Torta de chocolate",salad:"Ensalada con queso de cabra"});
/* grape names in the scripts where wine lovers read them that way */
const GN={ja:{Chardonnay:"シャルドネ",Riesling:"リースリング","Sauvignon Blanc":"ソーヴィニヨン・ブラン","Chenin Blanc":"シュナン・ブラン",Tempranillo:"テンプラニーリョ",Merlot:"メルロ","Pinot Noir":"ピノ・ノワール","Cabernet Sauvignon":"カベルネ・ソーヴィニヨン"},
 ko:{Chardonnay:"샤르도네",Riesling:"리슬링","Sauvignon Blanc":"소비뇽 블랑","Chenin Blanc":"슈냉 블랑",Tempranillo:"템프라니요",Merlot:"메를로","Pinot Noir":"피노 누아","Cabernet Sauvignon":"카베르네 소비뇽"},
 "zh-hant":{Chardonnay:"夏多內",Riesling:"麗絲玲","Sauvignon Blanc":"白蘇維濃","Chenin Blanc":"白梢楠",Tempranillo:"田帕尼優",Merlot:"梅洛","Pinot Noir":"黑皮諾","Cabernet Sauvignon":"卡本內蘇維濃"}};
const WL=()=>{ const l=typeof lang==="string"?lang:"en"; return TX[l]?l:"en"; };
Object.entries({"en": "Too easy? Move up a level", "it": "Troppo facile? Passa al livello superiore", "fr": "Trop facile ? Passez au niveau supérieur", "es": "¿Demasiado fácil? Sube de nivel", "es-ar": "¿Muy fácil? Subí de nivel", "de": "Zu leicht? Eine Stufe höher", "nl": "Te makkelijk? Ga een niveau omhoog", "el": "Πολύ εύκολο; Ανέβα επίπεδο", "ja": "簡単すぎた？ レベルを上げよう", "ko": "너무 쉬웠나요? 레벨 올리기", "zh-hant": "太簡單了？提升難度", "pt": "Fácil demais? Suba de nível", "tr": "Çok mu kolaydı? Seviye atla", "th": "ง่ายไปไหม? เลื่อนระดับขึ้น", "pl": "Za łatwe? Przejdź poziom wyżej"}).forEach(([l,v])=>{ if(TX[l]) TX[l].up=v; });
/* spirits, sake and beer cases (3 Cognac, 4 Junmai Daiginjo, 5 Hefeweizen): every language of the app */
Object.entries({"en":{"k1x":"Source","q1_spirits":"What is it distilled from?","q1_sake":"What is it brewed from?","q1_beer":"Which grain makes it special?","q5a":"Tap the alcohol strength.","xr_spirits":"You're a Spirits Explorer!","xr_sake":"You're a Sake Explorer!","xr_beer":"You're a Beer Explorer!","rmGrape":"Grapes","rmBarley":"Barley","rmCane":"Sugar cane","rmAgave":"Agave","rmRice":"Rice","rmPotato":"Sweet potato","rmWheat":"Wheat","rmOats":"Oats","rmRye":"Rye","caram":"Caramel","apric":"Dried apricot","melon":"Melon","pear":"Pear","flower":"White flowers","smoke":"Smoke","banana":"Banana","clove":"Clove","bread":"Bread","coffee":"Coffee","dchoc":"Dark chocolate","pretz":"White sausage and pretzel","cog":"Cognac","nii":"Niigata","bay":"Bavaria","muc":"Munich","JP":"Japan","CN":"China","KR":"South Korea","TH":"Thailand","c3n":"The amber spirit","c3w":"Cognac VSOP · Grapes · France","c3g1":"I'm distilled twice in copper pot stills.","c3g2":"I rest for years in French oak casks.","c3g3":"Before I'm distilled, I'm a light, sharp white wine.","c3ge":"Grapes! Cognac is a brandy: white wine, mostly from Ugni Blanc, distilled and aged in oak.","c3ae":"Years in oak bring vanilla and caramel; the grapes leave dried fruit, like apricot.","c3me":"Cognac is a town in western France, north of Bordeaux.","c3pe":"Its warmth and sweet oak notes are lovely with dark chocolate.","c3la":"Spirits are strong: Cognac has at least 40% alcohol, about three times a wine.","c3lc":"VSOP means at least 4 years in oak. VS is at least 2 years, XO at least 10.","q5c3":"Tap the letters that tell you it aged at least 4 years.","c4n":"The crystal-clear mystery","c4w":"Junmai Daiginjo · Rice · Japan","c4g1":"I'm crystal clear, with about 15% alcohol.","c4g2":"A mould called kōji turns my starch into sugar.","c4g3":"I come from Japan, and my grains are polished before brewing.","c4ge":"Rice! Sake is brewed from polished rice, water, kōji and yeast.","c4ae":"Highly polished rice and a slow, cool fermentation give fruity, floral aromas. No oak, so no vanilla.","c4me":"Niigata, on Japan's snowy northwest coast, is famous for light, dry sake.","c4pe":"Delicate and fruity: perfect with sushi and sashimi.","c4la":"Sake usually has 15–16% alcohol, a little more than most wines.","c4lc":"Seimai buai 50%: only half of each grain is left after polishing. Daiginjo must keep 50% or less.","q5c4":"Tap the number that shows how much of each rice grain is left after polishing.","c5n":"The hazy blonde","c5w":"Hefeweizen · Wheat · Germany","c5g1":"I'm golden and cloudy, with a tall, fluffy head of foam.","c5g2":"My yeast gives me aromas of banana and clove.","c5g3":"In German, my name means “yeast” and “wheat”.","c5ge":"Wheat! In a German wheat beer, at least half of the malt is wheat malt.","c5ae":"Wheat beer yeast makes banana and clove aromas; the malt adds a bready note.","c5me":"Wheat beer is a Bavarian classic: in Munich it's served in tall, curvy glasses.","c5pe":"In Bavaria it's a classic with white sausages and a pretzel, even at breakfast.","c5la":"Most beers have 4 to 6% alcohol: about half as much as a wine.","c5lc":"Hefe means yeast: it isn't filtered out, so the beer is naturally cloudy (naturtrüb).","q5c5":"Tap a word that tells you the yeast is still in the bottle."},"it":{"k1x":"Origine","q1_spirits":"Da cosa viene distillato?","q1_sake":"Con che cosa è fatto?","q1_beer":"Quale cereale la rende speciale?","q5a":"Tocca la gradazione alcolica.","xr_spirits":"Sei uno Spirits Explorer!","xr_sake":"Sei un Sake Explorer!","xr_beer":"Sei un Beer Explorer!","rmGrape":"Uva","rmBarley":"Orzo","rmCane":"Canna da zucchero","rmAgave":"Agave","rmRice":"Riso","rmPotato":"Patata dolce","rmWheat":"Frumento","rmOats":"Avena","rmRye":"Segale","caram":"Caramello","apric":"Albicocca secca","melon":"Melone","pear":"Pera","flower":"Fiori bianchi","smoke":"Fumo","banana":"Banana","clove":"Chiodi di garofano","bread":"Pane","coffee":"Caffè","dchoc":"Cioccolato fondente","pretz":"Würstel bianchi e brezel","cog":"Cognac","nii":"Niigata","bay":"Baviera","muc":"Monaco di Baviera","JP":"Giappone","CN":"Cina","KR":"Corea del Sud","TH":"Thailandia","c3n":"Il distillato ambrato","c3w":"Cognac VSOP · Uva · Francia","c3g1":"Vengo distillato due volte in alambicchi di rame.","c3g2":"Riposo per anni in botti di rovere francese.","c3g3":"Prima di essere distillato, sono un vino bianco leggero e acido.","c3ge":"Uva! Il Cognac è un brandy: vino bianco, soprattutto da Ugni Blanc, distillato e invecchiato in rovere.","c3ae":"Gli anni in rovere portano vaniglia e caramello; l'uva lascia note di frutta essiccata, come l'albicocca.","c3me":"Cognac è una cittadina della Francia occidentale, a nord di Bordeaux.","c3pe":"Il suo calore e le note dolci del rovere stanno benissimo con il cioccolato fondente.","c3la":"I distillati sono forti: il Cognac ha almeno il 40% di alcol, circa tre volte un vino.","c3lc":"VSOP vuol dire almeno 4 anni in rovere. VS almeno 2 anni, XO almeno 10.","q5c3":"Tocca le lettere che dicono che è invecchiato almeno 4 anni.","c4n":"Il mistero cristallino","c4w":"Junmai Daiginjo · Riso · Giappone","c4g1":"Sono limpidissimo, con circa il 15% di alcol.","c4g2":"Una muffa chiamata kōji trasforma il mio amido in zucchero.","c4g3":"Vengo dal Giappone, e i miei chicchi vengono levigati prima di fermentare.","c4ge":"Riso! Il sake nasce da riso levigato, acqua, kōji e lievito.","c4ae":"Riso molto levigato e una fermentazione lenta e fresca danno profumi fruttati e floreali. Niente legno, quindi niente vaniglia.","c4me":"Niigata, sulla nevosa costa nord-occidentale del Giappone, è famosa per i sake leggeri e secchi.","c4pe":"Delicato e fruttato: perfetto con sushi e sashimi.","c4la":"Il sake ha di solito il 15–16% di alcol, un po' più della maggior parte dei vini.","c4lc":"Seimai buai 50%: dopo la levigatura resta solo metà di ogni chicco. Il Daiginjo deve tenerne il 50% o meno.","q5c4":"Tocca il numero che dice quanto resta di ogni chicco di riso dopo la levigatura.","c5n":"La bionda velata","c5w":"Hefeweizen · Frumento · Germania","c5g1":"Sono dorata e torbida, con una schiuma alta e soffice.","c5g2":"Il mio lievito mi dà profumi di banana e chiodi di garofano.","c5g3":"In tedesco il mio nome vuol dire «lievito» e «frumento».","c5ge":"Frumento! In una birra di frumento tedesca almeno metà del malto è malto di frumento.","c5ae":"Il lievito delle birre di frumento crea profumi di banana e chiodi di garofano; il malto aggiunge una nota di pane.","c5me":"La birra di frumento è un classico bavarese: a Monaco si serve in bicchieri alti e sinuosi.","c5pe":"In Baviera è un classico con i würstel bianchi e il brezel, anche a colazione.","c5la":"Quasi tutte le birre hanno dal 4 al 6% di alcol: circa la metà di un vino.","c5lc":"Hefe vuol dire lievito: non viene filtrato, così la birra è naturalmente torbida (naturtrüb).","q5c5":"Tocca una parola che dice che il lievito è ancora nella bottiglia."},"fr":{"k1x":"Origine","q1_spirits":"À partir de quoi est-il distillé ?","q1_sake":"Avec quoi est-il brassé ?","q1_beer":"Quelle céréale la rend spéciale ?","q5a":"Touchez le degré d'alcool.","xr_spirits":"Vous êtes un Spirits Explorer !","xr_sake":"Vous êtes un Sake Explorer !","xr_beer":"Vous êtes un Beer Explorer !","rmGrape":"Raisin","rmBarley":"Orge","rmCane":"Canne à sucre","rmAgave":"Agave","rmRice":"Riz","rmPotato":"Patate douce","rmWheat":"Blé","rmOats":"Avoine","rmRye":"Seigle","caram":"Caramel","apric":"Abricot sec","melon":"Melon","pear":"Poire","flower":"Fleurs blanches","smoke":"Fumée","banana":"Banane","clove":"Clou de girofle","bread":"Pain","coffee":"Café","dchoc":"Chocolat noir","pretz":"Saucisses blanches et bretzel","cog":"Cognac","nii":"Niigata","bay":"Bavière","muc":"Munich","JP":"Japon","CN":"Chine","KR":"Corée du Sud","TH":"Thaïlande","c3n":"L'eau-de-vie ambrée","c3w":"Cognac VSOP · Raisin · France","c3g1":"On me distille deux fois dans des alambics en cuivre.","c3g2":"Je repose des années en fûts de chêne français.","c3g3":"Avant d'être distillé, je suis un vin blanc léger et vif.","c3ge":"Du raisin ! Le cognac est une eau-de-vie de vin : du vin blanc, surtout d'ugni blanc, distillé puis vieilli en chêne.","c3ae":"Les années en fût apportent vanille et caramel ; le raisin laisse des fruits secs, comme l'abricot.","c3me":"Cognac est une ville de l'ouest de la France, au nord de Bordeaux.","c3pe":"Sa chaleur et ses notes boisées et douces vont à merveille avec le chocolat noir.","c3la":"Les spiritueux sont forts : le cognac titre au moins 40 % d'alcool, environ trois fois un vin.","c3lc":"VSOP signifie au moins 4 ans en fût de chêne. VS au moins 2 ans, XO au moins 10.","q5c3":"Touchez les lettres qui disent qu'il a vieilli au moins 4 ans.","c4n":"Le mystère cristallin","c4w":"Junmai Daiginjo · Riz · Japon","c4g1":"Je suis limpide comme le cristal, avec environ 15 % d'alcool.","c4g2":"Une moisissure appelée kōji transforme mon amidon en sucre.","c4g3":"Je viens du Japon, et mes grains sont polis avant le brassage.","c4ge":"Du riz ! Le saké est brassé avec du riz poli, de l'eau, du kōji et de la levure.","c4ae":"Un riz très poli et une fermentation lente et fraîche donnent des arômes fruités et floraux. Pas de bois, donc pas de vanille.","c4me":"Niigata, sur la côte nord-ouest enneigée du Japon, est célèbre pour ses sakés légers et secs.","c4pe":"Délicat et fruité : parfait avec les sushis et les sashimis.","c4la":"Le saké titre en général 15 à 16 % d'alcool, un peu plus que la plupart des vins.","c4lc":"Seimai buai 50 % : il ne reste que la moitié de chaque grain après le polissage. Un daiginjo doit en garder 50 % ou moins.","q5c4":"Touchez le nombre qui indique ce qui reste de chaque grain de riz après le polissage.","c5n":"La blonde trouble","c5w":"Hefeweizen · Blé · Allemagne","c5g1":"Je suis dorée et trouble, avec une mousse haute et onctueuse.","c5g2":"Ma levure me donne des arômes de banane et de clou de girofle.","c5g3":"En allemand, mon nom veut dire « levure » et « blé ».","c5ge":"Du blé ! Dans une bière de blé allemande, au moins la moitié du malt est du malt de blé.","c5ae":"La levure des bières de blé crée des arômes de banane et de girofle ; le malt ajoute une note de pain.","c5me":"La bière de blé est un classique bavarois : à Munich, on la sert dans de grands verres galbés.","c5pe":"En Bavière, c'est un classique avec les saucisses blanches et un bretzel, même au petit-déjeuner.","c5la":"La plupart des bières font 4 à 6 % d'alcool : environ moitié moins qu'un vin.","c5lc":"Hefe veut dire levure : elle n'est pas filtrée, la bière est donc naturellement trouble (naturtrüb).","q5c5":"Touchez un mot qui dit que la levure est encore dans la bouteille."},"es":{"k1x":"Origen","q1_spirits":"¿De qué se destila?","q1_sake":"¿Con qué se elabora?","q1_beer":"¿Qué cereal la hace especial?","q5a":"Toca la graduación alcohólica.","xr_spirits":"¡Eres un Spirits Explorer!","xr_sake":"¡Eres un Sake Explorer!","xr_beer":"¡Eres un Beer Explorer!","rmGrape":"Uva","rmBarley":"Cebada","rmCane":"Caña de azúcar","rmAgave":"Agave","rmRice":"Arroz","rmPotato":"Boniato","rmWheat":"Trigo","rmOats":"Avena","rmRye":"Centeno","caram":"Caramelo","apric":"Albaricoque seco","melon":"Melón","pear":"Pera","flower":"Flores blancas","smoke":"Humo","banana":"Plátano","clove":"Clavo","bread":"Pan","coffee":"Café","dchoc":"Chocolate negro","pretz":"Salchichas blancas y pretzel","cog":"Cognac","nii":"Niigata","bay":"Baviera","muc":"Múnich","JP":"Japón","CN":"China","KR":"Corea del Sur","TH":"Tailandia","c3n":"El destilado ámbar","c3w":"Coñac VSOP · Uva · Francia","c3g1":"Me destilan dos veces en alambiques de cobre.","c3g2":"Reposo durante años en barricas de roble francés.","c3g3":"Antes de destilarme, soy un vino blanco ligero y ácido.","c3ge":"¡Uva! El coñac es un brandy: vino blanco, sobre todo de ugni blanc, destilado y envejecido en roble.","c3ae":"Los años en roble aportan vainilla y caramelo; la uva deja fruta desecada, como el albaricoque.","c3me":"Cognac es una ciudad del oeste de Francia, al norte de Burdeos.","c3pe":"Su calidez y sus notas dulces de roble van de maravilla con el chocolate negro.","c3la":"Los destilados son fuertes: el coñac tiene al menos un 40 % de alcohol, unas tres veces un vino.","c3lc":"VSOP significa al menos 4 años en roble. VS, al menos 2 años; XO, al menos 10.","q5c3":"Toca las letras que dicen que envejeció al menos 4 años.","c4n":"El misterio cristalino","c4w":"Junmai Daiginjo · Arroz · Japón","c4g1":"Soy transparente como el cristal, con un 15 % de alcohol más o menos.","c4g2":"Un moho llamado kōji convierte mi almidón en azúcar.","c4g3":"Vengo de Japón, y mis granos se pulen antes de elaborarme.","c4ge":"¡Arroz! El sake se elabora con arroz pulido, agua, kōji y levadura.","c4ae":"Un arroz muy pulido y una fermentación lenta y fresca dan aromas frutales y florales. Sin madera, así que sin vainilla.","c4me":"Niigata, en la nevada costa noroeste de Japón, es famosa por sus sakes ligeros y secos.","c4pe":"Delicado y frutal: perfecto con sushi y sashimi.","c4la":"El sake suele tener un 15–16 % de alcohol, algo más que la mayoría de los vinos.","c4lc":"Seimai buai 50 %: tras el pulido queda solo la mitad de cada grano. Un daiginjo debe conservar el 50 % o menos.","q5c4":"Toca el número que dice cuánto queda de cada grano de arroz tras el pulido.","c5n":"La rubia turbia","c5w":"Hefeweizen · Trigo · Alemania","c5g1":"Soy dorada y turbia, con una espuma alta y esponjosa.","c5g2":"Mi levadura me da aromas de plátano y clavo.","c5g3":"En alemán, mi nombre significa «levadura» y «trigo».","c5ge":"¡Trigo! En una cerveza de trigo alemana, al menos la mitad de la malta es malta de trigo.","c5ae":"La levadura de las cervezas de trigo crea aromas de plátano y clavo; la malta añade un toque de pan.","c5me":"La cerveza de trigo es un clásico bávaro: en Múnich se sirve en vasos altos y curvados.","c5pe":"En Baviera es un clásico con salchichas blancas y un pretzel, incluso en el desayuno.","c5la":"La mayoría de las cervezas tiene entre un 4 y un 6 % de alcohol: más o menos la mitad que un vino.","c5lc":"Hefe significa levadura: no se filtra, así que la cerveza es turbia de forma natural (naturtrüb).","q5c5":"Toca una palabra que dice que la levadura sigue en la botella."},"es-ar":{"k1x":"Origen","q1_spirits":"¿De qué se destila?","q1_sake":"¿Con qué se elabora?","q1_beer":"¿Qué cereal la hace especial?","q5a":"Tocá la graduación alcohólica.","xr_spirits":"¡Sos un Spirits Explorer!","xr_sake":"¡Sos un Sake Explorer!","xr_beer":"¡Sos un Beer Explorer!","rmGrape":"Uva","rmBarley":"Cebada","rmCane":"Caña de azúcar","rmAgave":"Agave","rmRice":"Arroz","rmPotato":"Batata","rmWheat":"Trigo","rmOats":"Avena","rmRye":"Centeno","caram":"Caramelo","apric":"Damasco seco","melon":"Melón","pear":"Pera","flower":"Flores blancas","smoke":"Humo","banana":"Banana","clove":"Clavo de olor","bread":"Pan","coffee":"Café","dchoc":"Chocolate amargo","pretz":"Salchichas blancas y pretzel","cog":"Cognac","nii":"Niigata","bay":"Baviera","muc":"Múnich","JP":"Japón","CN":"China","KR":"Corea del Sur","TH":"Tailandia","c3n":"El destilado ámbar","c3w":"Coñac VSOP · Uva · Francia","c3g1":"Me destilan dos veces en alambiques de cobre.","c3g2":"Reposo durante años en barricas de roble francés.","c3g3":"Antes de destilarme, soy un vino blanco ligero y ácido.","c3ge":"¡Uva! El coñac es un brandy: vino blanco, sobre todo de ugni blanc, destilado y envejecido en roble.","c3ae":"Los años en roble aportan vainilla y caramelo; la uva deja fruta desecada, como el damasco.","c3me":"Cognac es una ciudad del oeste de Francia, al norte de Burdeos.","c3pe":"Su calidez y sus notas dulces de roble son ideales con el chocolate amargo.","c3la":"Los destilados son fuertes: el coñac tiene al menos un 40 % de alcohol, unas tres veces un vino.","c3lc":"VSOP significa al menos 4 años en roble. VS, al menos 2 años; XO, al menos 10.","q5c3":"Tocá las letras que dicen que envejeció al menos 4 años.","c4n":"El misterio cristalino","c4w":"Junmai Daiginjo · Arroz · Japón","c4g1":"Soy transparente como el cristal, con un 15 % de alcohol más o menos.","c4g2":"Un moho llamado kōji convierte mi almidón en azúcar.","c4g3":"Vengo de Japón, y mis granos se pulen antes de elaborarme.","c4ge":"¡Arroz! El sake se elabora con arroz pulido, agua, kōji y levadura.","c4ae":"Un arroz muy pulido y una fermentación lenta y fresca dan aromas frutales y florales. Sin madera, así que sin vainilla.","c4me":"Niigata, en la nevada costa noroeste de Japón, es famosa por sus sakes ligeros y secos.","c4pe":"Delicado y frutal: perfecto con sushi y sashimi.","c4la":"El sake suele tener un 15–16 % de alcohol, algo más que la mayoría de los vinos.","c4lc":"Seimai buai 50 %: después del pulido queda solo la mitad de cada grano. Un daiginjo tiene que conservar el 50 % o menos.","q5c4":"Tocá el número que dice cuánto queda de cada grano de arroz después del pulido.","c5n":"La rubia turbia","c5w":"Hefeweizen · Trigo · Alemania","c5g1":"Soy dorada y turbia, con una espuma alta y esponjosa.","c5g2":"Mi levadura me da aromas de banana y clavo de olor.","c5g3":"En alemán, mi nombre significa «levadura» y «trigo».","c5ge":"¡Trigo! En una cerveza de trigo alemana, al menos la mitad de la malta es malta de trigo.","c5ae":"La levadura de las cervezas de trigo crea aromas de banana y clavo de olor; la malta suma un toque de pan.","c5me":"La cerveza de trigo es un clásico bávaro: en Múnich se sirve en vasos altos y curvados.","c5pe":"En Baviera es un clásico con salchichas blancas y un pretzel, incluso en el desayuno.","c5la":"La mayoría de las cervezas tiene entre un 4 y un 6 % de alcohol: más o menos la mitad que un vino.","c5lc":"Hefe significa levadura: no se filtra, así que la cerveza es turbia de forma natural (naturtrüb).","q5c5":"Tocá una palabra que dice que la levadura sigue en la botella."},"de":{"k1x":"Rohstoff","q1_spirits":"Woraus wird er destilliert?","q1_sake":"Woraus wird er gebraut?","q1_beer":"Welches Getreide macht es besonders?","q5a":"Tippe auf den Alkoholgehalt.","xr_spirits":"Du bist ein Spirits Explorer!","xr_sake":"Du bist ein Sake Explorer!","xr_beer":"Du bist ein Beer Explorer!","rmGrape":"Trauben","rmBarley":"Gerste","rmCane":"Zuckerrohr","rmAgave":"Agave","rmRice":"Reis","rmPotato":"Süßkartoffel","rmWheat":"Weizen","rmOats":"Hafer","rmRye":"Roggen","caram":"Karamell","apric":"Getrocknete Aprikose","melon":"Melone","pear":"Birne","flower":"Weiße Blüten","smoke":"Rauch","banana":"Banane","clove":"Gewürznelke","bread":"Brot","coffee":"Kaffee","dchoc":"Dunkle Schokolade","pretz":"Weißwurst und Brezel","cog":"Cognac","nii":"Niigata","bay":"Bayern","muc":"München","JP":"Japan","CN":"China","KR":"Südkorea","TH":"Thailand","c3n":"Der bernsteinfarbene Brand","c3w":"Cognac VSOP · Trauben · Frankreich","c3g1":"Ich werde zweimal in kupfernen Brennblasen destilliert.","c3g2":"Ich ruhe jahrelang in Fässern aus französischer Eiche.","c3g3":"Bevor ich destilliert werde, bin ich ein leichter, säuerlicher Weißwein.","c3ge":"Trauben! Cognac ist ein Weinbrand: Weißwein, vor allem aus Ugni Blanc, destilliert und in Eiche gereift.","c3ae":"Die Jahre im Eichenfass bringen Vanille und Karamell; die Trauben hinterlassen Trockenfrüchte wie Aprikose.","c3me":"Cognac ist eine Stadt im Westen Frankreichs, nördlich von Bordeaux.","c3pe":"Seine Wärme und die süßen Eichennoten passen wunderbar zu dunkler Schokolade.","c3la":"Spirituosen sind stark: Cognac hat mindestens 40 % Alkohol, etwa dreimal so viel wie Wein.","c3lc":"VSOP heißt mindestens 4 Jahre im Eichenfass. VS mindestens 2 Jahre, XO mindestens 10.","q5c3":"Tippe auf die Buchstaben, die sagen, dass er mindestens 4 Jahre gereift ist.","c4n":"Das kristallklare Rätsel","c4w":"Junmai Daiginjo · Reis · Japan","c4g1":"Ich bin kristallklar und habe etwa 15 % Alkohol.","c4g2":"Ein Schimmelpilz namens Kōji verwandelt meine Stärke in Zucker.","c4g3":"Ich komme aus Japan, und meine Körner werden vor dem Brauen poliert.","c4ge":"Reis! Sake wird aus poliertem Reis, Wasser, Kōji und Hefe gebraut.","c4ae":"Stark polierter Reis und eine langsame, kühle Gärung bringen fruchtige, blumige Aromen. Kein Holz, also keine Vanille.","c4me":"Niigata an Japans verschneiter Nordwestküste ist berühmt für leichten, trockenen Sake.","c4pe":"Fein und fruchtig: perfekt zu Sushi und Sashimi.","c4la":"Sake hat meist 15–16 % Alkohol, etwas mehr als die meisten Weine.","c4lc":"Seimai Buai 50 %: Nach dem Polieren bleibt nur die Hälfte jedes Korns übrig. Daiginjo darf höchstens 50 % behalten.","q5c4":"Tippe auf die Zahl, die zeigt, wie viel von jedem Reiskorn nach dem Polieren übrig ist.","c5n":"Das trübe Goldstück","c5w":"Hefeweizen · Weizen · Deutschland","c5g1":"Ich bin golden und trüb, mit einer hohen, flaumigen Schaumkrone.","c5g2":"Meine Hefe schenkt mir Aromen von Banane und Gewürznelke.","c5g3":"Mein Name besteht aus „Hefe“ und „Weizen“.","c5ge":"Weizen! In einem deutschen Weizenbier ist mindestens die Hälfte des Malzes Weizenmalz.","c5ae":"Weizenbierhefe bringt Aromen von Banane und Nelke; das Malz fügt eine brotige Note hinzu.","c5me":"Weizenbier ist ein bayerischer Klassiker: In München wird es in hohen, geschwungenen Gläsern serviert.","c5pe":"In Bayern ein Klassiker mit Weißwurst und Brezel, sogar zum Frühstück.","c5la":"Die meisten Biere haben 4 bis 6 % Alkohol: etwa halb so viel wie ein Wein.","c5lc":"Die Hefe bleibt drin: Das Bier wird nicht filtriert und ist deshalb naturtrüb.","q5c5":"Tippe auf ein Wort, das sagt, dass die Hefe noch in der Flasche ist."},"nl":{"k1x":"Grondstof","q1_spirits":"Waarvan wordt het gedistilleerd?","q1_sake":"Waarvan wordt het gebrouwen?","q1_beer":"Welk graan maakt het bijzonder?","q5a":"Tik op het alcoholpercentage.","xr_spirits":"Je bent een Spirits Explorer!","xr_sake":"Je bent een Sake Explorer!","xr_beer":"Je bent een Beer Explorer!","rmGrape":"Druiven","rmBarley":"Gerst","rmCane":"Suikerriet","rmAgave":"Agave","rmRice":"Rijst","rmPotato":"Zoete aardappel","rmWheat":"Tarwe","rmOats":"Haver","rmRye":"Rogge","caram":"Karamel","apric":"Gedroogde abrikoos","melon":"Meloen","pear":"Peer","flower":"Witte bloemen","smoke":"Rook","banana":"Banaan","clove":"Kruidnagel","bread":"Brood","coffee":"Koffie","dchoc":"Pure chocolade","pretz":"Witte worst en pretzel","cog":"Cognac","nii":"Niigata","bay":"Beieren","muc":"München","JP":"Japan","CN":"China","KR":"Zuid-Korea","TH":"Thailand","c3n":"De amberkleurige brandewijn","c3w":"Cognac VSOP · Druiven · Frankrijk","c3g1":"Ik word twee keer gedistilleerd in koperen ketels.","c3g2":"Ik rijp jarenlang op vaten van Frans eiken.","c3g3":"Voordat ik gedistilleerd word, ben ik een lichte, frisse witte wijn.","c3ge":"Druiven! Cognac is een brandewijn: witte wijn, vooral van ugni blanc, gedistilleerd en gerijpt op eiken.","c3ae":"De jaren op eiken geven vanille en karamel; de druiven laten gedroogd fruit achter, zoals abrikoos.","c3me":"Cognac is een stad in het westen van Frankrijk, ten noorden van Bordeaux.","c3pe":"Zijn warmte en zoete eikentonen passen heerlijk bij pure chocolade.","c3la":"Gedistilleerd is sterk: cognac heeft minstens 40% alcohol, ongeveer drie keer zoveel als wijn.","c3lc":"VSOP betekent minstens 4 jaar op eiken. VS minstens 2 jaar, XO minstens 10.","q5c3":"Tik op de letters die zeggen dat hij minstens 4 jaar gerijpt is.","c4n":"Het kristalheldere mysterie","c4w":"Junmai Daiginjo · Rijst · Japan","c4g1":"Ik ben kristalhelder, met ongeveer 15% alcohol.","c4g2":"Een schimmel die kōji heet, zet mijn zetmeel om in suiker.","c4g3":"Ik kom uit Japan, en mijn korrels worden voor het brouwen gepolijst.","c4ge":"Rijst! Sake wordt gebrouwen van gepolijste rijst, water, kōji en gist.","c4ae":"Sterk gepolijste rijst en een trage, koele gisting geven fruitige, bloemige aroma's. Geen hout, dus geen vanille.","c4me":"Niigata, aan de besneeuwde noordwestkust van Japan, is beroemd om lichte, droge sake.","c4pe":"Verfijnd en fruitig: perfect bij sushi en sashimi.","c4la":"Sake heeft meestal 15–16% alcohol, iets meer dan de meeste wijnen.","c4lc":"Seimai buai 50%: na het polijsten blijft maar de helft van elke korrel over. Daiginjo mag hooguit 50% houden.","q5c4":"Tik op het getal dat laat zien hoeveel er na het polijsten van elke rijstkorrel over is.","c5n":"De troebele blonde","c5w":"Hefeweizen · Tarwe · Duitsland","c5g1":"Ik ben goudgeel en troebel, met een hoge, luchtige schuimkraag.","c5g2":"Mijn gist geeft me aroma's van banaan en kruidnagel.","c5g3":"In het Duits betekent mijn naam ‘gist’ en ‘tarwe’.","c5ge":"Tarwe! In een Duits tarwebier is minstens de helft van de mout tarwemout.","c5ae":"Tarwebiergist maakt aroma's van banaan en kruidnagel; de mout geeft een broodachtige toets.","c5me":"Tarwebier is een Beierse klassieker: in München drink je het uit hoge, gebogen glazen.","c5pe":"In Beieren een klassieker met witte worstjes en een pretzel, zelfs bij het ontbijt.","c5la":"De meeste bieren hebben 4 tot 6% alcohol: ongeveer de helft van wijn.","c5lc":"Hefe betekent gist: die wordt niet gefilterd, dus het bier is van nature troebel (naturtrüb).","q5c5":"Tik op een woord dat zegt dat de gist nog in de fles zit."},"pt":{"k1x":"Origem","q1_spirits":"De que ele é destilado?","q1_sake":"Com o que ele é feito?","q1_beer":"Que cereal a torna especial?","q5a":"Toque no teor alcoólico.","xr_spirits":"Você é um Spirits Explorer!","xr_sake":"Você é um Sake Explorer!","xr_beer":"Você é um Beer Explorer!","rmGrape":"Uva","rmBarley":"Cevada","rmCane":"Cana-de-açúcar","rmAgave":"Agave","rmRice":"Arroz","rmPotato":"Batata-doce","rmWheat":"Trigo","rmOats":"Aveia","rmRye":"Centeio","caram":"Caramelo","apric":"Damasco seco","melon":"Melão","pear":"Pera","flower":"Flores brancas","smoke":"Fumaça","banana":"Banana","clove":"Cravo","bread":"Pão","coffee":"Café","dchoc":"Chocolate amargo","pretz":"Salsicha branca e pretzel","cog":"Cognac","nii":"Niigata","bay":"Baviera","muc":"Munique","JP":"Japão","CN":"China","KR":"Coreia do Sul","TH":"Tailândia","c3n":"O destilado âmbar","c3w":"Conhaque VSOP · Uva · França","c3g1":"Sou destilado duas vezes em alambiques de cobre.","c3g2":"Descanso por anos em barris de carvalho francês.","c3g3":"Antes de ser destilado, sou um vinho branco leve e ácido.","c3ge":"Uva! O conhaque é um brandy: vinho branco, sobretudo de ugni blanc, destilado e envelhecido em carvalho.","c3ae":"Os anos no carvalho trazem baunilha e caramelo; a uva deixa frutas secas, como o damasco.","c3me":"Cognac é uma cidade no oeste da França, ao norte de Bordeaux.","c3pe":"Seu calor e as notas doces do carvalho combinam muito bem com chocolate amargo.","c3la":"Destilados são fortes: o conhaque tem pelo menos 40% de álcool, cerca de três vezes um vinho.","c3lc":"VSOP quer dizer pelo menos 4 anos em carvalho. VS, pelo menos 2 anos; XO, pelo menos 10.","q5c3":"Toque nas letras que dizem que ele envelheceu pelo menos 4 anos.","c4n":"O mistério cristalino","c4w":"Junmai Daiginjo · Arroz · Japão","c4g1":"Sou límpido como cristal, com cerca de 15% de álcool.","c4g2":"Um fungo chamado kōji transforma meu amido em açúcar.","c4g3":"Venho do Japão, e meus grãos são polidos antes da fermentação.","c4ge":"Arroz! O saquê é feito com arroz polido, água, kōji e levedura.","c4ae":"Arroz muito polido e uma fermentação lenta e fria dão aromas frutados e florais. Sem madeira, então sem baunilha.","c4me":"Niigata, no litoral noroeste e nevado do Japão, é famosa por saquês leves e secos.","c4pe":"Delicado e frutado: perfeito com sushi e sashimi.","c4la":"O saquê costuma ter 15–16% de álcool, um pouco mais que a maioria dos vinhos.","c4lc":"Seimai buai 50%: depois do polimento, sobra só metade de cada grão. Um daiginjo deve manter 50% ou menos.","q5c4":"Toque no número que mostra quanto sobra de cada grão de arroz depois do polimento.","c5n":"A loira turva","c5w":"Hefeweizen · Trigo · Alemanha","c5g1":"Sou dourada e turva, com uma espuma alta e fofa.","c5g2":"Minha levedura me dá aromas de banana e cravo.","c5g3":"Em alemão, meu nome quer dizer “levedura” e “trigo”.","c5ge":"Trigo! Numa cerveja de trigo alemã, pelo menos metade do malte é malte de trigo.","c5ae":"A levedura das cervejas de trigo cria aromas de banana e cravo; o malte acrescenta um toque de pão.","c5me":"A cerveja de trigo é um clássico da Baviera: em Munique, é servida em copos altos e curvos.","c5pe":"Na Baviera é um clássico com salsicha branca e pretzel, até no café da manhã.","c5la":"A maioria das cervejas tem de 4 a 6% de álcool: mais ou menos metade de um vinho.","c5lc":"Hefe quer dizer levedura: ela não é filtrada, por isso a cerveja é naturalmente turva (naturtrüb).","q5c5":"Toque numa palavra que diz que a levedura ainda está na garrafa."},"pl":{"k1x":"Surowiec","q1_spirits":"Z czego się go destyluje?","q1_sake":"Z czego się go warzy?","q1_beer":"Jakie zboże czyni je wyjątkowym?","q5a":"Dotknij zawartości alkoholu.","xr_spirits":"Gratulacje, Spirits Explorer!","xr_sake":"Gratulacje, Sake Explorer!","xr_beer":"Gratulacje, Beer Explorer!","rmGrape":"Winogrona","rmBarley":"Jęczmień","rmCane":"Trzcina cukrowa","rmAgave":"Agawa","rmRice":"Ryż","rmPotato":"Batat","rmWheat":"Pszenica","rmOats":"Owies","rmRye":"Żyto","caram":"Karmel","apric":"Suszona morela","melon":"Melon","pear":"Gruszka","flower":"Białe kwiaty","smoke":"Dym","banana":"Banan","clove":"Goździki","bread":"Chleb","coffee":"Kawa","dchoc":"Gorzka czekolada","pretz":"Białe kiełbaski i precel","cog":"Cognac","nii":"Niigata","bay":"Bawaria","muc":"Monachium","JP":"Japonia","CN":"Chiny","KR":"Korea Południowa","TH":"Tajlandia","c3n":"Bursztynowy trunek","c3w":"Koniak VSOP · Winogrona · Francja","c3g1":"Destyluje się mnie dwa razy w miedzianych alembikach.","c3g2":"Latami dojrzewam w beczkach z francuskiego dębu.","c3g3":"Zanim mnie przedestylują, jestem lekkim, kwaśnym białym winem.","c3ge":"Winogrona! Koniak to brandy: białe wino, głównie z ugni blanc, destylowane i leżakowane w dębie.","c3ae":"Lata w dębie dają wanilię i karmel; winogrona zostawiają suszone owoce, jak morela.","c3me":"Cognac to miasto na zachodzie Francji, na północ od Bordeaux.","c3pe":"Jego ciepło i słodkie nuty dębu świetnie pasują do gorzkiej czekolady.","c3la":"To mocny trunek: koniak ma co najmniej 40% alkoholu, mniej więcej trzy razy więcej niż wino.","c3lc":"VSOP oznacza co najmniej 4 lata w dębie. VS – co najmniej 2 lata, XO – co najmniej 10.","q5c3":"Dotknij liter, które mówią, że dojrzewał co najmniej 4 lata.","c4n":"Kryształowa zagadka","c4w":"Junmai Daiginjo · Ryż · Japonia","c4g1":"Jestem krystalicznie czystym trunkiem z około 15% alkoholu.","c4g2":"Pleśń zwana kōji zamienia moją skrobię w cukier.","c4g3":"Pochodzę z Japonii, a moje ziarna poleruje się przed warzeniem.","c4ge":"Ryż! Sake warzy się z polerowanego ryżu, wody, kōji i drożdży.","c4ae":"Mocno polerowany ryż i powolna, chłodna fermentacja dają owocowe, kwiatowe aromaty. Bez beczki, więc bez wanilii.","c4me":"Niigata, na zaśnieżonym północno-zachodnim wybrzeżu Japonii, słynie z lekkiego, wytrawnego sake.","c4pe":"Delikatne i owocowe: idealne do sushi i sashimi.","c4la":"Sake ma zwykle 15–16% alkoholu, trochę więcej niż większość win.","c4lc":"Seimai buai 50%: po polerowaniu zostaje tylko połowa każdego ziarna. Daiginjo może zachować najwyżej 50%.","q5c4":"Dotknij liczby, która mówi, ile zostaje z każdego ziarna ryżu po polerowaniu.","c5n":"Mętne złoto","c5w":"Hefeweizen · Pszenica · Niemcy","c5g1":"Jestem złocistym, mętnym piwem z wysoką, puszystą pianą.","c5g2":"Moje drożdże dają mi aromaty banana i goździków.","c5g3":"Po niemiecku moja nazwa znaczy „drożdże” i „pszenica”.","c5ge":"Pszenica! W niemieckim piwie pszenicznym co najmniej połowa słodu to słód pszeniczny.","c5ae":"Drożdże piw pszenicznych dają aromaty banana i goździków; słód dodaje nutę chleba.","c5me":"Piwo pszeniczne to bawarski klasyk: w Monachium podaje się je w wysokich, wyprofilowanych szklankach.","c5pe":"W Bawarii to klasyk z białymi kiełbaskami i preclem, nawet na śniadanie.","c5la":"Większość piw ma od 4 do 6% alkoholu: mniej więcej połowę tego co wino.","c5lc":"Hefe znaczy drożdże: nie odfiltrowuje się ich, więc piwo jest naturalnie mętne (naturtrüb).","q5c5":"Dotknij słowa, które mówi, że drożdże wciąż są w butelce."},"el":{"k1x":"Πρώτη ύλη","q1_spirits":"Από τι αποστάζεται;","q1_sake":"Από τι φτιάχνεται;","q1_beer":"Ποιο δημητριακό την κάνει ξεχωριστή;","q5a":"Πάτησε τον αλκοολικό βαθμό.","xr_spirits":"Είσαι Spirits Explorer!","xr_sake":"Είσαι Sake Explorer!","xr_beer":"Είσαι Beer Explorer!","rmGrape":"Σταφύλια","rmBarley":"Κριθάρι","rmCane":"Ζαχαροκάλαμο","rmAgave":"Αγαύη","rmRice":"Ρύζι","rmPotato":"Γλυκοπατάτα","rmWheat":"Σιτάρι","rmOats":"Βρώμη","rmRye":"Σίκαλη","caram":"Καραμέλα","apric":"Αποξηραμένο βερίκοκο","melon":"Πεπόνι","pear":"Αχλάδι","flower":"Λευκά λουλούδια","smoke":"Καπνός","banana":"Μπανάνα","clove":"Γαρίφαλο","bread":"Ψωμί","coffee":"Καφές","dchoc":"Μαύρη σοκολάτα","pretz":"Λευκά λουκάνικα και πρέτσελ","cog":"Κονιάκ","nii":"Νιιγκάτα","bay":"Βαυαρία","muc":"Μόναχο","JP":"Ιαπωνία","CN":"Κίνα","KR":"Νότια Κορέα","TH":"Ταϊλάνδη","c3n":"Το κεχριμπαρένιο απόσταγμα","c3w":"Κονιάκ VSOP · Σταφύλια · Γαλλία","c3g1":"Με αποστάζουν δύο φορές σε χάλκινους άμβυκες.","c3g2":"Ξεκουράζομαι για χρόνια σε βαρέλια από γαλλική δρυ.","c3g3":"Πριν με αποστάξουν, είμαι ένα ελαφρύ, οξύ λευκό κρασί.","c3ge":"Σταφύλια! Το κονιάκ είναι μπράντι: λευκό κρασί, κυρίως από Ugni Blanc, που αποστάζεται και παλαιώνει σε δρυ.","c3ae":"Τα χρόνια στη δρυ φέρνουν βανίλια και καραμέλα· τα σταφύλια αφήνουν αποξηραμένα φρούτα, όπως βερίκοκο.","c3me":"Το Κονιάκ είναι πόλη στη δυτική Γαλλία, βόρεια του Μπορντό.","c3pe":"Η ζεστασιά του και οι γλυκές νότες της δρυός ταιριάζουν υπέροχα με μαύρη σοκολάτα.","c3la":"Τα αποστάγματα είναι δυνατά: το κονιάκ έχει τουλάχιστον 40% αλκοόλ, περίπου τρεις φορές όσο ένα κρασί.","c3lc":"VSOP σημαίνει τουλάχιστον 4 χρόνια σε δρυ. VS τουλάχιστον 2 χρόνια, XO τουλάχιστον 10.","q5c3":"Πάτησε τα γράμματα που λένε ότι παλαίωσε τουλάχιστον 4 χρόνια.","c4n":"Το κρυστάλλινο μυστήριο","c4w":"Junmai Daiginjo · Ρύζι · Ιαπωνία","c4g1":"Είμαι κρυστάλλινο, με περίπου 15% αλκοόλ.","c4g2":"Ένας μύκητας που λέγεται κότζι μετατρέπει το άμυλό μου σε ζάχαρη.","c4g3":"Έρχομαι από την Ιαπωνία και οι κόκκοι μου γυαλίζονται πριν από τη ζύμωση.","c4ge":"Ρύζι! Το σάκε φτιάχνεται από γυαλισμένο ρύζι, νερό, κότζι και μαγιά.","c4ae":"Πολύ γυαλισμένο ρύζι και μια αργή, δροσερή ζύμωση δίνουν φρουτώδη, λουλουδένια αρώματα. Χωρίς βαρέλι, άρα χωρίς βανίλια.","c4me":"Η Νιιγκάτα, στη χιονισμένη βορειοδυτική ακτή της Ιαπωνίας, φημίζεται για ελαφριά, ξηρά σάκε.","c4pe":"Λεπτό και φρουτώδες: τέλειο με σούσι και σασίμι.","c4la":"Το σάκε έχει συνήθως 15–16% αλκοόλ, λίγο περισσότερο από τα περισσότερα κρασιά.","c4lc":"Seimai buai 50%: μετά το γυάλισμα μένει μόνο το μισό από κάθε κόκκο. Το Daiginjo πρέπει να κρατά 50% ή λιγότερο.","q5c4":"Πάτησε τον αριθμό που δείχνει πόσο μένει από κάθε κόκκο ρυζιού μετά το γυάλισμα.","c5n":"Η θολή ξανθιά","c5w":"Hefeweizen · Σιτάρι · Γερμανία","c5g1":"Είμαι χρυσαφένια και θολή, με ψηλό, αφράτο αφρό.","c5g2":"Η μαγιά μου μού δίνει αρώματα μπανάνας και γαρίφαλου.","c5g3":"Στα γερμανικά, το όνομά μου σημαίνει «μαγιά» και «σιτάρι».","c5ge":"Σιτάρι! Σε μια γερμανική μπίρα σίτου, τουλάχιστον η μισή βύνη είναι βύνη σιταριού.","c5ae":"Η μαγιά των μπιρών σίτου δίνει αρώματα μπανάνας και γαρίφαλου· η βύνη προσθέτει μια νότα ψωμιού.","c5me":"Η μπίρα σίτου είναι βαυαρικό κλασικό: στο Μόναχο σερβίρεται σε ψηλά, καμπυλωτά ποτήρια.","c5pe":"Στη Βαυαρία είναι κλασικό με λευκά λουκάνικα και πρέτσελ, ακόμη και για πρωινό.","c5la":"Οι περισσότερες μπίρες έχουν 4 έως 6% αλκοόλ: περίπου τα μισά από ένα κρασί.","c5lc":"Hefe σημαίνει μαγιά: δεν φιλτράρεται, γι' αυτό η μπίρα είναι φυσικά θολή (naturtrüb).","q5c5":"Πάτησε μια λέξη που λέει ότι η μαγιά είναι ακόμη στο μπουκάλι."},"ja":{"k1x":"原料","q1_spirits":"何から蒸留されている？","q1_sake":"何から造られている？","q1_beer":"決め手になっている穀物はどれ？","q5a":"アルコール度数をタップしてね。","xr_spirits":"あなたは Spirits Explorer!","xr_sake":"あなたは Sake Explorer!","xr_beer":"あなたは Beer Explorer!","rmGrape":"ブドウ","rmBarley":"大麦","rmCane":"サトウキビ","rmAgave":"アガベ","rmRice":"米","rmPotato":"サツマイモ","rmWheat":"小麦","rmOats":"オーツ麦","rmRye":"ライ麦","caram":"キャラメル","apric":"干しアンズ","melon":"メロン","pear":"洋ナシ","flower":"白い花","smoke":"スモーク","banana":"バナナ","clove":"クローブ","bread":"パン","coffee":"コーヒー","dchoc":"ダークチョコレート","pretz":"白ソーセージとプレッツェル","cog":"コニャック","nii":"新潟","bay":"バイエルン","muc":"ミュンヘン","JP":"日本","CN":"中国","KR":"韓国","TH":"タイ","c3n":"琥珀色の蒸留酒","c3w":"コニャック VSOP · ブドウ · フランス","c3g1":"銅製のポットスチルで2回蒸留されるよ。","c3g2":"フレンチオークの樽で何年も眠るよ。","c3g3":"蒸留される前は、軽くて酸っぱい白ワインなんだ。","c3ge":"ブドウ！ コニャックはブランデー。主にユニ・ブランの白ワインを蒸留し、オーク樽で熟成させるよ。","c3ae":"樽での年月がバニラとキャラメルを、ブドウが干しアンズのようなドライフルーツの香りを残すよ。","c3me":"コニャックはフランス西部の町で、ボルドーの北にあるよ。","c3pe":"温かみとオークの甘い香りが、ダークチョコレートとよく合うよ。","c3la":"蒸留酒は強い！ コニャックはアルコール40%以上、ワインのおよそ3倍だよ。","c3lc":"VSOPはオーク樽で最低4年。VSは最低2年、XOは最低10年だよ。","q5c3":"最低4年熟成したことを示す文字をタップしてね。","c4n":"透き通った謎","c4w":"純米大吟醸 · 米 · 日本","c4g1":"水晶のように透き通っていて、アルコールは15%くらいだよ。","c4g2":"麹というカビが、私のデンプンを糖に変えるよ。","c4g3":"日本生まれで、原料の粒は造る前に磨かれるよ。","c4ge":"米！ 日本酒は磨いた米、水、麹、酵母から造られるよ。","c4ae":"よく磨いた米と低温でゆっくりした発酵が、フルーティーで華やかな香り（吟醸香）を生むよ。樽を使わないからバニラはなし。","c4me":"新潟は雪の多い日本海側の県で、淡麗辛口の日本酒で有名だよ。","c4pe":"繊細でフルーティー。お寿司やお刺身にぴったりだよ。","c4la":"日本酒はふつうアルコール15〜16%で、多くのワインより少し高めだよ。","c4lc":"精米歩合50%は、磨いたあとに米粒の半分だけが残るということ。大吟醸は50%以下だよ。","q5c4":"磨いたあとに米粒がどれだけ残っているかを示す数字をタップしてね。","c5n":"にごりのブロンド","c5w":"ヘーフェヴァイツェン · 小麦 · ドイツ","c5g1":"金色でにごっていて、ふわふわの泡が高く立つよ。","c5g2":"酵母がバナナとクローブの香りをくれるよ。","c5g3":"ドイツ語で、私の名前は「酵母」と「小麦」という意味だよ。","c5ge":"小麦！ ドイツの小麦ビールは、麦芽の半分以上が小麦麦芽なんだ。","c5ae":"小麦ビールの酵母がバナナとクローブの香りを生み、麦芽がパンのような香りを添えるよ。","c5me":"小麦ビールはバイエルンの定番。ミュンヘンでは背の高い曲線的なグラスで出されるよ。","c5pe":"バイエルンでは白ソーセージとプレッツェルが定番。朝ごはんにもね。","c5la":"ほとんどのビールはアルコール4〜6%。ワインのおよそ半分だよ。","c5lc":"Hefeは酵母のこと。ろ過しないから、ビールは自然ににごっている（naturtrüb）よ。","q5c5":"酵母がまだ瓶の中にあることを示す言葉をタップしてね。"},"ko":{"k1x":"원료","q1_spirits":"무엇으로 증류할까요?","q1_sake":"무엇으로 빚을까요?","q1_beer":"특별한 곡물은 무엇일까요?","q5a":"알코올 도수를 탭하세요.","xr_spirits":"당신은 Spirits Explorer!","xr_sake":"당신은 Sake Explorer!","xr_beer":"당신은 Beer Explorer!","rmGrape":"포도","rmBarley":"보리","rmCane":"사탕수수","rmAgave":"아가베","rmRice":"쌀","rmPotato":"고구마","rmWheat":"밀","rmOats":"귀리","rmRye":"호밀","caram":"캐러멜","apric":"말린 살구","melon":"멜론","pear":"서양배","flower":"흰 꽃","smoke":"스모크","banana":"바나나","clove":"정향","bread":"빵","coffee":"커피","dchoc":"다크 초콜릿","pretz":"흰 소시지와 프레첼","cog":"코냑","nii":"니가타","bay":"바이에른","muc":"뮌헨","JP":"일본","CN":"중국","KR":"한국","TH":"태국","c3n":"호박색 증류주","c3w":"코냑 VSOP · 포도 · 프랑스","c3g1":"구리 단식 증류기에서 두 번 증류돼요.","c3g2":"프렌치 오크통에서 몇 년 동안 쉬어요.","c3g3":"증류되기 전에는 가볍고 산미 있는 화이트 와인이에요.","c3ge":"포도! 코냑은 브랜디예요. 주로 위니 블랑으로 만든 화이트 와인을 증류해 오크통에서 숙성해요.","c3ae":"오크통에서 보낸 세월이 바닐라와 캐러멜을, 포도가 말린 살구 같은 건과일 향을 남겨요.","c3me":"코냑은 프랑스 서부의 도시로, 보르도 북쪽에 있어요.","c3pe":"따뜻함과 달콤한 오크 향이 다크 초콜릿과 아주 잘 어울려요.","c3la":"증류주는 독해요. 코냑은 알코올이 최소 40%로, 와인의 약 3배예요.","c3lc":"VSOP는 오크통에서 최소 4년이라는 뜻이에요. VS는 최소 2년, XO는 최소 10년이에요.","q5c3":"최소 4년 숙성했다는 뜻의 글자를 탭하세요.","c4n":"수정처럼 맑은 미스터리","c4w":"준마이 다이긴조 · 쌀 · 일본","c4g1":"수정처럼 맑고, 알코올은 약 15%예요.","c4g2":"고지라는 곰팡이가 제 전분을 당으로 바꿔요.","c4g3":"일본에서 왔고, 제 낟알은 빚기 전에 깎아요.","c4ge":"쌀! 사케는 깎은 쌀, 물, 고지, 효모로 빚어요.","c4ae":"많이 깎은 쌀과 낮은 온도의 느린 발효가 과일 향과 꽃 향을 만들어요. 오크통을 쓰지 않아 바닐라 향은 없어요.","c4me":"니가타는 눈이 많은 일본 북서부 해안에 있으며, 가볍고 드라이한 사케로 유명해요.","c4pe":"섬세하고 과일 향이 나서 초밥과 회에 딱이에요.","c4la":"사케는 보통 알코올 15~16%로, 대부분의 와인보다 조금 높아요.","c4lc":"정미율 50%: 깎은 뒤 낟알의 절반만 남는다는 뜻이에요. 다이긴조는 50% 이하여야 해요.","q5c4":"깎은 뒤 쌀알이 얼마나 남았는지 보여 주는 숫자를 탭하세요.","c5n":"뿌연 블론드","c5w":"헤페바이젠 · 밀 · 독일","c5g1":"황금빛에 뿌옇고, 높고 폭신한 거품이 있어요.","c5g2":"제 효모가 바나나와 정향 향을 줘요.","c5g3":"독일어로 제 이름은 '효모'와 '밀'이라는 뜻이에요.","c5ge":"밀! 독일 밀맥주는 맥아의 절반 이상이 밀 맥아예요.","c5ae":"밀맥주 효모가 바나나와 정향 향을 만들고, 맥아가 빵 같은 향을 더해요.","c5me":"밀맥주는 바이에른의 대표 맥주예요. 뮌헨에서는 길고 곡선진 잔에 따라 줘요.","c5pe":"바이에른에서는 흰 소시지와 프레첼을 곁들이는 게 정석이에요. 아침 식사로도요.","c5la":"대부분의 맥주는 알코올 4~6%로, 와인의 절반 정도예요.","c5lc":"Hefe는 효모라는 뜻이에요. 걸러내지 않아서 맥주가 자연스럽게 뿌예요(naturtrüb).","q5c5":"효모가 아직 병 안에 있다는 뜻의 단어를 탭하세요."},"zh-hant":{"k1x":"原料","q1_spirits":"它是用什麼蒸餾的？","q1_sake":"它是用什麼釀造的？","q1_beer":"哪種穀物讓它與眾不同？","q5a":"點選酒精濃度。","xr_spirits":"你是 Spirits Explorer!","xr_sake":"你是 Sake Explorer!","xr_beer":"你是 Beer Explorer!","rmGrape":"葡萄","rmBarley":"大麥","rmCane":"甘蔗","rmAgave":"龍舌蘭","rmRice":"米","rmPotato":"地瓜","rmWheat":"小麥","rmOats":"燕麥","rmRye":"黑麥","caram":"焦糖","apric":"杏桃乾","melon":"哈密瓜","pear":"西洋梨","flower":"白花","smoke":"煙燻","banana":"香蕉","clove":"丁香","bread":"麵包","coffee":"咖啡","dchoc":"黑巧克力","pretz":"白香腸和蝴蝶餅","cog":"干邑","nii":"新潟","bay":"巴伐利亞","muc":"慕尼黑","JP":"日本","CN":"中國","KR":"南韓","TH":"泰國","c3n":"琥珀色的烈酒","c3w":"干邑 VSOP · 葡萄 · 法國","c3g1":"我在銅製壺式蒸餾器裡蒸餾兩次。","c3g2":"我在法國橡木桶裡沉睡好幾年。","c3g3":"蒸餾之前，我是一款清淡、酸度高的白葡萄酒。","c3ge":"葡萄！干邑是一種白蘭地：主要用白玉霓釀成的白葡萄酒，經蒸餾後在橡木桶中陳年。","c3ae":"橡木桶的歲月帶來香草和焦糖；葡萄則留下杏桃乾般的果乾香氣。","c3me":"干邑是法國西部的小城，位於波爾多北方。","c3pe":"它的溫暖和甜美的橡木香，和黑巧克力非常搭。","c3la":"烈酒很濃烈：干邑的酒精濃度至少 40%，大約是葡萄酒的三倍。","c3lc":"VSOP 表示在橡木桶中至少陳年 4 年。VS 至少 2 年，XO 至少 10 年。","q5c3":"點選表示至少陳年 4 年的字母。","c4n":"水晶般清澈的謎團","c4w":"純米大吟釀 · 米 · 日本","c4g1":"我清澈如水晶，酒精濃度約 15%。","c4g2":"一種叫做麴的黴菌，把我的澱粉變成糖。","c4g3":"我來自日本，我的穀粒在釀造前會先研磨。","c4ge":"米！清酒是用研磨過的米、水、麴和酵母釀成的。","c4ae":"高度研磨的米和低溫緩慢的發酵，帶來果香和花香（吟釀香）。不用橡木桶，所以沒有香草味。","c4me":"新潟位於日本多雪的西北沿岸，以清爽辛口的清酒聞名。","c4pe":"細緻又有果香：最適合搭配壽司和生魚片。","c4la":"清酒的酒精濃度通常是 15–16%，比大多數葡萄酒略高。","c4lc":"精米步合 50%：研磨後每粒米只剩一半。大吟釀必須在 50% 以下。","q5c4":"點選顯示研磨後每粒米還剩多少的數字。","c5n":"混濁的金色謎團","c5w":"Hefeweizen 小麥啤酒 · 小麥 · 德國","c5g1":"我金黃又混濁，頂著高高、蓬鬆的泡沫。","c5g2":"我的酵母給我香蕉和丁香的香氣。","c5g3":"在德文裡，我的名字意思是「酵母」和「小麥」。","c5ge":"小麥！德國小麥啤酒的麥芽中，至少一半是小麥麥芽。","c5ae":"小麥啤酒的酵母帶來香蕉和丁香的香氣，麥芽再添上一絲麵包香。","c5me":"小麥啤酒是巴伐利亞的經典：在慕尼黑，用高高的曲線酒杯盛裝。","c5pe":"在巴伐利亞，它和白香腸、蝴蝶餅是經典組合，早餐也這樣吃。","c5la":"大多數啤酒的酒精濃度是 4–6%，約是葡萄酒的一半。","c5lc":"Hefe 是酵母的意思：不經過濾，所以啤酒自然混濁（naturtrüb）。","q5c5":"點選一個表示酵母還在瓶中的字。"},"tr":{"k1x":"Hammadde","q1_spirits":"Neyden damıtılıyor?","q1_sake":"Neyden yapılıyor?","q1_beer":"Onu özel kılan tahıl hangisi?","q5a":"Alkol oranına dokun.","xr_spirits":"Artık bir Spirits Explorer'sın!","xr_sake":"Artık bir Sake Explorer'sın!","xr_beer":"Artık bir Beer Explorer'sın!","rmGrape":"Üzüm","rmBarley":"Arpa","rmCane":"Şeker kamışı","rmAgave":"Agav","rmRice":"Pirinç","rmPotato":"Tatlı patates","rmWheat":"Buğday","rmOats":"Yulaf","rmRye":"Çavdar","caram":"Karamel","apric":"Kuru kayısı","melon":"Kavun","pear":"Armut","flower":"Beyaz çiçekler","smoke":"Duman","banana":"Muz","clove":"Karanfil","bread":"Ekmek","coffee":"Kahve","dchoc":"Bitter çikolata","pretz":"Beyaz sosis ve pretzel","cog":"Cognac","nii":"Niigata","bay":"Bavyera","muc":"Münih","JP":"Japonya","CN":"Çin","KR":"Güney Kore","TH":"Tayland","c3n":"Kehribar renkli damıtık","c3w":"Konyak VSOP · Üzüm · Fransa","c3g1":"Bakır imbiklerde iki kez damıtılırım.","c3g2":"Fransız meşesi fıçılarda yıllarca dinlenirim.","c3g3":"Damıtılmadan önce hafif ve ekşimsi bir beyaz şarabım.","c3ge":"Üzüm! Konyak bir brendidir: çoğunlukla Ugni Blanc'tan yapılan beyaz şarap damıtılır ve meşede yıllandırılır.","c3ae":"Meşede geçen yıllar vanilya ve karamel getirir; üzüm ise kayısı gibi kuru meyve notaları bırakır.","c3me":"Cognac, Fransa'nın batısında, Bordeaux'nun kuzeyinde bir kasabadır.","c3pe":"Sıcaklığı ve tatlı meşe notaları bitter çikolatayla harika gider.","c3la":"Damıtık içkiler serttir: konyakta en az %40 alkol vardır, bir şarabın yaklaşık üç katı.","c3lc":"VSOP, meşede en az 4 yıl demektir. VS en az 2 yıl, XO en az 10 yıl.","q5c3":"En az 4 yıl yıllandığını söyleyen harflere dokun.","c4n":"Kristal berraklığında gizem","c4w":"Junmai Daiginjo · Pirinç · Japonya","c4g1":"Kristal gibi berrağım, yaklaşık %15 alkolüm var.","c4g2":"Kōji adlı bir küf, nişastamı şekere çevirir.","c4g3":"Japonya'dan geliyorum ve tanelerim mayalanmadan önce parlatılır.","c4ge":"Pirinç! Sake; parlatılmış pirinç, su, kōji ve mayadan yapılır.","c4ae":"Çok parlatılmış pirinç ve yavaş, serin bir fermantasyon meyvemsi, çiçeksi aromalar verir. Meşe yok, yani vanilya da yok.","c4me":"Japonya'nın karlı kuzeybatı kıyısındaki Niigata, hafif ve sek sake'leriyle ünlüdür.","c4pe":"Zarif ve meyvemsi: suşi ve sashimiyle mükemmel.","c4la":"Sake'de genellikle %15–16 alkol vardır, çoğu şaraptan biraz fazla.","c4lc":"Seimai buai %50: parlatmadan sonra her tanenin yalnızca yarısı kalır. Daiginjo'da bu oran %50 veya daha az olmalı.","q5c4":"Parlatmadan sonra her pirinç tanesinden ne kadar kaldığını gösteren sayıya dokun.","c5n":"Bulanık sarışın","c5w":"Hefeweizen · Buğday · Almanya","c5g1":"Altın renkli ve bulanığım, yüksek ve kabarık bir köpüğüm var.","c5g2":"Mayam bana muz ve karanfil aromaları verir.","c5g3":"Almanca adım 'maya' ve 'buğday' demek.","c5ge":"Buğday! Bir Alman buğday birasında maltın en az yarısı buğday maltıdır.","c5ae":"Buğday birası mayası muz ve karanfil aromaları yaratır; malt da ekmeğimsi bir nota ekler.","c5me":"Buğday birası Bavyera'nın klasiğidir: Münih'te uzun, kıvrımlı bardaklarda servis edilir.","c5pe":"Bavyera'da beyaz sosis ve pretzel ile klasiktir, kahvaltıda bile.","c5la":"Çoğu birada %4 ile %6 arası alkol vardır: bir şarabın yaklaşık yarısı.","c5lc":"Hefe maya demektir: süzülmez, bu yüzden bira doğal olarak bulanıktır (naturtrüb).","q5c5":"Mayanın hâlâ şişede olduğunu söyleyen bir kelimeye dokun."},"th":{"k1x":"วัตถุดิบ","q1_spirits":"กลั่นมาจากอะไร?","q1_sake":"หมักมาจากอะไร?","q1_beer":"ธัญพืชอะไรที่ทำให้พิเศษ?","q5a":"แตะดีกรีแอลกอฮอล์","xr_spirits":"คุณคือ Spirits Explorer!","xr_sake":"คุณคือ Sake Explorer!","xr_beer":"คุณคือ Beer Explorer!","rmGrape":"องุ่น","rmBarley":"ข้าวบาร์เลย์","rmCane":"อ้อย","rmAgave":"อากาเว่","rmRice":"ข้าว","rmPotato":"มันเทศ","rmWheat":"ข้าวสาลี","rmOats":"ข้าวโอ๊ต","rmRye":"ข้าวไรย์","caram":"คาราเมล","apric":"แอปริคอตแห้ง","melon":"เมลอน","pear":"ลูกแพร์","flower":"ดอกไม้สีขาว","smoke":"ควัน","banana":"กล้วย","clove":"กานพลู","bread":"ขนมปัง","coffee":"กาแฟ","dchoc":"ดาร์กช็อกโกแลต","pretz":"ไส้กรอกขาวกับเพรทเซล","cog":"คอนญัก","nii":"นีงาตะ","bay":"บาวาเรีย","muc":"มิวนิก","JP":"ญี่ปุ่น","CN":"จีน","KR":"เกาหลีใต้","TH":"ไทย","c3n":"สุรากลั่นสีอำพัน","c3w":"คอนญัก VSOP · องุ่น · ฝรั่งเศส","c3g1":"ฉันถูกกลั่นสองครั้งในหม้อกลั่นทองแดง","c3g2":"ฉันพักตัวหลายปีในถังไม้โอ๊กฝรั่งเศส","c3g3":"ก่อนถูกกลั่น ฉันคือไวน์ขาวที่เบาและเปรี้ยว","c3ge":"องุ่น! คอนญักคือบรั่นดี: ไวน์ขาว ส่วนใหญ่จากองุ่นยูนี บลอง นำมากลั่นแล้วบ่มในถังโอ๊ก","c3ae":"หลายปีในถังโอ๊กให้กลิ่นวานิลลาและคาราเมล ส่วนองุ่นทิ้งกลิ่นผลไม้แห้งอย่างแอปริคอต","c3me":"คอนญักเป็นเมืองทางตะวันตกของฝรั่งเศส ทางเหนือของบอร์โดซ์","c3pe":"ความอุ่นและกลิ่นหวานของไม้โอ๊กเข้ากันดีมากกับดาร์กช็อกโกแลต","c3la":"สุรากลั่นแรง: คอนญักมีแอลกอฮอล์อย่างน้อย 40% ราวสามเท่าของไวน์","c3lc":"VSOP หมายถึงบ่มในถังโอ๊กอย่างน้อย 4 ปี VS อย่างน้อย 2 ปี XO อย่างน้อย 10 ปี","q5c3":"แตะตัวอักษรที่บอกว่าบ่มมาอย่างน้อย 4 ปี","c4n":"ปริศนาใสดั่งคริสตัล","c4w":"จุนไม ไดกินโจ · ข้าว · ญี่ปุ่น","c4g1":"ฉันใสดั่งคริสตัล มีแอลกอฮอล์ราว 15%","c4g2":"เชื้อราที่เรียกว่าโคจิเปลี่ยนแป้งของฉันให้เป็นน้ำตาล","c4g3":"ฉันมาจากญี่ปุ่น และเมล็ดของฉันถูกขัดก่อนนำไปหมัก","c4ge":"ข้าว! สาเกหมักจากข้าวที่ขัดแล้ว น้ำ โคจิ และยีสต์","c4ae":"ข้าวที่ขัดมากและการหมักที่ช้าและเย็นให้กลิ่นผลไม้และดอกไม้ ไม่ใช้ถังไม้ จึงไม่มีกลิ่นวานิลลา","c4me":"นีงาตะ บนชายฝั่งตะวันตกเฉียงเหนือที่หิมะตกชุกของญี่ปุ่น มีชื่อเสียงด้านสาเกที่เบาและแห้ง","c4pe":"ละเอียดอ่อนและมีกลิ่นผลไม้: เข้ากันดีกับซูชิและซาชิมิ","c4la":"สาเกมักมีแอลกอฮอล์ 15–16% สูงกว่าไวน์ส่วนใหญ่เล็กน้อย","c4lc":"เซไมบุไอ 50%: หลังขัดแล้วเหลือเพียงครึ่งเดียวของแต่ละเมล็ด ไดกินโจต้องเหลือไม่เกิน 50%","q5c4":"แตะตัวเลขที่บอกว่าแต่ละเมล็ดข้าวเหลือเท่าไรหลังขัด","c5n":"ปริศนาสีทองขุ่น","c5w":"เฮเฟอไวเซน · ข้าวสาลี · เยอรมนี","c5g1":"ฉันมีสีทองและขุ่น มีฟองสูงฟูนุ่ม","c5g2":"ยีสต์ของฉันให้กลิ่นกล้วยและกานพลู","c5g3":"ในภาษาเยอรมัน ชื่อของฉันแปลว่า 'ยีสต์' และ 'ข้าวสาลี'","c5ge":"ข้าวสาลี! ในเบียร์ข้าวสาลีเยอรมัน มอลต์อย่างน้อยครึ่งหนึ่งเป็นมอลต์ข้าวสาลี","c5ae":"ยีสต์ของเบียร์ข้าวสาลีให้กลิ่นกล้วยและกานพลู ส่วนมอลต์เติมกลิ่นขนมปัง","c5me":"เบียร์ข้าวสาลีเป็นของคลาสสิกแห่งบาวาเรีย: ที่มิวนิกเสิร์ฟในแก้วทรงสูงโค้ง","c5pe":"ที่บาวาเรีย กินคู่กับไส้กรอกขาวและเพรทเซลเป็นคลาสสิก แม้แต่มื้อเช้า","c5la":"เบียร์ส่วนใหญ่มีแอลกอฮอล์ 4–6% ราวครึ่งหนึ่งของไวน์","c5lc":"Hefe แปลว่ายีสต์: ไม่ถูกกรองออก เบียร์จึงขุ่นตามธรรมชาติ (naturtrüb)","q5c5":"แตะคำที่บอกว่ายีสต์ยังอยู่ในขวด"}}).forEach(([l,v])=>{ if(TX[l]) Object.assign(TX[l],v); });
const x=k=>{ const v=TX[WL()][k]; return v!=null?v:(TX.en[k]!=null?TX.en[k]:k); };
const gname=n=>((GN[WL()]||{})[n])||n;
const E=s=>esc(String(s));
const track=(e,v)=>{ try{ if(window.twgTrack) window.twgTrack(e,v); }catch(_){} };
const sfx=k=>{ try{ const s=window.TWG_SFX; if(s) s.play(k); }catch(e){} };
const buzz=p=>{ try{ if(navigator.vibrate) navigator.vibrate(p); }catch(e){} };
const RM=()=>{ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };
const GP=()=>window.twgGP||null;

/* ---------- the cases ---------- */
const CASES=[
 {id:1,topic:"wine",n:"c1n",w:"c1w",col:"w",reg:"bgy",flag:"🇫🇷",country:"FR",pin:[240,293],place:"chab",
  grape:"Chardonnay",opts:["Chardonnay","Riesling","Sauvignon Blanc"],hardOpt:"Chenin Blanc",clues:["c1g1","c1g2","c1g3"],ge:"c1ge",
  aroma:{ok:["apple","lemon","stone"],easyOk:["apple","lemon"],easyNo:["choc","straw"],hardNo:["choc","straw","bcur"]},ae:"c1ae",
  map:["FR","IT","ES","DE"],me:"c1me",pair:{ok:"oyst",easy:["steak","cake"],hard:["lamb","curry"]},pe:"c1pe",
  label:{prod:"Domaine de la Chèvre Curieuse",name:"CHABLIS",app:"Appellation Chablis Contrôlée",vin:"2022",info:"Produit de France · 75 cl · 12,5 % vol",hardQ:"q5c1",hardOk:["name","app"],hardE:"c1lc"}},
 {id:2,topic:"wine",n:"c2n",w:"c2w",col:"r",reg:"rio",flag:"🇪🇸",country:"ES",pin:[135,397],place:"rio",
  grape:"Tempranillo",opts:["Tempranillo","Merlot","Pinot Noir"],hardOpt:"Cabernet Sauvignon",clues:["c2g1","c2g2","c2g3"],ge:"c2ge",
  aroma:{ok:["straw","van","coco"],easyOk:["straw","van"],easyNo:["lemon","grass"],hardNo:["lemon","grass","apple"]},ae:"c2ae",
  map:["ES","PT","FR","IT"],me:"c2me",pair:{ok:"lamb",easy:["oyst","tart"],hard:["sushi","salad"]},pe:"c2pe",
  label:{prod:"Bodegas La Cabra Curiosa",name:"RIOJA",extra:"RESERVA",app:"Denominación de Origen Calificada",vin:"2018",info:"Producto de España · 75 cl · 14 % vol",hardQ:"q5c2",hardOk:["extra"],hardE:"c2lc"}},
 /* spirits: a Cognac VSOP (raw material, aromas, the town on the map, a pairing, the age letters on the label) */
 {id:3,topic:"spirits",n:"c3n",w:"c3w",col:"a",reg:"cog",flag:"🇫🇷",country:"FR",pin:[176,332],place:"cog",
  grape:"rmGrape",opts:["rmGrape","rmBarley","rmCane"],hardOpt:"rmAgave",clues:["c3g1","c3g2","c3g3"],ge:"c3ge",
  aroma:{ok:["van","caram","apric"],easyOk:["van","caram"],easyNo:["straw","grass"],hardNo:["straw","grass","coco"]},ae:"c3ae",
  map:["FR","IT","ES","DE"],me:"c3me",pair:{ok:"dchoc",easy:["oyst","salad"],hard:["sushi","curry"]},pe:"c3pe",
  label:{prod:"Maison de la Chèvre Curieuse",name:"COGNAC",extra:"VSOP",app:"Appellation Cognac Contrôlée",abv:"40 % vol",info:"Produit de France · 70 cl",orn:"⚜",easyQ:"q5a",easyOk:["abv"],easyE:"c3la",hardQ:"q5c3",hardOk:["extra"],hardE:"c3lc"}},
 /* sake: a Junmai Daiginjo from Niigata (Japan is off the Europe map: the country round shows flags) */
 {id:4,topic:"sake",n:"c4n",w:"c4w",col:"k",reg:"nii",flag:"🇯🇵",country:"JP",flags:["JP","CN","KR","TH"],place:"nii",
  grape:"rmRice",opts:["rmRice","rmGrape","rmBarley"],hardOpt:"rmPotato",clues:["c4g1","c4g2","c4g3"],ge:"c4ge",
  aroma:{ok:["melon","pear","flower"],easyOk:["melon","flower"],easyNo:["choc","smoke"],hardNo:["choc","smoke","van"]},ae:"c4ae",
  me:"c4me",pair:{ok:"sushi",easy:["steak","cake"],hard:["curry","lamb"]},pe:"c4pe",
  label:{prod:"山羊酒造 · Yagi Shuzō",name:"純米大吟醸",extra:"精米歩合 · Seimai buai 50%",app:"JUNMAI DAIGINJO · GI Niigata",abv:"16% vol",info:"Product of Japan · 720 ml",orn:"◉",easyQ:"q5a",easyOk:["abv"],easyE:"c4la",hardQ:"q5c4",hardOk:["extra"],hardE:"c4lc"}},
 /* beer: a Bavarian Hefeweizen */
 {id:5,topic:"beer",n:"c5n",w:"c5w",col:"b",reg:"bay",flag:"🇩🇪",country:"DE",pin:[352,286],cny:-26,place:"muc",
  grape:"rmWheat",opts:["rmWheat","rmRice","rmOats"],hardOpt:"rmRye",clues:["c5g1","c5g2","c5g3"],ge:"c5ge",
  aroma:{ok:["banana","clove","bread"],easyOk:["banana","clove"],easyNo:["coffee","smoke"],hardNo:["coffee","smoke","coco"]},ae:"c5ae",
  map:["DE","FR","IT","ES"],me:"c5me",pair:{ok:"pretz",easy:["cake","oyst"],hard:["lamb","sushi"]},pe:"c5pe",
  label:{prod:"Brauerei Zur Neugierigen Geiß",name:"HEFEWEIZEN",extra:"Naturtrüb",app:"Bayerisches Bier g.g.A.",abv:"5,4 % vol",info:"Produkt aus Deutschland · 0,5 l",orn:"◆ ◇ ◆",easyQ:"q5a",easyOk:["abv"],easyE:"c5la",hardQ:"q5c5",hardOk:["name","extra"],hardE:"c5lc"}}
];
/* the player's interests (asked after the Goat Play card, changed in Settings): their cases come first */
const TOPS=["wine","spirits","sake","beer"];
const tp=C=>(C&&C.topic)||"wine";
const myTopics=()=>{ try{ const a=JSON.parse(lsGet("twg-topics")||"null"); if(Array.isArray(a)){ const b=a.filter(t=>TOPS.indexOf(t)>=0); if(b.length) return b; } }catch(e){} return ["wine"]; };
function order(){ const my=myTopics(), rank=c=>{ const i=my.indexOf(tp(c)); return i<0?10+TOPS.indexOf(tp(c)):i; }; return CASES.slice().sort((a,b)=>(rank(a)-rank(b))||(a.id-b.id)); }
const num=C=>order().indexOf(C)+1;
function firstFor(t){ const dc=doneCases(), list=t&&t!=="all"?CASES.filter(c=>tp(c)===t):order(); return (list.find(c=>!dc[c.id])||list[0]||CASES[0]).id; }
const nextCase=C=>{ const dc=doneCases(); return order().find(c=>c.id!==C.id&&!dc[c.id]); };
const CLOVE=`<svg viewBox="0 0 40 40" width="1em" height="1em" aria-hidden="true"><path d="M18.2 15h3.6l-.9 21.4c-.1 1.6-1.7 1.6-1.8 0z" fill="#7a4a2a"/><path d="M13.5 14.5 8 9.5l7.5.6zM26.5 14.5 32 9.5l-7.5.6zM16.6 7 20 1.5 23.4 7z" fill="#6b3f22"/><circle cx="20" cy="10.5" r="5.6" fill="#8b5a33"/><circle cx="19" cy="9.6" r="2.4" fill="#b07a47"/></svg>`;
const AROMA={apple:"🍏",lemon:"🍋",stone:"🪨",choc:"🍫",straw:"🍓",bcur:"🫐",van:"🍦",coco:"🥥",grass:"🌿",
  caram:"🍮",apric:"🍑",melon:"🍈",pear:"🍐",flower:"🌸",smoke:"💨",banana:"🍌",clove:CLOVE,bread:"🍞",coffee:"☕"};
const DISH={oyst:"🦪",steak:"🥩",cake:"🍰",lamb:"🍖",curry:"🍛",sushi:"🍣",salad:"🥗",tart:"🥧",dchoc:"🍫",pretz:"🥨"};
const FLAG={JP:"🇯🇵",CN:"🇨🇳",KR:"🇰🇷",TH:"🇹🇭"};
/* country centres in the map's own coordinates (for "try further west" hints) */
const CC={GB:[169,157],UA:[620,216],TR:[750,400],TN:[328,589],CH:[303,316],SE:[384,-25],ES:[111,439],SK:[461,263],SI:[400,326],RS:[495,355],RO:[550,308],PT:[37,441],PL:[449,191],NO:[341,-52],
 NL:[269,198],MA:[-22,650],ME:[476,389],MD:[593,268],MK:[518,407],LU:[273,252],LT:[493,114],LV:[498,79],IT:[367,385],IE:[94,158],HU:[464,296],GR:[541,450],DE:[332,225],FR:[219,318],FI:[475,-82],
 EE:[499,38],DK:[316,114],CZ:[401,248],HR:[426,344],BG:[568,372],BA:[449,362],BE:[255,233],BY:[552,139],AT:[388,295],DZ:[193,720],AL:[494,422],XK:[500,385],RU:[942,-510]};
const ROUNDS=["grape","aroma","map","pair","label"], RIC={grape:"🍇",aroma:"👃",map:"📍",pair:"🍽️",label:"🏷️"};

/* ---------- state ---------- */
let M=null;
const doneCases=()=>{ const G=GP(); try{ return (G&&G.state().wd)||{}; }catch(e){ return {}; } };
function loadMap(){ if(window.WDMAP||document.getElementById("wdmapjs")) return; const s=document.createElement("script"); s.id="wdmapjs"; s.src="wd-map.js?v=1"; s.onload=()=>{ if(view==="wd"&&M&&M.r&&M.r.k==="map") render(); }; document.head.appendChild(s); }
function newRound(C,k,hard){ const r={k,hard,miss:0,done:false,ok:false,xp:0,bad:[]};
  if(k==="grape"){ r.clues=hard?1:2; r.c0=r.clues; r.opts=shuffle(hard?C.opts.concat(C.hardOpt):C.opts.slice()); }
  if(k==="aroma"){ const ok=hard?C.aroma.ok:C.aroma.easyOk, no=hard?C.aroma.hardNo:C.aroma.easyNo; r.need=ok.slice(); r.tiles=shuffle(ok.concat(no)); r.found=[]; }
  if(k==="map"){ r.cand=hard?null:C.map; }
  if(k==="pair"){ r.opts=shuffle([C.pair.ok].concat(hard?C.pair.hard:C.pair.easy)); }
  if(k==="label"){ r.q=hard?C.label.hardQ:(C.label.easyQ||"q5v"); r.okz=hard?C.label.hardOk:(C.label.easyOk||["vin"]); }
  return r; }
const prompt=r=>r.k==="grape"?x(tp(M.C)==="wine"?"q1":"q1_"+tp(M.C)):r.k==="aroma"?x("q2").replace("{n}",r.need.length):r.k==="map"?x("q3"):r.k==="pair"?x("q4"):x(r.q);
function start(id,direct){ const C=CASES.find(c=>c.id===+id)||CASES[0]; loadMap();
  try{ if(typeof quiz!=="undefined") quiz=null; if(typeof GM!=="undefined") GM=null; }catch(e){}
  M={C,i:-1,xp:0,hard:false,t0:Date.now(),fin:false,res:[],direct:!!direct}; view="wd";   // (C first, so prompt() below knows the case)
  track("onb","wd_open"+(C.id>1?C.id:""));
  if(direct){ begin(); return; }   // from the goal card: straight into the first challenge, the story told above it
  render(); window.scrollTo(0,0); }
const plv=()=>{ try{ return (GP()&&GP().level)?GP().level():1; }catch(e){ return 1; } };   // the player's game level: Medium and Hard play every clue in its hard form
function begin(){ M.i=0; M.t0=Date.now(); M.r=newRound(M.C,"grape",plv()>=2); M.say=prompt(M.r); M.mood="n10"; render(); window.scrollTo(0,0); track("onb","wd_start"+(M.C.id>1?M.C.id:"")); }

/* ---------- answers ---------- */
const OKS=["ok1","ok2","ok3","ok4"], OKG=["n14","dance","g07","n04"];
function base(r){ let b=r.hard?30:20; if(r.k==="grape") b-=Math.max(0,r.clues-r.c0)*5; return Math.max(r.hard?20:15,b); }
function finish(solved){ const r=M.r; r.done=true; r.ok=solved; r.xp=!solved?5:r.miss===0?base(r):10; M.xp+=r.xp; M.hard=solved&&r.miss===0;
  const C=M.C; r.exp=r.k==="grape"?C.ge:r.k==="aroma"?C.ae:r.k==="map"?C.me:r.k==="pair"?C.pe:(r.q===C.label.hardQ?C.label.hardE:(C.label.easyE||"lv"));
  if(solved){ const j=Math.floor(Math.random()*OKS.length); M.say=x(OKS[j]); M.mood=OKG[j]; sfx(r.miss===0&&M.res.filter(z=>z.miss===0).length>=2?"streak":"correct"); buzz(15); }
  else { M.say=x("rev"); M.mood="n09"; sfx("wrong"); }
  if(r.k==="aroma"&&!solved) r.found=r.need.slice();
  M.res.push({k:r.k,ok:solved,miss:r.miss,hard:r.hard}); track("onb","wd_r"+(M.i+1)+(M.C.id>1?"_c"+M.C.id:""));
  render(); }
function miss(v,hint){ const r=M.r; r.miss++; if(v!=null&&r.bad.indexOf(v)<0) r.bad.push(v); sfx("wrong"); buzz([30,40,30]);
  if(r.miss>=2){ finish(false); return; }
  if(r.k==="grape"&&r.clues<3) r.clues++;
  M.say=hint||x("no1"); M.mood="n13"; M.shake=v; render(); }
function answer(v){ const r=M&&M.r; if(!r||r.done) return; const C=M.C;
  if(r.k==="grape"){ if(v===C.grape) finish(true); else miss(v); return; }
  if(r.k==="aroma"){ if(r.found.indexOf(v)>=0||r.bad.indexOf(v)>=0) return;
    if(r.need.indexOf(v)>=0){ r.found.push(v); sfx("correct"); buzz(10); M.pop=v; if(r.found.length===r.need.length) finish(true); else render(); }
    else miss(v); return; }
  if(r.k==="map"){ if(v===C.country){ finish(true); return; } if(C.flags){ miss(v); return; }
    const a=CC[v], b=CC[C.country]; let h=x("no1");
    if(a&&b){ const dx=b[0]-a[0], dy=b[1]-a[1]; h=Math.abs(dx)>Math.abs(dy)?(dx<0?x("dirW"):x("dirE")):(dy<0?x("dirN"):x("dirS")); }
    miss(v,h); return; }
  if(r.k==="pair"){ if(v===C.pair.ok) finish(true); else miss(v); return; }
  if(r.k==="label"){ if(r.okz.indexOf(v)>=0) finish(true); else miss(v); return; } }
function next(){ if(!M) return; if(M.i<ROUNDS.length-1){ M.i++; M.r=newRound(M.C,ROUNDS[M.i],M.hard||plv()>=2); M.say=prompt(M.r); M.mood="n10"; M.shake=null; M.pop=null; render(); window.scrollTo(0,0); return; }
  end(); }
function end(){ const C=M.C, G=GP(), secs=Math.round((Date.now()-M.t0)/1000); M.fin=true; M.bonus=25; M.total=M.xp+M.bonus; M.score=M.res.filter(z=>z.ok).length;
  const first=!(G&&G.state().badge&&G.state().badge.explorer);
  M.first=first; M.newStamp=false;
  if(G){ try{ G.award("wd",M.score,M.total); }catch(e){} try{ M.newStamp=G.stamp(C.reg); }catch(e){} try{ G.badge("explorer"); }catch(e){} try{ G.mission(C.id,M.total,secs); }catch(e){} }
  sfx("fanfare"); try{ if(!RM()) cheers(22); }catch(e){}
  const b=secs<60?"lt60":secs<90?"60_90":secs<120?"90_120":secs<180?"120_180":"gt180";
  track("onb","wd_done"+(C.id>1?C.id:"")); track("onb","wd_t"+b);
  render(); window.scrollTo(0,0); }

/* ---------- drawing ---------- */
function bunch(col){ const cs=[[40,36],[60,36],[80,36],[30,54],[50,54],[70,54],[90,54],[40,72],[60,72],[80,72],[50,90],[70,90],[60,107]];
  const g=col==="w"?["#eef0b0","#b7c45a","#8c9a3a"]:["#9a5a98","#5e2459","#3b1638"];
  return `<svg class="wdbunch" viewBox="0 0 120 130" aria-hidden="true"><defs><radialGradient id="wdb${col}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${g[0]}"/><stop offset=".6" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></radialGradient></defs>
   <path d="M60 24 C60 14 66 8 74 4" stroke="#6b4b2a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M64 18 C78 4 102 8 108 24 C92 30 76 28 64 18Z" fill="#6f8f3a"/><path d="M68 18 C82 14 94 16 104 23" stroke="#4e6a28" stroke-width="1.6" fill="none"/>
   ${cs.map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="11.5" fill="url(#wdb${col})" style="--d:${i*30}ms"/><circle cx="${a-4}" cy="${b-4}" r="2.6" fill="#fff" opacity=".55"/>`).join("")}</svg>`; }
/* the source of a spirit, a sake or a beer (the grape bunch stays for wine) */
function rawArt(C){ const t=tp(C);
  if(t==="spirits") return `<svg class="wdbunch" viewBox="0 0 120 130" aria-hidden="true"><defs><radialGradient id="wdcu" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f6c08c"/><stop offset=".55" stop-color="#c46a2e"/><stop offset="1" stop-color="#7a3b16"/></radialGradient></defs>
    <rect x="14" y="108" width="74" height="12" rx="3" fill="#5a3a26"/><path d="M20 110 C18 74 34 64 51 64 C68 64 84 74 82 110Z" fill="url(#wdcu)"/><ellipse cx="51" cy="60" rx="15" ry="9" fill="url(#wdcu)"/>
    <path d="M58 54 C74 30 96 34 101 62 L101 84" stroke="#b5642a" stroke-width="5.5" fill="none" stroke-linecap="round"/><rect x="90" y="80" width="23" height="32" rx="5" fill="#8a5a3a"/><path d="M93 90h17M93 100h17" stroke="#6b4329" stroke-width="2"/>
    <path d="M30 86c6-6 14-8 20-8" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  if(t==="sake") return `<svg class="wdbunch" viewBox="0 0 120 130" aria-hidden="true"><defs><radialGradient id="wdri" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1ece0"/><stop offset="1" stop-color="#d9cfb8"/></radialGradient></defs>
    <ellipse cx="60" cy="112" rx="46" ry="11" fill="#2b2523"/><ellipse cx="60" cy="109" rx="40" ry="8" fill="#a12a2a"/>
    ${[[40,96,-30],[54,92,10],[68,96,40],[82,98,-15],[47,82,25],[62,80,-20],[76,84,15],[56,68,-5],[70,70,30]].map(([a,b,r],i)=>`<ellipse cx="${a}" cy="${b}" rx="7" ry="10.5" fill="url(#wdri)" stroke="#cbbf9f" stroke-width="1" transform="rotate(${r} ${a} ${b})" style="--d:${i*40}ms"/>`).join("")}</svg>`;
  return `<svg class="wdbunch" viewBox="0 0 120 130" aria-hidden="true"><defs><linearGradient id="wdwh" x1="0" x2="1"><stop offset="0" stop-color="#f4d27c"/><stop offset="1" stop-color="#c8902c"/></linearGradient></defs>
    <path d="M60 126 C60 96 60 62 60 34" stroke="#b8862b" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${[40,52,64,76,88].map((y,i)=>`<ellipse cx="51" cy="${y}" rx="7" ry="11" fill="url(#wdwh)" transform="rotate(-28 51 ${y})" style="--d:${i*60}ms"/><ellipse cx="69" cy="${y}" rx="7" ry="11" fill="url(#wdwh)" transform="rotate(28 69 ${y})" style="--d:${i*60+30}ms"/>`).join("")}
    <ellipse cx="60" cy="30" rx="6" ry="10" fill="url(#wdwh)"/>${[38,50,62,74].map(y=>`<path d="M47 ${y-6} L30 ${y-26} M73 ${y-6} L90 ${y-26}" stroke="#d9a843" stroke-width="1.4"/>`).join("")}<path d="M60 20 L60 2" stroke="#d9a843" stroke-width="1.4"/></svg>`; }
function drink(C){ const t=tp(C);
  if(t==="spirits") return `<svg class="wdglass" viewBox="0 0 80 132" aria-hidden="true"><path d="M13 44C13 76 27 88 40 88S67 76 67 44C67 32 58 24 40 24S13 32 13 44Z" fill="rgba(255,255,255,.4)" stroke="#bfa575" stroke-width="2"/><path d="M15 60H65C62 77 52 85 40 85S18 77 15 60Z" fill="#c27a2c"/><path d="M21 40C20 50 23 60 28 66" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/><rect x="38" y="88" width="4" height="26" rx="2" fill="#bfa575"/><ellipse cx="40" cy="118" rx="20" ry="5.5" fill="#bfa575"/></svg>`;
  if(t==="sake") return `<svg class="wdglass" viewBox="0 0 80 132" aria-hidden="true"><path d="M30 18h20v8c10 8 16 20 16 36v34c0 8-6 12-12 12H26c-6 0-12-4-12-12V62c0-16 6-28 16-36z" fill="#f6f1e6" stroke="#9fb6d6" stroke-width="2"/><path d="M14 74h52v10H14z" fill="#2f5fa8" opacity=".85"/><ellipse cx="40" cy="18" rx="10" ry="3" fill="#e8e0cf"/>
    <path d="M44 108h30l-4 16c-1 3-3 4-6 4H54c-3 0-5-1-6-4z" fill="#fbfaf5" stroke="#9fb6d6" stroke-width="1.6" transform="translate(-6 -4)"/><ellipse cx="53" cy="104" rx="15" ry="3.6" fill="#eef3fb" stroke="#9fb6d6" stroke-width="1.6"/><ellipse cx="53" cy="104.5" rx="8" ry="1.8" fill="none" stroke="#2f5fa8" stroke-width="1.6"/></svg>`;
  if(t==="beer") return `<svg class="wdglass" viewBox="0 0 80 132" aria-hidden="true"><path d="M24 6C21 26 17 44 21 60C25 74 30 82 30 98L28 122H52L50 98C50 82 55 74 59 60C63 44 59 26 56 6Z" fill="#efb54a" stroke="#bfa575" stroke-width="2"/><path d="M24 6C23 12 22 16 22 21H58C58 16 57 12 56 6Z" fill="#fffaf0"/><circle cx="30" cy="6" r="6" fill="#fffaf0"/><circle cx="41" cy="4" r="7" fill="#fffaf0"/><circle cx="51" cy="6" r="6" fill="#fffaf0"/>
    <path d="M29 30C27 44 27 56 31 66" stroke="#fff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/><rect x="26" y="120" width="28" height="5" rx="2" fill="#bfa575"/></svg>`;
  return glass(C.col); }
function glass(col){ const f=col==="w"?"#f2dc8a":"#8e1b3a";
  return `<svg class="wdglass" viewBox="0 0 80 132" aria-hidden="true"><path d="M30 64 C14 60 10 40 12 8 H68 C70 40 66 60 50 64Z" fill="rgba(255,255,255,.4)" stroke="#bfa575" stroke-width="2"/>
   <path d="M14 30 H66 C65 48 60 58 40 61 C20 58 15 48 14 30Z" fill="${f}"/><path d="M22 14 C20 26 21 40 26 50" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
   <rect x="38" y="62" width="4" height="52" rx="2" fill="#bfa575"/><ellipse cx="40" cy="118" rx="22" ry="6" fill="#bfa575"/></svg>`; }
function badgeSVG(){ return `<svg class="wdbdg" viewBox="0 0 160 190" aria-hidden="true"><defs><linearGradient id="wdg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dc8f"/><stop offset=".5" stop-color="#d4a23a"/><stop offset="1" stop-color="#a87b22"/></linearGradient>
  <radialGradient id="wdg2" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#a3284f"/><stop offset="1" stop-color="#5b0f2a"/></radialGradient></defs>
  <path d="M54 118 L38 184 L60 172 L72 188 L82 126Z" fill="#7a1838"/><path d="M106 118 L122 184 L100 172 L88 188 L78 126Z" fill="#5b0f2a"/>
  <circle cx="80" cy="80" r="72" fill="url(#wdg1)"/><circle cx="80" cy="80" r="60" fill="url(#wdg2)" stroke="#f7dc8f" stroke-width="2"/>
  <circle cx="80" cy="80" r="50" fill="none" stroke="#f7dc8f" stroke-opacity=".45" stroke-dasharray="2 5"/>
  <path d="M80 30 L89 71 L130 80 L89 89 L80 130 L71 89 L30 80 L71 71Z" fill="#fbf5e9"/><path d="M80 30 L89 71 L80 80Z M130 80 L89 89 L80 80Z M80 130 L71 89 L80 80Z M30 80 L71 71 L80 80Z" fill="#e9c877"/>
  <circle cx="80" cy="80" r="8" fill="#5b0f2a" stroke="#f7dc8f" stroke-width="2.5"/></svg>`; }
const say=()=>`<div class="wdsay">${gfree(M.mood||"n10",72)}<p class="wdbub" role="status" aria-live="polite">${E(M.say||"")}</p></div>`;
function head(){ const p=(M.i+(M.r&&M.r.done?1:0))/ROUNDS.length;
  return `<div class="wdtop"><button type="button" class="wdx" data-wd="quit" aria-label="✕">✕</button><div class="wdbar" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${M.i+(M.r&&M.r.done?1:0)}"><i style="width:${Math.round(p*100)}%"></i></div><span class="wdxp">⚡ <b>${M.xp}</b></span></div>
   <ol class="wdev">${ROUNDS.map((k,j)=>{ const z=M.res[j]; return `<li class="${z?"on":""}${j===M.i&&!(M.r&&M.r.done)?" cur":""}"><span>${z?"✓":RIC[k]}</span><small>${E(rk(j))}</small></li>`; }).join("")}</ol>`; }
const rk=j=>j===0&&M&&tp(M.C)!=="wine"?x("k1x"):x("k"+(j+1));
function grapeHTML(r){ const C=M.C;
  return `<div class="wdgr">${tp(C)==="wine"?bunch(C.col):rawArt(C)}<ol class="wdclues">${C.clues.slice(0,r.done?3:r.clues).map((k,j)=>`<li${j===r.clues-1&&!r.done?' class="new"':""}>${E(x(k))}</li>`).join("")}</ol></div>
   ${!r.done&&r.clues<3?`<button type="button" class="wdmore" data-wd="clue">💡 ${E(x("more"))}</button>`:""}
   <div class="wdopts">${r.opts.map(o=>{ const st=r.done?(o===C.grape?" ok":r.bad.indexOf(o)>=0?" no":" dim"):r.bad.indexOf(o)>=0?" no":"";
     return `<button type="button" class="wdopt${st}${M.shake===o?" shake":""}" data-wd="ans" data-v="${E(o)}"${r.done||r.bad.indexOf(o)>=0?" disabled":""}><i class="dot ${C.col}"></i>${E(tp(C)==="wine"?gname(o):x(o))}</button>`; }).join("")}</div>`; }
function aromaHTML(r){ return `<div class="wdaro${r.tiles.length>4?" six":""}">${r.tiles.map(k=>{ const ok=r.found.indexOf(k)>=0, no=r.bad.indexOf(k)>=0;
   return `<button type="button" class="wdtile${ok?" ok":""}${no?" no":""}${M.shake===k?" shake":""}${M.pop===k?" pop":""}" data-wd="ans" data-v="${k}"${r.done||ok||no?" disabled":""} aria-pressed="${ok}"><span class="em" aria-hidden="true">${AROMA[k]}</span><b>${E(x(k))}</b></button>`; }).join("")}</div>`; }
function flagsHTML(r){ const C=M.C;
  return `<div class="wddish wdfl">${C.flags.map(k=>{ const st=r.done?(k===C.country?" ok":r.bad.indexOf(k)>=0?" no":" dim"):r.bad.indexOf(k)>=0?" no":"";
    return `<button type="button" class="wdd${st}${M.shake===k?" shake":""}" data-wd="ans" data-v="${k}"${r.done||r.bad.indexOf(k)>=0?" disabled":""}><span class="em" aria-hidden="true">${FLAG[k]||"🏳️"}</span><b>${E(x(k))}</b></button>`; }).join("")}</div>${r.done?`<p class="wdplace">📍 ${E(x(C.place))}</p>`:""}`; }
function mapHTML(r){ const Wm=window.WDMAP, C=M.C; if(C.flags) return flagsHTML(r); if(!Wm) return `<div class="wdmap wait"><span class="wdspin" aria-hidden="true"></span></div>`;
  const A11=["FR","ES","IT","DE","PT"];
  const paths=Object.keys(Wm.p).map(k=>{ const cand=!r.cand||r.cand.indexOf(k)>=0, bad=r.bad.indexOf(k)>=0, tap=!r.done&&cand&&!bad;
    let cl="c"+(cand?" cand":" off")+(bad?" no":"")+(r.done&&k===C.country?" ok":"")+(M.shake===k?" flash":"");
    const a=tap&&A11.indexOf(k)>=0?` tabindex="0" role="button" aria-label="${E(x(k))}"`:"";
    return `<path d="${Wm.p[k]}" class="${cl}"${tap?` data-wdc="${k}"`:""}${a}/>`; }).join("");
  const pin=r.done?`<g transform="translate(${C.pin[0]} ${C.pin[1]})"><g class="wdpin"><circle class="halo" r="20"/><circle class="dot" r="8"/><text y="-20">${E(x(C.place))}</text></g></g><text class="wdcn" x="${CC[C.country][0]}" y="${CC[C.country][1]+(C.cny!=null?C.cny:C.country==="FR"?42:30)}">${E(x(C.country))}</text>`:"";
  return `<div class="wdmap"><svg viewBox="0 110 600 470" role="group" aria-label="${E(x("q3"))}"><rect x="0" y="110" width="600" height="470" class="sea"/>${paths}${pin}</svg></div>`; }
function pairHTML(r){ const C=M.C;
  return `<div class="wdpr">${drink(C)}<div class="wddish">${r.opts.map(k=>{ const st=r.done?(k===C.pair.ok?" ok":r.bad.indexOf(k)>=0?" no":" dim"):r.bad.indexOf(k)>=0?" no":"";
    return `<button type="button" class="wdd${st}${M.shake===k?" shake":""}" data-wd="ans" data-v="${k}"${r.done||r.bad.indexOf(k)>=0?" disabled":""}><span class="em" aria-hidden="true">${DISH[k]}</span><b>${E(x(k))}</b></button>`; }).join("")}</div></div>`; }
function labelHTML(r){ const L=M.C.label;
  const z=(k,txt)=>{ const st=r.done?(r.okz.indexOf(k)>=0?" ok":""):(r.bad.indexOf(k)>=0?" no":""); return `<button type="button" class="lz z-${k}${st}${M.shake===k?" shake":""}" data-wd="ans" data-v="${k}"${r.done?" disabled":""}>${E(txt)}</button>`; };
  return `<div class="wdlw"><div class="wdlab c${M.C.id}">${z("prod",L.prod)}<span class="lorn" aria-hidden="true">${L.orn||"❦"}</span>${z("name",L.name)}${L.extra?z("extra",L.extra):""}${z("app",L.app)}${L.vin?z("vin",L.vin):""}${L.abv?z("abv",L.abv):""}${z("info",L.info)}</div></div>`; }
function playHTML(){ const r=M.r; let body="";
  if(r.k==="grape") body=grapeHTML(r); else if(r.k==="aroma") body=aromaHTML(r); else if(r.k==="map") body=mapHTML(r); else if(r.k==="pair") body=pairHTML(r); else body=labelHTML(r);
  const last=M.i===ROUNDS.length-1;
  const fb=r.done?`<div class="wdfb ${r.ok?"ok":"rev"}"><p><b>+${r.xp} XP</b> ${E(x(r.exp))}</p><button type="button" class="obgo wdnext" data-wd="next">${E(last?x("solve"):x("next"))}</button></div>`:"";
  const lead=M.direct&&M.i===0&&!r.done?`<p class="wdlead"><b>🔎 ${E(x("case").replace("{n}",num(M.C)))} · ${E(x(M.C.n))}</b>${E(x("story"))}</p>`:"";
  return `<section class="view wdv">${head()}${lead}${say()}<div class="wdplay k-${r.k}">${body}</div>${fb}</section>`; }
function introHTML(){ const C=M.C;
  return `<section class="view wdv wdin"><div class="wdtop"><button type="button" class="wdx" data-wd="quit" aria-label="✕">✕</button></div>
   <div class="wdcase"><div class="wdbot" aria-hidden="true"><svg viewBox="0 0 90 220"><defs><linearGradient id="wdbt" x1="0" x2="1"><stop offset="0" stop-color="#173b2a"/><stop offset=".45" stop-color="#2f6b4c"/><stop offset="1" stop-color="#173b2a"/></linearGradient></defs>
    <path d="M36 6 H54 V58 C54 74 76 82 76 108 V206 C76 212 72 216 66 216 H24 C18 216 14 212 14 206 V108 C14 82 36 74 36 58Z" fill="url(#wdbt)"/><rect x="34" y="4" width="22" height="22" rx="3" fill="#7a1838"/>
    <rect x="20" y="128" width="50" height="58" rx="4" fill="#fbf5e9" stroke="#d4a23a" stroke-width="2"/><text x="45" y="166" text-anchor="middle" font-size="30" font-weight="800" fill="#7a1838">?</text></svg></div>
    <p class="wdk">🔎 ${E(x("t"))} · ${E(x("case").replace("{n}",num(C)))}</p><h1>${E(x(C.n))}</h1><p class="wdst">${E(x("story"))}</p>
    <ol class="wdev big">${ROUNDS.map((k,j)=>`<li><span>${RIC[k]}</span><small>${E(rk(j))}</small></li>`).join("")}</ol></div>
   <div class="wdfoot"><button type="button" class="obgo" data-wd="begin">${E(x("go"))}</button></div></section>`; }
function stampHTML(C,big){ const d=new Date(); let ds=""; try{ ds=d.toLocaleDateString(typeof LOC==="function"?LOC():undefined,{day:"numeric",month:"short",year:"numeric"}); }catch(e){ ds=d.toDateString(); }
  return `<div class="wdstamp${big?" big":""}"><span aria-hidden="true">${C.flag}</span><b>${E(x(C.reg))}</b><i>${E(ds)}</i></div>`; }
function endHTML(){ const C=M.C, G=GP(), lad=G?G.ladder():{i:0,name:"Wine Curious",xp:M.total,p:0,next:0};
  const A=window.twgAccount, need=!!(A&&A.enabled&&A.enabled()&&!A.signedIn());
  const nx=nextCase(C);
  return `<section class="view wdv wdend"><div class="wdhero"><div class="wdrays" aria-hidden="true"></div>${badgeSVG()}</div>
   <p class="wdsolved">✓ ${E(x("solved"))} <span>${E(x(C.w))}</span></p><h1>${E(x(tp(C)==="wine"?"xr":"xr_"+tp(C)))}</h1>
   <div class="wdstats"><div><b class="wdcnt" data-n="${M.total}">+${M.total}</b><span>${E(x("xp"))}</span></div><div><b>🏅</b><span>${M.first?E(x("badge"))+"<br>":""}<em>${E(x("bname"))}</em></span></div></div>
   <div class="wdlv"><div class="wdlvt"><b>${E(x("lvl"))} ${lad.i+1} · ${E(lad.name)}</b><span>⚡ ${lad.xp} XP</span></div><div class="wdlvb"><i style="width:${Math.max(4,Math.round(lad.p*100))}%"></i></div>${lad.next?`<small>${E(x("toNext").replace("{n}",lad.next))}</small>`:""}</div>
   <div class="wdpp"><div><small>🛂 ${E(x("pass"))}</small><b>${E(x("stamp").replace("{r}",x(C.reg)))}</b></div>${stampHTML(C,true)}</div>
   ${plv()<3&&GP()&&GP().setLevel?`<button type="button" class="wdup" data-wd="up">⬆️ ${E(x("up"))}</button>`:""}
   <div class="wdnx"><small>${E(x("nextM"))}</small>${nx?`<b>🔎 ${E(x("case").replace("{n}",num(nx)))} · ${E(x(nx.n))}</b><button type="button" class="btn" data-wd="start" data-v="${nx.id}">${E(x("play"))}</button>`:`<b>${E(x("soon"))}</b>`}</div>
   <div class="wdcta">${need?`<button type="button" class="obgo" data-wd="save">${E(x("save"))}</button><button type="button" class="oblater" data-wd="guest">${E(x("guest"))}</button>`:`<button type="button" class="obgo" data-wd="guest">${E(x("cont"))}</button>`}</div></section>`; }
function html(){ if(!M) return ""; if(M.fin) return endHTML(); if(M.i<0) return introHTML(); return playHTML(); }
function countUp(){ const el=document.querySelector(".wdcnt"); if(!el||RM()) return; const n=+el.dataset.n||0, t0=performance.now();
  const step=t=>{ const k=Math.min(1,(t-t0)/900); el.textContent="+"+Math.round(n*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(step); }; requestAnimationFrame(step); }

/* ---------- the Goat Play home: the missions path (the player's interests first) ---------- */
const TICON={wine:"🍷",spirits:"🥃",sake:"🍶",beer:"🍺"};
function card(){ const dc=doneCases(), G=GP(); let st=null; try{ st=G&&G.state(); }catch(e){}
  const nStamps=st&&st.pass?Object.keys(st.pass).length:0, L=order(), cur=L.find(c=>!dc[c.id]);
  return `<div class="wdmis"><div class="wdmish"><b>🔎 ${E(x("missions"))}</b><small>${E(x("t"))} · ${E(x("s"))}</small></div><ol class="wdpath">
   ${L.map((c,i)=>{ const d=dc[c.id], on=cur&&cur.id===c.id;
     return `<li class="${d?"done":on?"cur":""}"><span class="n">${d?"✓":i+1}<i class="wdtp" aria-hidden="true">${TICON[tp(c)]}</i></span><div><b>${E(x(c.n))}</b><small>${E(x("case").replace("{n}",i+1))}${d?` · ${E(x("done"))}`:""}</small></div><button type="button" class="${on?"obgo":"btn"}" data-wd="start" data-v="${c.id}">${E(d?x("replay"):x("play"))}</button></li>`; }).join("")}
   <li class="lock"><span class="n">🔒</span><div><b>${E(x("soon"))}</b></div></li></ol>
   <div class="wdmisf">${st&&st.badge&&st.badge.explorer?`<span>🏅 ${E(x("bname"))}</span>`:""}<button type="button" class="wdpasb" data-gp="start" data-v="pass">🛂 ${E(x("pass"))} · ${E(x("stamps").replace("{n}",nStamps))}</button></div></div>`; }

/* ---------- view, clicks, keys ---------- */
try{ TABG.wd="play"; }catch(e){}
{ const _r=render; render=function(){
    if(view==="wd"&&M&&!(typeof quiz!=="undefined"&&quiz)){ try{ TES.sync(); }catch(e){} try{ chrome(); }catch(e){}
      document.body.classList.add("wdon"); ["obon","gpon"].forEach(c=>document.body.classList.remove(c));
      const m=document.getElementById("main"); if(m) m.innerHTML=html(); if(M.fin) setTimeout(countUp,250); else if(M.r&&M.r.done) setTimeout(()=>{ const f=document.querySelector(".wdfb"); if(f) try{ f.scrollIntoView({block:"nearest",behavior:RM()?"auto":"smooth"}); }catch(e){} },60); M.shake=null; M.pop=null; return; }
    if(view==="wd") view="play";
    document.body.classList.remove("wdon"); return _r.apply(this,arguments); }; }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-wd],[data-wdc]"); if(!b) return;
  const a=b.dataset.wd, v=b.dataset.v;
  if(b.dataset.wdc){ e.preventDefault(); e.stopPropagation(); answer(b.dataset.wdc); return; }
  e.preventDefault(); e.stopPropagation();
  if(a==="start"){ start(v); return; }
  if(!M&&a!=="guest") return;
  if(a==="begin"){ begin(); return; }
  if(a==="ans"){ answer(v); return; }
  if(a==="clue"){ const r=M.r; if(r&&!r.done&&r.k==="grape"&&r.clues<3){ r.clues++; render(); } return; }
  if(a==="next"){ next(); return; }
  if(a==="up"){ const G=GP(); if(G&&G.setLevel){ const to=Math.min(3,plv()+1), C=M.C, nx=nextCase(C); G.setLevel(to); track("onb","wd_up"+to); start((nx||C).id,true); } return; }
  if(a==="quit"){ track("onb","wd_quit"+(M.i<0?"_intro":"_r"+(M.i+1))); M=null; go("play"); return; }
  if(a==="save"){ track("onb","wd_save"); try{ lsSet("twg-wd-after","play"); }catch(x_){} const A=window.twgAccount; if(A) A.open(); return; }
  if(a==="guest"){ if(M&&M.fin) track("onb","wd_guest"); M=null; go("play"); return; }
},true);
document.addEventListener("keydown",e=>{ if(view!=="wd"||!M) return; const t=e.target;
  if((e.key==="Enter"||e.key===" ")&&t&&t.dataset&&t.dataset.wdc){ e.preventDefault(); answer(t.dataset.wdc); } });
/* after "Save my progress": back to Goat Play once signed in */
window.addEventListener("twg-account",()=>{ const A=window.twgAccount; if(!A||!A.signedIn()) return; let k=""; try{ k=lsGet("twg-wd-after"); }catch(e){} if(!k) return;
  try{ localStorage.removeItem("twg-wd-after"); }catch(e){} setTimeout(()=>{ M=null; go("play"); },300); });
/* the goal screen sends here: "twg-wd-go" survives the reload into Goat Play mode */
try{ let g=lsGet("twg-wd-go")||""; if(g) localStorage.removeItem("twg-wd-go"); const h=/[#&]wd=(\d)/.exec(location.hash||""); if(h){ g=h[1]; history.replaceState(null,"",location.pathname+location.search+(location.hash||"").replace(/[#&]wd=\d/,"").replace(/^&/,"#")); }
  if(g) start(+g||1); }catch(e){}
window.twgWD={start,card,cases:()=>CASES.map(c=>c.id),firstFor,topics:myTopics};

/* ---------- styles ---------- */
try{ const st=document.createElement("style"); st.textContent=`
body.wdon header.top,body.wdon .twgm-b,body.wdon .tabs,body.wdon .gfoot,body.wdon #rail,body.wdon .scanfab,body.wdon .scanhero,body.wdon #pqpill{display:none!important}
body.wdon #main{padding-top:8px;padding-bottom:0}
.wdv{max-width:560px;margin:0 auto;padding:4px 2px 24px;display:flex;flex-direction:column;gap:12px}
.wdtop{display:flex;align-items:center;gap:12px}
.wdx{width:40px;height:40px;border-radius:50%;border:0;background:var(--sunk,#f1e7dc);color:var(--fg,#2b1a1f);font:800 16px/1 inherit;cursor:pointer;flex:none}
.wdbar{flex:1;height:14px;border-radius:999px;background:var(--sunk,#efe4d8);overflow:hidden}
.wdbar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#d4a23a,#7a1838);transition:width .45s cubic-bezier(.2,.8,.2,1)}
.wdxp{font-weight:800;color:#a87b22;white-space:nowrap}.wdxp b{font-variant-numeric:tabular-nums}
.wdev{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.wdev li{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0}
.wdev li span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--surface,#fff);border:2px solid var(--line,#eadfd4);font-size:18px;transition:.3s}
.wdev li small{font-size:11px;font-weight:700;color:var(--muted,#7b6a5c);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wdev li.cur span{border-color:#d4a23a;box-shadow:0 0 0 4px rgba(212,162,58,.22)}
.wdev li.on span{background:linear-gradient(135deg,#f3d48a,#d4a23a);border-color:#c18f2c;color:#5b0f2a;font-weight:900}
.wdev.big{margin-top:6px}.wdev.big li span{width:46px;height:46px;font-size:22px}
.wdsay{display:flex;align-items:flex-end;gap:8px;min-height:72px}.wdsay .gfree{flex:none}
.wdbub{position:relative;margin:0 0 6px;background:var(--surface,#fff);border:2px solid var(--line,#eadfd4);border-radius:18px 18px 18px 6px;padding:10px 14px;font-weight:800;font-size:1.08rem;line-height:1.3;color:var(--fg,#2b1a1f)}
.wdplay{display:flex;flex-direction:column;gap:12px}
.wdgr{display:flex;gap:12px;align-items:flex-start}
.wdbunch{width:78px;flex:none;filter:drop-shadow(0 6px 10px rgba(60,20,30,.18))}
.wdbunch circle[style]{animation:wdpop .4s both;animation-delay:var(--d);transform-box:fill-box;transform-origin:center}
.wdclues{flex:1;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;counter-reset:c}
.wdclues li{counter-increment:c;background:var(--surface,#fff);border:1px solid var(--line,#eadfd4);border-left:4px solid #d4a23a;border-radius:12px;padding:9px 12px;font-weight:600;line-height:1.35}
.wdclues li.new{animation:wdin .45s both}
.wdmore{align-self:flex-start;border:0;background:none;color:#7a1838;font:800 .95rem/1 inherit;padding:6px 2px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.wdopts{display:grid;gap:10px}
.wdopt,.wdtile,.wdd{font:inherit;cursor:pointer;border:2px solid var(--line,#eadfd4);background:var(--surface,#fff);color:var(--fg,#2b1a1f);border-radius:18px;box-shadow:0 4px 0 var(--line,#eadfd4);transition:transform .12s,box-shadow .12s,background .25s,border-color .25s}
.wdopt{display:flex;align-items:center;gap:12px;padding:15px 16px;font-weight:800;font-size:1.08rem;text-align:left}
.wdopt:active,.wdtile:active,.wdd:active{transform:translateY(3px);box-shadow:0 1px 0 var(--line,#eadfd4)}
.wdopt .dot.a{background:radial-gradient(circle at 35% 30%,#f6c78a,#9a5a1e)}.wdopt .dot.k{background:radial-gradient(circle at 35% 30%,#ffffff,#b9c7dc)}.wdopt .dot.b{background:radial-gradient(circle at 35% 30%,#f9dd84,#c98f1e)}
.wdfl{grid-template-columns:repeat(2,1fr)}.wdfl .wdd .em{font-size:44px}
.wdplace{margin:0;text-align:center;font-weight:800;color:#7a1838}
.wdpath .n{position:relative}.wdtp{position:absolute;right:-7px;top:-7px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13px;line-height:1;background:#fffaf0;box-shadow:0 0 0 1.5px #d9b86a}
.wdlab .z-abv{font:800 1.05rem/1 var(--f-display,"Fraunces",Georgia,serif)}
.wdlab.c3{background:radial-gradient(120% 90% at 50% 0%,#3c281a,#150c07);border-color:#c9a14a;outline-color:#c9a14a;color:#f1dfae}
.wdlab.c3 .lz{border-color:rgba(201,161,74,.5)}.wdlab.c3 .z-name{color:#e8c46c;letter-spacing:.16em}.wdlab.c3 .z-extra{color:#f6dc9e;letter-spacing:.32em}.wdlab.c3 .lorn{color:#c9a14a}
.wdlab.c3 .lz.ok{color:#1d4d2a}
.wdlab.c4{background:linear-gradient(180deg,#fdfcf7,#f3efe2);border-color:#1f1f1f;outline-color:#1f1f1f;color:#1b1b1b}
.wdlab.c4 .lz{border-color:rgba(31,31,31,.3)}.wdlab.c4 .lorn{color:#b3261e;font-size:22px}
.wdlab.c4 .z-name{color:#1b1b1b;font:700 1.7rem/1.1 "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif;letter-spacing:.1em}
.wdlab.c4 .z-extra{color:#b3261e;font-size:.82rem;letter-spacing:.04em}.wdlab.c4 .z-app{letter-spacing:.08em}
.wdlab.c5{background:linear-gradient(#fff,#fff) padding-box,repeating-linear-gradient(135deg,#1f5fa8 0 9px,#ffffff 9px 18px) border-box;border:6px solid transparent;outline:1px solid #1f5fa8;outline-offset:-12px;color:#14335f}
.wdlab.c5 .lz{border-color:rgba(31,95,168,.35)}.wdlab.c5 .lorn{color:#1f5fa8;font-size:14px;letter-spacing:.3em}
.wdlab.c5 .z-name{color:#14335f;letter-spacing:.08em;font-size:1.9rem}.wdlab.c5 .z-extra{color:#1f5fa8;letter-spacing:.12em}
.wdopt .dot{width:14px;height:14px;border-radius:50%;flex:none}.wdopt .dot.w{background:radial-gradient(circle at 35% 30%,#eef0b0,#8c9a3a)}.wdopt .dot.r{background:radial-gradient(circle at 35% 30%,#9a5a98,#3b1638)}
.wdopt.ok,.wdtile.ok,.wdd.ok{border-color:#3f8a4f;background:#e9f6ec;box-shadow:0 4px 0 #3f8a4f;color:#1d4d2a}
.wdopt.no,.wdtile.no,.wdd.no{border-color:#c0392b;background:#fbeaea;box-shadow:0 4px 0 #e5b4ae;color:#7a2a22;opacity:.75}
.wdopt.dim,.wdd.dim{opacity:.45}
.wdv .shake{animation:wdshake .4s}
.wdv .pop{animation:wdpop .45s}
.wdaro{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.wdtile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px 12px}
.wdtile .em{font-size:38px;line-height:1}.wdtile b{font-size:.98rem;line-height:1.2}
.wdaro.six .wdtile{padding:10px 6px}.wdaro.six .wdtile .em{font-size:32px}
@media (min-width:430px){.wdaro.six{grid-template-columns:repeat(3,1fr)}}
.wdmap{border-radius:20px;overflow:hidden;border:2px solid var(--line,#eadfd4);background:#dfeaf0;touch-action:manipulation}
.wdmap svg{display:block;width:100%;height:auto}
.wdmap .sea{fill:#dce8ee}
.wdmap .c{stroke:#b98d3d;stroke-width:1;stroke-linejoin:round;transition:fill .25s}
.wdmap .c.off{fill:#ece4d6;stroke:#cdb98f}
.wdmap .c.cand{fill:#f6e4b5;cursor:pointer}
.wdmap .c.cand:hover,.wdmap .c.cand:focus{fill:#efd18a;outline:none}
.wdmap .c.no{fill:#e9a9a2}.wdmap .c.flash{animation:wdflash .5s}
.wdmap .c.ok{fill:#d4a23a;stroke:#7a1838;stroke-width:2}
.wdmap.wait{aspect-ratio:600/470;display:grid;place-items:center}
.wdspin{width:34px;height:34px;border-radius:50%;border:4px solid #e8d9b5;border-top-color:#7a1838;animation:wdrot 1s linear infinite}
.wdpin .halo{fill:rgba(122,24,56,.22);animation:wdhalo 1.6s ease-out infinite;transform-box:fill-box;transform-origin:center}.wdpin .dot{fill:#7a1838;stroke:#fff;stroke-width:3}
.wdpin{animation:wddrop .5s cubic-bezier(.2,1.4,.4,1) both}
.wdpin text{font:800 26px/1 var(--f-body,system-ui);fill:#5b0f2a;stroke:#fffaf0;stroke-width:6px;paint-order:stroke;text-anchor:middle}
.wdcn{font:800 22px/1 var(--f-body,system-ui);fill:#5b0f2a;opacity:.85;text-anchor:middle;stroke:#f6e4b5;stroke-width:5px;paint-order:stroke}
.wdpr{display:flex;flex-direction:column;align-items:center;gap:10px}
.wdglass{width:62px;filter:drop-shadow(0 8px 10px rgba(60,20,30,.18))}
.wddish{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}
.wdd{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 6px 12px}
.wdd .em{font-size:40px;line-height:1}.wdd b{font-size:.93rem;line-height:1.2}
.wdlw{display:flex;justify-content:center;padding:4px 0}
.wdlab{width:min(100%,330px);background:radial-gradient(120% 90% at 50% 0%,#fffdf6,#f3e7cc);border:2px solid #b9903f;outline:1px solid #b9903f;outline-offset:-8px;border-radius:6px;padding:18px 16px 14px;display:flex;flex-direction:column;align-items:center;gap:4px;color:#3a2412;box-shadow:0 14px 26px -16px rgba(60,30,10,.6);text-align:center}
.wdlab .lz{font:inherit;color:inherit;background:transparent;border:1.5px dashed rgba(185,144,63,.55);border-radius:8px;padding:4px 10px;cursor:pointer;transition:background .2s,border-color .2s}
.wdlab .lz:hover,.wdlab .lz:focus-visible{background:rgba(212,162,58,.14);border-color:#b9903f;outline:none}
.wdlab .z-prod{font:600 italic 1rem/1.2 "Cormorant Garamond",Georgia,serif}
.wdlab .lorn{color:#b9903f;font-size:18px;line-height:1}
.wdlab .z-name{font:800 2.1rem/1 var(--f-display,"Fraunces",Georgia,serif);letter-spacing:.06em;color:#7a1838}
.wdlab.c2 .z-name{letter-spacing:.1em}
.wdlab .z-extra{font:800 1rem/1 var(--f-display,"Fraunces",Georgia,serif);letter-spacing:.24em;color:#a87b22}
.wdlab .z-app{font:600 .82rem/1.2 "Cormorant Garamond",Georgia,serif;letter-spacing:.04em}
.wdlab .z-vin{font:800 1.25rem/1 var(--f-display,"Fraunces",Georgia,serif)}
.wdlab .z-info{font-size:.7rem;letter-spacing:.02em;opacity:.8}
.wdlab .lz.ok{border:2px solid #3f8a4f;background:#e9f6ec;color:#1d4d2a}.wdlab .lz.no{border-color:#c0392b;background:#fbeaea}
.wdfb{border-radius:20px;padding:14px 14px 12px;display:flex;flex-direction:column;gap:10px;animation:wdin .35s both}
.wdfb.ok{background:#e9f6ec;color:#1d4d2a}.wdfb.rev{background:#fbf1de;color:#5a3a0c}
.wdfb p{margin:0;font-weight:600;line-height:1.4}.wdfb p b{display:inline-block;margin-right:6px;padding:1px 8px;border-radius:999px;background:rgba(255,255,255,.7);font-weight:900}
.wdfb .obgo,.wdin .obgo,.wdcta .obgo{width:100%}
.wdin{min-height:calc(100vh - 110px)}
.wdcase{flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
.wdbot svg{width:74px;height:auto;filter:drop-shadow(0 12px 14px rgba(20,40,30,.28));animation:wdbob 2.6s ease-in-out infinite}
.wdk{margin:4px 0 0;font-weight:800;color:#a87b22}
.wdup{font:inherit;font-weight:800;font-size:1rem;width:100%;padding:13px 16px;border-radius:16px;border:1.5px dashed #b8862b;background:rgba(212,162,58,.1);color:#8a6420;cursor:pointer}.wdup:active{transform:scale(.985)}
.wdlead{margin:2px 2px 0;font-size:.93rem;line-height:1.4;color:var(--muted,#6b5a5e)}.wdlead b{display:block;color:#a87b22;font-weight:800}
.wdcase h1{margin:0;font:800 clamp(1.7rem,7vw,2.3rem)/1.1 var(--f-display,"Fraunces",Georgia,serif);color:var(--fg,#2b1a1f)}
.wdst{margin:0;max-width:400px;font-size:1.05rem;line-height:1.45;color:var(--muted,#6b5a5e)}
.wdfoot{position:sticky;bottom:0;padding:10px 0 6px;background:linear-gradient(transparent,var(--bg,#fbf7f1) 30%)}
.wdend{text-align:center;padding-bottom:0}
.wdhero{position:relative;height:178px;display:grid;place-items:center}
.wdrays{position:absolute;inset:-10px 0;background:repeating-conic-gradient(from 0deg,rgba(212,162,58,.20) 0 9deg,transparent 9deg 22deg);-webkit-mask:radial-gradient(circle,#000 22%,transparent 68%);mask:radial-gradient(circle,#000 22%,transparent 68%);animation:wdrot 30s linear infinite}
.wdbdg{position:relative;width:128px;height:auto;filter:drop-shadow(0 14px 18px rgba(91,15,42,.35));animation:wdbadge .8s cubic-bezier(.2,1.3,.4,1) both}
.wdsolved{margin:0;font-weight:800;color:#3f8a4f}.wdsolved span{display:block;font-weight:700;color:var(--muted,#6b5a5e);margin-top:2px}
.wdend h1{margin:2px 0 4px;font:800 clamp(1.7rem,7.4vw,2.4rem)/1.1 var(--f-display,"Fraunces",Georgia,serif);color:#7a1838}
.wdstats{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.wdstats div{background:var(--surface,#fff);border:1px solid var(--line,#eadfd4);border-radius:18px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:2px}
.wdstats b{font:800 1.8rem/1.1 var(--f-display,"Fraunces",Georgia,serif);color:#a87b22;font-variant-numeric:tabular-nums}
.wdstats span{font-size:.9rem;font-weight:700;color:var(--muted,#6b5a5e)}.wdstats em{font-style:normal;color:var(--fg,#2b1a1f)}
.wdlv{background:var(--surface,#fff);border:1px solid var(--line,#eadfd4);border-radius:18px;padding:12px 14px;text-align:left}
.wdlvt{display:flex;justify-content:space-between;gap:8px;font-size:.95rem}.wdlvt span{font-weight:800;color:#a87b22}
.wdlvb{height:10px;border-radius:999px;background:var(--sunk,#efe4d8);overflow:hidden;margin:8px 0 4px}.wdlvb i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#d4a23a,#7a1838);animation:wdgrow 1s .3s both}
.wdlv small{color:var(--muted,#6b5a5e);font-weight:600}
.wdpp{display:flex;align-items:center;justify-content:space-between;gap:12px;border-radius:18px;padding:12px 14px;background:#fbf5e9;border:1px solid #ead9b0;text-align:left;color:#3a2412}
.wdpp small{display:block;font-weight:800;color:#a87b22}.wdpp b{font-size:1rem}
.wdstamp{flex:none;display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 12px;border:3px double #7a1838;border-radius:12px;color:#7a1838;transform:rotate(-7deg);background:rgba(255,255,255,.55)}
.wdstamp span{font-size:20px;line-height:1}.wdstamp b{font:800 .95rem/1.1 var(--f-display,"Fraunces",Georgia,serif);text-transform:none}.wdstamp i{font-style:normal;font-size:.68rem;font-weight:700;opacity:.8}
.wdstamp.big{animation:wdstampin .6s .5s cubic-bezier(.2,1.4,.4,1) both}
.wdnx{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;border:2px dashed var(--line,#eadfd4);border-radius:18px;padding:12px 14px;text-align:left}
.wdnx small{flex-basis:100%;font-weight:800;color:var(--muted,#6b5a5e)}.wdnx b{flex:1;min-width:0}
.wdcta{position:sticky;bottom:0;display:flex;flex-direction:column;gap:8px;padding:12px 0 10px;background:linear-gradient(transparent,var(--bg,#fbf7f1) 22%)}
.wdcta .oblater{width:100%}
.wdmis{margin:14px 0;border-radius:22px;padding:16px;background:linear-gradient(160deg,#fbf3e0,#f3e2bb);border:1px solid #e6cf97;color:#3a2412}
.wdmish{display:flex;flex-direction:column;gap:2px;margin-bottom:10px}.wdmish b{font:800 1.15rem/1.2 var(--f-display,"Fraunces",Georgia,serif);color:#5b0f2a}.wdmish small{color:#7a5a2a;font-weight:700}
.wdpath{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;position:relative}
.wdpath:before{content:"";position:absolute;left:21px;top:22px;bottom:22px;width:3px;background:repeating-linear-gradient(#c9a456 0 6px,transparent 6px 11px)}
.wdpath li{position:relative;display:flex;align-items:center;gap:12px}
.wdpath .n{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;font:800 1.05rem/1 var(--f-display,"Fraunces",Georgia,serif);background:#fffaf0;border:2px solid #d9b86a;color:#7a1838;z-index:1}
.wdpath li.done .n{background:linear-gradient(135deg,#f3d48a,#d4a23a);border-color:#b98d3d}
.wdpath li.cur .n{background:#7a1838;color:#fff;border-color:#7a1838;box-shadow:0 0 0 5px rgba(122,24,56,.15)}
.wdpath li.lock{opacity:.6}
.wdpath li>div{flex:1;min-width:0;display:flex;flex-direction:column}.wdpath li b{font-size:1rem}.wdpath li small{color:#7a5a2a;font-weight:600}
.wdpath .obgo{width:auto;padding:10px 16px;font-size:.95rem}.wdpath .btn{padding:8px 14px}
.wdmisf{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px;font-weight:800;color:#5b0f2a}
.wdpasb{font:inherit;font-weight:800;border:1px solid #d9b86a;background:#fffaf0;color:#5b0f2a;border-radius:999px;padding:7px 12px;cursor:pointer}
:root[data-theme="dark"] .wdmap .sea{fill:#22343d}:root[data-theme="dark"] :is(.wdopt,.wdtile,.wdd).ok{background:#1f3a27;color:#cfeed8}:root[data-theme="dark"] :is(.wdopt,.wdtile,.wdd).no{background:#3a1f1f;color:#f3c9c4}
:root[data-theme="dark"] .wdfb.ok{background:#1f3a27;color:#cfeed8}:root[data-theme="dark"] .wdfb.rev{background:#3a2e17;color:#f3e2bb}
@keyframes wdpop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08);opacity:1}100%{transform:scale(1)}}
@keyframes wdin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes wdshake{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@keyframes wdflash{0%,100%{fill:#e9a9a2}50%{fill:#c0392b}}
@keyframes wdhalo{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.8);opacity:0}}
@keyframes wddrop{from{transform:translateY(-40px);opacity:0}}
@keyframes wdrot{to{transform:rotate(360deg)}}
@keyframes wdbob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}
@keyframes wdbadge{0%{transform:scale(.2) rotate(-25deg);opacity:0}100%{transform:none;opacity:1}}
@keyframes wdstampin{0%{transform:scale(2.2) rotate(-18deg);opacity:0}100%{transform:rotate(-7deg);opacity:1}}
@keyframes wdgrow{from{width:0}}
@media (prefers-reduced-motion:reduce){.wdv *,.wdmis *{animation:none!important;transition:none!important}}
`; document.head.appendChild(st); }catch(e){}
})();
