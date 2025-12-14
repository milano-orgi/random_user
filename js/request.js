const api = "https://randomuser.me/api/?results=9";

const overlay = document.getElementById("overlay");

function toggleOverly(toggle) {
  if (toggle) {
    overlay.classList.remove("hidden");
  } else {
    overlay.classList.add("hidden");
  }
}

const getDate = (resource) => {
  return new Promise((resolve, rejects) => {
    const request = new XMLHttpRequest();

    request.addEventListener("readystatechange", () => {
      if (request.readyState < 4) {
        toggleOverly(true);
      } else if (request.readyState == 4 && request.status == 200) {
        const data = JSON.parse(request.responseText);
        resolve(data.results);

        toggleOverly(false);
      } else if (request.readyState == 4) {
        rejects("error !!!");

        toggleOverly(false);
      }
    });

    request.open("GET", resource);
    request.send();
  });
};
const reload = () => {
  getDate(api)
    .then((data) => {
      UpdataUi( data);
    })
    .catch((err) => {
      console.log(err);
    });
};

document.addEventListener("DOMContentLoaded", reload)
