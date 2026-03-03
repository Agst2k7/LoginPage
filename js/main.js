data = {
       "admin": "admin"
}

function login(event) {
       event.preventDefault();
       console.log("login...");

       const formData = new FormData(event.target);
       const user = String(formData.get("user"));
       const pwd = String(formData.get("pwd"));
       console.log("User: " + user + "Password: " +pwd)
       if (auth(user, pwd)) {
              window.location.href = "./pages/userpainel.html";
       }
}

function auth(user, pwd) {
       if (pwd === data[user]) {
              console.log("passou auqi")
              return true
       }
       else {
              console.log("bomba");
              return false
       }
}