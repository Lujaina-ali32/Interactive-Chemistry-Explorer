const elementsInfo = {
  H: { name: "Hydrogen", atomic: 1, fact: "Hydrogen is the lightest and most abundant element in the universe." },
  He: { name: "Helium", atomic: 2, fact: "Helium is used in balloons and makes your voice sound funny when inhaled!" },
  Li: { name: "Lithium", atomic: 3, fact: "Lithium is used in batteries for phones and laptops." },
  C: { name: "Carbon", atomic: 6, fact: "Carbon is the basis of life; diamonds and graphite are pure carbon." },
  N: { name: "Nitrogen", atomic: 7, fact: "Nitrogen makes up 78% of the Earth's atmosphere." },
  O: { name: "Oxygen", atomic: 8, fact: "Oxygen is essential for breathing and combustion." },
  Na: { name: "Sodium", atomic: 11, fact: "Sodium reacts explosively with water!" },
  Cl: { name: "Chlorine", atomic: 17, fact: "Chlorine is used to disinfect swimming pools." },
  K: { name: "Potassium", atomic: 19, fact: "Potassium is vital for nerve and muscle function." },
  Fe: { name: "Iron", atomic: 26, fact: "Iron is essential for blood production and magnetic materials." }
};

function showInfo(symbol) {
  const element = elementsInfo[symbol];

  Swal.fire({
    title: `${element.name} (${symbol})`,
    html: `<b>Atomic Number:</b> ${element.atomic}<br><br>${element.fact}`,
    icon: 'info',
    confirmButtonText: 'Got it! ✅',
    background: '#000',
    color: '#0ff',
    backdrop: `
      rgba(0,255,255,0.1)
      url("https://i.gifer.com/7efs.gif")
      center top
      no-repeat
    `,
    showClass: {
      popup: 'animate_animated animate_zoomIn'
    },
    hideClass: {
      popup: 'animate_animated animate_zoomOut'
    }
  });
}