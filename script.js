// typing
const text = "Hi, Saya Greliyani 👋";
let i = 0;

function typing(){
  if(i < text.length){
    document.querySelector(".typing-text").innerHTML += text[i];
    i++;
    setTimeout(typing, 70);
  }
}

if(document.querySelector(".typing-text")){
  typing();
}

// form
const form = document.getElementById("contactForm");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Pesan terkirim 💖");
  });
}

const contact = document.querySelector(".contact");

if (contact) {
  const inputs = contact.querySelectorAll("input, textarea");
  const button = contact.querySelector("button");

  button.addEventListener("click", function (e) {
    e.preventDefault();

    let valid = true;

    inputs.forEach(input => {
      if (input.value.trim() === "") {
        input.classList.add("error");
        valid = false;
      } else {
        input.classList.remove("error");
      }
    });

    if (valid) {
      button.innerText = "Mengirim...";
      button.disabled = true;

      setTimeout(() => {
        alert("Pesan berhasil dikirim 💖");
        contact.reset?.(); // kalau nanti jadi form
        inputs.forEach(i => i.value = "");

        button.innerText = "Kirim";
        button.disabled = false;
      }, 1500);
    } else {
      alert("Isi semua field dulu ya 😅");
    }
  });
}