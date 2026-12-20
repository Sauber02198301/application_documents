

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
    /*
     * TODO – 19.12.2026
     *
     * Zunächst mit Stift und Papier einen Lösungsweg erarbeiten.
     *
     * - Eine gemeinsame Funktion für alle fünf Walzen entwickeln.
     * - Jede Walze soll ihren eigenen unabhängigen Counter besitzen.
     * - Counter innerhalb der Funktion, aber außerhalb
     *   des EventListener-Callbacks deklarieren.
     * - Prüfen, ob der Counter durch eine Closure erhalten bleibt.
     * - Überlegen, wie der Counter später zurückgesetzt werden kann.
     * - Erneut mit event.target und event.currentTarget beschäftigen.
     * - Zunächst zwei Walzen unabhängig voneinander testen.
     * - Ergebnisse über console.log() kontrollieren.
     *
     * Erst wenn die Ereignissteuerung und die Counter funktionieren,
     * die eigentliche Rotationslogik übertragen.
     *
     * Wichtig:
     * Keep it simple!
     * Nicht zu weit vorausdenken.
     * Schritt für Schritt entwickeln, testen und verstehen.
     */

    eventFunctionZero() {

        const cardHeight = this.roll_one.clientHeight;
        let maxRollHeight = this.roll_one.scrollHeight;
        const maxCardLength = this.roll_one.children.length;


        let countOut = 0;
        let countIn = 1
        let currentCount = cardHeight;

        this.roll_one.addEventListener('scroll', () => {

            let cardZero = this.roll_one.children[this.counter];

            if (this.roll_one.scrollTop >= currentCount) {
                currentCount += cardHeight;
                console.log(this.roll_one.scrollTop, currentCount);

                countIn++;
                this.roll_one.appendChild(cardZero);
                console.log(typeof this.roll_one.scrollTop, typeof currentCount);
                console.log(this.roll_one.scrollTop - currentCount);
            };

            if (countIn === maxCardLength || currentCount === maxRollHeight) {
                console.log(countIn, currentCount);
                countIn = 1;
                countOut++;
                currentCount = cardHeight;
            };

        });

    },

    eventFunctionOne() {

        const cardHeight = this.roll_two.clientHeight;
        let maxRollHeight = this.roll_two.scrollHeight;
        const maxCardLength = this.roll_two.children.length;


        let countOut = 0;
        let countIn = 1
        let currentCount = cardHeight;

        this.roll_two.addEventListener('scroll', () => {
            console.log(this.roll_two);
            let cardZero = this.roll_two.children[this.counter];

            if (this.roll_two.scrollTop >= currentCount) {
                currentCount += cardHeight;
                console.log(this.roll_two.scrollTop, currentCount);

                countIn++;
                this.roll_two.appendChild(cardZero);
                console.log(typeof this.roll_two.scrollTop, typeof currentCount);
                console.log(this.roll_two.scrollTop - currentCount);
            };

            if (countIn === maxCardLength || currentCount === maxRollHeight) {
                console.log(countIn, currentCount);
                countIn = 1;
                countOut++;
                currentCount = cardHeight;
            };

        });
    },

    eventFunctionTwo() {

        const cardHeight = this.roll_three.clientHeight;
        let maxRollHeight = this.roll_three.scrollHeight;
        const maxCardLength = this.roll_three.children.length;


        let countOut = 0;
        let countIn = 1
        let currentCount = cardHeight;

        this.roll_three.addEventListener('scroll', () => {
            console.log(this.roll_three);

            let cardZero = this.roll_three.children[this.counter];

            if (this.roll_three.scrollTop >= currentCount) {
                currentCount += cardHeight;
                console.log(this.roll_three.scrollTop, currentCount);

                countIn++;
                this.roll_three.appendChild(cardZero);
                console.log(typeof this.roll_three.scrollTop, typeof currentCount);
                console.log(this.roll_three.scrollTop - currentCount);
            };

            if (countIn === maxCardLength || currentCount === maxRollHeight) {
                console.log(countIn, currentCount);
                countIn = 1;
                countOut++;
                currentCount = cardHeight;
            };

        });

    },

    eventFunctionThree() {

        const cardHeight = this.roll_four.clientHeight;
        let maxRollHeight = this.roll_four.scrollHeight;
        const maxCardLength = this.roll_four.children.length;


        let countOut = 0;
        let countIn = 1
        let currentCount = cardHeight;

        this.roll_four.addEventListener('scroll', () => {

            console.log(this.roll_four);

            let cardZero = this.roll_four.children[this.counter];

            if (this.roll_four.scrollTop >= currentCount) {
                currentCount += cardHeight;
                console.log(this.roll_four.scrollTop, currentCount);

                countIn++;
                this.roll_four.appendChild(cardZero);
                console.log(typeof this.roll_four.scrollTop, typeof currentCount);
                console.log(this.roll_four.scrollTop - currentCount);
            };

            if (countIn === maxCardLength || currentCount === maxRollHeight) {
                console.log(countIn, currentCount);
                countIn = 1;
                countOut++;
                currentCount = cardHeight;
            };

        });
    },

    eventFunctionFour() {

        const cardHeight = this.roll_five.clientHeight;
        let maxRollHeight = this.roll_five.scrollHeight;
        const maxCardLength = this.roll_five.children.length;


        let countOut = 0;
        let countIn = 1
        let currentCount = cardHeight;

        this.roll_five.addEventListener('scroll', () => {
            console.log(this.roll_five);

            let cardZero = this.roll_five.children[this.counter];

            if (this.roll_five.scrollTop >= currentCount) {
                currentCount += cardHeight;
                console.log(this.roll_five.scrollTop, currentCount);

                countIn++;
                this.roll_five.appendChild(cardZero);
                console.log(typeof this.roll_five.scrollTop, typeof currentCount);
                console.log(this.roll_five.scrollTop - currentCount);
            };

            if (countIn === maxCardLength || currentCount === maxRollHeight) {
                console.log(countIn, currentCount);
                countIn = 1;
                countOut++;
                currentCount = cardHeight;
            };

        });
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
        //console.log(this.roll_one, this.roll_two, this.roll_three, this.roll_four, this.roll_five);

        //console.log(this.mainPokerRoll);
        //this.rollContainer = document.querySelector(`.${id_code}`);
        //this.eventFunctionActive();
        this.eventFunctionZero();
        this.eventFunctionOne();
        this.eventFunctionTwo();
        this.eventFunctionThree();
        this.eventFunctionFour();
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