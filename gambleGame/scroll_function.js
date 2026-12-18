

const pokerGameStart = {

    mainPokerRoll: null,
    childElement: null,

    activeGame: null,
    rollContainer: null,

    counter: 0,
    isoCard: 0,
    card: null,


    eventFunctionActive() {
        this.rollContainer.addEventListener('scroll', (t) => {

            //console.log(this.rollContainer.scrollHeight); // 3160
            //console.log(this.rollContainer.scrollTop); // 2700
            //console.log(this.rollContainer.clientHeight); // 460

            /*
                this.rollContainer.contains => function's output to the console
                this.rollContainer.contains('.pokerCardStyle') => scroll_function.js:27 Uncaught TypeError: Failed to execute 'contains' on 'Node': parameter 1 is not of type 'Node'. at HTMLDivElement.<anonymous> (scroll_function.js:27:44)
                this.rollContainer.contains('pokerCardStyle') => scroll_function.js:28 Uncaught TypeError: Failed to execute 'contains' on 'Node': parameter 1 is not of type 'Node'. at HTMLDivElement.<anonymous> (scroll_function.js:28:44)
                this.rollContainer.child.contains('pokerCardStyle')  => undefined
                this.rollContainer.length => undefined
                this.rollContainer.children[0] => caroTwo
                this.rollContainer.children[10] => kingKross
                this.rollContainer.children[11] => undefined
                this.rollContainer.children.length => 11

                Mehrere möglichkeiten das erste element mit shift zu entfernen funktionieren nicht oder zum mindestens da man es einsehen kann. 

                hier sind die roh daten wichtig ich muss eine unendliche drehbare koordination schafen brauche ich den zähler noch ja aber der soll dann nur noch die umdrehungen 
                zählen und dann bei einer kompletten umrundung +1 gehen wieviel runden ich drehen lasse entscheide ich spontan. 

                if (this.rollContainer.scrollTop >= this.isoCard) {
                    if (this.card === null) {

                        this.card += this.isoCard
                        this.counter++;
                        this.rollContainer.appendChild(cardZero);
   
                    } else {

                        this.counter++;
                        //if (this.counter === Number(maxCardLength)) { this.counter = 0; this.card = 280 };
                        this.rollContainer.appendChild(cardZero);
                    
                    };
           
                    this.isoCard += this.card;
                    if (this.isoCard === 2800) { this.isoCard = 280; };
                } else {

                };

                der hat 73 umdrehungen gemacht das heist 10 card 73 / 10 mit floor = 7 es wird die kreuz 9 angezeigt


            */
            /*
            * TODO – 11.12.2026
            *
            * - Startbutton in die Benutzeroberfläche integrieren.
            * - Automatische Walzenrotation per Klick aktivieren.
            * - Start- und Stoppverhalten kontrollieren.
            * - Sichtbare Karte nach dem Stillstand ermitteln.
            * - Kartenposition mit Modulo überprüfen.
            * - Kartenanzahl dynamisch berücksichtigen.
            *
            * Später:
            * - Automatische Rotation auf alle fünf Walzen übertragen.
            * - Zufallsverhalten der einzelnen Walzen untersuchen.
            * - Häufigkeitsverteilung der Karten überprüfen.
            * - Ergebnisse mit der Kartenbibliothek abgleichen.
            * - Spielauswertung implementieren.
            */

            let cardZero = this.rollContainer.children[0];
            const maxCardLength = this.rollContainer.children.length;

            // ich habe cardZero erschaffen das er die erste position nimmt 

            if (this.rollContainer.scrollTop >= this.isoCard) {
                if (this.card === null) {

                    this.card += this.isoCard
                    this.counter++;
                    this.rollContainer.appendChild(cardZero);

                } else {

                    this.counter++;
                    if (this.counter === Number(maxCardLength)) { this.counter = 0; this.card = 280 };
                    console.log(this.counter % 11);
                    this.rollContainer.appendChild(cardZero);

                };

                this.isoCard += this.card;
                if (this.isoCard === 2800) { this.isoCard = 280; };
            } else {

            };
            //console.log(this.rollContainer.scrollHeight); // 3160
            //console.log(this.rollContainer.scrollTop); // 2700
        });
    },

    initiationGame(gameSettings) {
        console.log(gameSettings);

        const { UI_control = null, active = null, id_code = null, parentID = null } = gameSettings;

        if (!id_code) { return };

        console.log(UI_control, active, id_code, parentID);

        if (this[UI_control] === null) {
            this[UI_control] = active;
        }
        else {

        };
        if (!this.mainPokerRoll && !this.childElement) { 
            this.mainPokerRoll = document.querySelector(parentID); 
            //this.childElement = 
        };
        console.log(this.mainPokerRoll);
        this.rollContainer = document.querySelector(`.${id_code}`);
        this.eventFunctionActive()
        console.log(this.activeGame, this.rollContainer);

        /*

            
            to do:
            - kartenhintergrund bearbeiten, 
            - empty div einsetzen zwischen meinen karten, 
            - dafur spieleigenschaften erstellen,
            - scrollHeight, scrollTop, clientHeight überwachung bauen,
            - den rollContainer anpassen auf 260 px und centrieren mit aligm-self,
            - dann das endlos drehen bauen

        */
    }

};