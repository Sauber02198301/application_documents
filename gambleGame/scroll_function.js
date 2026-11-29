

const pokerGameStart = {

    activeGame: null,
    rollContainer: null,


    eventFunctionActive() {
        this.rollContainer.addEventListener('scroll', (t) => {
            console.log(this.rollContainer);
        });
    },

    initiationGame(gameSettings) {
        console.log(gameSettings);

        const { UI_control = null, active = null, id_code = null } = gameSettings;

        if (!id_code) { return};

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
            Hier habe ich die daten vergeben die sind jetzt active. Wenn ich ein eventListener im btn_clickLogic setzte 
            funktioniert dieser nicht so wie erwartet dies liegt wahrscheinlich daran das er ihn nicht sieht bzw abfragt. 

            setIntervall ware eine lösung sowie while loop sagen wir es mal so es muss ständig geprüft werden nur es sollte auch nicht recourcen fressen sein. 
            Hier ist es nur der anfang das ich das endlos scrollen habe. wenn es über ein btn geht muss ich nur mit den btn ihn auslösen dann drei bis 4 mal drhen lassen stopepn bei den index den er asugewählt hat. 
            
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