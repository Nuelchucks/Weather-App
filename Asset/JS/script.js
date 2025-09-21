    const nameInput = document.getElementById('search2');
    const nameBtn = document.getElementById('btn2');
    
    nameBtn.addEventListener("click", () => {
      const userName = nameInput.value.trim();

      if (userName === "") {
        alert("Please enter your name");
        return;
      }
      localStorage.setItem("userName", userName);

      nameInput.disabled = true;
      nameBtn.disabled = true;

      window.location.href = "../Asset/pages/index2.html";
    });