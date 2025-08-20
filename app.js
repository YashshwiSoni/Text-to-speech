

document.addEventListener("DOMContentLoaded", function () {
  const synth = window.speechSynthesis;         /*window.speechSynthesis is the browser's built-in Text-to-Speech system.*/
  const aytextinput = document.getElementById("textinput");
  const ayvoiceoption = document.getElementById("voiceoption");
  const ayclickgeneratebtn = document.getElementById("clickFind");
  const yclickResetbtn = document.getElementById("clickReset");
  const yresultbox = document.getElementById("resultbox");
  const yresultname = document.getElementById("resultname");
  const yresultDownload = document.getElementById("resultDownload");


  function populateVoices() {
    const voices = synth.getVoices();
    ayvoiceoption.innerHTML = `<option value="">Select a Voice...</option>`;
    voices.forEach((voice, index) => {
      const option = document.createElement("option");
      option.value = index;
      option.textContent = `${voice.name}`;
      ayvoiceoption.appendChild(option);
    });
  }


  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = populateVoices;
  }

  ayclickgeneratebtn.addEventListener("click", function () {
    const content = aytextinput.value.trim();
    const botvoice = ayvoiceoption.value;
    yresultbox.style.display = "flex";

    if (!content) {
      alert("Please enter text to speak.");
      return;
    }

    if (botvoice === "") {
      alert("Please select a voice.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(content);
    utterance.voice = synth.getVoices()[botvoice];
    utterance.onstart = () => console.log("✅ Speaking started...");
    utterance.onend = () => console.log("✅ Speaking ended.");
    synth.speak(utterance);
  });


  yclickResetbtn.addEventListener("click", function () {
    aytextinput.value = "";
    ayvoiceoption.botvoice = 0;
    yresultname.value = "";
    yresultbox.style.display = "nones";
  });

  yresultDownload.addEventListener("click", function () {
    const filename = yresultname.value.trim();
    if (!filename) {
      alert("Please enter a file name.");
      return;
    }

    const blob = new Blob([aytextinput.value], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename + ".txt";
    link.click();
    alert("💸💸Please rejuster your premium acount for mp3 file💸💸");
  });

  populateVoices();
});
