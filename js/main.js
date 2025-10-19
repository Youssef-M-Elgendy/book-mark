var bookmarkName = document.getElementById("bookmarkName");
var bookmarkURL = document.getElementById("bookmarkURL");
var displayError = document.getElementById("displayError");
var nameRegex = /^\w{3,}(\s+\w+)*$/;
var urlRegex = /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;
var bookmarkList = [];

if (localStorage.getItem("bookmarkArray") != null) {
  bookmarkList = JSON.parse(localStorage.getItem("bookmarkArray"));
  displayProducts(bookmarkList);
}

function addList() {
  var list = {
    name: bookmarkName.value,
    link: bookmarkURL.value,
  };

  if (nameRegex.test(bookmarkName.value) && urlRegex.test(bookmarkURL.value)) {
    bookmarkList.push(list);
    localStorage.setItem("bookmarkArray", JSON.stringify(bookmarkList));
    clearInputValue();
    displayProducts(bookmarkList);
    close(); 
  } else {
    open(); 
  }
}

function clearInputValue() {
  bookmarkName.value = "";
  bookmarkURL.value = "";
  bookmarkName.classList.remove("is-valid", "is-invalid");
  bookmarkURL.classList.remove("is-valid", "is-invalid");
}

function displayProducts(array) {
  var cartona = "";
  for (var i = 0; i < array.length; i++) {
    var realIndex = bookmarkList.indexOf(array[i]);
    
    var finalLink =
      array[i].link.startsWith("http://") || array[i].link.startsWith("https://")? array[i].link: "https://" + array[i].link;
    cartona += `
      <tr>
        <td class="fw-bold">${i + 1}</td>
        <td class="fw-bold">${array[i].name}</td>
        <td>
          <a target="_blank" href="${finalLink}">
            <button class="btn text-white btn-warning">
              <i class="fa-solid fa-eye pe-2 text-white"></i>
              Visit
            </button>
          </a>
        </td>
        <td>
          <button onclick="deleteList(${realIndex})" id="deleteList" class="btn btn-danger">
            <i class="fas fa-trash pe-2 text-white"></i>
            Delete
          </button>
        </td>
      </tr>`;
  }
  document.getElementById("tableContent").innerHTML = cartona;
}

function deleteList(index) {
  bookmarkList.splice(index, 1);
  displayProducts(bookmarkList);
  localStorage.setItem("bookmarkArray", JSON.stringify(bookmarkList));
}

function close() {
  displayError.classList.add("d-none");
}
function open() {
  displayError.classList.remove("d-none");
}
closeBtn.addEventListener("click", close);
document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    close();
  }
});
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("box-info")) {
    close();
  }
});
