
        const loginInput = document.getElementById("loginName");
        const loginBtn = document.getElementById("loginBtn");

        loginBtn.addEventListener("click", () => {
            const enteredName = loginInput.value.trim();
            if (enteredName === "") {
                alert("Please enter your name");
                return;
            }
            const storedUser = localStorage.getItem("userName");
            if (!storedUser) {
                alert(
                    "No user registered. Please go to the verification page first."
                );
                return;
            }
            const storedName = storedUser.replace(/^Welcome\s*/, "");
            if (enteredName.toLowerCase() == storedName.toLowerCase()) {
                window.location.href = "./index3.html";
            } else {
                alert("Name not recognized. Please enter the name you verified.");
            }
        });
