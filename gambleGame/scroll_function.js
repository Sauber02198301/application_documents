

const pokerGameStart = {

    roll_one: null,
    roll_two: null,
    roll_three: null,
    roll_four: null,
    roll_five: null,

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


    eventFunctionZero() {

        this.roll_one.addEventListener('scroll', () => {
            console.log(this.roll_one);
        });

    },

    eventFunctionOne() {
        this.roll_two.addEventListener('scroll', () => {
            console.log(this.roll_two);
        });
    },

    eventFunctionTwo() {

        this.roll_three.addEventListener('scroll', () => {
            console.log(this.roll_three);
        });

    },

    eventFunctionThree() {

    },

    eventFunctionFour() {

    },



    initiationGame(gameSettings) {
        console.log(gameSettings);

        const { UI_control = null, active = null, id_code = null, rollOne, rollTwo, rollThree, rollFour, rollFive } = gameSettings;

        if (!id_code) { return };

        console.log(UI_control, active, id_code, rollOne, rollTwo, rollThree, rollFour, rollFive);

        if (this[UI_control] === null) {
            this[UI_control] = active;
        }
        else {

        };

        if (!rollOne || !rollTwo || !rollThree || !rollFour || !rollFive) {  

        } else {
            this.roll_one = document.querySelector(rollOne);
            this.roll_two = document.querySelector(rollTwo);
            this.roll_three = document.querySelector(rollThree);
            this.roll_four = document.querySelector(rollFour);
            this.roll_five = document.querySelector(rollFive);
        };
        console.log(this.roll_one, this.roll_two, this.roll_three, this.roll_four, this.roll_five);

        console.log(this.mainPokerRoll);
        this.rollContainer = document.querySelector(`.${id_code}`);
        this.eventFunctionActive();
        this.eventFunctionZero();
        this.eventFunctionOne();
        this.eventFunctionTwo();
        this.eventFunctionThree();
        //this.eventFunctionParent();
        //console.log(this.activeGame, this.rollContainer);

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