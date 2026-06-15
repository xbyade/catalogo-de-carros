const carros = [
  {
    modelo: "Corvette C8",
    marca: "Chevrolet",
    ano: "2022",
    preco: "R$ 1.450.000",
    fotos:["img/Corvette-c8.jpg",
           "img/Corvertte-Dentro.webp"
    ]
  },
  {
    modelo: "Dodge Viper SRT10",
    marca: "Dodge",
    ano: "2017",
    preco: "R$ 800.000",
    fotos:["img/Dodge Viper SRT10 JV.jpg",
           "img/Dodge Viper-Dentro.jpg"]
  },
    {
    modelo: "Gallardo LP 570-4",
    marca: "Lamborghini",
    ano: "2012/2013",
    preco: "R$ 1.700.000",
    fotos:["img/Gallardo.jpg",
            "img/Gallardo-Dentro.webp"]
  },
    {
    modelo: "Lotus Elise 111R (S2)",
    marca: "Lotus",
    ano: "2021",
    preco: "R$ 500.000",
    fotos:["img/Lotus Elise.jpg",
           "img/Lotus Elise-Dentro.jpg"]
  },
    {
    modelo: "Mustang GT500",
    marca: "Ford",
    ano: "2022",
    preco: "R$ 547.000",
    fotos:["img/Mustang Gt500.jpg",
           "img/Mustang-Dentro.jpg"]
  },
    {
    modelo: "Toyota-gr-supra-mk5",
    marca: "Toyota",
    ano: "2024",
    preco: "R$ 790.000",
    fotos:["img/Supra mk5.avif",
           "img/Supra mk5-Dentro.webp"]
  },
]

const areaCarro = document.querySelector("#carros");

carros.forEach(carro =>{
  let interior = false;

  const imagem = document.createElement('img');
  const modeloo = document.createElement("p");
  const marcaa = document.createElement("p");
  const anoo = document.createElement("p");
  const precoo = document.createElement("p");
  const card = document.createElement("div");
  const botao = document.createElement("button");

  imagem.src = carro.fotos[0];
  modeloo.textContent = `Modelo: ${carro.modelo}`;
  marcaa.textContent = `Marca: ${carro.marca}`;
  anoo.textContent = `Ano: ${carro.ano}`;
  precoo.textContent = `Preço: ${carro.preco}`
  botao.textContent = "Ver interior";
  card.classList.add("card");

  botao.addEventListener("click", function(){

    imagem.style.opacity = "0";

    setTimeout(()=>{
      if(interior === false){
        imagem.src = carro.fotos[1];
        interior = true;
      }else{
        imagem.src = carro.fotos[0];
        interior = false;
      }
      imagem.style.opacity = "1";
    },300)

  });
  card.appendChild(imagem);
  card.appendChild(botao);
  card.appendChild(modeloo);
  card.appendChild(marcaa);
  card.appendChild(anoo);
  card.appendChild(precoo);
  areaCarro.appendChild(card);

});

