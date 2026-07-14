const flame = document.getElementById('flame');
const cake = document.getElementById('cake');
const wishMessage = document.getElementById('wishMessage');
let isBlownOut = false;


function blowOutCandle() {
    if (isBlownOut) return; 
    
    isBlownOut = true;
    flame.classList.add('off'); 
    wishMessage.classList.add('show'); 

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}


cake.addEventListener('click', blowOutCandle);


if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ audio: true })
    .then(function(stream) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const microphone = audioContext.createMediaStreamSource(stream);
        const javascriptNode = audioContext.createScriptProcessor(256, 1, 1);

        analyser.smoothingTimeConstant = 0.8;
        analyser.fftSize = 1024;

        microphone.connect(analyser);
        analyser.connect(javascriptNode);
        javascriptNode.connect(audioContext.destination);

        javascriptNode.onaudioprocess = function() {
            const array = new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(array);
            let values = 0;

            const length = array.length;
            for (let i = 0; i < length; i++) {
                values += array[i];
            }

            const average = values / length;

            
            if (average > 40) {
                blowOutCandle();
                
                stream.getTracks().forEach(track => track.stop());
            }
        };
    })
    .catch(function(err) {
        console.log("මයික්‍රෆෝනය ලබා ගැනීමට නොහැකි විය: " + err);
    });
}