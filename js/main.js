// !========================< Variables >========================
var contactImgInput = document.getElementById("contactImg");
var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var selectGroup = document.getElementById("group");
var notesArea = document.getElementById("notes");
var favCheckBox = document.getElementById("favcheckbox");
var emergencyCheckBox = document.getElementById("emgcheckbox");
var deleteBtn = document.getElementById("deleteBtn");
var saveContactBtn = document.querySelector("#saveContactBtn");
var updateContactBtn = document.querySelector("#updateContactBtn");
var updatedIndex;
var cardContactContaier = document.querySelector(".card-contact-container");
var nameRegex = /^[A-Za-z0-9 ]{3,}$/;
var phoneRegex = /^01[0125][0-9]{8}$/;
var emailRegex = /^(\S+@\S+\.\S+)?$/;
// //////////////////////////
var contactList = JSON.parse(localStorage.getItem("storageContacts")) || [];
displayContact();

// ^========================< Functioins >========================

function addContact() {
  var nameValidate = validateContact(nameRegex, fullNameInput);
  var phoneValidate = validateContact(phoneRegex, phoneNumberInput);
  var emailValidate = validateContact(emailRegex, emailInput);
  var isValid = nameValidate && phoneValidate && emailValidate;
  if (isValid == true) {
    var contact = {
      name: fullNameInput.value,
      phone: phoneNumberInput.value,
      email: emailInput.value,
      address: addressInput.value,
      relation: selectGroup.value,
      notes: notesArea.value,
      isFav: favCheckBox.checked,
      isEmergency: emergencyCheckBox.checked,
    };
    contactList.push(contact);

    resetAllInput();
    hideModal();
    Swal.fire({
      title: "Added",
      text: "Contact Added Successfully",
      icon: "success",
      showConfirmButton: false,
      timer: 1300,
    });
    displayContact();
    localStorage.setItem("storageContacts", JSON.stringify(contactList));
  } else {
    if (nameValidate == false) {
      Swal.fire({
        icon: "error",
        title: "Invalid Name ",
        text: "Name should contain only letters and spaces (2-50 characters)",
      });
    } else if (phoneValidate == false) {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone Number",
        text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      });
    } else if (emailValidate == false) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid email address",
      });
    }
  }
}

function resetAllInput() {
  fullNameInput.value = null;
  phoneNumberInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  selectGroup.value = null;
  selectGroup.value = "";
  favCheckBox.checked = false;
  emergencyCheckBox.checked = false;
}
function hideModal() {
  var modal = document.querySelector("#addProductModal");
  const instance = bootstrap.Modal.getInstance(modal);
  instance.hide();
}
function displayContact() {
  var favCounter = 0;
  var emergencyCounter = 0;
  var allContactCounter = document.querySelectorAll("#allContactCounter");
  var cardContact = "";

  var favList = "";
  var emergencyList = "";
  for (var index = 0; index < contactList.length; index++) {
    if (contactList[index].isEmergency == true) {
      emergencyCounter++;
      emergencyList += `
       <div
                class="aside-card-contact emg--card p-2 my-2 rounded-2 d-flex justify-content-between align-items-center"
              >
                <div class="d-flex gap-3 align-items-center">
                  <div
                    class="aside-card-contact-profile position-relative rounded-2"
                  >
                    <span
                      id="firstLetter"
                      class="text-white fs-14 text-uppercase fw-bold position-absolute top-50 start-50 translate-middle"
                      >sm</span
                    >
                  </div>
                  <div class="">
                    <p class="mb-0 fs-14 fw-bold">${contactList[index].name}</p>
                    <span class="mb-0 fs-14 dark-gray-color">${contactList[index].phone}</span>
                  </div>
                </div>
                <div class="phone--icon position-relative rounded-1">
                  <a href="tel:${contactList[index].phone}">
                    <i
                      class="fa-solid fa-phone position-absolute top-50 start-50 translate-middle"
                    ></i>
                  </a>
                </div>
              </div>
      `;
    }
    if (contactList[index].isFav == true) {
      favCounter++;
      favList += `    <div
                class="aside-card-contact p-2 my-2 rounded-2 d-flex justify-content-between align-items-center"
              >
                <div class="d-flex gap-3 align-items-center">
                  <div
                    class="aside-card-contact-profile position-relative rounded-2"
                  >
                    <span
                      id="firstLetter"
                      class="text-white fs-14 text-uppercase fw-bold position-absolute top-50 start-50 translate-middle"
                      >sm</span
                    >
                  </div>
                  <div class="">
                    <p class="mb-0 fs-14 fw-bold">${contactList[index].name}</p>
                    <span class="mb-0 fs-14 dark-gray-color">${contactList[index].phone}</span>
                  </div>
                </div>
                <div class="phone--icon position-relative rounded-1">
                  <a href="tel:${contactList[index].phone}">
                    <i
                      class="fa-solid fa-phone position-absolute top-50 start-50 translate-middle"
                    ></i>
                  </a>
                </div>
              </div>`;
    }
    cardContact += ` <div class="col">
              <div class="card-contact p-4 rounded-4 bg-white">
                <div class="mb-3 d-flex gap-3 align-items-center">
                  <div class="contact-profile rounded-1 position-relative">
                    <span
                      id="firstLetter"
                      class="text-white text-uppercase fw-bold fs-5 position-absolute top-50 start-50 translate-middle"
                      >sm</span
                    >
                    <div class="emg-badge rounded-circle position-absolute p-1 ${contactList[index].isEmergency ? `d-block` : `d-none`}">
                      <i class="fa-solid fa-heart-pulse"></i>
                    </div>
                    <div class="fav-badge rounded-circle position-absolute p-1 ${contactList[index].isFav ? `blcok` : `d-none`}">
                      <i class="fa-solid fa-star"></i>
                    </div>
                  </div>

                  <div class="">
                    <p class="mb-0 fw-bold " id="contactName">
                      ${contactList[index].name}
                    </p>
                    <span class="dark-gray-color" id="contactPhone">
                      <i class="text-primary fa-solid fa-square-phone-flip"></i>
                      ${contactList[index].phone}</span
                    >
                  </div>
                </div>
                <div class="mb-3 email d-flex gap-3">
                  <div class="email-icon position-relative rounded-1">
                    <i
                      class="fa-solid fa-envelope fs-12 position-absolute top-50 start-50 translate-middle"
                    ></i>
                  </div>
                  <span class="dark-gray-color" id="contactEmail"
                    >${contactList[index].email}</span
                  >
                </div>
                <div class="mb-3 locaiton d-flex gap-3">
                  <div class="location-icon position-relative rounded-1">
                    <i
                      class="fa-solid fa-location-dot fs-12 position-absolute top-50 start-50 translate-middle"
                    ></i>
                  </div>
                  <span class="dark-gray-color" id="contactLocation"
                    >${contactList[index].address}</span
                  >
                </div>
                <div class="w-fit-content mb-3">
                  <span
                    class="relation-badge rounded-pill p-2 py-1 fs-12"
                    id="relation"
                    >${contactList[index].relation}</span
                  >
           <span
                    class="card-emg-badge fs-12 rounded-pill p-2 py-1 
                    ${contactList[index].isEmergency ? `d-inline-block` : `d-none`}"
                    id="emergency"
                    >Emergency</span
                  >
                </div>
                <div
                  class="card-footer pt-3 d-flex justify-content-between align-items-center"
                >
                  <div class="d-flex gap-3">
                    <div class="phone--icon position-relative rounded-1">
                      <a href="tel:01104258634">
                        <i
                          class="fa-solid fa-phone position-absolute top-50 start-50 translate-middle"
                        ></i>
                      </a>
                    </div>
                    <div class="email-icon position-relative rounded-1">
                      <a href="mailto:shaimaa@gmail.con">
                        <i
                          class="fa-solid fa-envelope position-absolute top-50 start-50 translate-middle"
                        ></i>
                      </a>
                    </div>
                  </div>

                  <div class="card-operation d-flex gap-3 dark-gray-color">
                    <div class="fav  rounded-2 overflow-hidden">
                      <button
                      
                        id="favBtn"
                        class="border-0 p-1 px-2 ${contactList[index].isFav ? `active` : ``}"
                        title="Favorite"
                      >
                        <a href="#"><i class="fa-solid fa-star"></i></a>
                      </button>
                    </div>
                    <div class="emg  rounded-2 overflow-hidden">
                      <button
                        id="emgBtn"
                        class="border-0 p-1 px-2 ${contactList[index].isEmergency ? `active` : ``}"
                        title="Emergency"
                      >
                        <a href="#">
                          <i class="fa-solid fa-heart-pulse"></i>
                        </a>
                      </button>
                    </div>
                    <div class="update rounded-2 overflow-hidden">
                      <button
                       data-bs-toggle="modal"
                       data-bs-target="#addProductModal"
                      onclick="setUpdateData(${index})"
                        id="updateBtn"
                        class="dark-gray-color border-0 p-1 px-2"
                        title="update"
                      >
                        <a href="#">
                          <i class="fa-solid fa-pen"></i>
                        </a>
                      </button>
                    </div>
                    <div class="delete  rounded-2 overflow-hidden">
                      <button
                      
                        id="deleteBtn"
                        onclick="deleteContact(${index})"
                        class="dark-gray-color border-0 p-1 px-2"
                        title="Delete"
                      >
                        <a href="#">
                          <i class="fa-solid fa-trash"></i>
                        </a>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
  }

  cardContactContaier.innerHTML = cardContact;
  for (var i = 0; i < allContactCounter.length; i++) {
    allContactCounter[i].innerHTML = contactList.length;
  }
  document.querySelector("#favCounter").innerHTML = favCounter;
  document.querySelector("#emergencyCounter").innerHTML = emergencyCounter;
  document.getElementById("favList").innerHTML = favList;
  document.getElementById("emergencyList").innerHTML = emergencyList;
}
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you Sure  You want to delete ${contactList[index].name} ?This action can not be undone`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "gray",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      displayContact();
      localStorage.setItem("storageContacts", JSON.stringify(contactList));
      Swal.fire({
        title: "Deleted!",
        text: "Your Contact has been deleted.",
        showConfirmButton: false,
        icon: "success",
        timer: 1300,
      });
    }
  });
}
function setUpdateData(index) {
  fullNameInput.value = contactList[index].name;
  emailInput.value = contactList[index].email;
  phoneNumberInput.value = contactList[index].phone;
  addressInput.value = contactList[index].address;
  selectGroup.value = contactList[index].relation;
  notesArea.value = contactList[index].notes;
  favCheckBox.checked = contactList[index].isFav;
  emergencyCheckBox.checked = contactList[index].isEmergency;
  updateContactBtn.classList.replace("d-none", "d-flex");
  saveContactBtn.classList.replace("d-flex", "d-none");
  document.getElementById("contactModalLabel").innerHTML = "Edit Contact";
  updatedIndex = index;
}
function updatecontact() {
  var newContact = {
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailInput.value,
    address: addressInput.value,
    relation: selectGroup.value,
    notes: notesArea.value,
    isFav: favCheckBox.checked,
    isEmergency: emergencyCheckBox.checked,
  };
  contactList.splice(updatedIndex, 1, newContact);
  localStorage.setItem("storageContacts", JSON.stringify(contactList));
  displayContact();
  Swal.fire({
    title: "Updated",
    text: "Contact Updated Successfully",
    icon: "success",
    showConfirmButton: false,
    timer: 1300,
  });
  hideModal();
  resetAllInput();
  document.getElementById("contactModalLabel").innerHTML = "Add New Contact";
}

function searchContact() {
  var searchInput = document.getElementById("searchInput").value;
  var searchTerm = searchInput.trim().toUpperCase();
  var searchedContacts = "";
  for (var index = 0; index < contactList.length; index++) {
    if (
      contactList[index].name.toUpperCase().includes(searchTerm) ||
      contactList[index].phone.toUpperCase().includes(searchTerm) ||
      contactList[index].email.toUpperCase().includes(searchTerm)
    ) {
      searchedContacts += `
    <div class="col">
              <div class="card-contact p-4 rounded-4 bg-white">
                <div class="mb-3 d-flex gap-3 align-items-center">
                  <div class="contact-profile rounded-1 position-relative">
                    <span
                      id="firstLetter"
                      class="text-white text-uppercase fw-bold fs-5 position-absolute top-50 start-50 translate-middle"
                      >sm</span
                    >
                    <div class="emg-badge rounded-circle position-absolute p-1 ${contactList[index].isEmergency ? `d-block` : `d-none`}">
                      <i class="fa-solid fa-heart-pulse"></i>
                    </div>
                    <div class="fav-badge rounded-circle position-absolute p-1 ${contactList[index].isFav ? `blcok` : `d-none`}">
                      <i class="fa-solid fa-star"></i>
                    </div>
                  </div>

                  <div class="">
                    <p class="mb-0 fw-bold" id="contactName">
                      ${contactList[index].name}
                    </p>
                    <span class="dark-gray-color" id="contactPhone">
                      <i class="text-primary fa-solid fa-square-phone-flip"></i>
                      ${contactList[index].phone}</span
                    >
                  </div>
                </div>
                <div class="mb-3 email d-flex gap-3">
                  <div class="email-icon position-relative rounded-1">
                    <i
                      class="fa-solid fa-envelope fs-12 position-absolute top-50 start-50 translate-middle"
                    ></i>
                  </div>
                  <span class="dark-gray-color" id="contactEmail"
                    >${contactList[index].email}</span
                  >
                </div>
                <div class="mb-3 locaiton d-flex gap-3">
                  <div class="location-icon position-relative rounded-1">
                    <i
                      class="fa-solid fa-location-dot fs-12 position-absolute top-50 start-50 translate-middle"
                    ></i>
                  </div>
                  <span class="dark-gray-color" id="contactLocation"
                    >${contactList[index].address}</span
                  >
                </div>
                <div class="w-fit-content mb-3">
                  <span
                    class="relation-badge rounded-pill p-2 py-1 fs-12"
                    id="relation"
                    >${contactList[index].relation}</span
                  >
           <span
                    class="card-emg-badge fs-12 rounded-pill p-2 py-1 
                    ${contactList[index].isEmergency ? `d-inline-block` : `d-none`}"
                    id="emergency"
                    >Emergency</span
                  >
                </div>
                <div
                  class="card-footer pt-3 d-flex justify-content-between align-items-center"
                >
                  <div class="d-flex gap-3">
                    <div class="phone--icon position-relative rounded-1">
                      <a href="tel:01104258634">
                        <i
                          class="fa-solid fa-phone position-absolute top-50 start-50 translate-middle"
                        ></i>
                      </a>
                    </div>
                    <div class="email-icon position-relative rounded-1">
                      <a href="mailto:shaimaa@gmail.con">
                        <i
                          class="fa-solid fa-envelope position-absolute top-50 start-50 translate-middle"
                        ></i>
                      </a>
                    </div>
                  </div>

                  <div class="card-operation d-flex gap-3 dark-gray-color">
                    <div class="fav rounded-2 overflow-hidden">
                      <button
                        id="favBtn"
                        class="border-0 p-1 px-2 ${contactList[index].isFav ? `active` : ``}"
                        title="Favorite"
                      >
                        <a href="#"><i class="fa-solid fa-star"></i></a>
                      </button>
                    </div>
                    <div class="emg  rounded-2 overflow-hidden">
                      <button
                        id="emgBtn"
                        class="border-0 p-1 px-2 ${contactList[index].isEmergency ? `active` : ``}"
                        title="Emergency"
                      >
                        <a href="#">
                          <i class="fa-solid fa-heart-pulse"></i>
                        </a>
                      </button>
                    </div>
                    <div class="update rounded-2 overflow-hidden">
                      <button
                       data-bs-toggle="modal"
                       data-bs-target="#addProductModal"
                      onclick="setUpdateData(${index})"
                        id="updateBtn"
                        class="dark-gray-color border-0 p-1 px-2"
                        title="update"
                      >
                        <a href="#">
                          <i class="fa-solid fa-pen"></i>
                        </a>
                      </button>
                    </div>
                    <div class="delete  rounded-2 overflow-hidden">
                      <button
                      
                        id="deleteBtn"
                        onclick="deleteContact(${index})"
                        class="dark-gray-color border-0 p-1 px-2"
                        title="Delete"
                      >
                        <a href="#">
                          <i class="fa-solid fa-trash"></i>
                        </a>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
   
            `;
    }
  }
  cardContactContaier.innerHTML = searchedContacts;
}

function validateContact(regex, input) {
  if (regex.test(input.value)) {
    input.nextElementSibling.classList.add("invisible");
    return true;
  } else {
    input.nextElementSibling.classList.remove("invisible");
    return false;
  }
  // phoneNumberInput.nextElementSibling.classList.remove("invisible");
  // emailInput.nextElementSibling.classList.remove("invisible");
}
// &========================< Events >========================
saveContactBtn.addEventListener("click", () => {
  addContact();
});
