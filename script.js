
const items = document.querySelectorAll(".item");
const zones = document.querySelectorAll(".drop-zone");
const unranked = document.getElementById("unranked-drop-zone");

items.forEach(function (item) {

  item.addEventListener("dragstart", function (e) {
    e.dataTransfer.setData("text/plain", item.id);
  });


  item.addEventListener("dblclick", function () {
    if (item.parentElement === unranked) return; 
    unranked.appendChild(item);
  });
});

zones.forEach(function (zone) {
  zone.addEventListener("dragover", function (e) {
    e.preventDefault();
  });


  zone.addEventListener("drop", function (e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const item = document.getElementById(id);

    if (!item) return;                      
    if (item.parentElement === zone) return; 

    zone.appendChild(item);
  });
});