    const nameInput = document.getElementById('search2');
    const pwdInput = document.getElementById('searchpwd');
    const nameBtn = document.getElementById('btn2');
    
    nameBtn.addEventListener("click", () => {
      const userName = nameInput.value.trim();
      const passWord = pwdInput.value.trim();
      if (userName === "") {
        alert("Please enter your name");
        return;
      } if (passWord === "") {
        alert("Please enter a password");
        return;
      }
      localStorage.setItem("userName", userName);
      localStorage.setItem("passWord", passWord);

      nameInput.disabled = true;
      pwdInput.disabled = true;
      nameBtn.disabled = true;

      window.location.href = "../Asset/pages/index2.html";
    });