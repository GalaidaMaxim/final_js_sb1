const tours = [
  {
    title: "Spain",
    bacground: "/images/spainBackground.jpg",
    flag: "/images/Flag_of_Spain.svg",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Italy",
    bacground: "/images/italyCover.jpg",
    flag: "/images/Flag_of_Italy.svg",
  },
  {
    title: "France",
    bacground: "/images/FranceCover.jpg",
    flag: "/images/FranceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
  {
    title: "Greece",
    bacground: "/images/greeceBackground.jpg",
    flag: "/images/greeceFlag.png",
  },
];

const renderTour = (tour) => {
  const clone = document.getElementById("tourTemplate").content.cloneNode(true);
  clone.querySelector(".tourCover").style.backgroundImage =
    `url(${tour.bacground})`;
  clone.querySelector("p").textContent = tour.title;
  clone.querySelector("img").src = tour.flag;

  document.querySelector(".tourContainer").append(clone);
};

for (let i = 0; i < 12; i++) {
  renderTour(tours[i]);
}
