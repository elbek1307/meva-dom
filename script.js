const container = document.getElementById("container");

let persons = [
  {id:1, title: "mandarin", text: "Lorem ipsum dolor sit amet...", img: "https://www.veggipedia.nl/_next/image?url=https%3A%2F%2Fveggipedia-cms.production.taks.zooma.cloud%2Fassets%2FUploads%2FProducts%2Fmandarijn-fruit-veggipedia__FitMaxWzYwMCw2MDBd.png&w=3840&q=75"},
  {id:2, title: "olma", text: "Lorem ipsum dolor sit amet...", img: "https://media-cdn.oriflame.com/productImage?externalMediaId=product-management-media%2FProducts%2F44397%2FUZ%2F44397_4.png&MediaId=17877349&Version=1"},
  {id:3, title: "shaptoli", text: "Lorem ipsum dolor sit amet...", img: "https://xabar.uz/static/crop/3/2/920__95_3234662383.jpg"},
  {id:4, title: "banan", text: "Lorem ipsum dolor sit amet...", img:"https://img.freepik.com/free-photo/single-banana-isolated-white-background_839833-17794.jpg?semt=ais_hybrid&w=740&q=80"},
  {id:5, title: "nok", text: "Lorem ipsum dolor sit amet...", img:"https://zira.uz/wp-content/uploads/2018/09/int-fakti-grusha-1.jpg"},
  {id:6, title: "gilos", text: "Lorem ipsum dolor sit amet...", img:"https://media-cdn.oriflame.com/contentImage?externalMediaId=25632a7e-744c-4b6b-8dd3-8f4cfb22a6b2&name=cherries&inputFormat=png"},
];

const rendercards = (data) => {
  const cards = persons.map(el => `
    <div class="cards">
     <img src="${el.img}" alt="">
      <h3>${el.title}</h3>
      <p>${el.text}</p>
    </div>
  `).join("");

  container.innerHTML = cards;
}

rendercards(persons);
