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
const WL=()=>{ try{ if(lsGet("twg-gplang")==="pl") return "pl"; }catch(e){} const l=typeof lang==="string"?lang:"en"; return TX[l]?l:"en"; };
Object.entries({"en": "Too easy? Move up a level", "it": "Troppo facile? Passa al livello superiore", "fr": "Trop facile ? Passez au niveau supérieur", "es": "¿Demasiado fácil? Sube de nivel", "es-ar": "¿Muy fácil? Subí de nivel", "de": "Zu leicht? Eine Stufe höher", "nl": "Te makkelijk? Ga een niveau omhoog", "el": "Πολύ εύκολο; Ανέβα επίπεδο", "ja": "簡単すぎた？ レベルを上げよう", "ko": "너무 쉬웠나요? 레벨 올리기", "zh-hant": "太簡單了？提升難度", "pt": "Fácil demais? Suba de nível", "tr": "Çok mu kolaydı? Seviye atla", "th": "ง่ายไปไหม? เลื่อนระดับขึ้น", "pl": "Za łatwe? Przejdź poziom wyżej"}).forEach(([l,v])=>{ if(TX[l]) TX[l].up=v; });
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
 {id:1,n:"c1n",w:"c1w",col:"w",reg:"bgy",flag:"🇫🇷",country:"FR",pin:[240,293],place:"chab",
  grape:"Chardonnay",opts:["Chardonnay","Riesling","Sauvignon Blanc"],hardOpt:"Chenin Blanc",clues:["c1g1","c1g2","c1g3"],ge:"c1ge",
  aroma:{ok:["apple","lemon","stone"],easyOk:["apple","lemon"],easyNo:["choc","straw"],hardNo:["choc","straw","bcur"]},ae:"c1ae",
  map:["FR","IT","ES","DE"],me:"c1me",pair:{ok:"oyst",easy:["steak","cake"],hard:["lamb","curry"]},pe:"c1pe",
  label:{prod:"Domaine de la Chèvre Curieuse",name:"CHABLIS",app:"Appellation Chablis Contrôlée",vin:"2022",info:"Produit de France · 75 cl · 12,5 % vol",hardQ:"q5c1",hardOk:["name","app"],hardE:"c1lc"}},
 {id:2,n:"c2n",w:"c2w",col:"r",reg:"rio",flag:"🇪🇸",country:"ES",pin:[135,397],place:"rio",
  grape:"Tempranillo",opts:["Tempranillo","Merlot","Pinot Noir"],hardOpt:"Cabernet Sauvignon",clues:["c2g1","c2g2","c2g3"],ge:"c2ge",
  aroma:{ok:["straw","van","coco"],easyOk:["straw","van"],easyNo:["lemon","grass"],hardNo:["lemon","grass","apple"]},ae:"c2ae",
  map:["ES","PT","FR","IT"],me:"c2me",pair:{ok:"lamb",easy:["oyst","tart"],hard:["sushi","salad"]},pe:"c2pe",
  label:{prod:"Bodegas La Cabra Curiosa",name:"RIOJA",extra:"RESERVA",app:"Denominación de Origen Calificada",vin:"2018",info:"Producto de España · 75 cl · 14 % vol",hardQ:"q5c2",hardOk:["extra"],hardE:"c2lc"}}
];
const AROMA={apple:"🍏",lemon:"🍋",stone:"🪨",choc:"🍫",straw:"🍓",bcur:"🫐",van:"🍦",coco:"🥥",grass:"🌿"};
const DISH={oyst:"🦪",steak:"🥩",cake:"🍰",lamb:"🍖",curry:"🍛",sushi:"🍣",salad:"🥗",tart:"🥧"};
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
  if(k==="label"){ r.q=hard?C.label.hardQ:"q5v"; r.okz=hard?C.label.hardOk:["vin"]; }
  return r; }
const prompt=r=>r.k==="grape"?x("q1"):r.k==="aroma"?x("q2").replace("{n}",r.need.length):r.k==="map"?x("q3"):r.k==="pair"?x("q4"):x(r.q);
function start(id,direct){ const C=CASES.find(c=>c.id===+id)||CASES[0]; loadMap();
  try{ if(typeof quiz!=="undefined") quiz=null; if(typeof GM!=="undefined") GM=null; }catch(e){}
  M={C,i:-1,xp:0,hard:false,t0:Date.now(),fin:false,res:[],direct:!!direct}; view="wd";
  track("onb","wd_open"+(C.id>1?C.id:""));
  if(direct){ begin(); return; }   // from the goal card: straight into the first challenge, the story told above it
  render(); window.scrollTo(0,0); }
const plv=()=>{ try{ return (GP()&&GP().level)?GP().level():1; }catch(e){ return 1; } };   // the player's game level: Medium and Hard play every clue in its hard form
function begin(){ M.i=0; M.t0=Date.now(); M.r=newRound(M.C,"grape",plv()>=2); M.say=prompt(M.r); M.mood="n10"; render(); window.scrollTo(0,0); track("onb","wd_start"+(M.C.id>1?M.C.id:"")); }

/* ---------- answers ---------- */
const OKS=["ok1","ok2","ok3","ok4"], OKG=["n14","dance","g07","n04"];
function base(r){ let b=r.hard?30:20; if(r.k==="grape") b-=Math.max(0,r.clues-r.c0)*5; return Math.max(r.hard?20:15,b); }
function finish(solved){ const r=M.r; r.done=true; r.ok=solved; r.xp=!solved?5:r.miss===0?base(r):10; M.xp+=r.xp; M.hard=solved&&r.miss===0;
  const C=M.C; r.exp=r.k==="grape"?C.ge:r.k==="aroma"?C.ae:r.k==="map"?C.me:r.k==="pair"?C.pe:(r.q==="q5v"?"lv":C.label.hardE);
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
  if(r.k==="map"){ if(v===C.country){ finish(true); return; }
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
   <ol class="wdev">${ROUNDS.map((k,j)=>{ const z=M.res[j]; return `<li class="${z?"on":""}${j===M.i&&!(M.r&&M.r.done)?" cur":""}"><span>${z?"✓":RIC[k]}</span><small>${E(x("k"+(j+1)))}</small></li>`; }).join("")}</ol>`; }
function grapeHTML(r){ const C=M.C;
  return `<div class="wdgr">${bunch(C.col)}<ol class="wdclues">${C.clues.slice(0,r.done?3:r.clues).map((k,j)=>`<li${j===r.clues-1&&!r.done?' class="new"':""}>${E(x(k))}</li>`).join("")}</ol></div>
   ${!r.done&&r.clues<3?`<button type="button" class="wdmore" data-wd="clue">💡 ${E(x("more"))}</button>`:""}
   <div class="wdopts">${r.opts.map(o=>{ const st=r.done?(o===C.grape?" ok":r.bad.indexOf(o)>=0?" no":" dim"):r.bad.indexOf(o)>=0?" no":"";
     return `<button type="button" class="wdopt${st}${M.shake===o?" shake":""}" data-wd="ans" data-v="${E(o)}"${r.done||r.bad.indexOf(o)>=0?" disabled":""}><i class="dot ${C.col}"></i>${E(gname(o))}</button>`; }).join("")}</div>`; }
function aromaHTML(r){ return `<div class="wdaro${r.tiles.length>4?" six":""}">${r.tiles.map(k=>{ const ok=r.found.indexOf(k)>=0, no=r.bad.indexOf(k)>=0;
   return `<button type="button" class="wdtile${ok?" ok":""}${no?" no":""}${M.shake===k?" shake":""}${M.pop===k?" pop":""}" data-wd="ans" data-v="${k}"${r.done||ok||no?" disabled":""} aria-pressed="${ok}"><span class="em" aria-hidden="true">${AROMA[k]}</span><b>${E(x(k))}</b></button>`; }).join("")}</div>`; }
function mapHTML(r){ const Wm=window.WDMAP, C=M.C; if(!Wm) return `<div class="wdmap wait"><span class="wdspin" aria-hidden="true"></span></div>`;
  const A11=["FR","ES","IT","DE","PT"];
  const paths=Object.keys(Wm.p).map(k=>{ const cand=!r.cand||r.cand.indexOf(k)>=0, bad=r.bad.indexOf(k)>=0, tap=!r.done&&cand&&!bad;
    let cl="c"+(cand?" cand":" off")+(bad?" no":"")+(r.done&&k===C.country?" ok":"")+(M.shake===k?" flash":"");
    const a=tap&&A11.indexOf(k)>=0?` tabindex="0" role="button" aria-label="${E(x(k))}"`:"";
    return `<path d="${Wm.p[k]}" class="${cl}"${tap?` data-wdc="${k}"`:""}${a}/>`; }).join("");
  const pin=r.done?`<g transform="translate(${C.pin[0]} ${C.pin[1]})"><g class="wdpin"><circle class="halo" r="20"/><circle class="dot" r="8"/><text y="-20">${E(x(C.place))}</text></g></g><text class="wdcn" x="${CC[C.country][0]}" y="${CC[C.country][1]+(C.country==="FR"?42:30)}">${E(x(C.country))}</text>`:"";
  return `<div class="wdmap"><svg viewBox="0 110 600 470" role="group" aria-label="${E(x("q3"))}"><rect x="0" y="110" width="600" height="470" class="sea"/>${paths}${pin}</svg></div>`; }
function pairHTML(r){ const C=M.C;
  return `<div class="wdpr">${glass(C.col)}<div class="wddish">${r.opts.map(k=>{ const st=r.done?(k===C.pair.ok?" ok":r.bad.indexOf(k)>=0?" no":" dim"):r.bad.indexOf(k)>=0?" no":"";
    return `<button type="button" class="wdd${st}${M.shake===k?" shake":""}" data-wd="ans" data-v="${k}"${r.done||r.bad.indexOf(k)>=0?" disabled":""}><span class="em" aria-hidden="true">${DISH[k]}</span><b>${E(x(k))}</b></button>`; }).join("")}</div></div>`; }
function labelHTML(r){ const L=M.C.label;
  const z=(k,txt)=>{ const st=r.done?(r.okz.indexOf(k)>=0?" ok":""):(r.bad.indexOf(k)>=0?" no":""); return `<button type="button" class="lz z-${k}${st}${M.shake===k?" shake":""}" data-wd="ans" data-v="${k}"${r.done?" disabled":""}>${E(txt)}</button>`; };
  return `<div class="wdlw"><div class="wdlab c${M.C.id}">${z("prod",L.prod)}<span class="lorn" aria-hidden="true">❦</span>${z("name",L.name)}${L.extra?z("extra",L.extra):""}${z("app",L.app)}${z("vin",L.vin)}${z("info",L.info)}</div></div>`; }
function playHTML(){ const r=M.r; let body="";
  if(r.k==="grape") body=grapeHTML(r); else if(r.k==="aroma") body=aromaHTML(r); else if(r.k==="map") body=mapHTML(r); else if(r.k==="pair") body=pairHTML(r); else body=labelHTML(r);
  const last=M.i===ROUNDS.length-1;
  const fb=r.done?`<div class="wdfb ${r.ok?"ok":"rev"}"><p><b>+${r.xp} XP</b> ${E(x(r.exp))}</p><button type="button" class="obgo wdnext" data-wd="next">${E(last?x("solve"):x("next"))}</button></div>`:"";
  const lead=M.direct&&M.i===0&&!r.done?`<p class="wdlead"><b>🔎 ${E(x("case").replace("{n}",M.C.id))} · ${E(x(M.C.n))}</b>${E(x("story"))}</p>`:"";
  return `<section class="view wdv">${head()}${lead}${say()}<div class="wdplay k-${r.k}">${body}</div>${fb}</section>`; }
function introHTML(){ const C=M.C;
  return `<section class="view wdv wdin"><div class="wdtop"><button type="button" class="wdx" data-wd="quit" aria-label="✕">✕</button></div>
   <div class="wdcase"><div class="wdbot" aria-hidden="true"><svg viewBox="0 0 90 220"><defs><linearGradient id="wdbt" x1="0" x2="1"><stop offset="0" stop-color="#173b2a"/><stop offset=".45" stop-color="#2f6b4c"/><stop offset="1" stop-color="#173b2a"/></linearGradient></defs>
    <path d="M36 6 H54 V58 C54 74 76 82 76 108 V206 C76 212 72 216 66 216 H24 C18 216 14 212 14 206 V108 C14 82 36 74 36 58Z" fill="url(#wdbt)"/><rect x="34" y="4" width="22" height="22" rx="3" fill="#7a1838"/>
    <rect x="20" y="128" width="50" height="58" rx="4" fill="#fbf5e9" stroke="#d4a23a" stroke-width="2"/><text x="45" y="166" text-anchor="middle" font-size="30" font-weight="800" fill="#7a1838">?</text></svg></div>
    <p class="wdk">🔎 ${E(x("t"))} · ${E(x("case").replace("{n}",C.id))}</p><h1>${E(x(C.n))}</h1><p class="wdst">${E(x("story"))}</p>
    <ol class="wdev big">${ROUNDS.map((k,j)=>`<li><span>${RIC[k]}</span><small>${E(x("k"+(j+1)))}</small></li>`).join("")}</ol></div>
   <div class="wdfoot"><button type="button" class="obgo" data-wd="begin">${E(x("go"))}</button></div></section>`; }
function stampHTML(C,big){ const d=new Date(); let ds=""; try{ ds=d.toLocaleDateString(typeof LOC==="function"?LOC():undefined,{day:"numeric",month:"short",year:"numeric"}); }catch(e){ ds=d.toDateString(); }
  return `<div class="wdstamp${big?" big":""}"><span aria-hidden="true">${C.flag}</span><b>${E(x(C.reg))}</b><i>${E(ds)}</i></div>`; }
function endHTML(){ const C=M.C, G=GP(), lad=G?G.ladder():{i:0,name:"Wine Curious",xp:M.total,p:0,next:0};
  const A=window.twgAccount, need=!!(A&&A.enabled&&A.enabled()&&!A.signedIn());
  const dc=doneCases(), nx=CASES.find(c=>c.id!==C.id&&!dc[c.id]);
  return `<section class="view wdv wdend"><div class="wdhero"><div class="wdrays" aria-hidden="true"></div>${badgeSVG()}</div>
   <p class="wdsolved">✓ ${E(x("solved"))} <span>${E(x(C.w))}</span></p><h1>${E(x("xr"))}</h1>
   <div class="wdstats"><div><b class="wdcnt" data-n="${M.total}">+${M.total}</b><span>${E(x("xp"))}</span></div><div><b>🏅</b><span>${M.first?E(x("badge"))+"<br>":""}<em>${E(x("bname"))}</em></span></div></div>
   <div class="wdlv"><div class="wdlvt"><b>${E(x("lvl"))} ${lad.i+1} · ${E(lad.name)}</b><span>⚡ ${lad.xp} XP</span></div><div class="wdlvb"><i style="width:${Math.max(4,Math.round(lad.p*100))}%"></i></div>${lad.next?`<small>${E(x("toNext").replace("{n}",lad.next))}</small>`:""}</div>
   <div class="wdpp"><div><small>🛂 ${E(x("pass"))}</small><b>${E(x("stamp").replace("{r}",x(C.reg)))}</b></div>${stampHTML(C,true)}</div>
   ${plv()<3&&GP()&&GP().setLevel?`<button type="button" class="wdup" data-wd="up">⬆️ ${E(x("up"))}</button>`:""}
   <div class="wdnx"><small>${E(x("nextM"))}</small>${nx?`<b>🔎 ${E(x("case").replace("{n}",nx.id))} · ${E(x(nx.n))}</b><button type="button" class="btn" data-wd="start" data-v="${nx.id}">${E(x("play"))}</button>`:`<b>${E(x("soon"))}</b>`}</div>
   <div class="wdcta">${need?`<button type="button" class="obgo" data-wd="save">${E(x("save"))}</button><button type="button" class="oblater" data-wd="guest">${E(x("guest"))}</button>`:`<button type="button" class="obgo" data-wd="guest">${E(x("cont"))}</button>`}</div></section>`; }
function html(){ if(!M) return ""; if(M.fin) return endHTML(); if(M.i<0) return introHTML(); return playHTML(); }
function countUp(){ const el=document.querySelector(".wdcnt"); if(!el||RM()) return; const n=+el.dataset.n||0, t0=performance.now();
  const step=t=>{ const k=Math.min(1,(t-t0)/900); el.textContent="+"+Math.round(n*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(step); }; requestAnimationFrame(step); }

/* ---------- the Goat Play home: the missions path ---------- */
function card(){ const dc=doneCases(), G=GP(); let st=null; try{ st=G&&G.state(); }catch(e){}
  const nStamps=st&&st.pass?Object.keys(st.pass).length:0, cur=CASES.find(c=>!dc[c.id]);
  return `<div class="wdmis"><div class="wdmish"><b>🔎 ${E(x("missions"))}</b><small>${E(x("t"))} · ${E(x("s"))}</small></div><ol class="wdpath">
   ${CASES.map(c=>{ const d=dc[c.id], on=cur&&cur.id===c.id;
     return `<li class="${d?"done":on?"cur":""}"><span class="n">${d?"✓":c.id}</span><div><b>${E(x(c.n))}</b><small>${E(x("case").replace("{n}",c.id))}${d?` · ${E(x("done"))}`:""}</small></div><button type="button" class="${on?"obgo":"btn"}" data-wd="start" data-v="${c.id}">${E(d?x("replay"):x("play"))}</button></li>`; }).join("")}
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
  if(a==="up"){ const G=GP(); if(G&&G.setLevel){ const to=Math.min(3,plv()+1), C=M.C, dc=doneCases(), nx=CASES.find(c=>c.id!==C.id&&!dc[c.id]); G.setLevel(to); track("onb","wd_up"+to); start((nx||C).id,true); } return; }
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
window.twgWD={start,card,cases:()=>CASES.map(c=>c.id)};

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
