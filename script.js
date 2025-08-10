function convertText() {
    let text = document.getElementById("inputText").value;
    let option = document.getElementById("caseOption").value;
    let result = "";
    switch (option) {
      case "lowercase":
        result = text.toLowerCase();
        break;
      case "uppercase":
        result = text.toUpperCase();
        break;
      case "titlecase":
        result = text.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
        break;
      case "camelcase":
        result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase());
        break;
      case "snakecase":
        result = text.toLowerCase().replace(/\s+/g, "_");
        break;
      case "pascalcase":
        result = text.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).replace(/\s+/g, "");
        break;
      case "sentencecase":
        result = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        break;
      case "alternatingcase":
        result = text.split("").map((c, i) => (i % 2 ? c.toLowerCase() : c.toUpperCase())).join("");
        break;
      case "togglecase":
        result = text.split("").map(c => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join("");
        break;
      case "swapcase":
        result = text.split(" ").map(w => w.charAt(0).toLowerCase() + w.slice(1).toUpperCase()).join(" ");
        break;
      case "reversecase":
        result = text.split("").reverse().join("");
        break;
      case "numericcase":
        result = text.split("").map(c => c.charCodeAt(0)).join(" ");
        break;
      case "numericstringcase":
        result = text.split("").map(c => c.charCodeAt(0).toString()).join("-");
        break;
      case "punctuationcase":
        result = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").replace(/\s{2,}/g, " ");
        break;
      case "whitespacecase":
        result = text.replace(/\s/g, "_");
        break;
      case "trimcase":
        result = text.trim();
        break;
      case "symbolscase":
        result = text.replace(/[a-zA-Z0-9]/g, "");
        break;
      case "controlcase":
        result = text.replace(/[\x00-\x1F\x7F]/g, "");
        break;
      case "emojicase":
        result = text + " 😀😂🔥💯";
        break;
      case "hexcase":
        result = text.split("").map(c => c.charCodeAt(0).toString(16)).join(" ");
        break;
      case "rgbcase":
        result = text.split("").map(c => {
          let code = c.charCodeAt(0);
          return `rgb(${code},${code},${code})`;
        }).join(" ");
        break;
      case "rgbacase":
        result = text.split("").map(c => {
          let code = c.charCodeAt(0);
          return `rgba(${code},${code},${code},0.5)`;
        }).join(" ");
        break;
      case "hslcase":
        result = text.split("").map(c => {
          let code = c.charCodeAt(0) % 360;
          return `hsl(${code},50%,50%)`;
        }).join(" ");
        break;
      case "hslacase":
        result = text.split("").map(c => {
          let code = c.charCodeAt(0) % 360;
          return `hsla(${code},50%,50%,0.5)`;
        }).join(" ");
        break;
      case "emojiunicodecase":
        result = text.split("").map(c => `\\u${c.charCodeAt(0).toString(16).padStart(4,"0")} 😀`).join(" ");
        break;
      default:
        result = text;
    }
    document.getElementById("outputText").value = result;
  }
  function copyText() {
    const output = document.getElementById("outputText");
    output.select();
    document.execCommand("copy");
    alert("Copied to clipboard!");
    output.value = "";
    InputEvent.value = "";
    document.getElementById("caseOption").value = "lowercase";
    document.getElementById("inputText").focus();
  }