const exampleModal = document.getElementById("exampleModal");
if (exampleModal) {
  exampleModal.addEventListener("show.bs.modal", (event) => {
    // Button that triggered the modal
    const button = event.relatedTarget;
    // Extract info from data-bs-* attributes
    const recipient = button.getAttribute("data-bs-whatever");
    // If necessary, you could initiate an Ajax request here
    // and then do the updating in a callback.

    // Update the modal's content.
    const modalTitle = exampleModal.querySelector(".modal-title");
    const modalBodyInput = exampleModal.querySelector(".modal-body input");

    modalTitle.textContent = `New message to ${recipient}`;
    modalBodyInput.value = recipient;
  });
}

// Contact form data store

const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);

  console.log(formData.entries());
  const schema = {
    name: formData.get("fullName"),
    mobile: formData.get("mobile"),
    email: formData.get("email"),
    userCount: formData.get("userCount"),
    concern: formData.get("detail"),
  };
  
   
  // console.log(formData.get("fullName"));
  localStorage.setItem("UseInfo", JSON.stringify(schema,null,2));

  // fetch form data from localstorage

  const userStore= localStorage.getItem('UseInfo')
  console.log(JSON.parse(userStore));

  // key value from the contact form
  // iterate through each element of form
  for (let [key, value] of formData.entries()) {
    console.log(key, value);
  }

  alert(`Form Submitted :${userStore}`);
});
