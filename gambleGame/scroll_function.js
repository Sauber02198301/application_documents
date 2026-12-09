

const pokerGameStart = {

    activeGame: null,
    rollContainer: null,

    counter: 0,
    isoCard: 280,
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
            */

            console.log(this.rollContainer.child.contains('pokerCardStyle'));

            if (this.rollContainer.scrollTop >= this.isoCard) {
                if (this.card === null) {
                    this.card += this.isoCard
                    console.log(this.card)
                    this.counter++;
                    console.log(this.counter);
                    console.log(this.isoCard);
                } else {


                    this.counter++;
                    console.log(this.counter);
                    console.log(this.isoCard);
                };


                this.isoCard += this.card;

            } else if (this.rollContainer.scrollTop === 0) {
                this.counter = 0;
                this.isoCard = this.card;
                this.card = null;
            };

            //console.log(this.rollContainer.scrollHeight); // 3160
            //console.log(this.rollContainer.scrollTop); // 2700
        });
    },

    initiationGame(gameSettings) {
        console.log(gameSettings);

        const { UI_control = null, active = null, id_code = null } = gameSettings;

        if (!id_code) { return };

        console.log(UI_control, active, id_code);

        if (this[UI_control] === null) {
            this[UI_control] = active;
        }
        else {

        };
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