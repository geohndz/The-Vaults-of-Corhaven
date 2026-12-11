/* Lore for About Corhäven. English stays in the page. Each list matches the headings and paragraphs in order. */
(function (root) {
  'use strict';
  const I = root.CorhavenI18n;
  if (!I) return;

  const es = {
    realm: [
      'Los cinco reinos',
      'Mucho antes de las fronteras y los tratados, cinco reinos ocupaban el centro del mundo conocido. Corhäven estaba en medio: un imperio de piedra blanca y techos de oro, sede del gobierno, el comercio, el estudio y el oficio.',
      'Cuatro reinos lo rodeaban y lo mantenían alimentado, armado y en movimiento. Emberhold, el Reino del Hierro. Thornwald, el Reino de lo Salvaje. Solmere, el Reino del Sol. Tidereach, el Reino de la Marea. Cada uno conservaba su gente, su tierra y sus costumbres. Todos respondían a la corona imperial.',
      'Emberhold enviaba hierro y las armas forjadas con él. Thornwald enviaba madera. Solmere enviaba grano. Tidereach enviaba sal, pescado y lo que sus barcos traían de costas más lejanas. El tributo se guardaba en las bóvedas bajo la capital.',
      'Juntos, los cinco eran tan ricos que parecían permanentes. Esa riqueza fue lo que los rompió.'
    ],
    empire: [
      'Corhäven',
      'El reino imperial',
      'La capital era una ciudad planeada. Las columnas sostenían grandes salas, los puentes unían los distritos y las torres se alzaban sobre las avenidas. En el centro estaba el Palacio Imperial, con jardines, patios y las casas de la familia real alrededor.',
      'Más allá de las murallas, los mercados se llenaban con bienes de los cuatro reinos. Los estudiosos cuidaban las bibliotecas y observaban el cielo. Los artesanos trabajaban el oro, el acero, la tela y la piedra. Una vía circular, el Camino del Rey, unía la capital con los reinos de alrededor. Ejércitos, mercaderes y viajeros usaban ese único camino.',
      'Los estudiosos de Corhäven pasaron generaciones con una magia más vieja que el imperio. Aprendieron que podía mover el mundo físico y que respondía a los mecanismos bajo el palacio. Ese estudio se volvió la mayor obra de la ciudad, y lo que la arruinó.',
      'La familia imperial decía descender de los fundadores. Su sangre estaba unida a las cerraduras de las bóvedas. Tenían la riqueza de la ciudad, sus ejércitos y el saber de sus escuelas.',
      'Bajo el palacio, las bóvedas guardaban el oro, las piedras, las reliquias y los tesoros reales del imperio. Las entradas estaban ocultas, y las cerraduras solo respondían a esas sangres fundadoras. Cuando Corhäven cayó, las puertas quedaron selladas. Lo de dentro se quedó dentro.'
    ],
    fall: [
      'La caída',
      'Cuando la corona pidió más, los cuatro reinos dejaron de pagar en silencio. Sus gobernantes hicieron una alianza secreta.',
      'Emberhold envió armas, armaduras y soldados. Thornwald envió madera y suministros. Solmere alimentó a los ejércitos. Tidereach sostuvo los puertos y los caminos que los movían. Juntos bastaron para marchar sobre la capital.',
      'Tomaron la ciudad. Las defensas fallaron, las torres cayeron y el Palacio Imperial quedó roto.',
      'En las últimas horas el imperio usó una magia que había prohibido. Nadie fuera del palacio se pone de acuerdo sobre el fin del ritual. Unos dicen que debía sellar las bóvedas. Otros, que los gobernantes preferían destruir a sus enemigos antes que soltar la corona.',
      'La magia desgarró la tierra alrededor de la ciudad. Los cuatro reinos ganaron el asalto y aun así no pudieron reparar lo que el ritual dejó.'
    ],
    pact: [
      'El Pacto de las Cuatro Piedras',
      'Sin el imperio, la alianza no tenía nada que la sostuviera. Cada reino quería las viejas tierras imperiales. Se discutieron fronteras, se tomaron almacenes, y el miedo a un nuevo Corhäven mantuvo viva la lucha.',
      'La guerra duró trescientos años. Las fortalezas se alzaban y caían. Los asentamientos cambiaban de manos. Los niños crecían dentro de la lucha. Ningún reino pudo sostener la ventaja el tiempo suficiente para terminarla.',
      'Cuando otro año de guerra costaría más de lo que una victoria podía devolver, los cuatro gobernantes se sentaron. El Pacto de las Cuatro Piedras partió el antiguo territorio imperial en partes iguales. Cada reino conservó sus fronteras y su corona. Ninguno podía reclamar a los otros.',
      'La tierra alrededor de la ciudad muerta no se dio a nadie. Se volvió la Marca Hendida, una región prohibida, y un recuerdo del imperio y de la guerra que lo siguió. Los gobernantes juraron mantener la paz y impedir que surgiera otro imperio. El pacto duró cien años.'
    ],
    return: [
      'El regreso',
      'Cien años de paz reconstruyeron las ciudades, los almacenes y las fronteras. Los reyes seguían midiéndose. La paz duró mientras ningún reino pudo dominar al resto.',
      'Entonces un jinete encapuchado llegó a cada corte, sin estandarte, y dio a cada monarca la misma noticia. Las bóvedas de Corhäven habían sobrevivido. La sangre de las cuatro casas reales podía abrirlas. A cada gobernante se le dejó creer que el mensaje no había llegado a nadie más.',
      'Quien tomara las bóvedas podía romper el equilibrio que el pacto había guardado. Dejarlas significaba que otro reino quizá no lo hiciera. Ir por ellas significaba arriesgar un siglo de paz. Cada monarca juró silencio a la corte y envió campeones hacia las ruinas.',
      'No es una guerra de ejércitos. Es una carrera por el viejo Camino del Rey hacia lo que el imperio enterró. La Marca no se queda quieta. La vieja magia todavía la cruza, y los caminos entre las ruinas no son de fiar. Los campeones tienen que responder a los otros reinos, y a lo que siga despierto bajo las piedras.',
      'Los Desterrados observan desde las ruinas. Ellos enviaron al jinete. No pueden elegir lo que los reyes hagan con el secreto.',
      'Un reino puede tomar el tesoro e intentar alzar Corhäven otra vez. La carrera puede empezar otra guerra. O los cuatro pueden aprender que algunas cosas se sellaron por una razón.',
      'Las bóvedas han sobrevivido. Los reinos han vuelto. La historia del reino está a punto de escribirse otra vez.'
    ],
    emberhold: [
      'Emberhold',
      'El Reino del Hierro. Emblema, el oso.',
      'Emberhold está en cordilleras y valles de roca, detrás de muros de piedra, junto a hornos que no se han callado. Las colinas guardan hierro. Generaciones de herreros lo han convertido en herramientas, armas y armaduras.',
      'Bajo Corhäven, esas fraguas armaron a los ejércitos imperiales. La corona pedía más y devolvía poco. Cuando llegó la rebelión, gran parte de su fuerza salió de Emberhold.',
      'El oso es la marca del reino: difícil de mover y más difícil de asustar, hecho para un país que no perdona una estación débil. Emberhold dice que la fuerza es poder durar lo que otros no pueden.',
      'Su rey, Roderic Varn, quiere las bóvedas para que ninguna otra corona pueda estar sobre su gente como lo hizo Corhäven.'
    ],
    thornwald: [
      'Thornwald',
      'El Reino de lo Salvaje. Emblema, el ciervo.',
      'Thornwald es bosque antiguo, río y claro, con asentamientos entre los árboles. Su gente caza, rastrea, trabaja la madera y construye, y pasa ese saber dentro de las comunidades que cuidan el bosque.',
      'El imperio tomó madera para salas, muros, barcos y caminos, y cortó más rápido de lo que el bosque podía volver. Thornwald se unió a la rebelión para recuperar su independencia, y después de la caída pasó los años manteniendo cualquier corona nueva fuera de los árboles.',
      'El ciervo representa la atención, y una fuerza que no tiene que mostrarse. Su cornamenta son las ramas de los bosques viejos.',
      'Su rey, Edrin Rowan, preferiría guardar la paz. No va a ver a otro reino gastar el oro de Corhäven en un reclamo sobre el suyo.'
    ],
    solmere: [
      'Solmere',
      'El Reino del Sol. Emblema, el fénix.',
      'Solmere son llanuras doradas, valles abiertos y campos que dan algunas de las cosechas más ricas del reino. Sus pueblos viven de esas cosechas y de los mercados que sostienen. Allí se mide un año por el trabajo que hay en él, y por si el siguiente puede ser mejor.',
      'Corhäven vivía del grano de Solmere. El tributo se llevaba más de cada cosecha, y los pueblos pagaban por una capital que casi no veían. Solmere alimentó la rebelión y luego reconstruyó. Es uno de los reinos más prósperos del reino dividido.',
      'El fénix es la renovación. Solmere toma su propia recuperación como prueba de que una tierra puede florecer después de una catástrofe. El sol de sus estandartes es el color de las llanuras.',
      'Su rey, Cassian Aurell, ve las bóvedas como una forma de dejar ese futuro para generaciones. Puede creer que Solmere usaría el oro con más cuidado que el imperio. Las otras cortes no han decidido si creerle.'
    ],
    tidereach: [
      'Tidereach',
      'El Reino de la Marea. Emblema, el kraken.',
      'Tidereach es costa, isla, puerto y las rutas entre ellos. Su gente navega, se orienta, comercia y construye barcos. El mar les da comida, sal y mercados a los que el viejo imperio no llegaba solo.',
      'La corona quería esos puertos. Puso reglas más duras sobre los mercaderes de Tidereach y sobre sus gobernantes. En la rebelión, Tidereach sostuvo las costas y movió los suministros de los otros reinos. Después de la caída reconstruyó el comercio que había perdido.',
      'El kraken es el poder del mar, y el alcance de un reino cuya influencia viaja más lejos que sus orillas. Tidereach confía en la adaptación antes que en la fuerza bruta.',
      'Su rey, Seiran Vey, se preocupa menos por tierra nueva que por seguir siendo el reino que nadie puede sacar del comercio. Las bóvedas podrían construir sus flotas. Negociará. No espera que los otros se detengan en la negociación.'
    ],
    march: [
      'La Marca Hendida',
      'La Marca es el territorio en ruinas alrededor de Corhäven. El Pacto de las Cuatro Piedras no se lo dio a ningún reino. Cruzarla puede leerse como una ruptura de ese pacto, y el propio suelo da a los ejércitos una razón para quedarse fuera.',
      'Los viejos caminos todavía la cruzan. Han caído puentes, se han partido muros, y los cimientos de asentamientos olvidados asoman entre la hierba. Llega un clima extraño sin aviso: alteraciones en el aire, nieblas que no son naturales, y tramos en los que la distancia de delante deja de coincidir con el mapa. Los cuatro reinos la evitan por el peligro, y porque entrar podría llamarse una violación de la paz.',
      'El Camino del Rey sigue siendo el paso. En el tablero son sesenta y ocho casillas alrededor de las ruinas, contadas por el camino largo, junto a santuarios donde no se puede derramar sangre y junto a las cuatro puertas que vuelven a las fortalezas. El pasaje de cada reino sale de ese camino y recorre siete casillas hasta su propia bóveda.',
      'El camino no se queda despejado. En Crisol y Guantelete, cuando cada reino ha marchado tres veces, baja una niebla sobre la Marca. Se levanta cuando cada reino ha marchado otra vez. Las tropas ya están en el camino cuando ocurre. Marchan a través de ella.'
    ],
    banished: [
      'Los Desterrados',
      'No todos en Corhäven murieron con la ciudad. Algunos sobrevivieron a la destrucción y se quedaron entre las ruinas. Otros fueron echados de sus casas y, a lo largo de generaciones, se asentaron en el territorio que los reinos habían acordado abandonar.',
      'Los cuatro reinos los llaman el resto de una tiranía. Ellos se llaman herederos de una civilización que fue rota y luego olvidada. Han guardado pedazos de la historia de Corhäven, de sus costumbres y de su estudio de la vieja magia.',
      'Saben dónde siguen ocultas partes de la riqueza del imperio. También saben que las bóvedas no se abrirán para ellos. Las cerraduras quieren las sangres fundadoras, y esas líneas siguieron en las familias reales de los cuatro reinos.',
      'Tienen el conocimiento. No tienen la llave. Así que esperan, y el jinete encapuchado es el modo en que la espera termina. Pueden revelar las bóvedas. No pueden controlar lo que los reyes harán cuando el secreto salga.'
    ],
    ruins: [
      'Las ruinas',
      'Antes de la caída, la capital se conocía por cinco lugares. El Palacio Imperial era la sede de la familia y de la administración de la ciudad: salas de ceremonia, cámaras reales, cortes privadas y las escaleras hacia las bóvedas. Los jardines reales a su alrededor eran la riqueza de la corte, plantada. Los grandes mercados eran donde los cuatro reinos se encontraban para comerciar. El Barrio de los Estudiosos tenía las bibliotecas, los talleres y los observatorios. El Camino del Rey era la afirmación de que cinco reinos eran una sola red.',
      'Poco de eso sigue en pie. Las torres están rotas contra el cielo. El palacio yace bajo piedra y escombros. Los patios han pasado a la vegetación y a siglos de clima. Algunas estructuras todavía se pueden nombrar. Otras son solo una línea de cimientos.',
      'Los campeones son enviados allí de todos modos. Las bóvedas se construyeron para durar más que la capital, bajo el palacio, con las entradas ocultas y las cerraduras unidas a la sangre fundadora. El camino que alguna vez representó la unidad imperial es ahora la ruta que los cuatro reinos usan para correr por lo que enterró.'
    ],
    roderic: [
      'Rey Roderic Varn',
      'Emberhold',
      'La autoridad de Roderic descansa en las fraguas y en la lealtad de la gente que las trabaja. Se comporta como un hombre que ha contado lo que Emberhold ya pagó, a Corhäven y en las guerras de después.',
      'Sabe que su reino ayudó a destruir el imperio. También sabe que la misma riqueza, en manos de otro reino, podría amenazar a todos los que sobrevivieron. Busca las bóvedas para que Emberhold pueda negarse a la próxima corona que intente gobernarlo.',
      'Lo que teme es que otro reino ocupe el lugar que tuvo Corhäven.'
    ],
    edrin: [
      'Rey Edrin Rowan',
      'Thornwald',
      'Edrin es mesurado, y habla de los bosques como algo que un gobernante puede perder. La ruina de Corhäven es su ejemplo de lo que pasa cuando el poder adelanta al deber que venía con él.',
      'Tarda en empezar un conflicto. No va a entregar a un rival una ventaja que no se pueda responder. Si otro reino toma las bóvedas, Thornwald podría acabar otra vez bajo una corona extranjera, que es lo que sus antepasados lucharon por terminar.',
      'Lo que teme es que la búsqueda de esa riqueza gaste la independencia que el pacto se escribió para proteger.'
    ],
    cassian: [
      'Rey Cassian Aurell',
      'Solmere',
      'Cassian es ambicioso, y está orgulloso de un reino que se recuperó. No cree que Solmere haya llegado a lo que puede ser. Para él las bóvedas son una forma de asegurar ese futuro, y una oportunidad de tener una influencia que el imperio desperdició.',
      'Puede creer que Solmere usaría el oro con más cuidado que Corhäven. Las otras cortes no han decidido si esa creencia es deber o ambición con un mejor abrigo.',
      'Lo que teme es que la prosperidad de Solmere se vuelva la razón por la que un rival más fuerte vaya por ella.'
    ],
    seiran: [
      'Rey Seiran Vey',
      'Tidereach',
      'Seiran vigila rutas, puertos y los tratos que los mantienen abiertos. Le interesa menos tomar territorio que asegurarse de que nadie pueda dictarle a Tidereach.',
      'Las bóvedas podrían fortalecer sus flotas y su comercio, y poner al reino donde la próxima amenaza tenga que negociar. Hablará. Da por hecho que los otros reyes quizá no.',
      'Lo que teme es que otro reino gane poder suficiente para controlar el comercio del reino y decidir el futuro de Tidereach por él.'
    ],
    events: [
      'El Velo de Niebla',
      'La Niebla no es clima. Baja sobre la Marca Hendida, esconde partes de las ruinas y se va sin seguir el viento. Es una de las señales más claras de la magia que ha quedado desde que cayó Corhäven. No está siempre. Llega, y luego se ha ido.',
      'La mayoría de los relatos la atan al ritual de la caída. Unos la llaman lo que el ritual dejó. Otros, una guardia sobre algo que sigue enterrado. Los Desterrados han vivido dentro de ella durante generaciones, y no dicen conocer su propósito.',
      'En Crisol y Guantelete sigue un ciclo. Dos rondas están despejadas. La tercera es Niebla. Luego el ciclo empieza otra vez. Una ronda termina cuando cada reino ha tenido su turno.',
      'Durante una ronda de Niebla siempre puedes ver tus tropas. Las tropas enemigas del camino solo se ven cuando están en una casilla tuya o junto a ella, y una vista previa del movimiento no revela las ocultas. Las casillas, los santuarios, las puertas y las marcas de falange siguen legibles. La Niebla cambia lo que puedes ver. No cambia cómo se mueve una tropa, ni ninguna otra regla.',
      'Clásico y Conquista se juegan sin ella.'
    ],
    shrines: [
      'Los santuarios',
      'Ocho santuarios siguen en pie a lo largo del viejo camino imperial, marcados con la estrella que Corhäven usaba para los lugares ligados a su estudio de la magia. Son más viejos que la destrucción de la capital. Sea lo que sea para lo que se construyeron, todavía responden a las fuerzas que quedaron en la Marca.',
      'Caer justo en un santuario reparte cuatro Cartas del Destino. Te quedas una. Una mano tiene dos, así que una mano llena significa descartar una para hacer sitio. Cada carta es una Bendición, una carta Táctica o una Maldición. Unas ayudan de inmediato. Otras esperan a que elijas usarlas. Otras van contra quien las sacó.',
      'Ningún reino se pone de acuerdo sobre de dónde vinieron: los estudiosos imperiales, los Desterrados o la magia misma. Una carta puede llegar en el momento en que hace falta, o puede detener una marcha que iba bien. Los santuarios no explican la diferencia.',
      'Clásico y Conquista no las reparten.'
    ],
    blessings: [
      'Bendiciones',
      'Las Bendiciones son la Marca ofreciendo ayuda: un paso más largo, una tropa que sobrevive a una captura, una mirada clara a través de la Niebla.',
      'El Favor del Rey',
      'Suma 1 a tu próximo dado, si el número más alto sigue siendo una jugada legal. Los movimientos extra no se ven afectados. Dura hasta que uses ese dado, o hasta que termine tu próximo turno.',
      'Marcha Fantasma',
      'Durante tu próximo turno, tus tropas pueden atravesar falanges enemigas. Siguen sin poder caer en ellas.',
      'El Incólume',
      'La próxima vez que una de tus tropas fuera a ser capturada, se queda en su casilla. Entonces el efecto termina. Si no ha protegido a una tropa al final de tu próximo turno, pasa.',
      'La Gracia del Caminante',
      'Durante tu próximo turno, tus tropas pueden atravesar tus propias falanges. Siguen sin poder caer en ellas.',
      'Visión Verdadera',
      'Puedes ver cada tropa enemiga mientras la Niebla cubre el tablero. Dura durante la próxima Niebla.'
    ],
    tactical: [
      'Tácticas',
      'Las cartas Tácticas son ventajas que dependen de cuándo las gastas: una captura, una nueva tirada, una tropa que sale de la fortaleza, un paso hacia el pasaje.',
      'La Marca del Cazador',
      'Tu próxima captura da un movimiento extra de 30 casillas en vez de 20.',
      'Segunda Oportunidad',
      'Vuelve a tirar los dos dados una vez, antes de mover una tropa. La carta se gasta cuando lo haces.',
      'Decreto Real',
      'Saca una tropa de tu fortaleza sin sacar un 1 o un 6. Tu puerta necesita sitio para ella. Tiene efecto de inmediato.',
      'El Peregrino',
      'La próxima vez que una de tus tropas se mueva hacia su pasaje o a lo largo de él, avanza 2 casillas extra.'
    ],
    curses: [
      'Maldiciones',
      'Las Maldiciones son las mismas fuerzas viejas, vueltas contra el campeón que las sacó.',
      'La Carga del Rey',
      'Tu próximo movimiento extra es de 10 casillas en vez de 20. Si no has tomado ese extra al final de tu próximo turno, la maldición pasa.',
      'Formación Rota',
      'Durante tu próximo turno no puedes formar falanges nuevas. Las que ya están en el tablero se quedan.',
      'El Errante',
      'La tropa que cayó en el santuario se mueve de inmediato a una casilla vacía al azar de su camino.',
      'Puertas Selladas',
      'Durante tu próximo turno no puedes sacar tropas de tu fortaleza.',
      'Ningún reino entiende las cartas, y nadie sabe si son experimentos que quedaron de Corhäven o algo más viejo que el imperio. Los santuarios reparten ambas clases, y no se explican.'
    ]
  };

  const fr = {
    realm: [
      'Les cinq royaumes',
      'Bien avant les frontières et les traités, cinq royaumes se tenaient au centre du monde connu. Corhäven en occupait le milieu : un empire de pierre blanche et de toits d’or, siège du gouvernement, du commerce, de l’étude et de l’artisanat.',
      'Quatre royaumes l’entouraient et le gardaient nourri, armé et en mouvement. Emberhold, le Royaume du Fer. Thornwald, le Royaume du Sauvage. Solmere, le Royaume du Soleil. Tidereach, le Royaume de la Marée. Chacun gardait son peuple, sa terre et ses coutumes. Tous répondaient à la couronne impériale.',
      'Emberhold envoyait le fer et les armes forgées avec. Thornwald envoyait le bois. Solmere envoyait le grain. Tidereach envoyait le sel, le poisson, et ce que ses navires ramenaient de côtes plus lointaines. Le tribut était enfermé dans les caveaux sous la capitale.',
      'Ensemble, les cinq étaient assez riches pour sembler durables. Cette richesse est ce qui les a brisés.'
    ],
    empire: [
      'Corhäven',
      'Le royaume impérial',
      'La capitale était une ville dessinée. Des colonnes portaient de grandes salles, des ponts joignaient les quartiers, et des tours s’élevaient au-dessus des avenues. Au centre se tenait le Palais Impérial, avec ses jardins, ses cours, et les maisons de la famille royale autour.',
      'Au-delà des murs, les marchés se remplissaient des biens des quatre royaumes. Les savants tenaient les bibliothèques et regardaient le ciel. Les artisans travaillaient l’or, l’acier, le tissu et la pierre. Une voie circulaire, la Route du Roi, reliait la capitale aux royaumes autour. Armées, marchands et voyageurs empruntaient cette seule route.',
      'Les savants de Corhäven ont passé des générations sur une magie plus vieille que l’empire. Ils ont appris qu’elle pouvait mouvoir le monde physique, et qu’elle répondait aux mécanismes sous le palais. Cette étude est devenue la plus grande œuvre de la ville, et ce qui l’a ruinée.',
      'La famille impériale se disait descendante des fondateurs. Leur sang était lié aux serrures des caveaux. Ils tenaient la richesse de la ville, ses armées, et le savoir de ses écoles.',
      'Sous le palais, les caveaux gardaient l’or, les pierres, les reliques et les trésors royaux de l’empire. Les entrées étaient cachées, et les serrures ne répondaient qu’à ces lignées fondatrices. Quand Corhäven est tombé, les portes ont été scellées. Ce qui était dedans y est resté.'
    ],
    fall: [
      'La chute',
      'Quand la couronne a demandé davantage, les quatre royaumes ont cessé de payer en silence. Leurs souverains ont fait une alliance secrète.',
      'Emberhold a envoyé des armes, des armures et des soldats. Thornwald a envoyé du bois et des vivres. Solmere a nourri les armées. Tidereach a tenu les ports et les routes qui les déplaçaient. Ensemble, ils suffisaient à marcher sur la capitale.',
      'Ils ont pris la ville. Les défenses ont cédé, les tours sont tombées, et le Palais Impérial a été brisé.',
      'Dans les dernières heures, l’empire a utilisé une magie qu’il avait interdite. Personne hors du palais ne s’accorde sur le but du rituel. Certains disent qu’il devait sceller les caveaux. D’autres, que les souverains préféraient détruire leurs ennemis plutôt que lâcher la couronne.',
      'La magie a déchiré la terre autour de la ville. Les quatre royaumes ont gagné l’assaut, et n’ont pourtant pas pu réparer ce que le rituel a laissé.'
    ],
    pact: [
      'Le Pacte des Quatre Pierres',
      'L’empire disparu, l’alliance n’avait plus rien pour la tenir. Chaque royaume voulait les anciennes terres impériales. On s’est disputé les frontières, on a saisi les réserves, et la peur d’un nouveau Corhäven a gardé le combat vivant.',
      'La guerre a duré trois cents ans. Des forteresses se sont levées et sont tombées. Des villages ont changé de mains. Des enfants ont grandi dans les combats. Aucun royaume n’a pu garder l’avantage assez longtemps pour en finir.',
      'Quand une année de guerre de plus aurait coûté davantage qu’une victoire ne pouvait rendre, les quatre souverains se sont assis. Le Pacte des Quatre Pierres a partagé l’ancien territoire impérial en parts égales. Chaque royaume a gardé ses frontières et sa couronne. Aucun ne pouvait réclamer les autres.',
      'La terre autour de la ville morte n’a été donnée à personne. Elle est devenue la Marche Fendue, une région interdite, et un rappel de l’empire et de la guerre qui l’a suivi. Les souverains ont juré de garder la paix, et d’empêcher un autre empire de se lever. Le pacte a tenu cent ans.'
    ],
    return: [
      'Le retour',
      'Cent ans de paix ont reconstruit les villes, les réserves et les frontières. Les rois se mesuraient encore. La paix a duré tant qu’aucun royaume ne pouvait dominer les autres.',
      'Puis un cavalier encapuchonné est venu dans chaque cour, sans bannière, et a donné à chaque monarque la même nouvelle. Les caveaux de Corhäven avaient survécu. Le sang des quatre maisons royales pouvait les ouvrir. On a laissé chaque souverain croire que le message n’était venu à personne d’autre.',
      'Qui prendrait les caveaux pouvait briser l’équilibre que le pacte avait gardé. Les laisser voulait dire qu’un autre royaume ne le ferait peut-être pas. Les chercher voulait dire risquer un siècle de paix. Chaque monarque a fait jurer le silence à sa cour et a envoyé des champions vers les ruines.',
      'Ce n’est pas une guerre d’armées. C’est une course le long de l’ancienne Route du Roi pour ce que l’empire a enterré. La Marche ne reste pas immobile. La vieille magie la traverse encore, et les chemins dans les ruines ne sont pas sûrs. Les champions ont les autres royaumes à affronter, et ce qui est encore éveillé sous les pierres.',
      'Les Bannis regardent depuis les ruines. Ce sont eux qui ont envoyé le cavalier. Ils ne peuvent pas choisir ce que les rois feront du secret.',
      'Un royaume peut prendre le trésor et tenter de relever Corhäven. La course peut commencer une autre guerre. Ou les quatre peuvent apprendre que certaines choses ont été scellées pour une raison.',
      'Les caveaux ont survécu. Les royaumes sont revenus. L’histoire du domaine est sur le point d’être écrite encore.'
    ],
    emberhold: [
      'Emberhold',
      'Le Royaume du Fer. Emblème, l’ours.',
      'Emberhold se tient dans des chaînes de montagnes et des vallées de roc, derrière des murs de pierre, près de fours qui ne se sont pas tus. Les collines tiennent le fer. Des générations de forgerons en ont fait des outils, des armes et des armures.',
      'Sous Corhäven, ces forges armaient les armées impériales. La couronne demandait toujours plus, et rendait peu. Quand la rébellion est venue, une grande part de sa force est sortie d’Emberhold.',
      'L’ours est la marque du royaume : difficile à déplacer, et plus difficile à effrayer, fait pour un pays qui ne pardonne pas une saison faible. Emberhold dit que la force est de durer là où les autres ne peuvent pas.',
      'Son roi, Roderic Varn, veut les caveaux pour qu’aucune autre couronne ne puisse se tenir au-dessus de son peuple comme Corhäven l’a fait.'
    ],
    thornwald: [
      'Thornwald',
      'Le Royaume du Sauvage. Emblème, le cerf.',
      'Thornwald est forêt ancienne, rivière et clairière, avec des villages posés parmi les arbres. Son peuple chasse, piste, travaille le bois et bâtit, et transmet ce savoir dans les communautés qui gardent les bois.',
      'L’empire a pris du bois pour les salles, les murs, les navires et les routes, et il a coupé plus vite que la forêt ne pouvait revenir. Thornwald a rejoint la rébellion pour retrouver son indépendance, puis a passé les années d’après à garder toute nouvelle couronne hors des arbres.',
      'Le cerf représente l’attention, et une force qui n’a pas besoin d’être montrée. Ses bois sont les branches des vieilles forêts.',
      'Son roi, Edrin Rowan, préférerait garder la paix. Il ne regardera pas un autre royaume dépenser l’or de Corhäven pour une prétention sur le sien.'
    ],
    solmere: [
      'Solmere',
      'Le Royaume du Soleil. Emblème, le phénix.',
      'Solmere, ce sont des plaines dorées, des vallées ouvertes, et des champs qui donnent certaines des plus riches récoltes du domaine. Ses villes vivent de ces récoltes et des marchés qu’elles portent. On y mesure une année au travail qu’elle contient, et à la possibilité que la suivante soit meilleure.',
      'Corhäven vivait du grain de Solmere. Le tribut prenait davantage de chaque récolte, et les villes payaient pour une capitale qu’elles voyaient rarement. Solmere a nourri la rébellion, puis s’est reconstruit. C’est l’un des royaumes les plus prospères du domaine divisé.',
      'Le phénix est le renouveau. Solmere prend son propre relèvement comme preuve qu’une terre peut fleurir après une catastrophe. Le soleil de ses bannières est la couleur des plaines.',
      'Son roi, Cassian Aurell, voit les caveaux comme un moyen de poser cet avenir pour des générations. Il peut croire que Solmere userait de l’or avec plus de soin que l’empire. Les autres cours n’ont pas décidé s’il faut le croire.'
    ],
    tidereach: [
      'Tidereach',
      'Le Royaume de la Marée. Emblème, le kraken.',
      'Tidereach, c’est la côte, l’île, le port, et les routes entre eux. Son peuple navigue, s’oriente, commerce et construit des navires. La mer lui donne la nourriture, le sel, et des marchés que le vieil empire ne pouvait pas atteindre seul.',
      'La couronne voulait ces ports. Elle a serré les règles sur les marchands de Tidereach et sur ses souverains. Dans la rébellion, Tidereach a tenu les côtes et déplacé les vivres des autres royaumes. Après la chute, il a reconstruit le commerce qu’il avait perdu.',
      'Le kraken est la puissance de la mer, et la portée d’un royaume dont l’influence voyage plus loin que ses rivages. Tidereach fait confiance à l’adaptation avant la force brute.',
      'Son roi, Seiran Vey, se soucie moins de nouvelles terres que de rester le royaume que personne ne peut couper du commerce. Les caveaux pourraient bâtir ses flottes. Il négociera. Il ne s’attend pas à ce que les autres s’arrêtent à la négociation.'
    ],
    march: [
      'La Marche Fendue',
      'La Marche est le territoire en ruine autour de Corhäven. Le Pacte des Quatre Pierres ne l’a donné à aucun royaume. Y entrer peut se lire comme une rupture de ce pacte, et le sol lui-même donne aux armées une raison de rester dehors.',
      'De vieilles routes la traversent encore. Des ponts sont tombés, des murs se sont fendus, et les fondations d’habitations oubliées percent l’herbe. Un temps étrange descend sans prévenir : des troubles dans l’air, des brumes qui ne sont pas naturelles, et des étendues où la distance devant cesse de s’accorder avec la carte. Les quatre royaumes l’évitent pour le danger, et parce qu’y entrer pourrait être appelé une violation de la paix.',
      'La Route du Roi est encore le passage. Sur le plateau, ce sont soixante-huit cases autour des ruines, comptées par le long chemin, devant des sanctuaires où aucun sang ne peut être versé et devant les quatre portes qui rouvrent les donjons. Le passage de chaque royaume quitte cette route et court sept cases jusqu’à son propre caveau.',
      'La route ne reste pas claire. Dans Creuset et Gantelet, une fois que chaque royaume a marché trois fois, une brume descend sur la Marche. Elle se lève quand chaque royaume a marché encore. Les troupes sont déjà sur la route quand cela arrive. Elles marchent à travers.'
    ],
    banished: [
      'Les Bannis',
      'Tout le monde à Corhäven n’est pas mort avec la ville. Certains ont vécu la destruction et sont restés parmi les ruines. D’autres ont été chassés de chez eux et, au fil des générations, se sont installés sur le territoire que les royaumes avaient convenu d’abandonner.',
      'Les quatre royaumes les appellent le reste d’une tyrannie. Ils s’appellent les héritiers d’une civilisation qui a été brisée puis oubliée. Ils ont gardé des morceaux de l’histoire de Corhäven, de ses coutumes, et de son étude de la vieille magie.',
      'Ils savent où des parts de la richesse de l’empire sont encore cachées. Ils savent aussi que les caveaux ne s’ouvriront pas pour eux. Les serrures veulent les lignées fondatrices, et ces lignes ont continué dans les familles royales des quatre royaumes.',
      'Ils ont le savoir. Ils n’ont pas la clé. Alors ils attendent, et le cavalier encapuchonné est la façon dont l’attente se termine. Ils peuvent révéler les caveaux. Ils ne peuvent pas contrôler ce que les rois feront une fois le secret dehors.'
    ],
    ruins: [
      'Les ruines',
      'Avant la chute, la capitale se reconnaissait à cinq lieux. Le Palais Impérial était le siège de la famille et de l’administration de la ville : salles de cérémonie, chambres royales, cours privées, et les escaliers vers les caveaux. Les jardins royaux autour étaient la richesse de la cour, plantée. Les grands marchés étaient l’endroit où les quatre royaumes se rencontraient pour commercer. Le Quartier des Savants tenait les bibliothèques, les ateliers et les observatoires. La Route du Roi était l’affirmation que cinq royaumes formaient un seul réseau.',
      'Peu de cela tient encore. Les tours sont brisées contre le ciel. Le palais gît sous la pierre et les débris. Les cours sont passées à la végétation et à des siècles de temps. Certaines structures peuvent encore être nommées. D’autres ne sont qu’une ligne de fondation.',
      'Les champions y sont envoyés quand même. Les caveaux ont été bâtis pour durer plus que la capitale, sous le palais, avec leurs entrées cachées et leurs serrures liées au sang fondateur. La route qui représentait autrefois l’unité impériale est maintenant le chemin que les quatre royaumes utilisent pour courir vers ce qu’elle a enterré.'
    ],
    roderic: [
      'Roi Roderic Varn',
      'Emberhold',
      'L’autorité de Roderic repose sur les forges et sur la loyauté de ceux qui y travaillent. Il se tient comme un homme qui a compté ce qu’Emberhold a déjà payé, à Corhäven et dans les guerres d’après.',
      'Il sait que son royaume a aidé à détruire l’empire. Il sait aussi que la même richesse, dans les mains d’un autre royaume, pourrait menacer tous ceux qui y ont survécu. Il cherche les caveaux pour qu’Emberhold puisse refuser la prochaine couronne qui essaierait de le gouverner.',
      'Ce qu’il craint, c’est qu’un autre royaume prenne la place que tenait Corhäven.'
    ],
    edrin: [
      'Roi Edrin Rowan',
      'Thornwald',
      'Edrin est mesuré, et il parle des bois comme d’une chose qu’un souverain peut perdre. La ruine de Corhäven est son exemple de ce qui arrive quand le pouvoir dépasse le devoir qui venait avec.',
      'Il est lent à commencer un conflit. Il ne donnera pas à un rival un avantage auquel on ne peut pas répondre. Si un autre royaume prend les caveaux, Thornwald pourrait finir encore sous une couronne étrangère, ce que ses ancêtres se sont battus pour terminer.',
      'Ce qu’il craint, c’est que la course à cette richesse dépense l’indépendance que le pacte a été écrit pour protéger.'
    ],
    cassian: [
      'Roi Cassian Aurell',
      'Solmere',
      'Cassian est ambitieux, et fier d’un royaume qui s’est relevé. Il ne pense pas que Solmere ait atteint ce qu’il peut être. Pour lui, les caveaux sont un moyen d’assurer cet avenir, et une chance de tenir une influence que l’empire a gaspillée.',
      'Il peut croire que Solmere userait de l’or avec plus de soin que Corhäven. Les autres cours n’ont pas décidé si cette croyance est un devoir ou une ambition sous un meilleur manteau.',
      'Ce qu’il craint, c’est que la prospérité de Solmere devienne la raison pour laquelle un rival plus fort viendrait la prendre.'
    ],
    seiran: [
      'Roi Seiran Vey',
      'Tidereach',
      'Seiran surveille les routes, les ports, et les accords qui les gardent ouverts. Il s’intéresse moins à prendre du territoire qu’à s’assurer que personne ne puisse dicter à Tidereach.',
      'Les caveaux pourraient renforcer ses flottes et son commerce, et placer le royaume là où la prochaine menace devra négocier. Il parlera. Il suppose que les autres rois ne le feront peut-être pas.',
      'Ce qu’il craint, c’est qu’un autre royaume gagne assez de pouvoir pour contrôler le commerce du domaine, et pour décider de l’avenir de Tidereach à sa place.'
    ],
    events: [
      'Le Voile de Brume',
      'La Brume n’est pas le temps. Elle descend sur la Marche Fendue, cache des parts des ruines, et part sans suivre le vent. C’est l’un des signes les plus clairs de la magie restée depuis la chute de Corhäven. Elle n’est pas toujours là. Elle arrive, puis elle est partie.',
      'La plupart des récits la lient au rituel de la chute. Certains l’appellent ce que le rituel a laissé. D’autres, une garde sur quelque chose encore enterré. Les Bannis ont vécu dedans pendant des générations, et ils ne prétendent pas en connaître le but.',
      'Dans Creuset et Gantelet, elle suit un cycle. Deux manches sont claires. La troisième est Brume. Puis le cycle recommence. Une manche est finie quand chaque royaume a pris son tour.',
      'Pendant une manche de Brume, tu vois toujours tes troupes. Les troupes ennemies sur la route ne se montrent que si elles sont sur une case à toi ou juste à côté, et un aperçu du déplacement ne révèle pas celles qui sont cachées. Les cases, les sanctuaires, les portes et les marques de phalange restent lisibles. La Brume change ce que tu peux voir. Elle ne change pas la façon dont une troupe se déplace, ni aucune autre règle.',
      'Classique et Conquête se jouent sans elle.'
    ],
    shrines: [
      'Les sanctuaires',
      'Huit sanctuaires tiennent encore le long de l’ancienne route impériale, marqués de l’étoile que Corhäven utilisait pour les lieux liés à son étude de la magie. Ils sont plus vieux que la destruction de la capitale. Quoi qu’ils aient été bâtis pour faire, ils répondent encore aux forces laissées dans la Marche.',
      'Tomber exactement sur un sanctuaire donne quatre Cartes du Destin. Tu en gardes une. Une main en tient deux, donc une main pleine veut dire en défausser une pour faire de la place. Chaque carte est une Bénédiction, une carte Tactique, ou une Malédiction. Certaines aident tout de suite. D’autres attendent que tu choisisses de les utiliser. D’autres jouent contre celui qui les a tirées.',
      'Aucun royaume ne s’accorde sur leur origine : les savants impériaux, les Bannis, ou la magie elle-même. Une carte peut arriver au moment où elle est nécessaire, ou arrêter une marche qui allait bien. Les sanctuaires n’expliquent pas la différence.',
      'Classique et Conquête ne les distribuent pas.'
    ],
    blessings: [
      'Bénédictions',
      'Les Bénédictions sont la Marche qui offre de l’aide : un pas plus long, une troupe qui survit à une capture, un regard clair à travers la Brume.',
      'La Faveur du Roi',
      'Ajoute 1 à ton prochain dé, si le nombre plus haut reste un coup légal. Les déplacements bonus ne sont pas touchés. Cela dure jusqu’à ce que tu uses de ce dé, ou jusqu’à la fin de ton prochain tour.',
      'Marche Fantôme',
      'Pendant ton prochain tour, tes troupes peuvent traverser les phalanges ennemies. Elles ne peuvent toujours pas s’y arrêter.',
      'L’Indemne',
      'La prochaine fois qu’une de tes troupes devrait être capturée, elle reste sur sa case. L’effet se termine alors. S’il n’a protégé aucune troupe à la fin de ton prochain tour, il passe.',
      'La Grâce du Voyageur',
      'Pendant ton prochain tour, tes troupes peuvent traverser tes propres phalanges. Elles ne peuvent toujours pas s’y arrêter.',
      'Vue Vraie',
      'Tu peux voir chaque troupe ennemie pendant que la Brume couvre le plateau. Cela dure pendant la prochaine Brume.'
    ],
    tactical: [
      'Tactique',
      'Les cartes Tactiques sont des avantages qui dépendent du moment où tu les dépenses : une capture, un nouveau lancer, une troupe qui quitte le donjon, un pas dans le passage.',
      'La Marque du Chasseur',
      'Ta prochaine capture donne un déplacement bonus de 30 cases au lieu de 20.',
      'Seconde Chance',
      'Relance les deux dés une fois, avant de déplacer une troupe. La carte est dépensée quand tu le fais.',
      'Décret Royal',
      'Sors une troupe de ton donjon sans faire un 1 ou un 6. Ta porte doit avoir de la place pour elle. Cela agit tout de suite.',
      'Le Pèlerin',
      'La prochaine fois qu’une de tes troupes avance dans son passage ou le long de celui-ci, elle avance de 2 cases de plus.'
    ],
    curses: [
      'Malédictions',
      'Les Malédictions sont les mêmes vieilles forces, retournées contre le champion qui les a tirées.',
      'Le Fardeau du Roi',
      'Ton prochain déplacement bonus est de 10 cases au lieu de 20. Si tu n’as pas pris ce bonus à la fin de ton prochain tour, la malédiction passe.',
      'Formation Brisée',
      'Pendant ton prochain tour, tu ne peux pas former de nouvelles phalanges. Celles qui sont déjà sur le plateau restent.',
      'L’Errant',
      'La troupe qui est tombée sur le sanctuaire se déplace tout de suite vers une case vide au hasard de sa route.',
      'Portes Scellées',
      'Pendant ton prochain tour, tu ne peux pas sortir de troupes de ton donjon.',
      'Aucun royaume ne comprend les cartes, et personne ne sait si ce sont des expériences laissées par Corhäven ou quelque chose de plus vieux que l’empire. Les sanctuaires distribuent les deux sortes, et ils ne s’expliquent pas.'
    ]
  };

  const de = {
    realm: [
      'Die fünf Reiche',
      'Lange vor Grenzen und Verträgen standen fünf Reiche in der Mitte der bekannten Welt. Corhäven hielt die Mitte: ein Reich aus weißem Stein und goldenen Dächern, Sitz von Regierung, Handel, Gelehrsamkeit und Handwerk.',
      'Vier Reiche umgaben es und hielten es versorgt, bewaffnet und in Bewegung. Emberhold, das Reich des Eisens. Thornwald, das Reich der Wildnis. Solmere, das Reich der Sonne. Tidereach, das Reich der Flut. Jedes behielt sein Volk, sein Land und seine Bräuche. Alle antworteten der kaiserlichen Krone.',
      'Emberhold schickte Eisen und die Waffen, die daraus geschmiedet wurden. Thornwald schickte Holz. Solmere schickte Korn. Tidereach schickte Salz, Fisch und was seine Schiffe von ferneren Küsten brachten. Der Tribut wurde in den Gewölben unter der Hauptstadt verschlossen.',
      'Zusammen waren die fünf reich genug, um dauerhaft zu scheinen. Dieser Reichtum hat sie zerbrochen.'
    ],
    empire: [
      'Corhäven',
      'Das kaiserliche Reich',
      'Die Hauptstadt war eine geplante Stadt. Säulen trugen große Hallen, Brücken verbanden die Viertel, und Türme ragten über die Alleen. In der Mitte stand der Kaiserpalast, mit Gärten, Höfen und den Häusern der königlichen Familie darum.',
      'Jenseits der Mauern füllten sich die Märkte mit Waren der vier Reiche. Gelehrte hüteten die Bibliotheken und beobachteten den Himmel. Handwerker arbeiteten Gold, Stahl, Tuch und Stein. Eine runde Straße, die Königsstraße, band die Hauptstadt an die Reiche ringsum. Heere, Händler und Reisende nutzten diese eine Straße.',
      'Die Gelehrten von Corhäven verbrachten Generationen mit einer Magie, die älter war als das Reich. Sie lernten, dass sie die physische Welt bewegen konnte und dass sie den Mechanismen unter dem Palast antwortete. Dieses Studium wurde das größte Werk der Stadt und das, was sie ruinierte.',
      'Die kaiserliche Familie beanspruchte die Abstammung von den Gründern. Ihr Blut war an die Schlösser der Gewölbe gebunden. Sie hielten den Reichtum der Stadt, ihre Heere und das Wissen ihrer Schulen.',
      'Unter dem Palast bewahrten die Gewölbe Gold, Steine, Reliquien und die königlichen Schätze des Reichs. Die Eingänge waren verborgen, und die Schlösser antworteten nur diesen Gründerlinien. Als Corhäven fiel, wurden die Türen versiegelt. Was innen war, blieb innen.'
    ],
    fall: [
      'Der Fall',
      'Als die Krone mehr verlangte, hörten die vier Reiche auf, schweigend zu zahlen. Ihre Herrscher schlossen ein geheimes Bündnis.',
      'Emberhold schickte Waffen, Rüstungen und Soldaten. Thornwald schickte Holz und Vorräte. Solmere speiste die Heere. Tidereach hielt die Häfen und die Straßen, die sie bewegten. Zusammen reichten sie, um auf die Hauptstadt zu marschieren.',
      'Sie nahmen die Stadt. Die Verteidigung versagte, die Türme fielen, und der Kaiserpalast wurde gebrochen.',
      'In den letzten Stunden nutzte das Reich eine Magie, die es verboten hatte. Niemand außerhalb des Palasts ist sich einig, wozu das Ritual dienen sollte. Manche sagen, es sollte die Gewölbe versiegeln. Andere, die Herrscher wollten ihre Feinde lieber vernichten, als die Krone aufzugeben.',
      'Die Magie riss das Land um die Stadt auseinander. Die vier Reiche gewannen den Angriff und konnten dennoch nicht reparieren, was das Ritual zurückließ.'
    ],
    pact: [
      'Der Pakt der Vier Steine',
      'Ohne das Reich hatte das Bündnis nichts mehr, das es hielt. Jedes Reich wollte die alten kaiserlichen Lande. Grenzen wurden gestritten, Lager beschlagnahmt, und die Furcht vor einem neuen Corhäven hielt den Kampf am Leben.',
      'Der Krieg dauerte dreihundert Jahre. Festungen stiegen und fielen. Siedlungen wechselten die Hände. Kinder wuchsen im Kampf auf. Kein Reich konnte den Vorteil lange genug halten, um ihn zu beenden.',
      'Als ein weiteres Kriegsjahr mehr gekostet hätte, als ein Sieg zurückgeben konnte, setzten sich die vier Herrscher. Der Pakt der Vier Steine teilte das frühere kaiserliche Gebiet in gleiche Teile. Jedes Reich behielt seine Grenzen und seine Krone. Keines konnte die anderen beanspruchen.',
      'Das Land um die tote Stadt wurde niemandem gegeben. Es wurde die Gespaltene Mark, eine verbotene Region und eine Erinnerung an das Reich und an den Krieg danach. Die Herrscher schworen, den Frieden zu halten und ein weiteres Reich am Aufstieg zu hindern. Der Pakt hielt hundert Jahre.'
    ],
    return: [
      'Die Rückkehr',
      'Hundert Jahre Frieden bauten die Städte, die Lager und die Grenzen wieder auf. Die Könige maßen einander noch. Der Frieden hielt, solange kein Reich die anderen beherrschen konnte.',
      'Dann kam ein verhüllter Reiter an jeden Hof, unter keiner Fahne, und gab jedem Monarchen dieselbe Nachricht. Die Gewölbe von Corhäven hatten überdauert. Das Blut der vier Königshäuser konnte sie öffnen. Jedem Herrscher ließ man glauben, die Botschaft sei zu niemandem sonst gekommen.',
      'Wer die Gewölbe nahm, konnte das Gleichgewicht brechen, das der Pakt gehalten hatte. Sie liegen zu lassen hieß, dass ein anderes Reich es vielleicht nicht täte. Ihnen nachzugehen hieß, ein Jahrhundert Frieden zu riskieren. Jeder Monarch schwor den Hof auf Schweigen ein und schickte Champions zu den Ruinen.',
      'Es ist kein Krieg der Heere. Es ist ein Rennen entlang der alten Königsstraße um das, was das Reich vergrub. Die Mark bleibt nicht still. Die alte Magie kreuzt sie noch, und die Wege durch die Ruinen sind nicht verlässlich. Die Champions haben die anderen Reiche zu beantworten und was unter den Steinen noch wach ist.',
      'Die Verbannten beobachten aus den Ruinen. Sie haben den Reiter geschickt. Sie können nicht wählen, was die Könige mit dem Geheimnis tun.',
      'Ein Reich kann den Schatz nehmen und versuchen, Corhäven wieder zu erheben. Das Rennen kann einen neuen Krieg beginnen. Oder die vier lernen, dass manche Dinge aus einem Grund versiegelt wurden.',
      'Die Gewölbe haben überdauert. Die Reiche sind zurückgekehrt. Die Geschichte des Landes steht kurz davor, noch einmal geschrieben zu werden.'
    ],
    emberhold: [
      'Emberhold',
      'Das Reich des Eisens. Zeichen, der Bär.',
      'Emberhold steht in Bergketten und felsigen Tälern, hinter Steinmauern, neben Öfen, die nicht still geworden sind. Die Hügel halten Eisen. Generationen von Schmieden haben dieses Eisen zu Werkzeug, Waffen und Rüstungen gemacht.',
      'Unter Corhäven bewaffneten diese Schmieden die kaiserlichen Heere. Die Krone verlangte mehr und gab wenig zurück. Als die Rebellion kam, ging viel von ihrer Stärke aus Emberhold.',
      'Der Bär ist das Zeichen des Reichs: schwer zu bewegen und schwerer zu erschrecken, gemacht für ein Land, das eine schwache Jahreszeit nicht verzeiht. Emberhold sagt, Stärke sei die Fähigkeit, durchzuhalten, wo andere es nicht können.',
      'Sein König, Roderic Varn, will die Gewölbe, damit keine andere Krone über seinem Volk stehen kann, wie Corhäven es tat.'
    ],
    thornwald: [
      'Thornwald',
      'Das Reich der Wildnis. Zeichen, der Hirsch.',
      'Thornwald ist alter Wald, Fluss und Lichtung, mit Siedlungen zwischen den Bäumen. Seine Leute jagen, spuren, arbeiten Holz und bauen, und sie geben dieses Wissen in den Gemeinschaften weiter, die den Wald halten.',
      'Das Reich nahm Holz für Hallen, Mauern, Schiffe und Straßen und schlug schneller, als der Wald zurückkehren konnte. Thornwald schloss sich der Rebellion an, um seine Unabhängigkeit zurückzuholen, und verbrachte die Jahre nach dem Fall damit, jede neue Krone aus den Bäumen zu halten.',
      'Der Hirsch steht für Aufmerksamkeit und für eine Stärke, die sich nicht zeigen muss. Sein Geweih sind die Äste der alten Wälder.',
      'Sein König, Edrin Rowan, würde den Frieden lieber halten. Er wird nicht zusehen, wie ein anderes Reich das Gold von Corhäven für einen Anspruch auf seins ausgibt.'
    ],
    solmere: [
      'Solmere',
      'Das Reich der Sonne. Zeichen, der Phönix.',
      'Solmere sind goldene Ebenen, offene Täler und Felder, die einige der reichsten Ernten des Landes tragen. Seine Städte leben von diesen Ernten und von den Märkten, die sie tragen. Die Menschen messen ein Jahr an der Arbeit darin und daran, ob das nächste besser sein kann.',
      'Corhäven lebte von Solmeres Korn. Der Tribut nahm mehr von jeder Ernte, und die Städte zahlten für eine Hauptstadt, die sie selten sahen. Solmere speiste die Rebellion und baute dann wieder auf. Es ist eines der wohlhabendsten Reiche im geteilten Land.',
      'Der Phönix ist Erneuerung. Solmere nimmt seine eigene Erholung als Beweis, dass ein Land nach einer Katastrophe blühen kann. Die Sonne auf seinen Bannern ist die Farbe der Ebenen.',
      'Sein König, Cassian Aurell, sieht die Gewölbe als Weg, diese Zukunft für Generationen festzulegen. Er mag glauben, Solmere würde das Gold sorgsamer nutzen als das Reich. Die anderen Höfe haben nicht entschieden, ob sie ihm glauben.'
    ],
    tidereach: [
      'Tidereach',
      'Das Reich der Flut. Zeichen, der Kraken.',
      'Tidereach ist Küste, Insel, Hafen und die Wege dazwischen. Seine Leute segeln, navigieren, handeln und bauen Schiffe. Das Meer gibt ihnen Nahrung, Salz und Märkte, die das alte Reich allein nicht erreichen konnte.',
      'Die Krone wollte diese Häfen. Sie legte engere Regeln auf Tidereachs Händler und auf seine Herrscher. In der Rebellion hielt Tidereach die Küsten und bewegte die Vorräte der anderen Reiche. Nach dem Fall baute es den Handel wieder auf, den es verloren hatte.',
      'Der Kraken ist die Macht des Meeres und die Reichweite eines Reichs, dessen Einfluss weiter reist als seine Ufer. Tidereach vertraut Anpassung mehr als roher Kraft.',
      'Sein König, Seiran Vey, sorgt sich weniger um neues Land als darum, das Reich zu bleiben, das niemand aus dem Handel schneiden kann. Die Gewölbe könnten seine Flotten bauen. Er wird verhandeln. Er erwartet nicht, dass die anderen bei der Verhandlung bleiben.'
    ],
    march: [
      'Die Gespaltene Mark',
      'Die Mark ist das ruinierte Gebiet um Corhäven. Der Pakt der Vier Steine gab sie keinem Reich. Sie zu betreten kann als Bruch dieses Pakts gelesen werden, und der Boden selbst gibt Heeren einen Grund, draußen zu bleiben.',
      'Alte Straßen kreuzen sie noch. Brücken sind gefallen, Mauern gespalten, und die Fundamente vergessener Siedlungen zeigen sich im Gras. Seltsames Wetter kommt ohne Warnung: Störungen in der Luft, unnatürliche Nebel und Strecken, auf denen die Entfernung vor einem nicht mehr zur Karte passt. Die vier Reiche meiden sie wegen der Gefahr und weil das Betreten ein Bruch des Friedens genannt werden könnte.',
      'Die Königsstraße ist noch der Weg hindurch. Auf dem Brett sind es achtundsechzig Felder um die Ruinen, den langen Weg gezählt, an Schreinen vorbei, wo kein Blut vergossen werden darf, und an den vier Toren, die zurück in die Burgen führen. Der Gang jedes Reichs verlässt diese Straße und läuft sieben Felder zu seinem eigenen Gewölbe.',
      'Die Straße bleibt nicht frei. In Schmelztiegel und Spießruten, wenn jedes Reich dreimal marschiert ist, senkt sich Nebel über die Mark. Er hebt sich, wenn jedes Reich noch einmal marschiert ist. Die Truppen sind schon auf der Straße, wenn es geschieht. Sie marschieren hindurch.'
    ],
    banished: [
      'Die Verbannten',
      'Nicht jeder in Corhäven starb mit der Stadt. Manche überlebten die Zerstörung und blieben in den Ruinen. Andere wurden aus ihren Häusern gedrängt und siedelten über Generationen in dem Gebiet, das die Reiche zu verlassen vereinbart hatten.',
      'Die vier Reiche nennen sie den Rest einer Tyrannei. Sie nennen sich die Erben einer Zivilisation, die gebrochen und dann vergessen wurde. Sie haben Stücke von Corhavens Geschichte, seinen Bräuchen und seinem Studium der alten Magie behalten.',
      'Sie wissen, wo Teile des Reichtums des Reichs noch verborgen sind. Sie wissen auch, dass die Gewölbe sich ihnen nicht öffnen. Die Schlösser wollen die Gründerlinien, und diese Linien liefen in den Königsfamilien der vier Reiche weiter.',
      'Sie haben das Wissen. Sie haben den Schlüssel nicht. Also warten sie, und der verhüllte Reiter ist das Ende des Wartens. Sie können die Gewölbe offenbaren. Sie können nicht steuern, was die Könige tun, wenn das Geheimnis draußen ist.'
    ],
    ruins: [
      'Die Ruinen',
      'Vor dem Fall kannte man die Hauptstadt an fünf Orten. Der Kaiserpalast war der Sitz der Familie und der Verwaltung der Stadt: Festsäle, königliche Kammern, private Höfe und die Treppen hinab zu den Gewölben. Die königlichen Gärten darum waren der Reichtum des Hofs, gepflanzt. Die großen Märkte waren der Ort, an dem die vier Reiche zum Handel zusammenkamen. Das Gelehrtenviertel hielt die Bibliotheken, die Werkstätten und die Sternwarten. Die Königsstraße war die Behauptung, dass fünf Reiche ein Netz seien.',
      'Wenig davon steht noch. Türme sind gegen den Himmel gebrochen. Der Palast liegt unter Stein und Schutt. Höfe sind der Vegetation und Jahrhunderten Wetter gewichen. Manche Bauten kann man noch benennen. Andere sind nur eine Linie Fundament.',
      'Die Champions werden trotzdem dorthin geschickt. Die Gewölbe wurden gebaut, um die Hauptstadt zu überdauern, unter dem Palast, mit verborgenen Eingängen und Schlössern, die an das Gründerblut gebunden sind. Die Straße, die einmal für kaiserliche Einheit stand, ist jetzt der Weg, den die vier Reiche nutzen, um um das zu rennen, was sie begrub.'
    ],
    roderic: [
      'König Roderic Varn',
      'Emberhold',
      'Roderics Autorität sitzt auf den Schmieden und auf der Treue der Menschen, die sie arbeiten. Er trägt sich wie ein Mann, der gezählt hat, was Emberhold schon zahlte, an Corhäven und in den Kriegen danach.',
      'Er weiß, dass sein Reich half, das Kaiserreich zu zerstören. Er weiß auch, dass derselbe Reichtum in den Händen eines anderen Reichs alle bedrohen könnte, die es überlebten. Er jagt die Gewölbe, damit Emberhold die nächste Krone ablehnen kann, die es regieren will.',
      'Was er fürchtet, ist, dass ein anderes Reich den Platz einnimmt, den Corhäven hielt.'
    ],
    edrin: [
      'König Edrin Rowan',
      'Thornwald',
      'Edrin ist gemessen, und er spricht über die Wälder als etwas, das ein Herrscher verlieren kann. Der Ruin von Corhäven ist sein Beispiel dafür, was geschieht, wenn Macht die Pflicht überholt, die damit kam.',
      'Er beginnt einen Konflikt langsam. Er wird einem Rivalen keinen Vorteil geben, den man nicht beantworten kann. Nimmt ein anderes Reich die Gewölbe, könnte Thornwald wieder unter einer fremden Krone enden, und genau das haben seine Vorfahren beendet.',
      'Was er fürchtet, ist, dass die Jagd nach diesem Reichtum die Unabhängigkeit verbraucht, die der Pakt schützen sollte.'
    ],
    cassian: [
      'König Cassian Aurell',
      'Solmere',
      'Cassian ist ehrgeizig und stolz auf ein Reich, das sich erholt hat. Er glaubt nicht, dass Solmere erreicht hat, was es sein kann. Für ihn sind die Gewölbe ein Weg, diese Zukunft zu sichern, und eine Chance, einen Einfluss zu halten, den das Reich verschwendete.',
      'Er mag glauben, Solmere würde das Gold sorgsamer nutzen als Corhäven. Die anderen Höfe haben nicht entschieden, ob dieser Glaube Pflicht ist oder Ehrgeiz in einem besseren Mantel.',
      'Was er fürchtet, ist, dass Solmeres Wohlstand der Grund wird, aus dem ein stärkerer Rivale danach kommt.'
    ],
    seiran: [
      'König Seiran Vey',
      'Tidereach',
      'Seiran beobachtet Routen, Häfen und die Absprachen, die sie offen halten. Ihn interessiert weniger, Gebiet zu nehmen, als sicherzustellen, dass niemand Tidereach diktieren kann.',
      'Die Gewölbe könnten seine Flotten und seinen Handel stärken und das Reich dorthin stellen, wo die nächste Bedrohung verhandeln muss. Er wird reden. Er nimmt an, dass die anderen Könige es vielleicht nicht tun.',
      'Was er fürchtet, ist, dass ein anderes Reich genug Macht gewinnt, den Handel des Landes zu beherrschen und Tidereachs Zukunft für es zu entscheiden.'
    ],
    events: [
      'Der Nebelschleier',
      'Der Nebel ist kein Wetter. Er senkt sich über die Gespaltene Mark, verbirgt Teile der Ruinen und geht, ohne dem Wind zu folgen. Er ist eines der klarsten Zeichen der Magie, die seit Corhavens Fall geblieben ist. Er ist nicht immer da. Er kommt, und dann ist er fort.',
      'Die meisten Berichte binden ihn an das Ritual des Falls. Manche nennen ihn das, was das Ritual zurückließ. Andere eine Wache über etwas, das noch begraben ist. Die Verbannten haben Generationen darin gelebt und behaupten nicht, seinen Zweck zu kennen.',
      'In Schmelztiegel und Spießruten folgt er einem Zyklus. Zwei Runden sind klar. Die dritte ist Nebel. Dann beginnt der Zyklus von vorn. Eine Runde ist zu Ende, wenn jedes Reich seinen Zug hatte.',
      'In einer Nebelrunde siehst du immer deine eigenen Truppen. Feindliche Truppen auf der Straße zeigen sich nur, wenn sie auf einem deiner Felder oder daneben stehen, und eine Zugvorschau verrät die verborgenen nicht. Felder, Schreine, Tore und Phalanxzeichen bleiben lesbar. Der Nebel ändert, was du sehen kannst. Er ändert nicht, wie eine Truppe zieht, und keine andere Regel.',
      'Klassisch und Eroberung werden ohne ihn gespielt.'
    ],
    shrines: [
      'Die Schreine',
      'Acht Schreine stehen noch an der alten kaiserlichen Straße, gezeichnet mit dem Stern, den Corhäven für Orte nutzte, die mit seinem Studium der Magie verbunden waren. Sie sind älter als die Zerstörung der Hauptstadt. Wozu auch immer sie gebaut wurden, sie antworten noch den Kräften, die in der Mark blieben.',
      'Wer genau auf einem Schrein landet, erhält vier Schicksalskarten. Du behältst eine. Eine Hand hält zwei, eine volle Hand heißt also, eine abzulegen, um Platz zu machen. Jede Karte ist ein Segen, eine Taktikkarte oder ein Fluch. Manche helfen sofort. Manche warten, bis du sie einsetzt. Manche wirken gegen den, der sie zog.',
      'Kein Reich ist sich einig, woher sie kamen: die kaiserlichen Gelehrten, die Verbannten oder die Magie selbst. Eine Karte kann in dem Moment kommen, in dem sie gebraucht wird, oder einen Marsch stoppen, der gut lief. Die Schreine erklären den Unterschied nicht.',
      'Klassisch und Eroberung teilen sie nicht aus.'
    ],
    blessings: [
      'Segen',
      'Segen sind die Mark, die Hilfe anbietet: ein längerer Schritt, eine Truppe, die einen Schlag überlebt, ein klarer Blick durch den Nebel.',
      'Die Gunst des Königs',
      'Addiere 1 zu deinem nächsten Würfel, wenn die höhere Zahl noch ein gültiger Zug ist. Bonusschritte sind nicht betroffen. Es gilt, bis du diesen Würfel nutzt oder bis dein nächster Zug endet.',
      'Geistermarsch',
      'In deinem nächsten Zug können deine Truppen durch feindliche Phalanxen ziehen. Sie können immer noch nicht auf ihnen landen.',
      'Der Ungebrochene',
      'Das nächste Mal, wenn eine deiner Truppen geschlagen würde, bleibt sie auf ihrem Feld. Dann endet die Wirkung. Hat sie bis zum Ende deines nächsten Zugs keine Truppe geschützt, vergeht sie.',
      'Die Gnade des Wanderers',
      'In deinem nächsten Zug können deine Truppen durch deine eigenen Phalanxen ziehen. Sie können immer noch nicht auf ihnen landen.',
      'Wahre Sicht',
      'Du kannst jede feindliche Truppe sehen, solange der Nebel das Brett bedeckt. Es gilt durch den nächsten Nebel.'
    ],
    tactical: [
      'Taktik',
      'Taktikkarten sind Vorteile, die davon abhängen, wann du sie ausgibst: ein Schlag, ein neuer Wurf, eine Truppe, die die Burg verlässt, ein Schritt in den Gang.',
      'Das Mal des Jägers',
      'Dein nächster Schlag gibt einen Bonusschritt von 30 Feldern statt 20.',
      'Zweite Chance',
      'Würfle beide Würfel einmal neu, bevor du eine Truppe ziehst. Die Karte ist verbraucht, wenn du es tust.',
      'Königlicher Erlass',
      'Bring eine Truppe aus deiner Burg, ohne eine 1 oder eine 6 zu würfeln. Dein Tor braucht Platz für sie. Es wirkt sofort.',
      'Der Pilger',
      'Das nächste Mal, wenn eine deiner Truppen in ihren Gang oder entlang davon zieht, zieht sie 2 Felder weiter.'
    ],
    curses: [
      'Flüche',
      'Flüche sind dieselben alten Kräfte, gewendet gegen den Champion, der sie zog.',
      'Die Last des Königs',
      'Dein nächster Bonusschritt ist 10 Felder statt 20. Hast du diesen Bonus bis zum Ende deines nächsten Zugs nicht genommen, vergeht der Fluch.',
      'Gebrochene Formation',
      'In deinem nächsten Zug kannst du keine neuen Phalanxen bilden. Phalanxen, die schon auf dem Brett sind, bleiben.',
      'Der Wanderer',
      'Die Truppe, die auf dem Schrein landete, zieht sofort auf ein zufälliges leeres Feld ihrer Straße.',
      'Versiegelte Tore',
      'In deinem nächsten Zug kannst du keine Truppen aus deiner Burg bringen.',
      'Kein Reich versteht die Karten, und niemand weiß, ob sie übrig gebliebene Versuche aus Corhäven sind oder etwas Älteres als das Reich. Die Schreine teilen beide Arten aus und erklären sich nicht.'
    ]
  };

  const pt = {
    realm: [
      'Os cinco reinos',
      'Muito antes de fronteiras e tratados, cinco reinos ficavam no centro do mundo conhecido. Corhäven ficava no meio: um império de pedra branca e telhados de ouro, sede do governo, do comércio, do estudo e do ofício.',
      'Quatro reinos o cercavam e o mantinham alimentado, armado e em movimento. Emberhold, o Reino do Ferro. Thornwald, o Reino do Selvagem. Solmere, o Reino do Sol. Tidereach, o Reino da Maré. Cada um guardava seu povo, sua terra e seus costumes. Todos respondiam à coroa imperial.',
      'Emberhold mandava ferro e as armas forjadas com ele. Thornwald mandava madeira. Solmere mandava grão. Tidereach mandava sal, peixe e o que seus navios traziam de costas mais distantes. O tributo ficava trancado nos cofres sob a capital.',
      'Juntos, os cinco eram ricos o bastante para parecer permanentes. Essa riqueza foi o que os quebrou.'
    ],
    empire: [
      'Corhäven',
      'O reino imperial',
      'A capital era uma cidade planejada. Colunas sustentavam grandes salões, pontes ligavam os distritos, e torres subiam sobre as avenidas. No centro ficava o Palácio Imperial, com jardins, pátios e as casas da família real ao redor.',
      'Além dos muros, os mercados se enchiam com bens dos quatro reinos. Estudiosos cuidavam das bibliotecas e observavam o céu. Artesãos trabalhavam ouro, aço, tecido e pedra. Uma via circular, a Estrada do Rei, ligava a capital aos reinos ao redor. Exércitos, mercadores e viajantes usavam essa única estrada.',
      'Os estudiosos de Corhäven passaram gerações numa magia mais velha que o império. Aprenderam que ela podia mover o mundo físico e que respondia aos mecanismos sob o palácio. Esse estudo se tornou a maior obra da cidade, e o que a arruinou.',
      'A família imperial dizia descer dos fundadores. O sangue dela estava ligado às fechaduras dos cofres. Eles tinham a riqueza da cidade, seus exércitos e o saber de suas escolas.',
      'Sob o palácio, os cofres guardavam o ouro, as pedras, as relíquias e os tesouros reais do império. As entradas estavam escondidas, e as fechaduras só respondiam àquelas linhagens fundadoras. Quando Corhäven caiu, as portas foram seladas. O que estava dentro ficou dentro.'
    ],
    fall: [
      'A queda',
      'Quando a coroa pediu mais, os quatro reinos pararam de pagar em silêncio. Seus governantes fizeram uma aliança secreta.',
      'Emberhold mandou armas, armaduras e soldados. Thornwald mandou madeira e suprimentos. Solmere alimentou os exércitos. Tidereach segurou os portos e as estradas que os moviam. Juntos, bastavam para marchar sobre a capital.',
      'Eles tomaram a cidade. As defesas falharam, as torres caíram, e o Palácio Imperial foi quebrado.',
      'Nas últimas horas o império usou uma magia que tinha proibido. Ninguém fora do palácio concorda sobre o fim do ritual. Uns dizem que era para selar os cofres. Outros, que os governantes preferiam destruir os inimigos a largar a coroa.',
      'A magia rasgou a terra ao redor da cidade. Os quatro reinos venceram o assalto e ainda assim não puderam reparar o que o ritual deixou.'
    ],
    pact: [
      'O Pacto das Quatro Pedras',
      'Sem o império, a aliança não tinha mais o que a segurasse. Cada reino queria as velhas terras imperiais. Fronteiras foram discutidas, armazéns foram tomados, e o medo de um novo Corhäven manteve a luta viva.',
      'A guerra durou trezentos anos. Fortalezas subiram e caíram. Assentamentos mudaram de mãos. Crianças cresceram dentro da luta. Nenhum reino conseguiu segurar a vantagem tempo bastante para terminá-la.',
      'Quando mais um ano de guerra custaria mais do que uma vitória poderia devolver, os quatro governantes se sentaram. O Pacto das Quatro Pedras dividiu o antigo território imperial em partes iguais. Cada reino ficou com suas fronteiras e sua coroa. Nenhum podia reivindicar os outros.',
      'A terra ao redor da cidade morta não foi dada a ninguém. Virou a Marca Fendida, uma região proibida, e uma lembrança do império e da guerra que veio depois. Os governantes juraram manter a paz e impedir que outro império surgisse. O pacto durou cem anos.'
    ],
    return: [
      'O retorno',
      'Cem anos de paz reconstruíram as cidades, os armazéns e as fronteiras. Os reis ainda se mediam. A paz durou enquanto nenhum reino podia dominar os outros.',
      'Então um cavaleiro encapuzado chegou a cada corte, sem estandarte, e deu a cada monarca a mesma notícia. Os cofres de Corhäven tinham sobrevivido. O sangue das quatro casas reais podia abri-los. Cada governante ficou pensando que a mensagem não tinha chegado a mais ninguém.',
      'Quem tomasse os cofres podia quebrar o equilíbrio que o pacto tinha guardado. Deixá-los significava que outro reino talvez não deixasse. Ir atrás deles significava arriscar um século de paz. Cada monarca jurou a corte ao silêncio e mandou campeões para as ruínas.',
      'Não é uma guerra de exércitos. É uma corrida pela velha Estrada do Rei pelo que o império enterrou. A Marca não fica parada. A velha magia ainda a atravessa, e os caminhos pelas ruínas não são confiáveis. Os campeões têm os outros reinos para responder, e o que ainda estiver acordado sob as pedras.',
      'Os Banidos observam das ruínas. Foram eles que mandaram o cavaleiro. Não podem escolher o que os reis farão com o segredo.',
      'Um reino pode tomar o tesouro e tentar erguer Corhäven de novo. A corrida pode começar outra guerra. Ou os quatro podem aprender que algumas coisas foram seladas por uma razão.',
      'Os cofres sobreviveram. Os reinos voltaram. A história do reino está prestes a ser escrita de novo.'
    ],
    emberhold: [
      'Emberhold',
      'O Reino do Ferro. Emblema, o urso.',
      'Emberhold fica em serras e vales de pedra, atrás de muralhas, ao lado de fornalhas que não se calaram. As colinas guardam ferro. Gerações de ferreiros transformaram esse ferro em ferramentas, armas e armaduras.',
      'Sob Corhäven, essas forjas armaram os exércitos imperiais. A coroa pedia mais e devolvia pouco. Quando a rebelião veio, boa parte da força saiu de Emberhold.',
      'O urso é a marca do reino: difícil de mover e mais difícil de assustar, feito para um país que não perdoa uma estação fraca. Emberhold diz que força é durar o que os outros não conseguem.',
      'Seu rei, Roderic Varn, quer os cofres para que nenhuma outra coroa possa ficar sobre o povo dele do jeito que Corhäven ficou.'
    ],
    thornwald: [
      'Thornwald',
      'O Reino do Selvagem. Emblema, o cervo.',
      'Thornwald é floresta antiga, rio e clareira, com assentamentos entre as árvores. Seu povo caça, rastreia, trabalha madeira e constrói, e passa esse saber dentro das comunidades que cuidam do bosque.',
      'O império tomou madeira para salões, muros, navios e estradas, e cortou mais rápido do que a floresta podia voltar. Thornwald entrou na rebelião para recuperar a independência e, depois da queda, passou os anos mantendo qualquer coroa nova fora das árvores.',
      'O cervo representa a atenção, e uma força que não precisa ser mostrada. A galhada são os galhos dos bosques velhos.',
      'Seu rei, Edrin Rowan, preferiria manter a paz. Ele não vai ver outro reino gastar o ouro de Corhäven numa reivindicação sobre o dele.'
    ],
    solmere: [
      'Solmere',
      'O Reino do Sol. Emblema, a fênix.',
      'Solmere são planícies douradas, vales abertos e campos que dão algumas das colheitas mais ricas do reino. Suas cidades vivem dessas colheitas e dos mercados que elas sustentam. Ali se mede um ano pelo trabalho que há nele, e por se o próximo pode ser melhor.',
      'Corhäven vivia do grão de Solmere. O tributo levava mais de cada colheita, e as cidades pagavam por uma capital que quase não viam. Solmere alimentou a rebelião e depois reconstruiu. É um dos reinos mais prósperos do reino dividido.',
      'A fênix é renovação. Solmere toma a própria recuperação como prova de que uma terra pode florescer depois de uma catástrofe. O sol das bandeiras é a cor das planícies.',
      'Seu rei, Cassian Aurell, vê os cofres como um modo de deixar esse futuro para gerações. Ele pode acreditar que Solmere usaria o ouro com mais cuidado que o império. As outras cortes não decidiram se acreditam nele.'
    ],
    tidereach: [
      'Tidereach',
      'O Reino da Maré. Emblema, o kraken.',
      'Tidereach é costa, ilha, porto e as rotas entre eles. Seu povo navega, se orienta, negocia e constrói navios. O mar lhes dá comida, sal e mercados que o velho império não alcançava sozinho.',
      'A coroa queria esses portos. Pôs regras mais duras sobre os mercadores de Tidereach e sobre seus governantes. Na rebelião, Tidereach segurou as costas e moveu os suprimentos dos outros reinos. Depois da queda reconstruiu o comércio que tinha perdido.',
      'O kraken é o poder do mar, e o alcance de um reino cuja influência viaja mais longe que suas praias. Tidereach confia na adaptação antes da força bruta.',
      'Seu rei, Seiran Vey, se importa menos com terra nova do que em continuar sendo o reino que ninguém pode cortar do comércio. Os cofres poderiam construir suas frotas. Ele vai negociar. Não espera que os outros parem na negociação.'
    ],
    march: [
      'A Marca Fendida',
      'A Marca é o território em ruínas ao redor de Corhäven. O Pacto das Quatro Pedras não a deu a nenhum reino. Entrar nela pode ser lido como uma quebra desse pacto, e o próprio chão dá aos exércitos uma razão para ficar de fora.',
      'Estradas velhas ainda a cruzam. Pontes caíram, muros se partiram, e os alicerces de assentamentos esquecidos aparecem na grama. Um tempo estranho desce sem aviso: perturbações no ar, névoas que não são naturais, e trechos em que a distância à frente deixa de concordar com o mapa. Os quatro reinos a evitam pelo perigo, e porque entrar poderia ser chamado de violação da paz.',
      'A Estrada do Rei ainda é o caminho. No tabuleiro são sessenta e oito casas ao redor das ruínas, contadas pelo caminho longo, junto a santuários onde sangue não pode ser derramado e junto aos quatro portões que voltam aos castelos. A passagem de cada reino sai dessa estrada e corre sete casas até o próprio cofre.',
      'A estrada não fica limpa. Em Crisol e Manopla, quando cada reino marchou três vezes, uma névoa desce sobre a Marca. Ela sobe quando cada reino marchou de novo. As tropas já estão na estrada quando isso acontece. Elas marcham através dela.'
    ],
    banished: [
      'Os Banidos',
      'Nem todos em Corhäven morreram com a cidade. Alguns sobreviveram à destruição e ficaram entre as ruínas. Outros foram empurrados para fora de casa e, ao longo de gerações, se assentaram no território que os reinos tinham concordado em abandonar.',
      'Os quatro reinos os chamam de resto de uma tirania. Eles se chamam herdeiros de uma civilização que foi quebrada e depois esquecida. Guardaram pedaços da história de Corhäven, de seus costumes e de seu estudo da velha magia.',
      'Eles sabem onde partes da riqueza do império ainda estão escondidas. Também sabem que os cofres não vão se abrir para eles. As fechaduras querem as linhagens fundadoras, e essas linhas continuaram nas famílias reais dos quatro reinos.',
      'Eles têm o conhecimento. Não têm a chave. Então esperam, e o cavaleiro encapuzado é o modo como a espera acaba. Podem revelar os cofres. Não podem controlar o que os reis farão quando o segredo sair.'
    ],
    ruins: [
      'As ruínas',
      'Antes da queda, a capital era conhecida por cinco lugares. O Palácio Imperial era a sede da família e da administração da cidade: salões cerimoniais, câmaras reais, cortes privadas e as escadas até os cofres. Os jardins reais ao redor eram a riqueza da corte, plantada. Os grandes mercados eram onde os quatro reinos se encontravam para negociar. O Bairro dos Estudiosos tinha as bibliotecas, as oficinas e os observatórios. A Estrada do Rei era a afirmação de que cinco reinos eram uma só rede.',
      'Pouco disso continua de pé. Torres estão quebradas contra o céu. O palácio jaz sob pedra e escombros. Pátios foram tomados pela vegetação e por séculos de tempo. Algumas estruturas ainda podem ser nomeadas. Outras são só uma linha de alicerce.',
      'Os campeões são mandados para lá mesmo assim. Os cofres foram construídos para durar mais que a capital, sob o palácio, com as entradas escondidas e as fechaduras ligadas ao sangue fundador. A estrada que um dia representou a unidade imperial agora é a rota que os quatro reinos usam para correr pelo que ela enterrou.'
    ],
    roderic: [
      'Rei Roderic Varn',
      'Emberhold',
      'A autoridade de Roderic fica nas forjas e na lealdade de quem trabalha nelas. Ele se porta como um homem que contou o que Emberhold já pagou, a Corhäven e nas guerras depois.',
      'Ele sabe que seu reino ajudou a destruir o império. Também sabe que a mesma riqueza, nas mãos de outro reino, poderia ameaçar todos os que sobreviveram. Ele busca os cofres para que Emberhold possa recusar a próxima coroa que tente governá-lo.',
      'O que ele teme é outro reino subir ao lugar que Corhäven ocupou.'
    ],
    edrin: [
      'Rei Edrin Rowan',
      'Thornwald',
      'Edrin é medido, e fala dos bosques como algo que um governante pode perder. A ruína de Corhäven é o exemplo dele do que acontece quando o poder passa à frente do dever que vinha com ele.',
      'Ele demora a começar um conflito. Não vai entregar a um rival uma vantagem que não possa ser respondida. Se outro reino tomar os cofres, Thornwald poderia acabar de novo sob uma coroa estrangeira, que é o que os antepassados dele lutaram para acabar.',
      'O que ele teme é que a busca por essa riqueza gaste a independência que o pacto foi escrito para proteger.'
    ],
    cassian: [
      'Rei Cassian Aurell',
      'Solmere',
      'Cassian é ambicioso, e orgulhoso de um reino que se recuperou. Ele não acha que Solmere tenha chegado ao que pode ser. Para ele os cofres são um modo de garantir esse futuro, e uma chance de ter uma influência que o império desperdiçou.',
      'Ele pode acreditar que Solmere usaria o ouro com mais cuidado que Corhäven. As outras cortes não decidiram se essa crença é dever ou ambição com um casaco melhor.',
      'O que ele teme é que a prosperidade de Solmere vire a razão de um rival mais forte vir atrás dela.'
    ],
    seiran: [
      'Rei Seiran Vey',
      'Tidereach',
      'Seiran observa rotas, portos e os acordos que os mantêm abertos. Ele se interessa menos em tomar território do que em garantir que ninguém possa ditar Tidereach.',
      'Os cofres poderiam fortalecer suas frotas e seu comércio, e colocar o reino onde a próxima ameaça tenha que negociar. Ele vai falar. Ele assume que os outros reis talvez não.',
      'O que ele teme é outro reino ganhar poder bastante para controlar o comércio do reino e decidir o futuro de Tidereach por ele.'
    ],
    events: [
      'O Véu de Névoa',
      'A Névoa não é clima. Ela desce sobre a Marca Fendida, esconde partes das ruínas e vai embora sem seguir o vento. É um dos sinais mais claros da magia que ficou desde a queda de Corhäven. Ela não está sempre. Ela chega, e depois se foi.',
      'A maioria dos relatos a liga ao ritual da queda. Uns a chamam do que o ritual deixou. Outros, uma guarda sobre algo que ainda está enterrado. Os Banidos viveram dentro dela por gerações, e não dizem conhecer o propósito dela.',
      'Em Crisol e Manopla ela segue um ciclo. Duas rodadas estão limpas. A terceira é Névoa. Depois o ciclo recomeça. Uma rodada acaba quando cada reino teve seu turno.',
      'Durante uma rodada de Névoa você sempre vê suas tropas. Tropas inimigas na estrada só aparecem quando estão numa casa sua ou ao lado, e uma prévia do movimento não revela as escondidas. Casas, santuários, portões e marcas de falange continuam legíveis. A Névoa muda o que você pode ver. Ela não muda como uma tropa se move, nem qualquer outra regra.',
      'Clássico e Conquista se jogam sem ela.'
    ],
    shrines: [
      'Os santuários',
      'Oito santuários ainda estão de pé ao longo da velha estrada imperial, marcados com a estrela que Corhäven usava para lugares ligados ao estudo da magia. Eles são mais velhos que a destruição da capital. Seja o que for para o que foram construídos, ainda respondem às forças que ficaram na Marca.',
      'Cair exatamente num santuário dá quatro Cartas do Destino. Você fica com uma. Uma mão tem duas, então uma mão cheia significa descartar uma para abrir espaço. Cada carta é uma Bênção, uma carta Tática ou uma Maldição. Umas ajudam na hora. Outras esperam até você escolher usá-las. Outras jogam contra quem as tirou.',
      'Nenhum reino concorda de onde elas vieram: os estudiosos imperiais, os Banidos ou a própria magia. Uma carta pode chegar no momento em que é precisa, ou pode parar uma marcha que ia bem. Os santuários não explicam a diferença.',
      'Clássico e Conquista não as distribuem.'
    ],
    blessings: [
      'Bênçãos',
      'Bênçãos são a Marca oferecendo ajuda: um passo mais longo, uma tropa que sobrevive a uma captura, um olhar claro através da Névoa.',
      'O Favor do Rei',
      'Some 1 ao seu próximo dado, se o número maior ainda for uma jogada válida. Movimentos extras não são afetados. Dura até você usar esse dado, ou até o fim do seu próximo turno.',
      'Marcha Fantasma',
      'No seu próximo turno, suas tropas podem atravessar falanges inimigas. Elas ainda não podem parar nelas.',
      'O Incólume',
      'A próxima vez que uma das suas tropas fosse ser capturada, ela fica na casa. Então o efeito acaba. Se não tiver protegido uma tropa até o fim do seu próximo turno, ele passa.',
      'A Graça do Viajante',
      'No seu próximo turno, suas tropas podem atravessar as próprias falanges. Elas ainda não podem parar nelas.',
      'Visão Verdadeira',
      'Você pode ver cada tropa inimiga enquanto a Névoa cobre o tabuleiro. Dura pela próxima Névoa.'
    ],
    tactical: [
      'Táticas',
      'Cartas Táticas são vantagens que dependem de quando você as gasta: uma captura, uma nova rolagem, uma tropa saindo do castelo, um passo na passagem.',
      'A Marca do Caçador',
      'Sua próxima captura dá um movimento extra de 30 casas em vez de 20.',
      'Segunda Chance',
      'Role os dois dados de novo uma vez, antes de mover uma tropa. A carta se gasta quando você faz isso.',
      'Decreto Real',
      'Tire uma tropa do seu castelo sem tirar um 1 ou um 6. Seu portão precisa de espaço para ela. Faz efeito na hora.',
      'O Peregrino',
      'A próxima vez que uma das suas tropas se mover para a passagem ou ao longo dela, ela anda 2 casas a mais.'
    ],
    curses: [
      'Maldições',
      'Maldições são as mesmas forças velhas, viradas contra o campeão que as tirou.',
      'O Fardo do Rei',
      'Seu próximo movimento extra é de 10 casas em vez de 20. Se você não tiver tomado esse extra até o fim do seu próximo turno, a maldição passa.',
      'Formação Quebrada',
      'No seu próximo turno você não pode formar falanges novas. As que já estão no tabuleiro ficam.',
      'O Errante',
      'A tropa que caiu no santuário se move na hora para uma casa vazia aleatória da estrada dela.',
      'Portões Selados',
      'No seu próximo turno você não pode tirar tropas do seu castelo.',
      'Nenhum reino entende as cartas, e ninguém sabe se são experimentos que sobraram de Corhäven ou algo mais velho que o império. Os santuários distribuem os dois tipos, e não se explicam.'
    ]
  };

  const EXPECT = { realm: 5, empire: 7, fall: 6, pact: 5, return: 8, emberhold: 6, thornwald: 6, solmere: 6, tidereach: 6, march: 5, banished: 5, ruins: 4, roderic: 5, edrin: 5, cassian: 5, seiran: 5, events: 6, shrines: 5, blessings: 12, tactical: 10, curses: 11 };
  [es, fr, de, pt].forEach((pack) => {
    Object.keys(EXPECT).forEach((id) => {
      if (!pack[id] || pack[id].length !== EXPECT[id]) {
        throw new Error('lore ' + id + ' ' + (pack[id] && pack[id].length));
      }
    });
  });
  I.setLore({ es: es, fr: fr, de: de, pt: pt });
})(typeof globalThis !== 'undefined' ? globalThis : window);
