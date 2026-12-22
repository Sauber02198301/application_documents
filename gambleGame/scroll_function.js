

const pokerGameStart = {

    startBtn: false,
    
    zeroNumber: 0,
    gameSett: null,

    id_element: null,
    scrollFuncName: null,

    stopInterval: null,
    intervalSet: null,

    infinityScrollLoop(divObject) {
        console.log(divObject);
        if (!divObject) { return console.error('404'); };
        const domContent = document.querySelector(divObject);
        console.log(domContent);

        const cardHeight = domContent.clientHeight;
        let maxHeight = domContent.scrollHeight;
        const maxCard_content = domContent.children.length;
        console.log(cardHeight, maxHeight, maxCard_content);

        let countOut = 0;
        let countIn = 1
        let currentCount = cardHeight;
        console.log(countOut, countIn, currentCount);

        domContent.addEventListener('scroll', () => {
            let zeroCard = domContent.children[this.zeroNumber]
            console.log(domContent.scrollTop, zeroCard);

            if (domContent.scrollTop >= currentCount) {
                currentCount += cardHeight;

                countIn++;
                domContent.appendChild(zeroCard);

            };

            if (countIn === maxCard_content || currentCount === maxHeight) {
                console.log(countIn, currentCount);
                countIn = 1;
                countOut++;
                currentCount = cardHeight;
            };

        });
    },

    btnIntervalColor(settings) {
        console.log(settings);
        if (!this.intervalSet) { this.intervalSet = structuredClone(settings);}
        const {cssSett, intervalTime, textDOM} = this.intervalSet;
        console.log(cssSett, intervalTime, textDOM);

        const text_dom = document.querySelector(textDOM);
        
        this.stopInterval = setInterval(() => {

            if (text_dom.classList.toggle(cssSett)) {
                console.log(1)
                text_dom.classList.add(cssSett);
            } else {
                console.log(0);
                text_dom.classList.remove(cssSett);
            }
            console.log('interval');

        }, Number(intervalTime));

    },

    btnClickFunction(active) {
        console.log(active);
        let deleteInterval = null;

        if (active) {
            if (!this.id_element || !this.scrollFuncName) { return console.error('not found 404') };
            let functionName = this.scrollFuncName;

            if (!Array.isArray(this.id_element) || typeof this[functionName] !== 'function') { return console.error('error 404 function or array not found!') }
            console.log('that is active');
            this.id_element.forEach((arrayElement) => this[functionName](arrayElement));
            if (this.startBtn) { 
                this.startBtn = false; 
                if(this.stopInterval) { clearInterval(this.stopInterval)}
            };
        };
    },


    initiationGame(gameSettings) {
        // es hat lade problemme beim Bild aufbau, hier müsste ich eine verzögerung aufbauen quasi das a_synchrone.  
        console.log(gameSettings);
        if (!gameSettings) { console.error('the Game Data not found!') }
        if (!this.gameSett) { this.gameSett = structuredClone(gameSettings) };

        const { UI_control = null, active = null, id_code = null, scrollLoop, gameActive, intervalLoop, intervalSettings } = this.gameSett;

        console.log(UI_control, active, id_code, scrollLoop, gameActive, intervalLoop, intervalSettings);

        if (!Array.isArray(id_code) || typeof this[scrollLoop] !== 'function') { return console.error('error code 404'); };
        this.id_element = structuredClone(id_code);
        this.scrollFuncName = scrollLoop;
        console.log(this.id_element, this.scrollFuncName);
        if (gameActive !== this.startBtn) {
            this.startBtn = gameActive
            if (typeof this[intervalLoop] !== 'function' || !intervalSettings) { console.error('function is not found'); };

            this[intervalLoop](intervalSettings);
        };
        //id_code.forEach((id_code) => this[scrollLoop](id_code));

    }

};