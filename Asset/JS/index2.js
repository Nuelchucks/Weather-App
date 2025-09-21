       const loginInput = document.getElementById("loginName");
        const loginpwd1 = document.getElementById("loginpwd");
        const loginBtn = document.getElementById("loginBtn");

        loginBtn.addEventListener("click", () => {
            const enteredName = loginInput.value.trim();
            const enteredPwd = loginpwd1.value.trim();
            if (enteredName === "") {
                alert("Please enter your name");
                return;
            } if (enteredPwd === "") {
                alert("Please enter a password");
                return;
              }

            const storedUser = localStorage.getItem("userName");
            const storedpwd = localStorage.getItem("passWord");
            if (!storedUser) {
                alert(
                    "No user registered. Please go to the verification page first."
                );
                return;
            } if (!storedpwd) {
                alert(
                    "Wrong password entered!"
                );
                return;
            }
            const storedName = storedUser.replace(/^Welcome\s*/, "");
            if (enteredName.toLowerCase() == storedName.toLowerCase() && enteredPwd == storedpwd) {
                window.location.href = "./index3.html";
            } else {
                alert("One or more details incorrect, enter correct details");
            } 
        });

                document.getElementById("forgotPwd").addEventListener("click", (e) => {
                e.preventDefault();

                const storedpwd = localStorage.getItem("passWord");
                if (!storedpwd) {
                alert("No password stored. Please register first.");
                } else {
                alert("Your password is: " + storedpwd);
                }
            });
